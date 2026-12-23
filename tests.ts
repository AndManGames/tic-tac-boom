import test from "node:test";
import { strict as a } from "node:assert";
import {
  act,
  cards,
  balance,
  broken,
  ghost,
  ids,
  lines,
  owner,
  phase,
  recover,
  resolve,
  shield,
  start,
  sudden,
  targets,
  timeout,
  view,
  type Game,
} from "./engine.ts";
import { choose, options } from "./ai.ts";
import { example, exampleGame, emblem } from "./deck.ts";
test("all Codex demos use legal moves, match the roster and change the board", () => {
  a.equal(new Set(cards.map(({ name }) => name)).size, cards.length);
  a.equal(new Set(cards.map((_, i) => emblem(i))).size, cards.length);
  for (const [id] of cards.entries()) {
    const { before, after } = example(id);
    a.notDeepEqual(before, after);
    a.equal(lines(after).length, 0);
  }
  a.equal(example(0).after[17], 0);
  a.equal(example(5).after[25], broken);
  a.equal(example(11).after[16], 1);
});
test("no target, broken square or partial pair can consume a card", () => {
  const g = start(10);
  g.b[16] = broken;
  g.hands[1] = [0, 7, 2];
  const prev = structuredClone(g);
  for (const slot of [0, 1, 2]) {
    a.equal(act(g, { slot, t: [16] }), undefined);
    a.deepEqual(g, prev);
  }
});
test("final empty space is reserved and timeout never casts a card", () => {
  const g = start(10);
  g.b.fill(broken);
  g.b[23] = 1;
  g.b[24] = 2;
  g.b[25] = 0;
  g.hands[1] = [3, 8, 10];
  for (const c of g.hands[1]) a.deepEqual(targets(g, c), []);
  const r = timeout(g)!;
  a.equal(r.snapshot[25], 1);
  a.equal(g.played, 0);
  a.ok(g.b.includes(0));
});
test("winning timeout on first double placement cancels the second", () => {
  const g = start(4);
  g.score[1] = 2;
  g.b.fill(broken);
  g.b[23] = g.b[24] = 1;
  g.b[25] = g.b[26] = 0;
  play(g, 10);
  g.seed = 1;
  timeout(g);
  a.equal(g.win, 1);
  a.equal(timeout(g), undefined);
  a.equal(g.b[26], 0);
});
const put = (g: Game, i: number) => act(g, { slot: -1, t: [i] });
function fixture() {
  const g = start(42);
  g.b[16] = 1;
  g.b[17] = 2;
  return g;
}
function play(g: Game, c: number, ...t: number[]) {
  g.hands[g.p][0] = c;
  const r = act(g, { slot: 0, t });
  a.ok(r);
  return r;
}
test("placement, invalid input and switching", () => {
  const g = start(1);
  a.ok(put(g, 24));
  a.equal(g.p, 2);
  for (const i of [24, 0, -1, 50, 1.5, NaN]) a.equal(put(g, i), undefined);
  a.equal(g.turn, 1);
});
test("seeded timeout, restart, private views", () => {
  const g = start(2),
    h = start(2);
  for (let i = 0; i < 10; i++) {
    timeout(g);
    timeout(h);
  }
  a.deepEqual(g, h);
  a.equal(g.played, 0);
  a.equal(g.turn, 10);
  a.equal(start(2).turn, 0);
  const v = view(g, 1);
  a.ok(!("hands" in v || "seed" in v));
  g.hands[2] = [11, 10, 9];
  a.deepEqual(v, view(g, 1));
});
for (const d of [1, 7, 6, 8])
  test("line " + d, () => {
    const g = start(4);
    g.score[1] = 2;
    g.b[24 - d] = g.b[24 + d] = 1;
    put(g, 24);
    a.equal(g.win, 1);
    a.equal(g.b[24], 0);
    a.equal(put(g, 24), undefined);
  });
test("maximal crossing removes once and ignores shields", () => {
  const g = start(5);
  for (const i of [22, 23, 24, 25, 26, 17, 31]) g.b[i] = 5;
  a.equal(resolve(g).length, 2);
  a.equal(g.score[1], 2);
  a.equal(resolve(g).length, 0);
  a.equal(g.b[24], 0);
});
for (const lead of [0, 1])
  test("swap simultaneous scoring, lead " + lead, () => {
    const g = start(1);
    g.score = [0, 2 + lead, 2];
    for (const i of [16, 17, 25]) g.b[i] = 1;
    for (const i of [23, 24, 18]) g.b[i] = 2;
    play(g, 2, 25, 18);
    a.deepEqual(g.score, [0, 3 + lead, 3]);
    a.equal(g.win, lead);
    if (!lead) {
      a.ok(sudden(g));
      g.b[30] = g.b[31] = 1;
      put(g, 32);
      a.equal(g.win, 1);
    }
  });
test("expansion preserves coordinates and damage", () => {
  const g = fixture();
  g.turn = balance.mayhem - 1;
  g.b[23] = broken;
  put(g, 24);
  a.equal(phase(g), 1);
  a.equal(g.b[16], 1);
  a.equal(g.b[23], broken);
  a.equal(g.b[8], 0);
  g.turn = balance.boom - 1;
  put(g, 9);
  a.equal(g.b[0], 0);
});
test("invalid targeting, replacement and timeout after boom", () => {
  const g = fixture();
  g.hands[1] = [0, 1, 2];
  const prev = structuredClone(g);
  a.equal(act(g, { slot: 0, t: [16] }), undefined);
  a.deepEqual(g, prev);
  play(g, 0, 17);
  a.equal(g.b[17], 0);
  a.notEqual(g.hands[1][0], 0);
  a.equal(g.hands[1].length, 3);
  a.equal(targets(g, 1).length, 0);
  timeout(g);
  a.equal(g.p, 2);
});
test("shield stops hostile movement, swap, blast and quake", () => {
  for (const [c, ...t] of [
    [0, 16],
    [2, 17, 16],
    [5, 16],
    [6, 16, 24],
    [7, 16],
  ]) {
    const g = fixture();
    play(g, 1, 16);
    put(g, 18);
    a.ok(play(g, c, ...t).denied);
    a.equal(g.b[16], 1);
  }
});
for (const c of [3, 8])
  test("temporary card " + c, () => {
    const g = fixture();
    play(g, c, 24);
    a.equal(g.b[24], c === 3 ? -6 : 1 + 3 * ghost);
    a.equal(put(g, 24), undefined);
    for (const i of [18, 23, 25]) put(g, i);
    a.equal(g.b[24], 0);
  });
