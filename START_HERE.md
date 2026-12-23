# Tower Defense V44 — Rivergate graphics preview
Read OWNER_RULES.md first. Base: owner-supplied TowerDefense_V43_clean_source.zip, not an old branch.
 
## What changed
Ten original articulated 3D fighters, three spell sculpts and impact marks, rebuilt towers/bridges and terrain colors. Surge is the only selectable live pace (1.5× energy, 126 seconds regulation, 84 seconds overtime); weekly event modifiers remain intact. No other gameplay/economy changes. No save-format or persistence changes.
 
## Build and review
- `npm ci`, `npm test`, `node test_v43.mjs`, `node test_v44_art.mjs`, `npm run build`.
- `npm run test:browser` and `python3 test_v44.py` (Playwright Chromium; CHROME_BIN if needed).
- `npm run build:offline` for Claude's self-contained HTML. Do not send dist or node_modules back as source.
- Read CHANGES_v44.md and qa/v44 evidence. Preview branch only; do not merge into main.
 
## Owner's iPhone playtest
Play levels 1–15 and try the 3D Inspect view, direct drag, and all starter spells. Check unit recognition at actual battlefield size, motion/attack readability, slowdowns when many Rattlers are alive, and how frequently cards become actionable. Saving in Claude's artifact is being investigated separately; do not change it in this pass.
