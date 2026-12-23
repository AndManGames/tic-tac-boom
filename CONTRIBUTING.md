# Contributing to Tic Tac Boom

Small, focused contributions are welcome. Use English for issues, pull requests, reviews, documentation and game text. Follow the [code of conduct](CODE_OF_CONDUCT.md).

## Pick one change

- **No code:** [play a round](docs/playtest.md), [report a bug](https://github.com/AndManGames/tic-tac-boom/issues/new?template=bug.yml) or [pitch a card](https://github.com/AndManGames/tic-tac-boom/issues/new?template=card.yml). Comment on an existing issue if possible. No fork needed.
- **First PR:** browse [good first issues](https://github.com/AndManGames/tic-tac-boom/labels/good%20first%20issue) or [help wanted](https://github.com/AndManGames/tic-tac-boom/labels/help%20wanted). Check open PRs and say what you plan to do in the issue so others can avoid duplicate work. The [architecture map](docs/architecture.md) points to the relevant files and tests.
- **Bigger ideas:** use [Discussions](https://github.com/AndManGames/tic-tac-boom/discussions) or an issue first. For new abilities, modes or rules, propose the smallest playable version and how an opponent could counter it. Wait for maintainer agreement before investing in a large PR.

## Open a pull request

1. [Fork the repository](https://github.com/AndManGames/tic-tac-boom/fork), clone your fork and create a topic branch from up-to-date `main` (`git switch -c fix/describe-the-change`). Follow the [Node 24 quickstart](README.md#play-locally).
2. Reproduce the issue or describe the new behavior. Add a failing case for a bug, then fix it. Keep unrelated refactors out of the PR.
3. Run `npm test` while iterating. For a new ability, follow the [card guide](docs/adding-a-card.md). Update [RULES.md](RULES.md) when player-visible rules change.
4. Install Chromium once with `npx playwright install chromium --only-shell` (on Linux add `--with-deps` if needed). Run `npm run check`. Format changed code using `npx prettier --write path/to/file.ts`.
5. Commit, push to your fork (`git push -u origin HEAD`) and open a PR against `AndManGames/tic-tac-boom:main`. Link the issue with `Closes #123` if the PR resolves it. Explain player impact and test results. Include before/after screenshots for visuals. Report anything you could not verify. Do not include generated `dist/`, local settings or private information.

For documentation-only changes, check the Markdown preview and links and say what you verified. GitHub still runs the full suite.

## What happens after submission?

A maintainer may need to authorize the first CI run from a fork. **Verify game** checks formatting, tests, production build, balance, Chromium and audio on the proposed merge. Inspect failures in the PR's Checks tab. Push fixes to the same branch and respond to review comments. If `main` moves, update your branch and let CI run again.

The maintainer reviews external contributions and squash-merges after checks pass and conversations are resolved. No write access is needed to contribute. While the project has one maintainer, GitHub does not require a separate approving account. Merging does not publish a release.

### Balance is part of review

`npm run balance:check` compares the entire deterministic report against `simulation.json`. A mismatch is a review signal, not proof that a change is bad. If the change is unintentional, investigate it. **Only for intended gameplay changes**, run `npm run balance:update`, inspect `git diff -- simulation.json`, and explain changes to starter advantage, match length and card usage. Re-run `npm run check`. Do not hand-edit the numbers or waive checks. Simulated opponents are not human playtesters.

### Who decides?

The maintainer decides scope, reviews code and approves releases. Community votes are feedback, not automatic acceptance. Prefer small, reversible changes that keep the first turn easy to understand and leave the opponent meaningful choices.

## Rights and privacy

Code and documentation contributions are accepted under the [MIT license](LICENSE). By submitting them you agree to those terms. The [branding policy](BRANDING.md) covers the official logo and project identity. Please discuss proposed changes to either with the maintainer first.

AI assistance is welcome. Review every line, be able to explain your changes and identify third-party sources and licenses. No copied assets, hidden network calls or secrets. Report security issues [privately](SECURITY.md).
