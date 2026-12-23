# Contributing to Tic Tac Boom

Code and documentation contributions are accepted under the [MIT license](LICENSE). By submitting them you agree to those terms. The [branding policy](BRANDING.md) covers the official logo and project identity. Please discuss proposed changes to either with the maintainer first.

## Pick one change

Check for an existing issue before starting. For new abilities, modes or rule changes, propose the smallest playable version and a counterexample first. Wait for maintainer agreement before investing in a large PR. [Starter tasks](docs/starter-tasks.md) include non-code work. Follow the [code of conduct](CODE_OF_CONDUCT.md).

1. Fork, clone and branch from `main`. Use Node 24, `npm ci` and `npm run dev`.
2. Reproduce the issue or describe the new behavior. Add a failing case for a bug, then fix it. Keep unrelated refactors out of the PR.
3. Run `npm test` while iterating. For a new ability, follow the [card guide](docs/adding-a-card.md). Update [RULES.md](RULES.md) when player-visible rules change.
4. Install Chromium once with `npx playwright install chromium --only-shell` (on Linux add `--with-deps` if needed). Run `npm run check`. Format changed code using `npx prettier --write path/to/file.ts`.
5. Explain the player impact and tests in the PR. Include before/after screenshots for visuals. Report anything you could not verify. Do not include generated `dist/`, local settings or private information.

### Balance is part of review

`npm run balance:check` compares the entire deterministic report against `simulation.json`. A mismatch is a review signal, not proof that a change is bad. If the change is unintentional, investigate it. **Only for intended gameplay changes**, run `npm run balance:update`, inspect `git diff -- simulation.json`, and explain changes to starter advantage, match length and card usage. Re-run `npm run check`. Do not hand-edit the numbers or waive checks. Simulated opponents are not human playtesters.

### Who decides?

The maintainer decides scope, reviews code and approves releases. Community votes are feedback, not automatic acceptance. A merge does not publish the game. Prefer small, reversible changes that keep the first turn easy to understand and leave the opponent meaningful choices.

AI assistance is welcome. Review every line, be able to explain your changes and identify third-party sources and licenses. No copied assets, hidden network calls or secrets. Report security issues [privately](SECURITY.md).
