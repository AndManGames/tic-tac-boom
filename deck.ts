import { act, broken, cards, shield, start, balance } from "./engine.ts";
export const rarity = ["Common", "Rare", "Legendary"],
  phases = ["Tactical", "Mayhem", "Boom Mode"];
// Art, supplemental targeting rules and a legal example for each engine definition.
export const deck = [
  {
    color: "#ff9241",
    art: `<path d="M7 25l19 2L17 5l20 15L55 7l-4 18 17-1-12 16 9 13-21-3-8 17-9-15-21 6 11-19Z"/><circle cx="35" cy="39" r="18" fill="#161332"/><path fill="white" d="M22 33l12 6-7 3zm26 0-12 6 8 3z"/><path d="M40 22Q43 8 52 16T65 7" fill="none" stroke="white"/>`,
    rule: "Target one enemy. Its piece vanishes, but the tile stays playable. A shield breaks instead.",
    t: [17],
  },
  {
    color: "#52eeff",
    art: `<path d="M36 5L62 15v20q-2 19-26 32Q12 54 10 35V15Z"/><path fill="#132856" d="M36 13l18 7v14Q53 47 36 58 19 47 18 34V20Z"/><path fill="white" d="M36 18l4 14 11 3-11 3-4 14-4-14-11-3 11-3Z"/>`,
    rule: "Pick an unguarded ally. Block one hostile ability. Does not stop line explosions or ghost expiry.",
    t: [16],
  },
  {
    color: "#dc97ff",
    art: `<path d="M4 23h18q9 0 16 10l9 9h6V31l16 16-16 17V53h-9L20 34H4Z"/><path fill="white" d="M4 53h18L48 25h5v11l16-17L53 3v11H44L18 42H4Z"/>`,
    rule: "Pick your piece, then any enemy. They trade places with effects intact. An enemy shield cancels the swap and breaks.",
    t: [16, 17],
  },
  {
    color: "#8cceff",
    art: `<g stroke="currentColor" stroke-width="5" fill="none">${[0, 60, 120, 180, 240, 300].map((r) => `<path transform="rotate(${r} 36 36)" d="M36 36V4M26 10l10 10 10-10"/>`).join("")}</g><path fill="white" d="M36 20l13 16-13 16-13-16Z"/>`,
    rule: "Choose empty space and leave one more tile to place on. The lock thaws after your next turn.",
    t: [24],
  },
  {
    color: "#5df2ac",
    art: `<path d="M5 25V6h20v7H12v12zm42-19h20v19h-7V13H47zM5 47h7v13h13v7H5zm55 0h7v20H47v-7h13z"/><path fill="white" d="M30 17h12v13h13v12H42v13H30V42H17V30h13Z"/>`,
    rule: "Build on unused space sharing an edge with a live unfrozen tile. The new tile is playable immediately. Cannot restore rubble or exceed 7×7.",
    t: [9],
  },
  {
    color: "#ff704d",
    art: `<path d="M6 17L39 7 22 31l12 8-18 25L6 55Z M50 9l17 7-5 41-36 9 22-29-12-7Z"/><path fill="white" d="M8 5l6 4-9 4zM57 64l9-2-2 7zM20 43l-8 1 4-7z"/>`,
    rule: "Break a live unfrozen tile AND its contents. Rubble interrupts lines until Repair. Must leave space and an intact lane. Enemy shields break instead.",
    t: [25],
  },
  {
    color: "#ff6296",
    art: `<g transform="rotate(32 36 36)"><path d="M9 10h17v30a10 10 0 0 0 20 0V10h17v30a27 27 0 0 1-54 0Z"/><path fill="white" d="M9 10h17v11H9zm37 0h17v11H46z"/></g><path fill="#fff07e" d="M41 4L24 25h10l-6 15 21-24H38Z"/>`,
    rule: "Choose either piece, then an empty neighbor. Its old tile opens. The piece keeps its effects unless an enemy shield blocks the move and breaks.",
    t: [16, 23],
  },
  {
    color: "#b288ff",
    art: `<path d="M13 18A30 30 0 0 1 64 30l-11 1A19 19 0 0 0 22 24l9 6L5 34 6 9Z M59 54A30 30 0 0 1 8 42l11-1a19 19 0 0 0 31 7l-9-6 26-4-1 25Z"/><path fill="white" d="M36 23l13 13-13 13-13-13Z"/>`,
    rule: "Pick the top left of an intact, thawed 2×2 containing a piece. Confirm to turn contents 90° clockwise. Enemy shields in the square break and stop the spin.",
    t: [16],
  },
  {
    color: "#80ffe3",
    art: `<path d="M10 62V32a26 26 0 0 1 52 0v30l-12-8-13 11-13-11Z"/><path fill="white" d="M16 39V26Q21 10 39 12L27 19Z"/><path fill="#161332" d="M19 29l14 5v8H23zm34 0-14 5v8h10z"/>`,
    rule: "Add your ghost to empty space, leaving room to place. It scores normally, or vanishes after your next turn.",
    t: [24],
  },
  {
    color: "#a7f655",
    art: `<path d="M45 6a20 20 0 0 0-21 27L5 52a10 10 0 0 0 15 14l20-21A21 21 0 0 0 65 18L50 32 34 19Z"/><circle cx="15" cy="57" r="4" fill="#112135"/><path fill="white" d="M11 3h7v8h8v7h-8v8h-7v-8H3v-7h8Z"/>`,
    rule: "Select destroyed rubble only. Restore an empty playable tile, not its former piece. Cannot thaw ice or build outside the board.",
    t: [30],
  },
  {
    color: "#ffe05b",
    art: `<path d="M26 4h19L29 28h10L7 67l9-27H5Z"/><path fill="white" d="M52 6h16L54 29h12L34 68l9-27H31Z"/>`,
    rule: "Requires two empty tiles. Each placement scores separately; a win ends the turn immediately. Timeout fills all remaining placements at random.",
    t: [],
  },
  {
    color: "#ffb22f",
    art: `<circle cx="36" cy="36" r="31"/><circle cx="36" cy="36" r="25" fill="#251737"/>${[0, 120, 240].map((r) => `<path transform="rotate(${r} 36 36)" d="M31 28l-9-14Q36 5 50 14l-9 14Z"/>`).join("")}<circle fill="white" cx="36" cy="36" r="6"/>`,
    rule: "Requires a piece. All unguarded pieces vanish, including yours. Protected pieces stay but lose shields. No points or tile damage.",
    t: [],
  },
];
export function emblem(id: number) {
  return `<svg class="sigil" aria-hidden="true" viewBox="0 0 72 72" fill="currentColor" stroke="#10112a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" style="color:${deck[id].color}">${deck[id].art}</svg>`;
}
export function example(id: number) {
  const g = start(42);
  g.turn = balance.mayhem;
  g.hands[1][0] = id;
  g.b[16] = 1;
  g.b[17] = 2;
  g.b[25] = 2;
  if (id === 9) g.b[30] = broken;
  if (id === 11) g.b[16] += shield;
  const before = g.b.slice();
  const event = act(g, { slot: 0, t: deck[id].t });
  if (!event) throw Error(`Invalid example: ${cards[id][0]}`);
  if (id === 10) {
    act(g, { slot: -1, t: [24] });
    act(g, { slot: -1, t: [31] });
  }
  return { before, after: g.b };
}
