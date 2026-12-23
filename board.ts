export const balance = {
  mayhem: 5,
  boom: 17,
  rush: 40,
  seconds: [10, 10, 5],
  goal: 3,
  freeze: 3,
  ghost: 3,
};
// Positive cells pack owner, shield and ghost lifetime. Frozen cells count up to -3.
export const X = 1,
  O = 2,
  shield = 4,
  ghost = 8,
  voidTile = -1,
  broken = -2;
export type Side = 1 | 2;
export type Position = {
  b: number[];
  p: Side;
  turn: number;
  score: number[];
  used: boolean;
  left: number;
  win: number;
};
export const ids = Array.from({ length: 49 }, (_, i) => i),
  row = (i: number) => Math.floor(i / 7),
  radius = (i: number) => Math.max(Math.abs(row(i) - 3), Math.abs((i % 7) - 3)),
  owner = (v: number) => (v > 0 ? v & 3 : 0);
export const phase = (g: Position) =>
  g.turn >= balance.boom ? 2 : g.turn >= balance.mayhem ? 1 : 0;
export const near = ids.map((i) =>
  ids.filter(
    (j) =>
      i !== j &&
      Math.abs(row(i) - row(j)) <= 1 &&
      Math.abs((i % 7) - (j % 7)) <= 1,
  ),
);
export const square = (i: number) => [i, i + 1, i + 8, i + 7];
export const rays = ids.flatMap((i) =>
  [1, 7, 8, 6].flatMap((d) => {
    const a = [i];
    while (near[a.at(-1)!].includes(a.at(-1)! + d)) a.push(a.at(-1)! + d);
    return a.length >= 3
      ? [{ a, prev: near[i].includes(i - d) ? i - d : -1 }]
      : [];
  }),
);
export const triples = rays.map((r) => r.a.slice(0, 3));
