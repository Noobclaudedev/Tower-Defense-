# Changes: v34 integrity (rewards, saves, fair rival, truthful QA)

Based on: the v33 red-team report (`TowerDefense_v33_Red_Team_Report.md`), implemented in passes A → B → C → D.

## Summary
Drops can no longer be lost or rerolled, saves are checked before use and before writing, there is one daily schedule, and the rival no longer looks at the player's hidden cards. QA now plays through the game's own match setup with seeds. No card was nerfed and no level was retuned: the one level that looked like a true wall (50) did not respond to the only safe tuning, so it is listed for an owner decision.

## Pass A — player trust

### RT-01 Drops lost on app close
- **Files:** `game.js` `grant`, `credit`, `dropLater`, `openChest`, `RVT.chest`, startup, every drop source (shop, win, comeback, boss/medal, weekly, daily, pass, pass carry-over, free, star, quests, old drops).
- **Cause:** a drop lived only in the in-memory reveal queue; contents were rolled and credited at the last tap.
- **Fix:** a saved reward inbox (`save.inbox`). A drop is written the moment it is earned, with its tap upgrades and contents decided then. `credit()` adds the contents and removes the drop in one save. Waiting drops reopen at startup.
- **Risk:** rolling at earn time moves the drop "pity" counter earlier; it is saved with the drop, so nothing is lost.
- **Evidence:** `test_inbox.py` (browser): buy → restart before opening, after 2 taps, after opening; 3 queued drops; carry-over; all credited exactly once, never rerolled.

### RT-02 Weak save checks, silent write failures
- **Files:** `meta.js` `saveProblem`, `deckOk`, `fixDeck`, `toV13`; `game.js` `okSave`, `keep`, restore.
- **Fix:** rejects null card levels/stars, fractional or out-of-range map levels, bad balances, broken inbox; a bad main save loses to a good backup; only checked saves are written and only good saves rotate into backups; a refused write warns the player once; restore uses the same checks and previews the backup's level, stars, coins and gems. Decks are repaired (one hero, owned cards), never reset.
- **Migration:** save version 13 adds `inbox`, `rd`, merges the two login schedules. `ps-save` key unchanged.
- **Evidence:** `test_saves.mjs` (24 checks incl. v6 and v12 saves round-trip); browser: bad main + good backup loads the backup; a v12 save at level 23 keeps level, coins, gems, XP and stars.

### RT-08 Season, daily streak, Claim all
- **Fix:** season carry-over grants every carried drop (was: only the biggest). One daily schedule (the Rewards-tab one, missed day pauses); the startup pop-up now claims that same schedule; the old streak's progress carries over without granting anything. Claim all calls the same claim functions as the buttons and counts exactly what it grants (login + finished quests). Rewards tab timers update text instead of rebuilding the list every second. All gem purchases use a real Buy / Cancel dialog.
- **Evidence:** `test_inbox.py`: carry-over 2+2+3 stars all granted; pop-up and tab share one claim; Claim all (4) = login + 3 quests; Cancel spends nothing.

## Pass B — fair rival, shared setup, rules

