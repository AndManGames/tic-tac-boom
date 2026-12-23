import {
  start,
  view,
  act,
  random,
  phase,
  cards,
  lines,
  balance,
  type Side,
} from "./engine.ts";
import { choose } from "./ai.ts";
import assert from "node:assert/strict";
const n = Number(process.argv[2] || 2400),
  pairs = [
    [0, 0],
    [1, 1],
    [2, 2],
    [0, 1],
    [1, 2],
    [0, 2],
  ],
  turns: number[] = [],
  times: number[] = [],
  phases = [0, 0, 0],
  usage = cards.map(() => 0),
  draws = usage.slice(),
  wins = pairs.map(() => [0, 0]),
  scores: Record<string, number> = {};
const openers = pairs.map(() => 0);
let first = 0,
  stalls = 0,
  resets = 0,
  combos = 0,
  total = 0,
  rush = 0,
  invalid = 0;
for (let k = 0; k < n; k++) {
  const a = k % pairs.length,
    p = (1 + (Math.floor(k / pairs.length) % 2)) as Side,
    g = start(k * 31337 + 42, p),
    rng = { seed: k * 719 + 1 };
  let sec = 0;
  for (const c of g.hands.flat()) draws[c]++;
  let actions = 0;
  while (!g.win && g.turn < 150 && actions++ < 300) {
    const side = g.p,
      level = pairs[a][side - 1],
      m = choose(view(g, side), level, () => random(rng));
    const r = act(g, m);
    if (!r || lines(g.b).length || (!g.win && !g.b.includes(0))) {
      invalid++;
      break;
    }
    for (const id of r.retired) draws[id]++;
    if (r.reset) resets++;
    if (r.c >= 0) {
      usage[r.c]++;
      draws[g.hands[side][m.slot]]++;
    }
    sec +=
      (r.c >= 0 ? 1.8 : phase(g) === 2 ? 2 : 3) +
      0.45 +
      (r.ls.length ? 0.7 : 0);
  }
  if (!g.win) {
    stalls++;
    continue;
  }
  turns.push(g.turn + 1);
  times.push(sec);
  wins[a][g.win - 1]++;
  first += +(g.win === p);
  openers[a] += +(g.win === p);
  phases[phase(g)]++;
  rush += +(g.turn >= balance.rush);
  combos += g.combos;
  total += g.score[1] + g.score[2];
  const key = g.score.slice(1).sort().join(":");
  scores[key] = (scores[key] || 0) + 1;
}
function stats(a: number[]) {
  a.sort((x, y) => x - y);
  return {
    mean: a.reduce((x, y) => x + y, 0) / a.length,
    median: a[Math.floor(a.length / 2)],
    p95: a[Math.floor(a.length * 0.95)],
    max: a.at(-1),
  };
}
console.log(
  JSON.stringify(
    {
      completed: turns.length,
      invalid,
      stalls,
      resets,
      turns: stats(turns),
      estimatedSeconds: stats(times),
      firstWinRate: first / n,
      firstWinsByPair: openers,
      wins: Object.fromEntries(pairs.map((p, i) => [p.join(" vs "), wins[i]])),
      phases,
      rush,
      combos,
      total,
      scores,
      cards: Object.fromEntries(
        cards.map(({ name }, i) => [
          name,
          { draws: draws[i], plays: usage[i] },
        ]),
      ),
    },
    null,
    2,
  ),
);
assert.equal(invalid, 0, "Illegal action or board state");
assert.equal(stalls, 0, "Match exceeded the turn or action limit");
assert.equal(turns.length, n);
