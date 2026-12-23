# V43 — combat pace and visual preview

## Owner-approved scope
Build on the clean V42 package, not on an older live branch. Try faster combat in a separate preview and polish existing graphics. This is not a production balance recommendation. Do not merge to main without specific approval.

## What changed
- Classic keeps V42's 180-second regulation, 120-second overtime, and original energy rates.
- Fast: both sides generate 25% more energy, regulation 153 seconds (2:33), overtime 102 seconds.
- Surge: both sides generate 50% more energy, regulation 126 seconds (2:06), overtime 84 seconds.
- The double/triple energy phases and rival's mid-match strategy-switch threshold retain their relative timing. Existing rush twist and hot booster multipliers still apply. Every cost, damage number, unit speed, health and card remains the same. More energy affects combat and may alter effective difficulty; the modes are opt-in and use the same existing reward rules.
- Pace button uses the existing campaign panel, is at least 44px high, and is disabled on tutorial and boss levels. Weekly events are Classic, too. The choice is in memory only (Classic after reload); the Level 50 boss is untouched.
- Dragging now shows a small original card portrait above the finger, with green for valid deployment, amber for a queued deployment, red for invalid or insufficient energy. Release is accepted even when a mobile browser coalesces pointer-move events. Current tap-to-deploy, lane buttons, selection, queue, and `play()` legality/energy checks remain in place.
- HUD displays Fast/Surge and correctly incorporates the existing hot booster when estimating card readiness.
- Existing fighter materials now have deeper body contrast, stronger team rim lights, more defined metallic reflections and a brighter inspection light. Terrain has a baked boundary inlay and additional paving grain. No new meshes, images, fonts or dependencies. This is an incremental material pass, not new character sculpts or a replacement art set.

## Scope intentionally unchanged
`meta.js`, reward generation, prices, drop odds, card stats, rivals, quests, events, save schema, storage, transactions and `vercel.json` are byte-for-byte unchanged relative to the clean V42 zip. No progress reset. All approved pace alternatives remain optional. No new mechanics, reward redesign, arena modifiers or menu overhaul.

## Changed files relative to V42
| File | Purpose |
|---|---|
| `sim.js` | Add explicit pace profiles to the battle engine, defaulting to Classic. |
| `game.js` | Bind pace selector, improve drag preview and coalesced release, correct HUD readiness estimate, polish fighter/material/terrain lighting, version number. |
| `page.html` | Add session pace selector and drag ghost markup; V43 title/script. |
| `visual-refresh.css` | Accessible pace selector and pointer-transparent drag feedback. |
| `build.mjs` | Versioned V43 bundling. |
| `test_v43.mjs` | Ten deterministic engine checks of pace, generation, twists, timers, and overtime. |
| `test_v43.py` | Ten mobile browser checks with real pointer drag, boss lock, exact energy charge, and screenshots. |
| `qa_v43_pace.mjs` | Paired-seed bot pace comparison, full sample or `--quick`. Not a prediction of human results. |
| `START_HERE.md` | V43 handoff and build/playtest steps. |
| `NOTES.md` | Append V43 scope and outstanding playtest. |
| `CHANGES_v43.md` | This record. |
| `qa/v43/` | New V43 logs and simulated phone screenshots; no generated runtime code. |

## Verification
- Baseline clean V42: npm ci, npm test, npm run build, npm run test:integrity passed.
- V43: npm test passed (53 PASS lines; 3,000 corrupted saves exercised, zero crashes). Art/integrity checks 68 passed. Both regular and bundled offline builds passed.
- V43 specific Node checks: 10/10. Simulated phone pointer checks: 10/10.
- App flow: 19/19. Transactions: 11/11. Outfit and quick swap: 5/5. Short campaign controls fully visible at 320×568. Chest lid: 10/10 consecutive openings. Offline smoke: Classic default and home loaded.
- Simulated Chromium 158, not Safari or a physical iPhone. Standard installed Chromium was missing its binary, so a standalone Chromium test package was used outside the project. No browser dependency added to game.

## Small paired-seed pace sample
18 simulated bot matches (levels 2, 12, 32; two identical seeds per profile; no level 50 or human players). Rounded aggregate means from the per-level outputs:
- Classic: 5/6 wins, about 180 seconds, 24 card deploy/cast events per minute (both sides).
- Fast: 5/6 wins, about 167 seconds, 34 events per minute.
- Surge: 4/6 wins, about 113 seconds, 36 events per minute.

This tiny sample is a signal that the options increase action density, not proof of improved human enjoyment or balance. Fast is the recommended first iPhone test; Surge is intentionally more experimental. Refine only after the owner's playtest. The larger sweep was stopped to prioritize browser QA; run `node qa_v43_pace.mjs` for the broader sample.

### Additional browser results and limitations
- V42 navigation regression: 80/80 across the four tested viewport configurations. Interruption/booster regression: 12/12. Inbox: 15/16; a combined refused-save + warning assertion failed during the full sequence. Storage rejection was logged, and the isolated test `test_v43_warning.py` confirmed the save returned false and the visible warning appeared. The initial isolated attempt used RAF polling (disabled by the harness) and timed out; timer-based polling passed. Treat the full inbox discrepancy as an open regression check; no save or transaction logic was changed.
- Five-size old layout test printed two flags for `#cmp` inside the closed Rival & rewards details (320×568 and 360×640); the old checker does not filter descendants of closed details. A visual inspection also found short landscape options compressed by the new pace row. A final CSS-only landscape fix makes the mission section scroll while the Start Battle button stays fixed. Targeted landscape test passed (126px panel viewport, 239px content, 113px scroll, button position unchanged). The five-size sweep preceded the final landscape CSS-only fix; the final build and landscape-specific retest passed.
- The 390×844 drag and combat, 320×568 campaign, and 844×390 final landscape screenshots are in qa/v43. These are simulated screenshots, not a real iPhone. The broader historical browser scripts (including V39, menu-polish, V41 standalone, reward screen and other specialized QA) were not rerun in this session; do not treat prior V42 results as V43 results.
- Offline bundled build and startup smoke passed before the final landscape-only CSS addition; the final CSS is included in the normal build and will also be included when Claude runs `npm run build:offline`.
- Additional changed files: `test_v43_landscape.py` reproduces reachable landscape options; `test_v43_warning.py` isolates the storage warning with timer polling.
