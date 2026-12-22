# Changes: v38 (ChatGPT v37 red-team report, core pass)

No change to costs, drop odds, card stats, boss decks, match length or event payouts.

## RT37-01: no saves when nothing changed
- `tx()` writes only if the save actually changed (byte-for-byte). Season carry-over, purchases and claims still save as before.
- Measured: 30 card taps + opening/closing the 3D view = **0 saves** (v37: 30). Typical tap 11.6 → 7.4 ms (simulated phone).

## RT37-02: clear touch gestures
- Tab swipes are off on the Deck and Rewards tabs, ignore buttons and the deck/collection, need one primary finger, and reset on `pointercancel`. Swipes on other panels still work.
- A board touch or drag that maps outside the board is ignored, never pulled onto the edge. A second finger on the board or the hand is ignored.

## RT37-03: battles survive interruptions
- A battle starts only after its boosters are used **and** an in-progress marker (`save.am`) is written, in one transaction. If storage refuses, no booster is used and the battle doesn't start. Two fast starts use one booster.
- Finishing (campaign or event) clears the marker in the result save. Quitting from the pause menu clears it (boosters count as used).
- **Policy (owner, v38):** if the marker is still there at the next start, the app was closed mid-battle: its boosters are given back, the match doesn't count, and the player is told. A battle resumed by the Claude app's snapshot keeps its marker.
- The comeback drop after every third frontier loss is now granted in the same save as the match result.
- `save.am` is an optional field; no schema version change.

## RT37-04: hidden 3D and measurements
- 3D drawing is skipped while a menu panel covers the screen from the top bar down (Deck with the 3D view closed, and other full panels). Checked 4 times a second and on every tab or preview change. Measured: 0 frames drawn in 5 s on the Deck tab (Campaign was already skipped).
- `qa/v38/measurements.json`: startup, tap latency, saves per tap, before/after. Real iPhone frame rate, memory and load time still need a real device.
- Not done yet (V39 per the report): thumbnails, lazy loading, render quality tuning.

## Tests
- New `test_v38.py` (13 checks): 0 saves on card taps; carry-over still saves; Deck swipes stay on Deck; Season swipe still works; second-finger swipe ignored; storage refused at start = no booster used, no battle; one booster for a double start; mid-battle close refunds once; restart doesn't refund twice; lost third match saves the comeback drop with the result; quitting keeps the booster used; off-board tap spends nothing.
- `npm test` (guards, saves, fairness, fuzz 3,000 / 0 crashes), `test_v35.mjs` 68/68, flow 19/19, inbox, tx 11/11, layout at 5 sizes, 0 console errors, daily and weekly event, v12 save keeps level 23.