test("expand quake repair and interrupted lane", () => {
  const g = fixture();
  play(g, 4, 9);
  put(g, 9);
  play(g, 5, 16);
  a.equal(put(g, 16), undefined);
  put(g, 18);
  play(g, 9, 16);
  a.equal(g.b[16], 0);
  a.equal(lines(g.b).length, 0);
});
test("rotate and magnet", () => {
  const g = fixture();
  play(g, 7, 16);
  a.equal(g.b[17], 1);
  a.equal(g.b[24], 2);
  put(g, 16);
  play(g, 6, 24, 25);
  a.equal(g.b[25], 2);
});
test("double timeout and nuke", () => {
  const g = fixture();
  play(g, 10);
  timeout(g);
  a.equal(g.p, 1);
  timeout(g);
  a.equal(g.p, 2);
  g.b[16] = shield + 1;
  play(g, 11);
  a.equal(g.b[16], 1);
  a.equal(g.b.filter(owner).length, 1);
});
test("full board, impossible lanes, rush", () => {
  const g = start(1);
  g.b.fill(2);
  a.ok(recover(g));
  g.b.fill(broken);
  recover(g);
  a.equal(g.b[24], 0);
  g.turn = balance.rush - 1;
  put(g, 24);
  a.equal(g.left, 2);
  a.equal(targets(g, 1).length, 0);
});
for (const l of [1, 2])
  test("AI scores and blocks " + l, () => {
    for (const p of [1, 2]) {
      const g = start(7);
      g.used = true;
      g.b[16] = g.b[17] = p;
      a.deepEqual(choose(view(g, 1), l).t, [18]);
    }
  });
test("card victory skips placement; ghost scores immediately", () => {
  const g = start(3);
  g.b[16] = g.b[17] = 1;
  g.score[1] = 2;
  play(g, 8, 18);
  a.equal(g.win, 1);
  a.equal(g.turn, 0);
  a.equal(g.b[18], 0);
  a.equal(timeout(g), undefined);
});
test("double strike resolves each independently", () => {
  const g = start(2);
  g.b[16] = g.b[17] = g.b[23] = g.b[24] = 1;
  play(g, 10);
  put(g, 18);
  a.equal(g.score[1], 1);
  a.equal(g.left, 1);
  put(g, 25);
  a.equal(g.score[1], 2);
  a.equal(g.turn, 1);
});
test("full footprint retires expand from both hands", () => {
  const g = start(3);
  g.hands[1] = g.hands[2] = [4, 0, 1];
  g.hands[2] = g.hands[2].slice();
  g.turn = balance.boom - 1;
  const r = put(g, 24)!;
  a.equal(r.retired.length, 2);
  a.ok(!g.hands.flat().includes(4));
});
test("rotate scores from snapshot and broken tile interrupts line", () => {
  const g = start(3);
  g.b[16] = 1;
  g.b[17] = broken;
  g.b[18] = 1;
  a.equal(lines(g.b).length, 0);
  g.b[17] = 0;
  g.b[23] = 1;
  play(g, 7, 16);
  a.equal(g.score[1], 1);
  a.equal(g.b[17], 0);
  a.equal(g.b[23], 0);
});
for (const [id, card] of cards.entries()) {
  test(`${card.name}: targets are pure, reproducible and usable by the AI`, () => {
    a.ok(Number.isSafeInteger(card.weight) && card.weight > 0);
    const g = exampleGame(id);
    g.hands[1] = [id];
    const original = structuredClone(g);
    const moves = targets(g, id);
    a.deepEqual(g, original);
    a.ok(moves.length);
    a.ok(card.t.length <= 2);
    if (card.t.length === 2) a.ok(card.steps);
    a.equal(new Set(moves.map((t) => t.join(","))).size, moves.length);
    a.deepEqual(
      options(view(g, 1)),
      moves.map((t) => ({ slot: 0, t })),
    );
    for (const t of moves) {
      a.equal(t.length, card.t.length);
      a.ok(t.every((i) => ids.includes(i)));
      const first = structuredClone(g),
        second = structuredClone(g);
      a.ok(act(first, { slot: 0, t }));
      a.ok(act(second, { slot: 0, t }));
      a.deepEqual(first, second);
      a.equal(first.b.length, 49);
      a.equal(first.played, 1);
      a.equal(lines(first.b).length, 0);
      a.ok(first.win || first.b.includes(0));
      a.deepEqual(targets(first, id), []);
    }
  });
}
test("AI finishes games with bounded legal actions", () => {
  const begin = performance.now();
  for (let l = 0; l < 3; l++) {
    const g = start(13);
    for (let k = 0; k < 200 && !g.win; k++)
      a.ok(
        act(
          g,
          choose(view(g, g.p), l, () => 0.32),
        ),
      );
    a.ok(g.win);
  }
  a.ok(performance.now() - begin < 5000);
});
