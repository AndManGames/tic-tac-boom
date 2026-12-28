# How to play

Make **three in a row** horizontally, vertically or diagonally. Each maximal line of three or more scores **one point** and its pieces explode. Crossing directions score independently; their shared piece disappears once. Tiles survive. First to **three points** wins.

**Example: one move, two points.** Only the center 3×3 is shown. X places at `*`, completing the middle row and the middle column at once.

```text
Before
O X O
X * X
O X O

After
O . O
. . .
O . O
```

X scores **two points**, one for each line. The lines share the center piece, so only **five** pieces explode, not six. The emptied tiles (`.`) stay in play.

In regular games the starter is random, alternating on rematch. Challenge retries repeat the original opening instead. On your turn you may play **one card before placing**. Tap a card for targets or an explanation. Gold marks legal targets. Cancel before the last target to keep the card. Committing resolves the card, draws a replacement and checks lines; you must then place on an empty live tile unless the match ended. Each placement resolves separately. A white dash marks a recent placement.

Both players score from the same snapshot. If both reach three, the higher score wins. Tied at or above three? **Sudden death**: keep playing until a resolution leaves someone ahead.

| Completed turns | Arena | Decision time |
|---|---|---|
| 0–4 | Tactical, center 3×3 | 10 seconds |
| 5–16 | Mayhem, fill to 5×5 | 10 seconds |
| 17+ | Boom Mode, fill to 7×7 | 5 seconds |

Expansion adds missing tiles, retaining damaged tiles and earlier extensions. Remaining Expand cards are redrawn when Boom Mode begins. After 40 completed turns **Overdrive** disables cards and gives both players two placements per turn to break defensive cycles. A shared clock covers cards and all placements. On timeout, each outstanding placement is made randomly on a valid tile, without playing a card. Resolution, pauses and handoffs don't spend decision time. Losing window focus pauses play. Local 2P defaults to **Shared Screen**: both hands are public, the next player's cards appear as a compact strip and the next clock starts automatically. In **Secret Hands**, pass the device before revealing; the clock waits, but the music continues. The game can't stop someone watching over your shoulder. AI hands are always hidden.

## Daily Boom and friend challenges

**Daily Boom** starts a fresh challenge at 00:00 UTC. You play X and move first against Normal. Win in as few total turns as possible, counting both sides. Retry as often as you like. Today's fastest win is kept on this device when browser storage is available. A dated link always opens that day's game, even after midnight.

**Challenge** on the menu creates a new solo race against Normal. Send the link before playing, or choose **Challenge a friend** after any AI match to share that exact opening, difficulty and starter. Winning invitations include the number of turns to beat. The recipient plays the AI, not a live opponent. The same choices and timeouts reproduce the same responses. Results are friendly, not verified or ranked.

**Share result** shares a text score and a link to the game (or the specific daily board). Local 2P never includes a match seed or hands. Invitations encode the starting setup, not the played moves; someone inspecting the open-source engine can reconstruct the initial deal. Don't treat this as a secret or a competitive anti-cheat system.

## Card reference

Both sides start with three cards. Try **Card Codex** on the main menu for a live before/after example of each. Draws use the same phase pool and weights for both players, excluding held cards and immediate repeats. More powerful cards join rather than replace earlier cards. Repair only enters draws if damage exists; Expand needs unbuilt space. Dim cards can be inspected. Blocked attacks still spend the card; invalid selections don't.

| Card | Rarity · first phase | Effect |
|---|---|---|
| Boom | Common · Tactical | Destroy one enemy piece, not its tile. |
| Shield | Common · Tactical | Guard one unshielded ally against the next hostile effect. Gold badge. |
| Swap | Rare · Tactical | Choose your piece, then an enemy anywhere. Exchange them. |
| Freeze | Common · Tactical | Block an empty tile for three turns including this one. Snowflake shows turns left. |
| Expand | Common · Tactical | Build on unused space sharing an edge with a live, unfrozen tile. |
| Magnet | Common · Tactical | Move either side's piece to an adjacent empty tile, diagonals included. |
| Earthquake | Rare · Mayhem | Destroy an unfrozen tile and its contents. A fractured tile interrupts lines until repaired. |
| Rotate | Rare · Mayhem | Select the top left of an intact unfrozen 2×2 with at least one piece. Confirm to turn contents clockwise. |
| Ghost | Rare · Mayhem | Add a translucent, scoring ally for three turns including this one. Its counter travels with it. |
| Repair | Common · Mayhem | Rebuild one fractured tile as an empty live tile. |
| Double Strike | Legendary · Boom | Place twice on the same clock. A winning first placement ends the match immediately. |
| Nuke | Legendary · Boom | Remove all unshielded pieces without points. Both sides' shields are consumed instead of removing their pieces. Tiles remain. |

Movement carries protection, ownership and remaining lifetimes. Enemy shields cancel the entire targeted Boom, Swap, Magnet, Earthquake or Rotate and consume all affected enemy shields. Friendly movement doesn't use shields; deliberately breaking your own tile also destroys its occupant. Shields don't stop scoring or expiration. Ghost and Freeze tick down at turn end, not between placements.

Freeze, Ghost and Double Strike require two empty tiles. Earthquake must leave a placement and at least one intact three-cell lane. If no placement remains, thaw the first frozen cell in row-major order, otherwise clear pieces without scoring. An impossible board without any intact lane reopens the center row's middle three cells. This recovery is independent of the draw seed.
