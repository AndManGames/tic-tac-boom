# TICK TACK BOOM — Autonomous One-Shot Game Development

## 1. Mission

Act as an autonomous senior game developer, game designer, gameplay programmer, UI/UX designer, technical artist, sound designer, and QA engineer.

Your mission is to independently design, implement, test, balance, and polish a complete browser-based arcade strategy game called **TICK TACK BOOM**.

Tagline:

**Place. Play. Destroy. Repeat.**

This is a one-shot development assignment.

The expected outcome is not a prototype, proof of concept, technical demonstration, design document, or partially implemented MVP.

The expected outcome is a small but complete, polished, immediately playable game that feels like an intentionally designed commercial indie arcade title.

Work autonomously from the initial project setup through final validation. Do not stop after planning, scaffolding, implementing the core mechanics, or reaching the first playable state.

Do not request intermediate approvals for ordinary design or implementation decisions. Resolve ambiguities pragmatically, prioritize the intended player experience, and continue until the acceptance criteria are satisfied or a genuine blocker prevents further progress.

---

## 2. Product vision

TICK TACK BOOM is an explosive competitive arcade strategy game inspired by Tic-Tac-Toe.

It combines:

- Instantly understandable placement mechanics.
- Tactical card-based abilities.
- A dynamically expanding and destructible board.
- Short, intense matches.
- Hidden information.
- Strategic decisions.
- Spectacular audiovisual feedback.
- Unexpected but fair comeback opportunities.
- Escalating match intensity.

The central design philosophy is:

**Easy to learn. Hard to master. Fun to watch.**

A player should understand the basic objective within seconds, enjoy their first match, and discover additional tactical depth through repeated play.

The game should generate memorable moments that are enjoyable to experience, watch, stream, and share.

It must not become a purely random party game. Beneath the spectacle, the rules must remain consistent, understandable, fair, and strategically meaningful.

---

## 3. Product scope

### Required

- Complete browser-based game.
- Single-player mode against computer opponents.
- Three meaningful AI difficulty levels.
- Local two-player hotseat multiplayer.
- Complete match lifecycle.
- Dynamic board mechanics.
- Tactical ability cards.
- Hidden opponent hands.
- Scoring and combo mechanics.
- Escalating match phases.
- Professional arcade-style interface.
- High-quality visual effects.
- Sound effects.
- Dynamic background music.
- Arcade announcer feedback.
- Interactive onboarding.
- Settings.
- Responsive desktop and mobile layouts.
- Automated gameplay tests.
- Automated match simulations.
- Production-ready static build.
- Clear documentation.

### Explicitly out of scope

- Backend infrastructure.
- Dedicated servers.
- Authentication.
- User accounts.
- Databases.
- Online matchmaking.
- Ranked online multiplayer.
- Monetization.
- Advertising.
- In-app purchases.
- External AI services.
- Paid assets.
- External runtime API dependencies.

Do not expand the project into a large-scale live-service architecture.

Online multiplayer is not required. Do not compromise the quality or completion of the core game to implement networking.

---

## 4. Technical direction

Preferred technology stack:

- TypeScript.
- Phaser 3.
- Vite.
- Web Audio API.
- LocalStorage.
- Static browser hosting.
- GitHub Pages compatibility.

You may adjust individual technical choices if a clearly superior, simpler, or more reliable alternative exists.

Keep the implementation lightweight, maintainable, and suitable for a small standalone game.

The production build must be deployable to a static hosting provider without backend infrastructure.

The game must not require external network requests during normal gameplay.

Prefer procedural graphics, generated textures, vector-like rendering, particles, synthesized audio, and locally bundled assets.

Use only appropriately licensed dependencies and assets. Do not use copyrighted third-party game assets, music, or voice recordings without permission.

### Workspace safety

Inspect the current working directory before making changes.

Create the game in a dedicated project directory or use the existing directory if it is clearly intended for TICK TACK BOOM.

Do not overwrite unrelated projects, modify unrelated repositories, delete unrelated files, or change global system configuration.

