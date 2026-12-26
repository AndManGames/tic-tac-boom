# Changelog

## v1.0.1 — 2026-12-26

- Added a mobile-friendly [profile page](https://andmangames.github.io/tic-tac-boom/links/) with links to the game, source code, card discussion and original prompts. The page works without JavaScript and uses locally hosted fonts.
- Added browser checks for the profile page and for cancelling Boom targeting with Escape in training (thanks to @controller-plus in #17).
- No changes to gameplay, balance or existing challenge links.

## v1.0.0 — 2026-12-23

First public release. Play against three AI levels, pass one device between two players or try all twelve abilities in the Card Codex. Score three points to win as the board grows from 3×3 to 7×7.

- Added Daily Boom, repeatable friend challenges and result sharing with native, clipboard and manual fallbacks. AI choices in solo games are now seeded independently of the card draws and visuals.
- Added a social preview image, vertical gameplay clip and a local media capture command.
- Archived the original game brief and follow-up prompt. Added MIT terms for code and documentation, with separate logo and branding guidance. Both notices ship with the static build.
- Added a release rehearsal that packages a tested build without deploying it.
- Fixed a hover loop that could make the edge of a board tile hard to click.
- Grouped each ability's targeting, effect, draw conditions, artwork and Codex example together. Added a card generator and shared checks for registered cards.
- Added a reproducible balance check, PR build artifacts and a manually gated Pages release workflow.
- Added contribution guides, issue forms, starter tasks and playtest instructions.
- The underlying card and scoring rules and original 2,400-match simulation report are unchanged.

## Original prototype — `original-two-prompts`

Two-prompt build with twelve abilities, expanding arenas, three AI difficulties, local multiplayer, training, Card Codex and synthesized audio. Not a published release.
