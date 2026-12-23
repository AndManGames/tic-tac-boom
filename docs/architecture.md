# How one move works

1. `main.ts` asks `targets` which cells to highlight. The UI collects an ordered move, not a partially applied effect. A placement has slot `-1`; a card uses its index **in the hand**, not its roster ID.
2. `engine.ts` validates the complete move in `act`. An illegal move returns `undefined` without consuming a card, advancing the seed or changing the board. A legal card passes through shield resolution, applies its effect and draws a replacement.
3. The engine snapshots the board, resolves both sides' lines, checks the win and advances the turn only after the final placement. The returned event lets `main.ts` replay the outcome. `impact.ts` paints effects; `audio.ts` synthesizes sound. Animation callbacks must not decide rules.
4. `ai.ts` receives a copy from `view`, never the opponent's hand or draw seed. It enumerates the same targets and evaluates effects on copies. `sim.ts` supplies a separate seeded choice stream for repeatability. Do not let a card depend on browser state, private hands, animation timing or `Math.random()`.

## Where changes belong

| Concern | Files | Check |
| --- | --- | --- |
| Coordinates, pieces, thresholds | `board.ts` | `tests.ts`, expansion and expiration cases |
| Turns, draw RNG, scoring, recovery | `engine.ts` | rules tests and simulation |
| Targeting, effect, example, artwork | `cards/` and `deck.ts` | [card guide](adding-a-card.md) |
| Menu, handoff, targeting, decision clock | `main.ts`, `codex.ts`, `style.css`, `polish.css` | `browser.js` |
| Sound, music and impact playback | `audio.ts`, `impact.ts`, `art.ts` | `music-check.js`, play and listen |

The board always has 49 positions, indexed row-major on a 7×7 grid. The center is 24, including when only 3×3 is visible. `0` is playable, `voidTile` is unbuilt, `broken` is rubble and values below `-3` represent temporary ice. Positive values pack owner, shield and ghost lifetime. Use `owner` and named constants rather than treating every positive number as a player ID.

## Reproducible solo challenges

`challenge.ts` uses a versioned fragment, so a static host needs no rewrites. `#v1/friend/1/2/01234567/18` specifies difficulty 1 (Normal), starter 2 (O), an eight-digit hex seed and an optional win target of 18 total turns. `#v1/daily/2026-12-22/15` derives the seed from a UTC day; X always starts against Normal. Invalid links show a recovery screen. Opening a link never starts the timer before the player chooses Play.

A run has separate deterministic streams for AI choices and the engine's draws/timeouts. Only the original setup, not the mutable engine seed, is shared. Particles, animation and audio must not consume those streams. The win target never affects decisions. Bump the link version and update the browser fixture whenever draw order, AI, rules or timeout behavior changes. Do not silently reinterpret old links. Timing itself is not recorded: a different timeout is a different move.

`share.ts` sends only an explicit user action to Web Share or clipboard and offers manual copying on failure. Incoming query strings and fragments are not forwarded. A challenge seed makes the initial hands reproducible; it is not secret. Local hotseat scores never include a seed. One daily best per ruleset lives in browser storage, with no identity, match history or verification service.

## What the checks prove

`npm run check` stops at the first failing step: Prettier, Node tests, strict TypeScript and production build, seeded report comparison, then production Chromium flows and music scheduling. CI runs on Linux; local results alone do not verify GitHub settings. Mobile-sized Chromium is not a real phone. Oscillator activity is not a listening test. A matching report does not prove perfect balance; see [validation](../VALIDATION.md) and [playtesting](playtest.md).