Do not create paid infrastructure or deploy anything publicly without explicit authorization.

---

## 5. Core gameplay rules

### 5.1 Players

Two competing players:

- Player X.
- Player O.

Use highly distinguishable visual identities:

- Player X: electric cyan.
- Player O: vibrant magenta.

Do not rely exclusively on color. The X and O shapes must remain clearly distinguishable.

Players alternate turns.

### 5.2 Victory condition

A player scores one point by creating a horizontal, vertical, or diagonal line of three consecutive own pieces.

The first player to reach three points wins.

A single move may create multiple scoring lines.

Each distinct qualifying line scores one point.

A move that creates two scoring lines simultaneously should produce a spectacular combo event.

For longer uninterrupted lines, use a consistent rule that prevents overlapping three-piece windows from artificially multiplying the score. A maximal straight line of at least three pieces counts as one scoring line.

Crossing lines in different directions may score independently.

### 5.3 Scoring explosions

When a scoring line is created:

1. Highlight all qualifying lines.
2. Award the corresponding points.
3. Trigger satisfying audiovisual scoring feedback.
4. Explode and remove all pieces participating in the scoring lines.
5. Preserve the underlying board tiles.
6. Continue the match unless the victory condition has been reached.

A piece participating in multiple scoring lines is removed only once.

Scoring explosions must not destroy board tiles unless a separate card effect explicitly does so.

Scoring explosions are a fundamental part of the game identity.

### 5.4 Turn structure

During each turn, the active player may:

1. Optionally play one ability card.
2. Place one own piece on a valid empty tile.

Playing a card is optional.

Placing a piece is mandatory whenever a valid placement exists.

The card must be played before the normal placement action.

Only one ability card may be played per turn, unless an explicitly defined card rule states otherwise.

The normal placement completes the turn.

Resolve card effects immediately and evaluate any scoring lines created by those effects before continuing to the normal placement.

If a card effect ends the match, no further placement is required.

Evaluate scoring again after the normal placement.

Never allow already resolved scoring lines to score again.

### 5.5 Turn timer

Normal turn duration:

- 10 seconds.

BOOM MODE turn duration:

- 5 seconds.

When the timer expires, automatically place the active player's piece on a randomly selected valid empty tile.

Do not automatically play an ability card on timeout.

If a card has already been played, preserve its resolved effect and automatically complete the placement.

If no valid placement exists, resolve the situation through a deterministic recovery rule.

Invalid actions must never freeze the game, consume a card unintentionally, or corrupt the turn state.

Animations must not unfairly consume decision time.

The timer must pause during mandatory gameplay resolution animations and must behave consistently when the browser loses focus.

---

## 6. Dynamic board

The board is not static.

It evolves throughout the match.

### Phase 1 — TACTICAL

- Initial board: 3 × 3.
- Turn timer: 10 seconds.
- Focus on placement, positioning, and basic tactical abilities.
- Relatively restrained audiovisual intensity.

### Phase 2 — MAYHEM

- Expand the board toward 5 × 5.
- Turn timer: 10 seconds.
- Introduce stronger abilities and more board manipulation.
- Increase audiovisual intensity.

### Phase 3 — BOOM MODE

- Expand the board toward 7 × 7.
- Turn timer: 5 seconds.
- Enable the most powerful abilities.
- Increase the pace, spectacle, music intensity, and announcer feedback.

The maximum board footprint is 7 × 7.

### Expansion rules

Automatic board expansion is driven primarily by completed turn counts rather than score.

Choose and validate appropriate phase thresholds through automated match simulations and practical testing.

The match should not artificially prolong itself merely to reach every phase.

Early tactical victories are allowed.

During automatic expansion:

- Preserve existing pieces.
- Preserve relevant tile states.
- Preserve existing coordinate relationships.
- Add new tiles around the existing board.
- Use an impressive but concise expansion animation.

Represent board coordinates in a way that avoids relocating existing gameplay entities when the board expands.

### Tile manipulation

The board must support:

