# Changes: v36 (ChatGPT v35 report, open items)

Applied on top of v35. No card, drop-odds, cost or progression change.

## P0 — every earn and spend is a transaction
- `game.js` `tx()`: a change counts only once it is written. If storage refuses, the save is restored to exactly what it was, drop screens queued inside are dropped, and the player is told nothing was spent. Nested calls join the outer one; `keep()` inside a transaction waits for the single final write.
- Wrapped: Buy dialog (drops, coin pack, boosters, tower styles, outfits, card copies), card upgrade, quests, daily login, season claim and carry-over, medals, ability quests and evolutions (Medals panel), free and star drops, Claim all, revive.
- A write that fails outside a transaction (match results) is retried every 5 s and when the app goes to the background.
- **Evidence:** `test_tx.py` — 9 pathways: with storage refusing, memory and storage are unchanged; when storage works, each counts exactly once. Match result saved automatically after storage recovers.

## P1 — deeper save checks and recovery
- `test_fuzz.mjs`: 3,000–5,000 randomly damaged saves (wrong types, deleted fields, huge numbers, broken season, quest and log rows). Before: 9 crashed (a damaged loss counter broke the rival deck picker). After: 0 crashed; each is rejected or loads and runs.
- Absurd balances (over 1 billion coins or gems, 10 billion XP) are treated as damage. Small counters (losses, current level, wins, star drops) are tidied on every load.
- A rejected main save is kept in `ps-save-damaged` and the player is told; a new player (no save) is told nothing.
- **Found while testing:** v35 rejected a whole save if its card tables held one stray key (a token or old card name). With no clean backup that meant starting over. Stray keys are now ignored and removed on load; real card values are still checked. This also fixed the Rewards-tab daily claim in the old event test.

## P1 — rival planning consistency
- `sim.js` `ponder()`: taste, read and wait scores now come from the same frozen snapshot as the rollout, not the live match. Test: changing the live match while the rival plans no longer changes its scores (fails on v35 rules).
- Paired seeds, 60 levels × 6 (`qa/v36_before_planner.json` vs `qa/v36_after_planner.json`): 171 → 168 wins of 360, every band within 5 points: no balance effect.
- **Not changed (needs approval):** a draw still scores like a loss for the rival.

## Tests
`npm test` (guards 10, saves 26, fairness 17, fuzz 3,000 with 0 crashes), `test_v35.mjs` 68/68, `test_app.py flow` 19/19, `test_inbox.py` 17/17, `test_tx.py` 11/11, 0 console errors, layout clean at 5 sizes, v12 save keeps level 23.

## Still open
- Real iPhone and Android performance with the 10 MB page (not measurable here).
- Draw scoring (owner decision). Level 50 boss deck (owner decision, unchanged).
