# Tic Tac Boom

- **Rules, scoring or timing:** read `RULES.md` and `docs/architecture.md`. Resolve moves through `act` before rendering. Keep the engine deterministic; the AI sees `view` only.
- **New or changed ability:** follow `docs/adding-a-card.md`. Preserve the original card order: seeded draws, the tutorial and audiovisual cues depend on it.
- **UI or audio:** exercise the production build with `npm run build` then `npm run browser`. Check small touch layouts, reduced motion and hidden hands during handoff.
- **Before handing off code:** run `npm run check` with Node 24 and report any skipped or failing checks. Investigate balance drift. Update `simulation.json` only for intentional behavior changes as described in `CONTRIBUTING.md`.
- **Release or rollback:** read `docs/releasing.md`. Obtain explicit maintainer approval before publishing, pushing tags or changing repository settings.
