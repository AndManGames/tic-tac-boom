# TIC TAC BOOM — Post-Playtest Polish Pass

The initial one-shot implementation has been manually playtested by the product owner. The overall result is very successful, and the existing game is the foundation for this iteration.

Your task is to execute a complete, autonomous polish pass based on the following feedback. Inspect the existing implementation before making changes.

## 1. Preserve the existing visual identity

The owner explicitly approves the existing:

- Main menu
- Game logo
- Button design
- Neon arcade art direction
- Cyan versus magenta color scheme
- Background design
- Musical direction
- Core gameplay concept
- AI difficulty selection
- Settings and pause menu

Do not redesign these elements unnecessarily.

This is a targeted improvement pass, not a rewrite or a new game.

## 2. Improve card presentation

Special ability cards are a defining feature of TIC TAC BOOM, but currently feel too much like secondary UI buttons.

Make them visually prominent, immediately recognizable and exciting to use.

- Give every card a distinctive visual identity.
- Improve card illustrations, iconography, typography and readability.
- Use ability-specific accent colors where appropriate.
- Improve hover, selection, activation and replacement animations.
- Clearly distinguish available, selected, unavailable and already-used cards.
- Make the card hand immediately noticeable to new players.
- Ensure all cards remain readable on desktop and mobile browsers.
- Avoid excessive visual clutter.

Preserve the existing card mechanics unless a genuine implementation defect is discovered.

## 3. Make the turn structure unmistakable

Players must immediately understand that each turn consists of:

1. Optionally playing one special ability card.
2. Placing one game piece.

Introduce a compact, visually integrated turn progression indicator.

Suggested terminology:

- STEP 01 — PLAY A CARD (OPTIONAL)
- STEP 02 — PLACE YOUR PIECE

Selecting a board tile directly must remain a fast way to skip the optional card action.

Clearly communicate card targeting, cancellation, successful activation and the remaining placement action.

Do not introduce unnecessary confirmation dialogs or additional mandatory clicks.

## 4. Improve tutorial and rule communication

The current tutorial does not sufficiently communicate that completing a line awards one point rather than immediately ending the match.

The revised tutorial must explicitly demonstrate:

- Three matching pieces in a row award one point.
- Scoring pieces explode and disappear.
- The match continues after scoring.
- The first player to reach three points wins.
- One optional card can be played in addition to the mandatory placement.
- A replacement card is drawn after playing a card.
- The board evolves throughout the match.
- Turn timers and BOOM MODE affect the pace.

Start the tutorial at 0:0 and demonstrate at least one scoring event after which gameplay visibly continues.

Keep the tutorial short, interactive and skippable.

Use the following memorable rule communication where appropriate:

**THREE IN A ROW. ONE POINT. THREE POINTS TO WIN.**

## 5. Add a complete card collection

Add a new main menu entry called CARD COLLECTION or CARD CODEX.

It must provide a complete overview of every implemented special ability.

For each card, show:

- Name
- Illustration
- Rarity, if applicable
- Concise effect description
- Valid targets
- Relevant restrictions
- A clear explanation of the resulting board state

Where practical, include a small animated demonstration or interactive preview.

Pay particular attention to differentiating similar abilities, such as BOOM and EARTHQUAKE.

The collection must derive its information from the actual implemented card definitions wherever possible. Do not introduce contradictory descriptions or document nonexistent abilities.

## 6. Dramatically improve game feel and visual effects

This is the highest-priority creative improvement.

The current effects are too restrained for the intended explosive arcade experience.

TIC TAC BOOM must feel energetic, satisfying, surprising and entertaining to watch.

Create distinctive, polished effects for every implemented ability and important gameplay event.

Examples:

- BOOM: explosive burst, shockwave, fragments and impact.
- EARTHQUAKE: cracking, breaking and destruction of the affected tile.
- MAGNET: magnetic field visualization and satisfying piece movement.
- SWAP: clearly readable crossed movement trails.
- SHIELD: energy barrier and protective impact feedback.
- FREEZE: frost, ice crystals and freezing feedback.
- EXPAND: energetic materialization of new board tiles.
- Scoring: dramatic line highlight followed by a satisfying explosion and score increment.
- BOOM MODE: unmistakable arena transformation and escalation.
- Victory: memorable arcade finale.