- Active tiles.
- Destroyed tiles.
- Temporarily blocked tiles.
- Newly created tiles.
- Restored tiles.

Destroyed or inactive tiles interrupt scoring lines.

Blocked tiles cannot receive new pieces while blocked.

Clearly distinguish every tile state visually.

Ability cards may manipulate the board within the maximum footprint.

The board must remain playable.

Implement safeguards against:

- Completely unusable boards.
- Infinite blocked states.
- Impossible scoring configurations.
- Permanent stalemates.
- Invalid coordinates.
- Unrecoverable board states.

Use deterministic recovery behavior when necessary.

---

## 7. Ability card system

### 7.1 General rules

Each player starts with a hand of three randomly drawn ability cards.

Opponent cards are hidden.

After successfully playing a card, immediately draw a replacement card.

The normal hand size remains three.

Both players draw from the same phase-appropriate card distribution.

Card draws must be fair and reproducible through seeded randomness for automated testing.

Players must understand:

- What a card does.
- Which targets are valid.
- Why a card cannot currently be played.
- What will happen when a target is selected.

Invalid card targeting must not consume the card.

Allow cancellation before committing a targeted ability.

Provide clear target highlighting and concise card descriptions.

### 7.2 Card rarity

Use a lightweight rarity system:

- Common.
- Rare.
- Legendary.

Rarity affects draw probability and audiovisual presentation.

Legendary cards should be exciting, but must not guarantee victory without meaningful counterplay or tactical preparation.

More powerful cards should become available as the match escalates.

Avoid introducing currencies, mana systems, deck-building menus, or unnecessary progression systems.

### 7.3 Required card roster

Implement the following twelve abilities.

You may refine targeting restrictions, durations, probabilities, and other balancing parameters, but preserve their fundamental identities.

#### BOOM

Destroy one eligible enemy piece.

The underlying tile remains intact.

Provide a satisfying localized explosion.

#### SHIELD

Protect one own piece from the next eligible hostile card effect.

The shield is consumed when it successfully prevents an effect.

Shields do not prevent normal scoring explosions.

Make shielded pieces visually recognizable.

#### SWAP

Exchange the positions of two eligible pieces.

Define clear targeting restrictions.

Evaluate resulting scoring lines for both players.

#### FREEZE

Temporarily block an eligible empty tile.

The tile automatically becomes available again after a clearly defined number of turns.

Display the remaining freeze duration.

#### EXPAND

Create a new eligible tile adjacent to the existing board.

Respect the maximum board footprint.

Allow tactical board growth outside automatic expansion events.

#### EARTHQUAKE

Destroy an eligible board tile and its occupying piece, if applicable.

The tile becomes unavailable until restored.

Respect board playability safeguards and shield rules.

#### MAGNET

Move an eligible piece to a valid nearby empty tile.

Clearly communicate the permitted movement range.

Evaluate resulting scoring lines.

#### ROTATE

Rotate an eligible 2 × 2 board region by 90 degrees.

Use an intuitive targeting preview.

Move the affected pieces consistently.

Do not allow invalid board configurations.

Evaluate scoring lines for both players.

#### GHOST

Create a temporary own piece.

The ghost piece participates in scoring but disappears automatically after a clearly defined duration if it has not already been removed.

Visually distinguish ghost pieces from permanent pieces.

#### REPAIR

Restore an eligible destroyed tile.

The restored tile becomes available for normal placement.

#### DOUBLE STRIKE

Allow the active player to place two own pieces instead of one during the current turn.

Treat this as a powerful, limited-availability ability.

Define scoring resolution and timeout behavior consistently for both placements.

#### NUKE

Trigger a spectacular board-wide explosion that removes unprotected pieces.

Preserve underlying board tiles.

Make this a rare late-game ability.

It must not directly award points.

Ensure that its availability and frequency support exciting comeback opportunities without making tactical play meaningless.

### 7.4 Card interaction rules

Define and implement a consistent interaction model for:

- Shields.
- Ghost pieces.
- Frozen tiles.
- Destroyed tiles.
- Movement.
- Rotation.
- Swapping.
- Scoring explosions.
- Simultaneous scoring.
- Card-triggered scoring.
- Automatic board expansion.
- Timer expiration.
- Match termination.

Do not rely on undefined behavior.

If an ability creates scoring lines for both players, resolve them from the same resulting board snapshot before removing any scoring pieces.

Award both players their earned points.

If both players reach the victory threshold simultaneously, the higher resulting score wins. If the scores are equal, enter a clearly communicated sudden-death state in which the next unequal scoring resolution determines the winner.

Implement these rules consistently in the gameplay engine, UI, AI, and automated tests.

---

## 8. Game balance

The game must combine strategic agency with controlled unpredictability.

Randomness should create interesting decisions rather than replace them.

Prioritize:

- Meaningful card selection.
- Offensive and defensive opportunities.
- Counterplay.
- Comeback potential.
- Short matches.
- Clear cause and effect.
- Fair access to powerful abilities.
- Avoidance of dominant strategies.
- Avoidance of excessive board resets.
- Avoidance of repetitive or frustrating card draws.

A powerful card should feel exciting when drawn, but should not automatically decide the match.

### Target match duration

Typical match duration:

**Approximately 1–3 minutes.**

This is a design target, not a requirement to artificially delay or terminate otherwise valid matches.

Implement an explicit late-game anti-stalemate mechanism for unusually long matches.

Any anti-stalemate rule must be understandable, fair to both players, and consistent with the overall game design.

Use automated match simulations to investigate:

- Match duration distribution.
- Turn count distribution.
- First-player advantage.
- Win rates.
- Card usage frequency.
- Card availability.
- Scoring frequency.
- Phase distribution.
- Stalemate frequency.
- Unusually long matches.
- Invalid gameplay states.

Adjust balancing parameters based on the results.

Keep balancing parameters centralized and easy to modify.

Do not claim that simulated balance proves that the game is enjoyable for human players.

---

## 9. Computer opponents

Implement three distinct AI difficulty levels.

### EASY

Designed for new players.

Characteristics:

- Understands legal moves.
- Occasionally misses tactical opportunities.
- Uses simple card strategies.
- Makes understandable mistakes.
- Provides an accessible learning experience.

### NORMAL

Designed for regular players.

Characteristics:

- Recognizes immediate scoring opportunities.
- Blocks obvious enemy scoring opportunities.
- Uses cards tactically.
- Evaluates threats.
- Makes reasonable positional decisions.

### HARD

Designed for experienced players.

Characteristics:

- Evaluates card and placement combinations.
- Considers multiple tactical continuations.
- Anticipates enemy threats.
- Recognizes combo opportunities.
- Uses defensive and offensive abilities intelligently.
- Adapts to the current score and match phase.

The AI must obey exactly the same gameplay rules as human players.

The AI must not access the opponent's hidden hand or future random draws.

Do not implement difficulty through hidden advantages, manipulated randomness, extra cards, or unfair rule exceptions.

Use an appropriate combination of heuristic evaluation, candidate generation, bounded search, or other lightweight decision-making techniques.

AI decisions must remain responsive on ordinary desktop and mobile devices.

Use short, natural-looking decision delays where appropriate, without making matches unnecessarily slow.

---

## 10. Local multiplayer

Implement local two-player hotseat multiplayer on the same device.

Both players must follow the same rules as in single-player mode.

Preserve hidden hands through a concise turn handoff mechanism.

When switching players:

- Hide the previous player's hand.
- Clearly indicate the next player.
- Allow the next player to reveal their own hand.
- Start the turn timer only after the handoff is complete.

Avoid unnecessary friction.

Acknowledge that local multiplayer cannot enforce secrecy if both players deliberately watch the screen during each other's turns.

Online multiplayer is explicitly not required.

---

## 11. Art direction

### Visual identity

**Premium Neon Arcade**

The game should feel like a modern competitive arcade experience, not a generic web application.

Use:

