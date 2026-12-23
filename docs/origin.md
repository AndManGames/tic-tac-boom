# The two-prompt build

The starting idea was a name, **Tic Tac Boom**, and an arcade take on tic-tac-toe with special abilities. The creator describes building the first playable version with GPT-6.3 Astra in two prompts. The exact prompt texts are not included here.

The tag `original-two-prompts` preserves that source tree before the contribution tooling and card refactor. The [screenshots](images/) were saved from the original build. The [validation notes](../VALIDATION.md) distinguish simulated match length from human playtesting.

To inspect the original without disturbing your current branch:

```sh
git worktree add --detach ../tic-tac-boom-original original-two-prompts
cd ../tic-tac-boom-original
npm ci
npm run dev
```

The original tag is an archive, not a production release.
