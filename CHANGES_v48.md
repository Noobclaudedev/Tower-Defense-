# Version 48: faster pace, a fair rival, saves that stick

Approved by the owner on December 24, 2026 after playing the V48 test game. Replaces Version 39 on the live site.

## Where this source comes from
The approved Version 42 + Surge source was never on GitHub. It was rebuilt from the V43 preview branch by undoing V43's visual extras and pace picker, and adding back Surge, the smoothness fix and the cloud save. The rebuilt game was compared with the build the owner played: apart from renamed variables, every difference was one of the edits listed here.

## For players on the live site (since Version 39)
- The V40 to V42 menu, rewards and results updates.
- 1.8x energy for both sides, 2:00 matches, 80 seconds of overtime. A button on the campaign screen switches to 1.5x.
- The rival gets the same energy as the player. Early rivals have weaker fighters: 80% strength on level 1, full strength by level 20.
- A slow phone no longer makes the rival play fewer cards.
- Rival card levels keep climbing after level 20, 2 levels higher from level 41. The level 50 boss is unchanged.
- The results screen shows how many cards each side played.
- Stars, coins and XP finish before the rewards open. Rewards play by themselves, then offer the next battle or an upgrade.
- Removed the battle call-outs: "Wipeout!", "Great trade!", "Counter!" and hero power names. Tower, overtime and tiebreaker messages stay.
- Saves carry over. The save format is unchanged.

## Changed files since the V43 preview
| File | Why |
|---|---|
| `game.js` | V43 extras removed; smoothness fix, save hooks, victory flow, pace button, card counts; call-outs removed |
| `sim.js` | Surge by default, new pace numbers, equal energy, early-rival strength, rival thinking limit, card counts |
| `meta.js` | Rival card level curve after level 20 |
| `cloud-save.js` (new) | Loads and protects the cloud save inside the Claude app; does nothing on the live site |
| `frame-quality.js` (new) | Picture quality follows real stutter, not a steady 30 frames a second |
| `page.html`, `visual-refresh.css`, `build.mjs`, `package.json` | Pace button, styles, version number, starting through cloud-save.js, new test |
| `test_fairness.mjs` | Level 27 check uses today's pace |
| `test_v48.mjs` (new) | Seven checks for the rules above |
| Removed: `test_v43.mjs`, `test_v43.py`, `test_v43_landscape.py`, `qa_v43_pace.mjs` | They tested the V43 pace picker, which is gone |

`vercel.json` is unchanged.

## Tested (simulated phone, not a real iPhone)
- `npm test` and `npm run test:integrity` pass.
- A Version 39 save (level 12) opened in V48 with its level, coins, gems and card levels.
- 12 save checks: storage wiped, refused, slow or missing cloud, and more.

Older browser scripts (`test_*.py`) were not rerun.

## Known issues
- Level 27 (double energy) may be too hard: the autopilot lost 8 of 8 at 1.8x and 4 of 8 at 1.5x.