- Deep midnight blue and charcoal backgrounds.
- Electric cyan for Player X.
- Vibrant magenta for Player O.
- Amber and orange for explosive events.
- Purple accents for rare abilities.
- Gold accents for legendary abilities.
- Clean, bold typography.
- Strong visual hierarchy.
- Restrained but effective glow.
- Crisp geometry.
- Dynamic lighting.
- High-quality particles.
- Smooth transitions.
- Responsive interaction feedback.

Avoid:

- Generic Bootstrap-style interfaces.
- Default-looking buttons.
- Excessive gradients.
- Uncontrolled neon clutter.
- Unreadable text.
- Cheap-looking clip art.
- Placeholder graphics.
- Excessive visual noise during tactical decisions.
- Unnecessary menus and navigation.

The board, score, timer, and available abilities must remain immediately readable.

The game must be recognizable from a screenshot.

### Game logo

Create a distinctive typographic TICK TACK BOOM logo using locally available fonts or appropriately licensed bundled fonts.

The logo should communicate:

- Competition.
- Speed.
- Energy.
- Explosive impact.

Do not depend on external image generation services.

---

## 12. Game feel and audiovisual polish

Game feel is a primary product requirement.

Do not treat audiovisual feedback as an optional final enhancement.

Every meaningful player interaction should have appropriate feedback.

### Piece placement

- Immediate visual response.
- Satisfying placement animation.
- Subtle impact particles.
- Distinct placement sound.
- Clear player identity.

### Card interactions

- Responsive hover and touch feedback.
- Smooth card selection.
- Clear targeting mode.
- Distinct rarity presentation.
- Card activation animation.
- Satisfying card replacement animation.
- Clear cancellation behavior.

### Explosions

- Directional particles.
- Brief impact flashes.
- Shockwaves.
- Restrained screen shake.
- Debris-like effects.
- Distinct explosion sizes.
- Strong visual differentiation between ordinary destruction and scoring events.

### Scoring

Scoring must be one of the most satisfying moments in the game.

Use:

- Animated scoring-line highlights.
- Short anticipation.
- Explosive piece removal.
- Score animation.
- Announcer feedback.
- Appropriate sound layering.
- Combo-specific presentation.

Avoid long unskippable sequences that interrupt the flow of play.

### Board expansion

Board expansion should feel like an escalation event.

Use:

- Animated tile construction.
- Expanding energy waves.
- Camera or layout adjustment.
- Phase announcement.
- Audio transition.
- Increased environmental intensity.

### BOOM MODE

BOOM MODE should feel distinctly different.

Increase:

- Music intensity.
- Environmental energy.
- Timer urgency.
- Announcer intensity.
- Legendary card presentation.
- Visual emphasis on decisive moments.

Do not reduce board readability.

### Match victory

Create a memorable victory presentation.

Include:

- Winning player identity.
- Final score.
- Concise match statistics.
- Strong audiovisual climax.
- Immediate rematch option.
- Return-to-menu option.

The victory presentation should feel rewarding without becoming unnecessarily long.

---

## 13. Arcade announcer

Implement a recognizable arcade announcer system.

Use context-sensitive announcements such as:

- FIRST BLOOD!
- TRIPLE STRIKE!
- COMBO BOOM!
- DENIED!
- COUNTERPLAY!
- COMEBACK!
- MATCH POINT!
- MAYHEM!
- IT'S BOOM TIME!
- SUDDEN DEATH!
- TOTAL DOMINATION!
- VICTORY!

Announcements must be tied to actual gameplay events.

Do not display misleading or contradictory announcements.

Prioritize the most important event when multiple events occur simultaneously.

Avoid repetitive announcer spam.

Use animated typography, synthesized audio cues, and optional locally available speech synthesis where appropriate.

Browser speech synthesis availability and voice quality may vary. The game must provide a complete announcer experience even when speech synthesis is unavailable.

Do not require external voice-generation services.

---

## 14. Audio and music

Implement a coherent arcade audio identity.

