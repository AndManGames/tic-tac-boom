import { random, start, type Side } from "./engine.ts";

export const rivals = ["Easy", "Normal", "Hard"];
// Bump this when draws, rules, AI or timeout behavior change. Never silently
// reinterpret an older challenge with a different ruleset.
const version = "v1";
export type Challenge = {
  seed: number;
  starter: Side;
  level: number;
  day?: string;
  target?: number;
};

export function daily(date = new Date()): Challenge {
  const day = date.toISOString().slice(0, 10);
  const dayIndex = Date.parse(day) / 86_400_000;
  return {
    day,
    seed: Math.imul(dayIndex, 0x9e3779b1) >>> 0,
    starter: 1,
    level: 1,
  };
}

export function startChallenge({ seed, starter }: Challenge) {
  // AI tie breaking must not move the draw/timeout stream, or depend on particles.
  const brain = { seed: (seed ^ 0xa5a5a5a5) >>> 0 };
  return { game: start(seed, starter), aiRandom: () => random(brain) };
}

export function challengeHash(c: Challenge) {
  const setup = c.day
    ? `daily/${c.day}`
    : `friend/${c.level}/${c.starter}/${c.seed.toString(16).padStart(8, "0")}`;
  return `#${version}/${setup}${c.target ? `/${c.target}` : ""}`;
}

export function parseChallenge(hash: string): Challenge | undefined {
  if (hash.length > 64 || !hash.startsWith(`#${version}/`)) return;
  const body = hash.slice(version.length + 2);
  const match =
    /^friend\/([012])\/([12])\/([0-9a-f]{8})(?:\/([1-9]\d{0,5}))?$/.exec(body);
  if (match) {
    const [, level, side, seed, target] = match;
    return {
      level: Number(level),
      starter: side === "1" ? 1 : 2,
      seed: parseInt(seed, 16),
      ...(target && { target: Number(target) }),
    };
  }
  const dated = /^daily\/(\d{4}-\d\d-\d\d)(?:\/([1-9]\d{0,5}))?$/.exec(body);
  if (!dated) return;
  const [, day, target] = dated;
  const date = new Date(day);
  if (Number.isNaN(date.valueOf()) || daily(date).day !== day) return;
  return { ...daily(date), ...(target && { target: Number(target) }) };
}

// A single record per ruleset, never an identity, move history or leader board.
export function dailyBest(day: string, wonIn?: number) {
  const key = `boom:daily:${version}`;
  try {
    const [savedDay, turns] = (localStorage.getItem(key) ?? "").split("/");
    const best =
      savedDay === day && /^[1-9]\d{0,5}$/.test(turns)
        ? Number(turns)
        : undefined;
    if (wonIn && day === daily().day && (!best || wonIn < best)) {
      localStorage.setItem(key, `${day}/${wonIn}`);
      return wonIn;
    }
    return best;
  } catch {
    // Storage can be disabled or full. Playing never depends on it.
    return undefined;
  }
}

export function verdict(target: number, won: boolean, turns: number) {
  if (!won || turns > target) return `Target: win in ${target} turns`;
  return turns === target
    ? "Target matched!"
    : `Target beaten by ${target - turns} ${target - turns === 1 ? "turn" : "turns"}!`;
}

export function invitation(c: Challenge) {
  const title = c.day
    ? `Daily Boom · ${c.day}`
    : "Tic Tac Boom · Friend challenge";
  const goal = c.target
    ? `I won in ${c.target} turns. Can you beat that?`
    : "Same opening. Can you beat the AI?";
  return `${title}\n${goal} (${rivals[c.level]})`;
}

export function resultText(
  x: number,
  o: number,
  turns: number,
  run?: Challenge,
) {
  const title = run?.day ? `Daily Boom · ${run.day}` : "Tic Tac Boom";
  const mode = run
    ? `${x > o ? "Victory" : "Defeat"} vs ${rivals[run.level]}`
    : `Local 2P · ${x > o ? "X" : "O"} wins`;
  return `${title}\n${mode} · X ${x} : ${o} O · ${turns} turns`;
}
