export const balance = {
  mayhem: 5,
  boom: 17,
  rush: 40,
  seconds: [10, 10, 5],
  goal: 3,
  freeze: 3,
  ghost: 3,
};
// name, targeting help, rarity, first phase, weight
export const cards = [
  ["Boom", "Blast an enemy piece", 0, 0, 20],
  ["Shield", "Guard your unshielded piece against one hit", 0, 0, 16],
  ["Swap", "Trade your piece with an enemy", 1, 0, 8],
  ["Freeze", "Lock an empty tile for 3 turns including this one", 0, 0, 13],
  ["Expand", "Build next to a live tile", 0, 0, 10],
  ["Earthquake", "Break a live tile and its contents", 1, 1, 7],
  ["Magnet", "Move any piece one step, even diagonally", 0, 0, 15],
  ["Rotate", "Pick top left of an open 2×2 • turn clockwise", 1, 1, 9],
  ["Ghost", "Add a spectral piece for 3 turns including this one", 1, 1, 9],
  ["Repair", "Restore a broken tile", 0, 1, 10],
  ["Double Strike", "Place twice this turn • shared clock", 2, 2, 6],
  ["Nuke", "Wipe all pieces • shields absorb the blast", 2, 2, 3],
] as const;
export const X = 1,
  O = 2,
  shield = 4,
  ghost = 8,
  voidTile = -1,
  broken = -2;
export type Side = 1 | 2;
export type Move = { slot: number; t: number[] };
export type Position = {
  b: number[];
  p: Side;
  turn: number;
  score: number[];
  used: boolean;
  left: number;
  win: number;
};
export type Game = Position & {
  seed: number;
  hands: number[][];
  played: number;
  combos: number;
};
export const ids = Array.from({ length: 49 }, (_, i) => i),
  row = (i: number) => Math.floor(i / 7),
  radius = (i: number) => Math.max(Math.abs(row(i) - 3), Math.abs((i % 7) - 3)),
  owner = (v: number) => (v > 0 ? v & 3 : 0);
export const phase = (g: Position) =>
  g.turn >= balance.boom ? 2 : g.turn >= balance.mayhem ? 1 : 0;
export const sudden = (g: Position) =>
  Math.min(g.score[1], g.score[2]) >= balance.goal && !g.win;
export const near = ids.map((i) =>
  ids.filter(
    (j) =>
      i !== j &&
      Math.abs(row(i) - row(j)) <= 1 &&
      Math.abs((i % 7) - (j % 7)) <= 1,
  ),
);
export const square = (i: number) => [i, i + 1, i + 8, i + 7];
const rays = ids.flatMap((i) =>
  [1, 7, 8, 6].flatMap((d) => {
    const a = [i];
    while (near[a.at(-1)!].includes(a.at(-1)! + d)) a.push(a.at(-1)! + d);
    return a.length >= 3
      ? [{ a, prev: near[i].includes(i - d) ? i - d : -1 }]
      : [];
  }),
);
export const triples = rays.map((r) => r.a.slice(0, 3));
export function random(g: { seed: number }) {
  g.seed = (Math.imul(g.seed, 1664525) + 1013904223) >>> 0;
  return g.seed / 4294967296;
}
function draw(g: Game, hand: number[]) {
  const weights = cards.map((c, i) =>
    c[3] > phase(g) ||
    hand.includes(i) ||
    (i === 9 && !g.b.includes(broken)) ||
    (i === 4 && !g.b.includes(voidTile))
      ? 0
      : c[4],
  );
  let n = random(g) * weights.reduce<number>((a, b) => a + b, 0);
  return weights.findIndex((w) => (n -= w) < 0);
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
  const { b, p } = g,
    list: number[][] = [];
  const space = b.indexOf(0) !== b.lastIndexOf(0);
  for (const i of ids) {
    const v = b[i],
      s = owner(v);
    let ok = false;
    switch (c) {
      case 0:
        ok = s === 3 - p;
        break;
      case 1:
        ok = s === p && !(v & shield);
        break;
      case 2:
        if (s === p)
          for (const j of ids) if (owner(b[j]) === 3 - p) list.push([i, j]);
        break;
      case 3:
      case 8:
        ok = !v && space;
        break;
      case 4:
        ok =
          v === voidTile &&
          near[i].some(
            (j) => b[j] >= 0 && (j % 7 === i % 7 || row(j) === row(i)),
          );
        break;
      case 5:
        ok =
          v >= 0 &&
          (!!v || space) &&
          triples.some((a) =>
            a.every((j) => i !== j && b[j] !== voidTile && b[j] !== broken),
          );
        break;
      case 6:
        if (s) for (const j of near[i]) if (!b[j]) list.push([i, j]);
        break;
      case 7:
        ok =
          i % 7 < 6 &&
          i < 42 &&
          square(i).every((j) => b[j] >= 0) &&
          square(i).some((j) => b[j]);
        break;
      case 9:
        ok = v === broken;
        break;
      case 10:
        return space ? [[]] : [];
      case 11:
        return b.some((v) => v > 0) ? [[]] : [];
    }
    if (ok) list.push([i]);
  }
  return list;
}
// Positive cells pack owner, shield and ghost lifetime. Frozen cells count up to -3.
export function effect(g: Position, c: number, [i, j]: number[]) {
  const b = g.b;
  g.used = true;
  const area = c === 7 ? square(i) : c === 2 ? [i, j] : [i];
  if ([0, 2, 5, 6, 7].includes(c)) {
    const hit = area.filter((k) => owner(b[k]) === 3 - g.p && b[k] & shield);
    if (hit.length) {
      for (const k of hit) b[k] -= shield;
      return true;
    }
  }
  switch (c) {
    case 0:
      b[i] = 0;
      break;
    case 1:
      b[i] |= shield;
      break;
    case 2:
    case 6:
      [b[i], b[j]] = [b[j], b[i]];
      break;
    case 3:
      b[i] = -3 - balance.freeze;
      break;
    case 4:
    case 9:
      b[i] = 0;
      break;
    case 5:
      b[i] = broken;
      break;
    case 7: {
      const a = area.map((k) => b[k]);
      area.forEach((k, n) => (b[k] = a[(n + 3) % 4]));
      break;
    }
    case 8:
      b[i] = g.p + ghost * balance.ghost;
      break;
    case 10:
      g.left = 2;
      break;
    case 11:
      b.forEach((v, k) => {
        if (v > 0) b[k] = v & shield ? v - shield : 0;
      });
      break;
  }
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
