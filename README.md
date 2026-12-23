# Tic Tac Boom 💣

**Built in two prompts. Where would you take it next?**

Think you know tic-tac-toe? Blow up the piece blocking your win, swap places with an opponent or rotate a corner of the board. Every line scores a point and explodes. First to three wins. By the time the arena reaches 7×7, you have five seconds to decide.

<p align="center">
  <img src="docs/images/mobile.png" width="26%" alt="Tic Tac Boom menu with AI, Local 2P and Card Codex">
  <picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/images/target.png"><img src="docs/images/first-boom.gif" width="26%" alt="Training: blast the blocking O, place X and score the first point"></picture>
  <img src="docs/images/boom.png" width="31.66%" alt="The arena expanded to seven by seven in Boom Mode">
</p>

Play against three AI difficulties or share a device with a friend. No account, server-side game state, analytics or runtime CDN. The original two-prompt build is preserved at `original-two-prompts`. [Origin story](docs/origin.md) · [Rules and cards](RULES.md) · [Roadmap](ROADMAP.md)

## Play locally

Use Node.js 24 and npm. From the project directory:

```sh
npm ci
npm run dev
```

Open the printed URL (usually `http://localhost:5173/`). **How to play** guides you through your first point. **Card Codex** lets you try each ability. In **Local 2P**, choose open hands or pass the device between turns. Escape cancels targeting or pauses a match. Settings persist locally; matches do not survive a reload.

## Get involved

- **Players:** [try a five-minute playtest](docs/playtest.md) or pitch a card. Give it a weakness, too.
- **Developers:** start with [CONTRIBUTING.md](CONTRIBUTING.md), the [starter tasks](docs/starter-tasks.md) or [build a card](docs/adding-a-card.md).
- **Maintainers:** [release and rollback](docs/releasing.md) · [launch kit](docs/launch.md) · [validation report](VALIDATION.md) · [change history](CHANGELOG.md).

### Run the checks

```sh
npm test                              # rules, AI, registered cards and draft tests
npm run sim -- 120                    # quick simulation, not a balance baseline
npm run build                         # strict TypeScript + Vite
npx playwright install chromium --only-shell
npm run check                         # full checks, including 2,400 games and Chromium
```

Installation and browser download require network access. The browser checks serve the production build on loopback and write screenshots to `shots/`. See the [architecture map](docs/architecture.md) for what each check covers.

## Project status and rights

Pre-release. No project license has been selected yet. This is **not yet an open-source release**. Please wait for the license before submitting code or redistributing the game. Bundled Barlow, Barlow Condensed and Orbitron fonts retain their [own licenses](public/licenses/).
