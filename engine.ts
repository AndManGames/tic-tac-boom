import {
  balance,
  broken,
  ghost,
  ids,
  owner,
  phase,
  radius,
  rays,
  shield,
  triples,
  voidTile,
  type Position,
  type Side,
} from "./board.ts";
import { cards } from "./cards/index.ts";
export * from "./board.ts";
export { cards };

export type Move = { slot: number; t: number[] };
export type Game = Position & {
  seed: number;
  hands: number[][];
  played: number;
  combos: number;
};
export const sudden = (g: Position) =>
  Math.min(g.score[1], g.score[2]) >= balance.goal && !g.win;
export function random(g: { seed: number }) {
  g.seed = (Math.imul(g.seed, 1664525) + 1013904223) >>> 0;
  return g.seed / 4294967296;
}
function draw(g: Game, hand: number[]) {
  const weights = cards.map((card, i) =>
    card.phase > phase(g) || hand.includes(i) || card.drawable?.(g) === false
      ? 0
      : card.weight,
  );
  let n = random(g) * weights.reduce((a, b) => a + b, 0);
  const id = weights.findIndex((w) => (n -= w) < 0);
  if (id < 0) throw Error("No eligible replacement card");
  return id;
}
export function start(seed: number, p: Side = 1): Game {
  const g: Game = {
    seed,
    p,
    turn: 0,
    b: ids.map((i) => (radius(i) <= 1 ? 0 : voidTile)),
    score: [0, 0, 0],
    hands: [[], [], []],
    win: 0,
    used: false,
    left: 1,
    played: 0,
    combos: 0,
  };
  for (const h of g.hands.slice(1)) while (h.length < 3) h.push(draw(g, h));
  return g;
}
export function view(g: Game, p: Side) {
  const { turn, b, score, win, used, left } = g;
  return {
    p: g.p,
    turn,
    b: b.slice(),
    score: score.slice(),
    win,
    used,
    left,
    hand: g.hands[p].slice(),
    count: g.hands[3 - p].length,
  };
}
export function targets(g: Position, c: number): number[][] {
  if (g.win || g.used || g.turn >= balance.rush) return [];
  return cards[c]?.targets(g) ?? [];
}
// AI and live play share the exact same shield and effect resolution.
export function effect(g: Position, c: number, t: number[]) {
  const card = cards[c];
  g.used = true;
  const hit = card
    .hostileArea?.(t)
    .filter((k) => owner(g.b[k]) === 3 - g.p && g.b[k] & shield);
  if (hit?.length) {
    for (const k of hit) g.b[k] -= shield;
    return true;
  }
  card.apply(g, t);
  return false;
}
export function lines(b: number[]) {
  const found: number[][] = [];
  for (const { a, prev } of rays) {
    const s = owner(b[a[0]]);
    if (
      !s ||
      owner(b[prev]) === s ||
      owner(b[a[1]]) !== s ||
      owner(b[a[2]]) !== s
    )
      continue;
    let n = 3;
    while (n < a.length && owner(b[a[n]]) === s) n++;
    found.push(a.slice(0, n));
  }
  return found;
}
export function resolve(g: Position, ls = lines(g.b)) {
  for (const a of ls) g.score[owner(g.b[a[0]])]++;
  for (const a of ls) for (const i of a) g.b[i] = 0;
  const [, x, o] = g.score;
  if (Math.max(x, o) >= balance.goal && x !== o) g.win = x > o ? 1 : 2;
  return ls;
}
export function recover(g: Position) {
  if (
    !triples.some((a) => a.every((i) => ![broken, voidTile].includes(g.b[i])))
  )
    for (const i of [23, 24, 25]) if (g.b[i] < 0) g.b[i] = 0;
  if (g.b.includes(0)) return false;
  const frozen = g.b.findIndex((v) => v < -3);
  if (frozen >= 0) g.b[frozen] = 0;
  else g.b = g.b.map((v) => (v > 0 ? 0 : v));
  return true;
}
function advance(g: Position) {
  const old = phase(g);
  g.turn++;
  g.p = g.p === 1 ? 2 : 1;
  g.used = false;
  g.left = g.turn >= balance.rush ? 2 : 1;
  for (const i of ids) {
    const v = g.b[i];
    if (v < -3) g.b[i] = v === -4 ? 0 : v + 1;
    else if (v >= ghost) g.b[i] = v < ghost * 2 ? 0 : v - ghost;
    else if (phase(g) > old && v === voidTile && radius(i) <= phase(g) + 1)
      g.b[i] = 0;
  }
}
export function act(g: Game, { slot, t }: Move) {
  if (g.win) return;
  const c = slot === -1 ? -1 : g.hands[g.p][slot];
  let denied = false;
  if (slot === -1) {
    if (t.length !== 1 || !Number.isInteger(t[0]) || g.b[t[0]] !== 0) return;
    g.b[t[0]] = g.p;
    g.left--;
  } else {
    if (
      c === undefined ||
      !targets(g, c).some(
        (a) => a.length === t.length && a.every((v, i) => v === t[i]),
      )
    )
      return;
    denied = effect(g, c, t);
    const h = g.hands[g.p];
    h[slot] = draw(g, h);
    g.played++;
  }
  const snapshot = g.b.slice(),
    before = g.score.slice(),
    ls = resolve(g);
  if (g.score.some((v, i) => v - before[i] >= 2)) g.combos++;
  const retired: number[] = [];
  if (!g.win && !g.left) {
    advance(g);
    if (g.turn === balance.boom) {
      for (const h of g.hands.slice(1)) {
        const i = h.indexOf(4);
        if (i >= 0) {
          h[i] = draw(g, h);
          retired.push(h[i]);
        }
      }
    }
  }
  const reset = !g.win && recover(g);
  return { snapshot, ls, c, denied, reset, retired };
}
export function timeout(g: Game) {
  if (g.win) return;
  recover(g);
  const a = ids.filter((i) => !g.b[i]);
  return act(g, { slot: -1, t: [a[Math.floor(random(g) * a.length)]] });
}
