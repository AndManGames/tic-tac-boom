import {
  type Position,
  type Move,
  ids,
  owner,
  triples,
  targets,
  effect,
  resolve,
  shield,
  radius,
  phase,
} from "./engine.ts";
type Info = Position & { hand: number[] };
export function options(g: Info) {
  return g.hand.flatMap((c, slot) => targets(g, c).map((t) => ({ slot, t })));
}
// Score open lanes, counting shared endpoints to distinguish forks from duplicate threats.
function analyse(g: Position) {
  const attack = new Float32Array(49),
    defend = new Float32Array(49);
  let value = 0;
  const b = g.b;
  for (const a of triples) {
    let x = 0,
      o = 0;
    for (const i of a) {
      if (b[i] < 0) {
        x = o = 1;
        break;
      }
      if (b[i]) owner(b[i]) === g.p ? x++ : o++;
    }
    if ((x && o) || (!x && !o)) continue;
    const mine = x > 0,
      n = x + o;
    value += (mine ? 1 : -1) * (n === 2 ? 9 : 0.65);
    for (const i of a)
      if (!b[i]) (mine ? attack : defend)[i] += n === 2 ? 100 : 2;
  }
  for (const i of ids)
    if (b[i] > 0)
      value += (owner(b[i]) === g.p ? 1 : -1) * (3 + (b[i] & shield ? 6 : 0));
  return { attack, defend, value };
}
function copy(g: Position) {
  return { ...g, b: g.b.slice(), score: g.score.slice() };
}
export function choose(g: Info, level: number, rng = Math.random): Move {
  const enemy = 3 - g.p,
    empty = ids.filter((i) => !g.b[i]),
    moves = options(g),
    pick = <T>(a: T[]) => a[Math.floor(rng() * a.length)];
  if (level === 0 && rng() < 0.42)
    return moves.length && rng() < 0.35
      ? pick(moves)
      : { slot: -1, t: [pick(empty)] };
  let best = -Infinity,
    move: Move = { slot: -1, t: [empty[0]] };
  const hard = level === 2;
  function consider(h: Position, card?: Move) {
    const bonus =
      (h.score[g.p] - g.score[g.p]) * 220 -
      (h.score[enemy] - g.score[enemy]) * 260 +
      (h.left > 1 && !g.used && card ? 90 : 0);
    const { attack, defend, value } = analyse(h);
    const candidates = ids
      .filter((i) => !h.b[i])
      .map((i) => ({
        i,
        w:
          Math.floor(attack[i] / 100) * 210 +
          Math.floor(defend[i] / 100) * 155 +
          (attack[i] % 100) * 1.6 +
          (defend[i] % 100) -
          radius(i) +
          rng() * 2,
      }))
      .sort((a, b) => b.w - a.w);
    for (const { i, w } of candidates.slice(0, hard ? 3 : 1)) {
      let v = bonus + value + w;
      if (h.win) v = h.win === g.p ? 10000 : -10000;
      else if (hard) {
        const after = copy(h);
        after.b[i] = g.p;
        if (attack[i] >= 100) resolve(after);
        const res = analyse(after);
        const danger = res.defend.some((d) => d >= 100);
        const forks = res.attack.filter((d) => d >= 100).length;
        v =
          bonus +
          res.value +
          w * 0.22 +
          (after.score[g.p] - h.score[g.p]) * 235 +
          (forks > 1 ? 55 : forks * 16) +
          (h.left > 1 && forks ? 140 : 0) -
          (danger && h.left === 1
            ? h.score[enemy] >= 2
              ? 800
              : 175 + phase(g) * 10
            : 0);
        if (after.win === g.p) v += 5000;
      }
      if (v > best) {
        best = v;
        move = card ?? { slot: -1, t: [i] };
      }
    }
  }
  consider(g);
  if (level || rng() < 0.6)
    for (const m of moves) {
      const h = copy(g);
      effect(h, g.hand[m.slot], m.t);
      resolve(h);
      consider(h, m);
    }
  return move;
}
