# Tower Defense V46 — character and combat polish preview

Read OWNER_RULES.md first. Use this source rather than rebuilding from the old V42 branch. The owner wanted higher character quality, clearer combat/deployment, a compact hand and retained menus. V46 builds on V45's mobile performance changes and standard Surge.

Run:
- npm ci
- npm test
- node test_v44_art.mjs
- node test_v45_models.mjs
- node test_v45_quality.mjs
- node test_v46_visual.mjs
- npm run build
- python3 test_v46_phone.py (Playwright Chromium, CHROME_BIN if needed)
- npm run test:browser and remaining versioned suites
- npm run build:offline

See CHANGES_v46.md and qa/v46/QA_STATUS.md. Use the offline build in Claude; test on the owner's physical iPhone before merging. This is a preview; do not push to main, modify save/persistence or reset player progress. No protected rules changed. Actual hardware FPS and final production art quality are not verified.
