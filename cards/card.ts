import type { Side } from "../board.ts";

type Board = { readonly b: readonly number[]; readonly p: Side };
type Effect = { b: number[]; readonly p: Side; left: number };

/** Each target is a whole move: [], [cell], or [first, second]. */
export type Card = {
  name: string;
  summary: string;
  unavailable: string;
  steps?: [string, string];
  rarity: 0 | 1 | 2;
  phase: 0 | 1 | 2;
  weight: number;
  drawable?(board: Board): boolean;
  targets(board: Board): number[][];
  /** Enemy shields in this area cancel the entire effect. */
  hostileArea?(target: number[]): number[];
  apply(state: Effect, target: number[]): void;
  color: string;
  art: string;
  rule: string;
  t: number[];
  setupExample?(cells: number[]): void;
  examplePlacements?: number[];
};