Use appropriate combinations of particles, anticipation, impact frames, glow, trails, easing, controlled screen shake and short-lived visual accents.

Every effect must communicate what happened mechanically.

Prioritize readable, short and impactful effects over long animations.

Do not consume the player's decision time with blocking animations.

Avoid excessive flashing and preserve reduced-motion and screen-shake settings.

## 7. Upgrade sound design

The existing musical direction is approved, but the sound effects are too simple and lack impact.

Create a richer and more distinctive sonic identity.

Every special ability should have a recognizable sound signature.

Use layered sound design where appropriate, including:

- Anticipation
- Impact
- Bass
- Texture
- Short tonal accents
- Decay

Improve scoring, blocking, combos, countdowns, phase transitions, victory and defeat feedback.

Ensure sounds complement the existing soundtrack.

Avoid clipping, excessive loudness and repetitive audio fatigue.

Keep the existing audio controls functional.

Use original, procedurally generated or appropriately licensed assets.

## 8. Fix music lifecycle

The owner observed that music only started after entering How to Play and stopped during the local multiplayer handover screen.

Browser autoplay restrictions must be respected.

- Attempt to initialize audio appropriately on startup.
- If autoplay is blocked, unlock audio on the first permitted user interaction.
- Do not require entering a specific submenu to activate music.
- Maintain continuous music across normal menu transitions.
- Maintain music during local multiplayer handover screens.
- Avoid unintended restarts, silence or duplicate music instances.
- Respect mute, volume and explicit pause behavior.

## 9. Improve match readability and presentation

Make the current score, active player, victory target and match phase immediately understandable.

Clearly communicate:

- First to three points
- Match point
- Current turn
- Remaining turn time
- Tactical phase
- Mayhem phase
- BOOM MODE
- Significant card activations
- Important board changes

Improve announcer presentation without making every minor action feel equally dramatic.

Avoid overlays obscuring critical board information while the player is making decisions.

Use available desktop screen space effectively while preserving the approved visual identity and responsive mobile layout.

## 10. Improve local multiplayer flow

The current mandatory pass-the-device interaction interrupts the arcade pacing.

Introduce two local multiplayer variants:

**Shared Screen — default**

- Designed for two players sitting at the same computer.
- Both players' card hands may be visible.
- Clearly distinguish the active player.
- No mandatory handover confirmation.
- Fast and uninterrupted turn transitions.

**Secret Hands**

- Preserve the existing pass-the-device concept.
- Hide private cards during handover.
- Start the turn timer only after revealing the hand.
- Maintain uninterrupted background music.

Keep secret opponent cards in AI matches.

Do not implement online multiplayer, accounts, servers or backend infrastructure during this iteration.

## 11. Validate gameplay and accessibility

Review the existing game logic and verify that the polish changes do not introduce regressions.

Test:

- All implemented cards
- All AI difficulties
- Scoring and piece removal
- Match completion
- Board expansion and destruction
- Card replacement
- Card cancellation
- Timeout behavior
- BOOM MODE
- Both local multiplayer variants
- Tutorial
- Card collection
- Pause and resume
- Audio lifecycle
- Reduced motion
- High contrast
- Desktop and mobile browser layouts

Specifically investigate edge cases involving simultaneous scoring, overlapping lines, unavailable targets, destroyed tiles and exhausted turn timers.

Preserve the existing intended rules unless correcting a demonstrable defect.

## 12. Autonomous execution and completion

Execute this iteration autonomously from inspection through implementation, testing and final validation.

Do not stop after producing a plan.

Do not ask for routine design approvals.

Make reasonable implementation decisions consistent with the approved art direction and product goals.

Keep the project lightweight, browser-based and easy to deploy.

Run the existing automated tests and add focused regression coverage for new functionality.

Perform real browser-based validation where available.

Finish with:

- A concise implementation summary
- Test and validation results
- Any remaining limitations
- Instructions for launching the updated game

The desired outcome is not a larger game. It is the same game, substantially more polished, understandable, explosive, satisfying and replayable.

**Make TIC TAC BOOM feel like an arcade game that people immediately want to play again.**