Prefer procedural or synthesized audio through the Web Audio API where practical.

Required sound families:

- UI interaction.
- Piece placement.
- Card selection.
- Card activation.
- Card draw.
- Shield activation.
- Shield destruction.
- Freeze.
- Movement.
- Rotation.
- Explosion.
- Scoring.
- Combo scoring.
- Timer warning.
- Board expansion.
- Phase transition.
- Victory.
- Defeat.

Implement original, lightweight background music or procedural musical patterns.

Music should evolve with the match phases.

Audio must not become excessively loud, repetitive, harsh, or fatiguing.

Provide independent settings for:

- Master volume.
- Music volume.
- Sound effects volume.
- Announcer volume or announcer enablement.

Respect browser audio autoplay restrictions.

Initialize audio following an appropriate user interaction.

---

## 15. User experience and screens

### Main menu

Create a polished, immediately understandable main menu.

Include:

- Game logo.
- Play versus AI.
- Local multiplayer.
- How to play.
- Settings.

Keep navigation minimal.

### Difficulty selection

Allow the player to choose:

- Easy.
- Normal.
- Hard.

Provide concise descriptions.

### Gameplay screen

Prioritize:

1. Board.
2. Score.
3. Active player.
4. Turn timer.
5. Ability cards.
6. Current match phase.

Show the opponent's card count without revealing card identities.

Display contextual targeting information when selecting an ability.

Use clear indicators for:

- Selected card.
- Valid targets.
- Invalid targets.
- Shielded pieces.
- Ghost pieces.
- Frozen tiles.
- Destroyed tiles.
- Remaining effect durations.
- Match point.
- Sudden death.

The board must remain the visual centerpiece.

### Tutorial

Implement a short interactive tutorial.

Teach through actions rather than long text screens.

Cover:

- Placing a piece.
- Creating a scoring line.
- Scoring explosions.
- Playing an ability card.
- Turn timing.
- Match victory.

The tutorial should be skippable and replayable.

### Match results

Display:

- Winner.
- Final score.
- Match duration.
- Total turns.
- Cards played.
- Scoring lines.
- Combo events.

Provide immediate rematch functionality.

### Settings

Include:

- Audio controls.
- Screen shake enablement.
- Reduced-motion mode.
- Announcer enablement.
- Relevant accessibility options.

Persist settings locally.

Do not require registration or accounts.

---

## 16. Responsive design and accessibility

The game must work on:

- Desktop browsers.
- Laptop browsers.
- Mobile browsers.
- Touchscreens.
- Mouse-based devices.

Support both portrait and landscape layouts where practical.

Prioritize a comfortable experience on mobile portrait and desktop landscape.

Ensure:

- Appropriate touch target sizes.
- No accidental page scrolling during gameplay.
- No clipped critical UI.
- Readable card descriptions.
- Correct board scaling.
- Usable layouts at small viewport sizes.
- Clear visual focus.
- Sufficient contrast.
- Shape-based player differentiation.
- Reduced-motion support.

Avoid rapid strobing or unnecessarily intense full-screen flashing.

Reduced-motion mode must preserve all gameplay information.

Handle browser resizing and orientation changes gracefully.

---

## 17. Architecture and implementation quality

Use a pragmatic architecture appropriate for the project size.

Separate:

- Deterministic gameplay state.
- Gameplay rules.
- Card definitions.
- Card effect resolution.
- Scoring.
- Turn management.
- Board expansion.
- AI decision-making.
- Rendering.
- Input handling.
- Audio.
- UI.
- Settings persistence.

The gameplay engine must be testable without running the full graphical application.

Use seeded random number generation for reproducible simulations.

Avoid duplicating gameplay rules across the UI and AI.

Use explicit state transitions.

Prevent race conditions involving:

- Rapid user input.
- Double clicks.
- Touch interactions.
- Timer expiration.
- Animation completion.
- AI decisions.
- Match termination.
- Restarting matches.
- Returning to the main menu.

Ensure that animations visualize resolved gameplay state rather than becoming an unreliable source of gameplay truth.

