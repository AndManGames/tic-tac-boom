# First contributions

Start with [open beginner tasks](https://github.com/AndManGames/tic-tac-boom/labels/good%20first%20issue) and [help wanted](https://github.com/AndManGames/tic-tac-boom/labels/help%20wanted). The list below is a pool of examples, not assignments. Search existing issues and PRs first. Include device, browser and version with playtest reports. Do not post identifiable player recordings.

## No code needed

| Task | Done when |
| --- | --- |
| ★ First game on a real phone | Run [the playtest](playtest.md) on iOS Safari or Android Chrome. Report one clear success and the first obstacle, with device and orientation. |
| ★ Predict what Rotate does | Ask three new players to predict a rotation from the Codex. Summarize misunderstandings and suggest one sentence that clarifies the direction and shield rule. |
| Compare Local 2P with Secret Hands | Play a turn each way. Report when the next hand becomes visible and when the timer starts, including any accidental reveal. |
| Check the five-second clock | Play until Boom Mode. Note the turn and chosen card each time the clock forces an unwanted move. Separate decision time from difficulty tapping. |
| Listen to the mix | Try menu, training, scoring and Boom Mode at low volume on a phone. Identify any cues masked by music. Check the music and effects sliders separately. |

## Small code or docs changes

| Task | Done when |
| --- | --- |
| ★ Draw the crossing-line rule | Add a text-based example to `RULES.md` showing the board before and after a two-point cross. Count the center only once when removing pieces. |
| ★ Test a shielded ghost | Apply Shield to a ghost and advance turns through `act`. Assert expiry still removes the piece and does not award points. |
| Cover two shields in Rotate | Use a square containing two enemy shields. Assert a single denied activation consumes both, leaves positions intact and still permits placement. |
| Test the last intact lane | Build a damaged board with one viable lane. Verify Earthquake cannot destroy it but can target an unrelated safe tile. |
| Test view isolation | Mutate a returned `view` board, score and hand. Assert none of the original arrays change and no private fields leak. |
| Verify Escape in training | Extend `browser.js` to select Boom and press Escape. Check that the card is retained, no pause dialog opens and the lesson can continue. |
| Check production font assets | Assert all three bundled license files are in the built preview and fonts load without an external request. Avoid hard-coded asset hashes. |

## Discuss before implementing

| Task | Done when |
| --- | --- |
| Keyboard-only turn | Document tab order from menu to one complete card turn. Propose a focus destination after each redraw and test it without a pointer. |
| Sharing on a phone | Try sharing a win, cancelling and copying manually. Report the browser, which path worked and anything unexpected. Do not upload private messages. |
| Friend challenge clarity | Ask a friend to open a winning invitation. Before they start, ask which score they think they need to beat and whether they expect a live opponent. Report misunderstandings without identifying them. |