### RT-03 QA did not represent the campaign
- **Files:** `meta.js` `levelInfo`, `matchOpts`, `replayOf`; `sim.js` `twist`, `seed`/`rng`/`mulberry`; `game.js` `lvInfo`, `opts`, `battle`; new `qa_campaign.mjs`, `qa_sweep_old.mjs`, `qa_climb.mjs`.
- **Fix:** the game and QA build matches through the same functions (rival level from the player's deck, loss relief, replay snapshot, mixed card levels, twists, evolutions). Twists moved into the rules. Seeded randomness (test only; live play still uses `Math.random`). QA writes separate JSON per run with seeds, decks, twist, dt, adapt flag, draws and timeouts.

### RT-04 Rival planner saw hidden cards
- **File:** `sim.js` `fairView`, `ponder`, plan creation.
- **Fix:** the plan works from one frozen snapshot where the player's hand and next cards are replaced by cards already played plus the public starter set; every option uses the same random numbers; stale plans (tower fell or older than 4 s) fall back to the quick bot; the 2 ms budget is shared per screen frame.
- **Evidence:** `test_fairness.mjs`: shuffling only the player's hidden hand leaves the rival's choice and every score identical (the test fails if the rival is allowed to see the hand).

### RT-05 Evolved spells
- `sim.js` `eff()` used for troops and direct spells. Level 10 Meteor on a tower: 227.04 → evolved 249.744 (was 227.04 both). Free Meteor booster keeps its own rule (your average card level).

### RT-06 Hero powers and decks
- `act()` refuses after the match, in a tiebreak or for a bad side; the hero button is blocked during the intro. One hero of a kind on the field at a time (no energy spent on a refused play; the player sees "already on the field"). Rival decks (levels 22 and 35 had two heroes) and drafts follow the one-hero rule (`oneHero`, `fixDeck`).

### RT-07 Replays and loss relief
- First win stores the exact rival (`save.rd`: level, skill, deck, evolutions, twist, card levels); replays use it, old saves fall back to `rl`. Frontier losses only reset when the frontier is cleared. Play log records the boosters actually used, deck, twist, revive and result.

### RT-09 Wellspring and tiebreak
- The planner checks its own live Wellspring. One reset path (`clearCombat`) for tiebreak and revive clears fighters, shots, pending spells, ground fire and plans.

## Pass C — measured balance (no global nerfs)

| Run (bot, not human) | 1–10 | 11–20 | 21–30 | 31–40 | 41–50 | 51–60 |
|---|---|---|---|---|---|---|
| Old mode, seeded, v33 rules (`before_old_mode.json`, 10/level) | 88% | 48% | 46% | 52% | 39% | 24% |
| Old mode, seeded, v34 rules (`after_old_mode.json`) | 95% | 58% | 76% | 74% | 63% | 49% |
| Realistic, v33 rules (`before_realistic.json`, 6/level) | 92% | 30% | 38% | 38% | 18% | 3% |
| Realistic, v34 rules (`after_realistic.json`) | 92% | 62% | 43% | 47% | 27% | 15% |

Zero-win levels in old mode: 47, 50, 53, 54, 60 → none. Draws and timeouts: 0.

- **Suspect levels, 30 seeds** (`suspects_30.json`): 24 (10%) and 50–52, 59 (0%). With the starter deck (`suspects_starter.json`) 24 → 60%, 52 → 50%, 51 → 25%, 59 → 20%: these are mostly deck-policy effects of the test bot, so they were **not** tuned.
- **Level 50 boss** stayed near 0% for every deck and card offset. Easing its skill by 0.08 did nothing (`l50_after_*.json`), so that change was reverted. Its deck is the cause; changing a boss's deck needs the owner's approval.
- **Free-player climb, no boosters** (`after_free_climb.json`, lower-bound income): both runs reached level 60 (151 and 171 matches); the most tries on any level was 7 (23, 25, 45).

## Pass D — phone layout and speed
- Five sizes (320×568, 360×640, 390×844, 430×932, 844×390): no control off-screen (`test_layout.py`). Fixed: drop title ran under Skip on small phones.
- Crowded battle (simulated phone): frame work median 0.20 ms, 99% 5.9 ms (v33: 0.30 / 7.3). Rival planner per call P50 0.3 ms, P95 1.2 ms, max 8.7 ms; 40 plans, 0 fallbacks.

## Tests
- `npm test` → `test_guards.mjs` (10, false-success line fixed), `test_saves.mjs` (24), `test_fairness.mjs` (16): all pass.
- Browser (Playwright, simulated phone): `test_app.py flow` 19/19 (now exits non-zero on a failure), `test_inbox.py` 17/17, `test_layout.py` 5 sizes clean, 0 console errors, tab unlocks, daily, weekly event.
- Not tested: a real iPhone/Android device, iOS Safari, WebGL context loss, memory across long sessions.

## Remaining issues and owner decisions
1. **Level 50 boss deck** is a wall for the test bot at even card levels. Options: swap one card, or keep it as a deliberate gate (the free climb still passes it in ~4 tries thanks to loss relief).
2. The test bot plays the strongest ranked decks worse than the starter deck, so per-level bot win rates are a rough guide only. Real play logs are the next source of truth.
3. **Landscape battle** fits but the board is small; a side tray for landscape would be a layout change.
4. **Character clarity**: fighters already have ink outlines and team rings; further work needs a real-phone look.
5. Boss replay farming (RT-11) and post-60 progression are design questions, unchanged.