Avoid unnecessary architectural abstractions, microservices, enterprise patterns, and premature optimization.

Keep the project understandable for a solo developer.

---

## 18. Testing and automated validation

Implement meaningful automated tests.

### Core gameplay tests

Cover at minimum:

- Legal placement.
- Illegal placement.
- Turn switching.
- Turn timeout.
- Horizontal scoring.
- Vertical scoring.
- Diagonal scoring.
- Multiple simultaneous scoring lines.
- Longer scoring lines.
- Scoring explosions.
- Victory conditions.
- Simultaneous scoring by both players.
- Sudden death.
- Board expansion.
- Preservation of existing pieces during expansion.
- Destroyed tile behavior.
- Frozen tile expiration.
- Ghost piece expiration.
- Shield interactions.
- Every ability card.
- Invalid card targeting.
- Card replacement.
- Hidden hand restrictions.
- Full-board recovery.
- Stalemate prevention.
- Match restart.
- Deterministic seeded randomness.

### AI tests

Verify:

- All AI actions are legal.
- AI cannot access hidden opponent information.
- AI recognizes immediate scoring opportunities at appropriate difficulty levels.
- AI recognizes obvious threats at appropriate difficulty levels.
- AI can use every supported ability.
- AI does not enter invalid or infinite decision loops.
- AI decisions complete within practical performance limits.

### Automated simulations

Run a substantial number of seeded AI-versus-AI matches.

Target at least 1,000 completed matches across representative difficulty combinations and starting-player configurations, increasing the sample size where practical.

Collect:

- Completed matches.
- Invalid states.
- Stalemates.
- Average and median turn counts.
- Estimated match durations.
- First-player win rate.
- Difficulty-dependent win rates.
- Phase distribution.
- Card usage.
- Scoring distribution.
- Long-match outliers.

Clearly distinguish simulated match duration estimates from measured interactive match duration.

Investigate meaningful anomalies.

Adjust balancing parameters where appropriate and repeat simulations.

### Browser validation

Use available browser automation tools, preferably Playwright or an equivalent solution.

Validate:

- Main menu.
- Difficulty selection.
- Tutorial.
- Starting a match.
- Human placement.
- AI turns.
- Ability selection and targeting.
- Scoring.
- Board expansion.
- BOOM MODE.
- Victory.
- Rematch.
- Local multiplayer.
- Settings persistence.
- Mobile viewport.
- Desktop viewport.
- Browser resizing.
- Production build.

Capture and inspect representative screenshots if the environment supports it.

Check for:

- Console errors.
- Broken assets.
- Layout problems.
- Unresponsive controls.
- Visual inconsistencies.
- Runtime exceptions.

Do not report browser validation as successful if the required browser tooling is unavailable.

---

## 19. Autonomous execution workflow

Complete the following work autonomously.

### Stage A — Project setup

- Inspect the environment.
- Select the final implementation stack.
- Initialize the dedicated project.
- Install necessary local dependencies.
- Establish development, testing, and production build commands.

### Stage B — Gameplay engine

- Implement the complete deterministic rules.
- Implement board state and expansion.
- Implement scoring.
- Implement card effects.
- Implement turn management.
- Implement victory and recovery conditions.
- Write core gameplay tests.

### Stage C — AI and simulation

- Implement all difficulty levels.
- Implement seeded simulations.
- Investigate balance and match duration.
- Refine gameplay parameters.

### Stage D — Presentation

- Implement the complete UI.
- Implement responsive layouts.
- Implement the visual identity.
- Implement card presentation.
- Implement particles, animations, and transitions.
- Implement audio and music.
- Implement announcer feedback.

### Stage E — Complete product features

- Implement tutorial.
- Implement settings.
- Implement local multiplayer.
- Implement match results.
- Implement rematch functionality.
- Ensure all screens and flows are complete.

### Stage F — Quality and polish

