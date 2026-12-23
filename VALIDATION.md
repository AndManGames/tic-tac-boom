# Validation and balance report

## Public release v1.0.0

- [Release PR #15](https://github.com/AndManGames/tic-tac-boom/pull/15) was blocked pending the required **Verify game** check. After merge, [the Pages workflow](https://github.com/AndManGames/tic-tac-boom/actions/runs/51444336465) built the annotated tag at `540045d`. All 15 public files matched the rehearsed package byte for byte, including the licenses and social image.
- Fresh Chromium profiles on the [public site](https://andmangames.github.io/tic-tac-boom/) verified the tutorial's first point, an AI reply and a challenge link opened with the same hand in a second profile. A 390×844 emulated touch profile exercised reduced motion, an active Web Audio context after a tap, Daily Boom, hidden local hands and rematch. The share sheet was stubbed to capture the real URL, not to send a message.
- Still to verify: physical phone browsers, native sharing between devices and rollback when a previous stable version exists.

## Daily Boom, friend challenges and sharing

- Local Node 24: `npm run check` passed including **46 tests**, strict build, an unchanged 2,400-match simulation report, production Chromium and audio checks. `challenge.test.ts` exercises version and date parsing, starter and difficulty combinations, seed extremes, timeout reproducibility and score messages.
- `challenge-check.js` loads the production build at `/tic-tac-boom/`. A fixed UTC date and real actions replay a 3–2 win on turn 15. It verifies the first hand, retry, win target, best after reload, day change, invalid link, removal of query parameters, re-opened friend deal and the sharing fallbacks. `browser.js` also checks that local play shares no challenge and a Hard game generates a Hard link. Share sheet and clipboard calls use test doubles, not real recipients or an OS-level device test.
- Checked the mobile menu and challenge screens at 320×568, 390×844, 568×320 and desktop sizes. Inspected the link image and sampled the vertical video at the opening, scoring and final frames. These local checks do not establish real-device sharing, social crawler behavior, trademark clearance or player retention.

## Contribution tooling verification

- Local Windows, Node 24.22.2: `npm run check` passed including formatting, **41 tests**, strict TypeScript, production build, a full balance comparison and Chromium gameplay and audio checks. The archived original passed its 29 tests, build and browser checks. Both runs of `node sim.ts` produced the same 2,400-match report as the committed `simulation.json`.
- In a separate clean `npm ci` copy, `npm run create:card -- quick-thaw` produced a working draft. Duplicate and parent-directory names were rejected. Registering the sample as card 13 passed 43 tests, build and production browser checks. The balance check correctly failed against the original baseline: starter wins changed from 55.25% to 55.92%, combos from 174 to 169. This is a regression-gate exercise, not evidence that the extra card improves or worsens fairness. The sample was not added to the shipped roster.
The following sections describe the original build.

## Post-playtest polish verification

- `npm test`: **29/29**. Added checks for the 12 engine-driven Codex examples, invalid and partial targets, last-space recovery and a timeout winning on the first Double Strike placement. `node sim.ts` reproduced the previous 2,400-game report byte for byte; the rules and AI are unchanged.
- `npm run build` and `npm run browser` passed. Production Playwright checks include all Codex replays, reduced motion and high contrast, a 0–0 tutorial through scoring, card replacement and continued play, a Shared Screen turn change, Secret Hands through both expansions and rematch, cancellation, timeout, pause/resume and the three AI difficulty flows. Checked board/hand bounds at 320×568, 667×375, 1024×600 and 1366×768 as well as inspecting desktop and mobile screenshots. The timeout check uses animation-frame polling to catch transient feedback.
- `music-check.js` observed missing menu and handoff notes twice before the fix. The scheduler had required an active match without any modal. It now runs in menus and during handoffs, with explicit pause silencing it. A gesture-restricted Chromium run verified one running context and new oscillator activity on the home screen after a background click, in AI selection, during handoff and in gameplay, plus silence on pause and music mute. This checks scheduling, not subjective sound quality or real speaker output.

## Original baseline

- Windows, Node 24.22.2, npm 11.19.1. `npm test`: **25 passed, 0 failed**. Includes scoring axes, maximal and crossing lines, simultaneous wins/ties, all twelve cards, timers, damage, expiry, replacement, expansion, recovery and Overdrive, restart, hidden views, seeded play and AI legality/tactics. Rare interactions were tested at the rules layer, not all via UI.
- `npm run build`: strict TypeScript and Vite succeeded. Relative URLs, local fonts and license files in `dist`. No public deployment attempted.
- `npm run browser`: passed against production preview in Playwright Chromium headless. Checked settings persisted across reload, guided placement/targeting/score/win, difficulty selection, Normal human/CPU exchange, Easy start, Hard play to results, cancellation, synthetic blur pause/resume, real timeout, hidden local handoff, automatic expansion to Mayhem and Boom Mode, local finish, rematch and return. No captured console errors, page exceptions or HTTP errors. Captured screenshots at desktop, 390×844, 844×390 and 360×640 layouts; visually inspected menu, tutorial, results, game board and phase samples. Fixed cramped training header, handoff concealment and movement feedback during iteration.

## Balance evidence

`node sim.ts` completed **2,400 of 2,400** games. A second run reproduced [simulation.json](simulation.json) byte for byte. Six matchups, 400 games each, 200 starts per side. Separate seeded streams for draws and AI choices. Reject illegal actions, unresolved scoring lines, no-space states and games still running after 150 turns.

| X vs O | X wins | O wins | Starter wins |
|---|---:|---:|---:|
| Easy vs Easy | 199 | 201 | 229 |
| Normal vs Normal | 197 | 203 | 245 |
| Hard vs Hard | 187 | 213 | 219 |
| Easy vs Normal | 15 | 385 | 207 |
| Normal vs Hard | 151 | 249 | 225 |
| Easy vs Hard | 7 | 393 | 201 |

- 0 invalid states, 0 stalls, 0 grid recoveries, 0 Overdrive games. Mean 18.97 turns, median 19, p95 23, longest 29. End phase: Tactical 0, Mayhem 641, Boom Mode 1,759.
- **Modelled**, not measured, duration: mean 100.2 s, median 100.4 s, p95 122.9 s, maximum 156 s. Assumes 1.8 s per card, 3 s per placement (2 in Boom), 0.45 s resolution per action plus 0.7 s for scoring. Excludes handoff, pauses and player-specific thinking habits. These aren't actual human times or browser benchmark times.
- 11,383 scoring lines (4.74/game), 174 combos; 1,827 games ended 3–2. All cards were played. Boom was most used (7,822 plays); Nuke was drawn 232 times but played just 17 times. The evaluator generally prefers keeping its own threats. See raw JSON for all draw and usage counts.
- Easy sometimes picks a random legal action. Normal evaluates immediate lines, blocks and card/placement pairs. Hard considers several follow-ups per card, re-evaluates the post-score board for threats and forks, and increases defensive urgency at match point. These are bounded heuristics, not perfect play. Hard won 62.25% against Normal; Easy's very low win rate against the other bots warrants novice testing.

## Tuning and limitations

The initial 6/14 phase schedule put 1,179 of 1,200 games into Boom Mode; the opener won 59.25%. A 7/17 trial reduced those figures to 939 and 57.5%. Tested alternative phase pairs, moved to 5/17, increased late legendary weights, reduced purely random Easy moves, and recycled obsolete Expand cards at full expansion. These rounds changed more than one variable; they are not isolated causal tests. The final opener won **55.25%** overall and **61.25%** in Normal mirrors. Starts are randomized and alternate on rematches, not compensated with better cards. Five opening turns make Tactical a setup phase; the rules do not delay wins. Overdrive is a pressure mechanism, not a proof of termination against deliberately non-scoring players.

Human players should assess clarity under the five-second clock, perceived fairness, replay value, and sound mix. Chromium viewport tests aren't physical touch-device, Safari or Firefox validation. No listening panel or long-duration performance profiling. Typography plus synthesized stings serve as the announcer; no speech engine. Native DOM/SVG/CSS replace Phaser. Secret Hands privacy relies on players looking away; Shared Screen is intentionally public. No servers, tracking, paid assets or online features.
