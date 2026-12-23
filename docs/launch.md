# Launch kit · private rehearsal

**Hold public distribution until the [name decision](name-check.md).** The current art, copy, clip and repository links use the working title. The game itself is the landing page: no signup, marketing interstitial or tracking script. No posts are scheduled.

## Assets and links

| Asset | Use |
| --- | --- |
| [Vertical teaser](images/first-point.webm) | Silent 720×1280 source, approximately ten seconds: menu → clear a blocker → score → Daily Boom. Transcode for platforms requiring MP4 and add captions. |
| [Link preview](../public/social.jpg) | 1200×630 still for previews, press and launch posts. |
| [Training GIF](images/first-boom.gif) and [still](images/target.png) | Show the original two-prompt build and explain what changed later. |
| [Original briefs](origin.md) | Context for developer posts: two detailed prompts, one manual playtest between them, subsequent engineering in Git. |

After a rename, update the UI, metadata and captions first. With Node 24, dependencies and Playwright Chromium installed, run `npm run launch:media` to regenerate the JPG and WebM locally. Inspect the clip and rebuild with `npm run build`. GitHub Actions uses the repository's project URL for `og:image`; set the correct absolute URL in `scripts/finish-build.js` if switching domains. Check the image on the actual site before sharing. Leave the historical prompts untouched.

Replace `[Play]` with the verified live URL and `[Challenge]` with a real winning invitation from the released game. Never use a local URL, an artifact URL or an invented result. Share the dated challenge itself, not just the homepage. Test the final link in a second browser profile.

## Launch sequence

1. **Before release:** run [five first-time sessions](playtest.md), including real iOS and Android devices. Have a second person open an invitation from a messaging app, identify the target and play a turn. Check the first score, rematch and share fallback. Fix repeated blockers.
2. **Launch day, when the maintainer can respond for two hours:** follow [release and rollback](releasing.md). Confirm `main` protection, vulnerability reporting, fonts, touch controls and the public links in a signed-out browser. Add Play to the README and repository website. Start with one community that permits self-promotion. Send players to the game, not to GitHub.
3. **Day 2:** post the developer story with the source tag, prompt texts, first issues and card guide. Show a real example of a new card failing the balance check before approval. Do not claim the current release was built in only two prompts.
4. **Day 3:** record an actual Daily Boom attempt. Caption: “Can you beat [turn count] turns?” Post early enough before 00:00 UTC. Older links replay the dated board, not the next day's.
5. **Day 7:** summarize what confused people, how many testers voluntarily replayed, how many invitations led to a match and how many external contributions arrived. Use consenting testers' reports and public GitHub counts, not hidden analytics. Publish one follow-up addressing a real suggestion with permission to credit its author.

## Copy for players

> What if you could blow up the O blocking your winning move?
>
> I made a browser game where three in a row scores a point, the pieces explode and the board grows to 7×7. First to three wins. Play solo or pass a phone between turns. No signup.
>
> [Play] · I just won today's board in [turn count] turns. Can you do it faster? [Challenge]

## Copy for developers

> Two detailed prompts and a playtest got the first version running. Then I built a way to add abilities without editing the engine. We now replay 2,400 seeded matches to spot balance changes before they ship.
>
> [Play] · [Original source](https://github.com/AndManGames/tic-tac-boom/tree/original-two-prompts) · [Both prompts](https://github.com/AndManGames/tic-tac-boom/blob/main/docs/origin.md) · [Build a card](https://github.com/AndManGames/tic-tac-boom/blob/main/docs/adding-a-card.md)
>
> What card would you add, and how would you beat it?