- Run automated tests.
- Run simulations.
- Run browser validation.
- Inspect the actual visual output.
- Identify weaknesses.
- Fix defects.
- Improve visual consistency.
- Improve interaction quality.
- Refine game feel.
- Repeat validation.

### Stage G — Final delivery

- Produce a clean production build.
- Verify static hosting compatibility.
- Complete documentation.
- Provide exact local launch instructions.
- Provide an accurate implementation and validation report.

These stages are internal execution guidance, not approval gates.

Do not stop between stages to request confirmation.

Continue working until the game satisfies the definition of done or a genuine blocker prevents further progress.

---

## 20. Definition of done

The assignment is complete only when:

- The game can be launched locally using documented commands.
- The production build succeeds.
- A complete match can be played from start to finish.
- All three AI difficulty levels are functional.
- Local multiplayer is functional.
- All twelve required ability identities are implemented.
- Scoring and scoring explosions work consistently.
- Dynamic board expansion works.
- BOOM MODE works.
- The tutorial is functional.
- Settings are functional and persisted.
- The game has a coherent, professional visual identity.
- The game has meaningful sound effects and music.
- Announcer feedback is implemented.
- Desktop and mobile layouts are usable.
- Core automated tests pass.
- Automated simulations have been executed and evaluated.
- Browser validation has been performed wherever supported.
- No known critical gameplay defects remain.
- No known match-breaking state transitions remain.
- No placeholder screens or unfinished core features remain.
- No backend or external runtime service is required.
- The project is documented.
- The final report accurately describes remaining limitations.

Do not substitute a design document for implementation.

Do not substitute screenshots for working functionality.

Do not claim completion based solely on successful compilation.

Do not describe unimplemented features as implemented.

---

## 21. Deliverables

Deliver a complete project containing:

- Source code.
- Locally bundled or procedurally generated assets.
- Gameplay engine.
- AI implementation.
- Complete UI.
- Automated tests.
- Simulation tooling.
- Production build configuration.
- Dependency lockfile.
- README.
- Concise game rules documentation.
- Card reference documentation.
- Balancing parameters.
- Simulation results.
- Final validation report.

Include exact commands for:

- Installing dependencies.
- Starting the development server.
- Running automated tests.
- Running simulations.
- Creating the production build.
- Previewing the production build.

Document static deployment instructions, including GitHub Pages compatibility.

Do not publish the game or create external resources without authorization.

---

## 22. Final report

At the end of the assignment, provide a concise but substantive report containing:

1. Implementation status.
2. Project location.
3. How to launch the game.
4. Implemented gameplay features.
5. Implemented card roster.
6. AI difficulty behavior.
7. Audiovisual features.
8. Automated test results.
9. Simulation results.
10. Browser validation results.
11. Production build status.
12. Important design and balancing decisions.
13. Known limitations.
14. Remaining risks.
15. Any deviations from this specification.

Clearly distinguish:

- Verified functionality.
- Automated test results.
- Simulation-based conclusions.
- Subjective design judgments.
- Features requiring human playtesting.
- Unverified functionality.

Do not invent test results, performance measurements, or completed work.

---

## 23. Creative mandate

You are authorized to make reasonable creative, technical, balancing, and presentation decisions without intermediate approval.

Where the specification leaves room for interpretation, choose the solution that best supports:

- Immediate accessibility.
- Tactical depth.
- Fair competition.
- Spectacular gameplay.
- Short matches.
- High replayability.
- Excellent game feel.
- Stream-friendly moments.
- Technical simplicity.
- Overall product completeness.

Prefer a cohesive, polished experience over unnecessary feature quantity.

Challenge weak implementation choices during development.

If the first version looks generic, improve it.

If the gameplay is repetitive, investigate and refine it.

If the effects feel weak, strengthen them.

If the UI is confusing, redesign it.

If simulations reveal broken strategies or invalid states, correct them.

Do not settle for the first technically functional implementation.

The intended result should feel like a game someone would voluntarily play again, rather than a demonstration of what an AI coding agent can generate.

**Build the complete game. Test it. Refine it. Polish it. Deliver it.**

Begin now.