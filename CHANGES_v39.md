# Changes: v39 (ChatGPT v38 review)

No change to rules, costs, card stats, drop odds, boss decks, match length or event payouts.

## Pass A: the four v38 defects, plus the snapshot
- **RT38-01 damaged battle note:** `meta.amOk()` checks the optional `save.am` on its own (id, unique known boosters, level, mode, revive gems). A damaged note is removed on load (`tidy`), the player is told, and the core save is kept. The refund never throws. The fuzz test now damages the note too, 16,000 saves with 0 crashes. Two older gaps found by fuzzing are also fixed: missing balances become 0, fractional balances are rounded.
- **RT38-02 event leaking into campaign:** Start battle always clears event context first; a launch that can't save clears event context. The double-start guard now checks the match state instead of a 1.5 s timer.
- **RT38-03 refused quit or result:** quitting needs its save, or you stay in the battle. An unsaved result shows "Not saved yet. Retrying…" and Rewards / Play again / Rematch / Home won't leave until it saves; it saves by itself when storage works. Season carry-over notes and drop screens appear only after the save. **Owner policy:** gems spent on a revive are recorded in the battle note and given back with the boosters if the app closes mid-battle.
- **RT38-04 foreign finger:** a card drag follows one pointer id through move, up, cancel and lost capture; blur or hiding the app cancels it. Off-board points show no aim.
- **RT38-05 snapshot:** the Claude app's battle snapshot carries the battle note id and event context; a snapshot only resumes the match the save says is in progress.

## Pass B: speed
- HD portraits and chest art ship as separate, versioned files (`dist/hd/`), cached for a year (`vercel.json`). Page 10.0 MB → 5.16 MB; compressed 6.42 MB → 2.74 MB (−57%). Portraits load when first shown; chest art still loads before the menu. `npm run build:offline` (`BUNDLE=1`) still makes the single self-contained file.
- The Deck's 3D model is built only when it can be seen; a card tap with the 3D view closed just remembers the pick. Typical tap ~7 → ~3 ms (simulated).
- Season carry-over skips the transaction entirely when no season changed and nothing is waiting.

## Pass C: rewards
- Drops wait in a "N drops waiting" row at the top of Rewards with **Open all** (every drop credited from its saved contents, one summary screen; stops cleanly if saving fails, the rest stay waiting) and **Open one** (the full opening). Drops no longer pop open at startup; the Rewards badge counts them.
- **Play again** and **Rematch** go straight into the next battle; the win's drop waits in Rewards. Level-ups and unlocks still show. **Rewards** after a match still plays the full openings.

## Tests
- New `test_v39.py` (26 checks): 9 kinds of damaged note, valid refund with revive gems once, refused event then campaign, refused quit, refused win then auto-save, foreign-finger drag with a live positive control, drops waiting at startup, Open all with a failure on the third drop, Open all once, Play again, lazy 3D model, no page errors.
- `npm test` (guards, saves, fairness, fuzz with the note), `test_v35.mjs` 68/68 in both split and offline builds, flow 19/19, inbox (updated for drops waiting), tx 11/11, v38 13/13, layout at 5 sizes, 0 console errors, daily and weekly event, v12 save keeps level 23.
- Screenshots: `qa/v39/` (Rewards with waiting drops, Open all summary, Deck) at 390×844, 320×568 and 844×390.

## Limits
- No real iPhone, real network, memory or frame-rate measurement. The snapshot fix is tested by logic only, not inside the Claude app.
- Not done: thumbnails for the card grid (portraits are full 512 px files, loaded lazily), render-quality tuning, balance and economy items (need owner approval).
