# Tic Tac Boom 💣

**[▶ Play now](https://andmangames.github.io/tic-tac-boom/)** · Free in your browser. No install or account needed.

The original game was built in two prompts. Where would you take it next?

[![Game checks on main](https://github.com/AndManGames/tic-tac-boom/actions/workflows/game.yml/badge.svg?branch=main)](https://github.com/AndManGames/tic-tac-boom/actions/workflows/game.yml) · [Good first issues](https://github.com/AndManGames/tic-tac-boom/labels/good%20first%20issue) · [Help wanted](https://github.com/AndManGames/tic-tac-boom/labels/help%20wanted)

[Original game brief](prompt_1.md) · [Post-playtest prompt](prompt_2.md) · [Original source](https://github.com/AndManGames/tic-tac-boom/tree/original-two-prompts)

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

## Race a friend

- **Daily Boom** gives everyone the same Normal AI match until 00:00 UTC. Win in fewer turns and improve your device's daily best.
- **Challenge** creates a solo race to send to a friend. After an AI game, **Challenge a friend** reproduces the opening and adds your winning turn count as the target. No matchmaking or account required.
- **Share result** uses the device share sheet, clipboard or selectable text. Both players need access to the same hosted build; a `localhost` link is local to the recipient's device. [Rules and privacy](RULES.md#daily-boom-and-friend-challenges)

## Get involved

- **Players:** [try a five-minute playtest](docs/playtest.md), [report a bug](https://github.com/AndManGames/tic-tac-boom/issues/new?template=bug.yml) or [pitch a card](https://github.com/AndManGames/tic-tac-boom/issues/new?template=card.yml). Give it a weakness, too.
- **Developers:** [open your first PR](CONTRIBUTING.md#open-a-pull-request), [explore the code](docs/architecture.md) or [build a card](docs/adding-a-card.md).
- **Everyone:** share playtest notes or discuss an idea in [Discussions](https://github.com/AndManGames/tic-tac-boom/discussions).
- **Maintainers:** [name check](docs/name-check.md) · [release and rollback](docs/releasing.md) · [launch kit](docs/launch.md) · [validation report](VALIDATION.md) · [change history](CHANGELOG.md).

### Run the checks

```sh
npm test                              # rules, AI, registered cards and draft tests
npm run sim -- 120                    # quick simulation, not a balance baseline
npm run build                         # strict TypeScript + Vite
npx playwright install chromium --only-shell
npm run check                         # full checks, including 2,400 games and Chromium
```

Installation and browser download require network access. The browser checks serve the production build on loopback and write screenshots to `shots/`. See the [architecture map](docs/architecture.md) for what each check covers.

## License

Code and documentation: [MIT](LICENSE). The project name and official logo are covered separately by the [branding policy](BRANDING.md). Barlow, Barlow Condensed and Orbitron retain their [font licenses](public/licenses/).
