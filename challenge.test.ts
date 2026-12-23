import test from "node:test";
import assert from "node:assert/strict";
import { choose } from "./ai.ts";
import { act, timeout, view } from "./engine.ts";
import {
  challengeHash,
  daily,
  invitation,
  parseChallenge,
  resultText,
  startChallenge,
  verdict,
} from "./challenge.ts";

test("Daily Boom rolls over at UTC midnight, not at local midnight", () => {
  const late = daily(new Date("2026-12-22T23:59:59Z"));
  assert.deepEqual(late, daily(new Date("2026-12-23T01:59:59+02:00")));
  assert.notEqual(late.seed, daily(new Date("2026-12-23T00:00:00Z")).seed);
  assert.equal(challengeHash(late), "#v1/daily/2026-12-22");
  assert.deepEqual(parseChallenge(challengeHash(late)), late);
  assert.equal(late.starter, 1);
  assert.equal(late.level, 1);
});

test("versioned links reject unsupported rules, malformed fields and impossible dates", () => {
  for (const hash of [
    "",
    "#v2/friend/1/1/ffffffff",
    "#v1/friend/3/1/ffffffff",
    "#v1/friend/1/0/ffffffff",
    "#v1/friend/1/1/100000000",
    "#v1/daily/2026-02-29",
    "#v1/daily/2026-13-01",
    "#v1/daily/2026-01-01/0",
    "#v1/daily/2026-01-01/2?x",
    "#v1/daily/<svg>",
    "#v1/" + "0".repeat(500),
  ]) {
    assert.equal(parseChallenge(hash), undefined, hash);
  }
  assert.equal(parseChallenge("#v1/daily/2028-02-29/15")?.target, 15);
});

test("same version, setup and choices reproduce AI decisions, draws and timeout placements", () => {
  for (const seed of [0, 0xffffffff])
    for (const starter of [1, 2] as const)
      for (const level of [0, 1, 2]) {
        const run = { seed, starter, level, target: 18 };
        const decoded = parseChallenge(challengeHash(run));
        assert.deepEqual(decoded, run);
        const a = startChallenge(run),
          b = startChallenge(decoded!);
        assert.equal(a.game.p, starter);
        for (let i = 0; i < 100 && !a.game.win; i++) {
          for (const { game, aiRandom } of [a, b]) {
            if (game.p === 1) assert.ok(timeout(game));
            else assert.ok(act(game, choose(view(game, 2), level, aiRandom)));
          }
          assert.deepEqual(a.game, b.game);
        }
        assert.ok(a.game.win);
      }
});

test("friend targets are comparisons, not changes to the game or authenticated scores", () => {
  const run = { level: 1, starter: 1 as const, seed: 10 };
  assert.equal(challengeHash(run), "#v1/friend/1/1/0000000a");
  assert.match(invitation({ ...run, target: 19 }), /19 turns/);
  assert.match(verdict(19, true, 18), /beaten by 1 turn!/);
  assert.match(verdict(19, true, 19), /matched/);
  assert.doesNotMatch(verdict(19, false, 12), /beaten|matched/);
  assert.doesNotMatch(verdict(19, true, 21), /beaten|matched/);
});

test("plain results show the actual winner, never the seed or a secret hand", () => {
  const run = { level: 2, starter: 2 as const, seed: 12345678 };
  assert.equal(
    resultText(2, 3, 18, run),
    "Tic Tac Boom\nDefeat vs Hard · X 2 : 3 O · 18 turns",
  );
  assert.match(resultText(3, 2, 15, run), /Victory vs Hard/);
  assert.equal(
    resultText(2, 3, 22),
    "Tic Tac Boom\nLocal 2P · O wins · X 2 : 3 O · 22 turns",
  );
});
