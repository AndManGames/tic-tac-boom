# Tic Tac Boom

**Place. Play. Destroy. Repeat.** A standalone arcade board game for one player or two sharing a screen.

## Run

Use Node.js 24 and npm. From this directory:

```sh
npm ci
npm run dev
```

Open the printed local URL (normally `http://localhost:5173/`). Start with **How to play** for a guided first point and board expansion. Try each ability in **Card Codex**. Play vs AI as cyan X, or choose Local 2P → Shared Screen (open hands, uninterrupted) or Secret Hands (pass the device). Tap/click a card, follow the highlighted targets, then place. Escape cancels targeting or opens pause during a match. Settings persist in this browser; games do not survive a reload.

```sh
npm test                         # Node gameplay and AI tests
npm run sim                      # 2,400 deterministic games
npm run sim -- 120               # shorter run
node sim.ts > simulation.json    # regenerate the raw report
npm run build                    # strict type check + production output
npm run preview                  # serve dist/, normally localhost:4173
npx playwright install chromium --only-shell
npm run browser                  # starts/stops its own preview; build first
```

Installation and Playwright's browser download require network access. Gameplay doesn't. The browser check saves screenshots to `shots/` and needs a local port for Vite preview.

## Static hosting

Publish **the contents of `dist/`**, including `assets/` and `licenses/`, using a static HTTP server. The build uses relative URLs: on GitHub Pages, use `dist` as the Pages artifact after `npm ci` and `npm run build`, or copy its contents to the root of a Pages publishing branch. No server routes, credentials, API keys, or rewrite rules. Don't launch by double-clicking the HTML file; browser module security requires HTTP. Nothing is deployed by these scripts.

## Project map

- [Rules and card reference](RULES.md) · [Validation and balance](VALIDATION.md) · [Raw simulation](simulation.json)
- `engine.ts`: deterministic 49-cell board, card definitions, target generation, effects, draw RNG, scoring and turn transitions. `balance` contains phase, goal and duration knobs; the `cards` table holds rarity, first phase and relative draw weights. The center is index 24; expansion never renumbers cells. `act` validates before mutation, returning a pre-explosion snapshot plus event data. `view` copies only public state and the viewer's cards.
- `ai.ts`: legal action generator, lane evaluation and bounded follow-up tactics. No deck or opponent hand in the input. AI randomness is injected in simulations.
- `main.ts`: screen lifecycle, targeting, rendering, resolution queue and clock. Rules resolve synchronously; visuals play back snapshots, not vice versa. A single animation-frame loop advances the queue, AI and decision time. `art.ts`, `style.css` and `polish.css` provide SVG/CSS artwork and layout. `deck.ts` adds illustrations, rules and example moves to the engine roster. `codex.ts` runs interactive demonstrations, sharing `impact.ts` animations with the live board. Native buttons and SVG instead of Phaser keep the small grid accessible and the runtime light.
- `audio.ts`: Web Audio synthesis, adaptive sequencer, controls and local preferences. Announcer uses animated text and musical cues, not voice services.
- `tests.ts`, `sim.ts`, `browser.js` and `music-check.js`: rules tests, balance harness and production Playwright flows.

Artwork and synth patterns are procedural. Barlow, Barlow Condensed and Orbitron are bundled through Fontsource; their licenses are in `public/licenses/`. No external fonts or runtime CDNs.
