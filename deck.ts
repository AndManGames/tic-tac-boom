import { act, balance, cards, start } from "./engine.ts";
export const rarity = ["Common", "Rare", "Legendary"],
  phases = ["Tactical", "Mayhem", "Boom Mode"];

export function emblem(id: number) {
  return `<svg class="sigil" aria-hidden="true" viewBox="0 0 72 72" fill="currentColor" stroke="#10112a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" style="color:${cards[id].color}">${cards[id].art}</svg>`;
}
export function exampleGame(id: number) {
  const g = start(42);
  g.turn = balance.mayhem;
  g.hands[1][0] = id;
  g.b[16] = 1;
  g.b[17] = 2;
  g.b[25] = 2;
  cards[id].setupExample?.(g.b);
  return g;
}
export function example(id: number) {
  const g = exampleGame(id);
  const before = g.b.slice();
  const card = cards[id];
  if (!act(g, { slot: 0, t: card.t }))
    throw Error(`Invalid example: ${card.name}`);
  for (const i of card.examplePlacements ?? []) {
    if (!act(g, { slot: -1, t: [i] }))
      throw Error(`Invalid placement: ${card.name}`);
  }
  return { before, after: g.b };
}
