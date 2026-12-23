# Roadmap

Priorities, not release promises. The stable game should stay playable without accounts, a backend or a permanent connection.

## Before public launch

- [x] Archive the original game and screenshots.
- [x] Make a card draft, its test and its registration independent of engine edits.
- [x] Prepare CI and a manual release path. Test changes locally against 2,400 seeded matches.
- [ ] Select a license, check naming and asset rights, and configure the [GitHub safeguards](docs/releasing.md).
- [ ] Verify CI, preview downloads, deployment and rollback in the hosted repository.
- [ ] Run [five first-time playtests](docs/playtest.md) including real phone browsers. Resolve recurring blockers before promotion.

## First experiments

1. Share a result without exposing hidden hands or requiring an account. Test whether recipients choose to play.
2. Try a reproducible friend challenge. Version the rules and fix both the starting player and AI randomness, not just the draw seed.
3. Test one community ability outside stable. Collect feedback on clarity and counterplay before discussing a recurring Labs rotation.

## Later, if players ask for it

Daily challenges, contributor credits inside the Codex, then private online rooms. Public matchmaking and ranking are separate decisions with hosting, abuse prevention and maintenance costs.

[Pick a starter task](docs/starter-tasks.md) · [See the changelog](CHANGELOG.md)
