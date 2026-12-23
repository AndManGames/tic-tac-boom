# The two-prompt build

The starting idea was a name and a question: what if tic-tac-toe had special abilities? AndManGames used GPT-6.3 Astra to build the original game in two passes, with a human playtest in between. These were detailed design briefs, not two one-line instructions.

1. [Prompt 1 — the complete game](../prompt_1.md) specifies the growing board, twelve cards, AI, visuals, music and validation. The working title was **TICK TACK BOOM**.
2. [Prompt 2 — after the first playtest](../prompt_2.md) asks for clearer turns and scoring, the Card Codex, stronger effects, a music fix and two local multiplayer options. This brief uses **TIC TAC BOOM**.

Both files are archived as supplied. They describe the original request, not the current contribution instructions or a claim that every requested detail shipped. See [the rules](../RULES.md) for what the game does today.

The [original-two-prompts tag](https://github.com/AndManGames/tic-tac-boom/tree/original-two-prompts) preserves the game before the contribution tooling and card refactor. The briefs were added to the repository later, without changing that tag. The [screenshots](images/) were saved from the original build. The [validation notes](../VALIDATION.md) distinguish simulated match length from human playtesting.

To inspect the original without disturbing your current branch:

```sh
git worktree add --detach ../tic-tac-boom-original original-two-prompts
cd ../tic-tac-boom-original
npm ci
npm run dev
```

The original tag is an archive, not a production release.
