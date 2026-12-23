# Add a card without editing the engine

Start with a [card proposal](../.github/ISSUE_TEMPLATE/card.yml). Explain what the other player can do about it. The example below is a local exercise, not a new official card.

## 1. Create a draft

```sh
npm run create:card -- quick-thaw
npm test
```

This creates `cards/quick-thaw/card.ts` and `card.test.ts` without changing the roster. The sample thaws a frozen tile. Replace the sample's name, effect, original SVG, text and test together. Re-running the command refuses to overwrite an existing folder.

## 2. Try it in the game

In `cards/index.ts`, add an import and append the card to the existing list. For the sample:

```ts
import quickThaw from "./quick-thaw/card.ts";
// Keep the existing Card and standard imports.
export const cards: readonly Card[] = [...standard, quickThaw];
```

Start `npm run dev`, open **Card Codex → Quick Thaw → Try card**, then reset. Make sure the intended change is visible. Registration also enables draws and AI use. Never insert into the original twelve: their order controls seeded draws and special audiovisual cues. New cards get default audio and impact feedback.

## 3. Understand the contract

Read `cards/card.ts` and find an example in `cards/standard.ts` (Boom for one target, Magnet for two, Double Strike for none).

- Use a unique `name`, positive integer `weight` and a short `summary`. Rarity 0/1/2 is Common/Rare/Legendary. Phase 0/1/2 is Tactical/Mayhem/Boom. Rarity is a label, not a draw probability. `drawable` can further limit draws, not plays of cards already held.
- `targets` returns all legal moves in deterministic order without mutation. `[]` means unavailable, `[[]]` means press **Use**, `[[24]]` means pick cell 24, `[[16, 23]]` means pick 16 then 23. Use one arity per card and supply `steps` for pairs. Keep space for the required placement.
- `hostileArea` returns distinct cells whose enemy shields should cancel the entire effect. The engine consumes those shields first. `apply` changes the board or remaining placements only. Leave scoring, drawing and turn transitions to `act`.
- The example starts with X at 16, O at 17 and 25. `setupExample` can adjust it. Choose a legal `t` within the displayed center (16–18, 23–25, 30–32). Use `examplePlacements` if needed to demonstrate the effect. Use static, original SVG fragments in a 72×72 view box. Card strings and artwork are rendered as trusted markup: no scripts, handlers, user input or external references.

## 4. Prove the change

Add a targeted test for the intended effect and a failure case (illegal target, shield, last tile or a scoring interaction). `npm test` also exercises every registered demo and checks AI moves on its example position. Update [the rules](../RULES.md).

Run `npm run balance:check`. Registering a new card changes the report. Investigate it before following the [intentional update process](../CONTRIBUTING.md#balance-is-part-of-review). Run `npm run check` and include desktop and phone screenshots. New targeting shapes or persistent state need a separate design discussion.
