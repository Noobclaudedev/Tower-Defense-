# V44 — Rivergate graphics preview
Source: the owner-provided V43 clean source ZIP. Baseline npm ci, npm test and npm run build passed. No old branch was used as the working base.

## Visual design
The new 3D miniatures are built from original geometry, with the existing card portraits as design references. This is not a texture recolor: the bodies, armor, hats, faces, shields, weapons and props are built and individually articulated. Grimm's blue shield and crest, Shade's hood and crossbow, Havoc's orange gear and bomb, Volt's purple hat and staff, Kage's magenta hood and twin blades, Rattlers' skull and scarf, Brunt's gauntlets, Balm's mint healer palette, Brine's shield and Gaff's hook identify the units. The other early spells are original Meteor, Frost and Bramble 3D sculpts. The existing attack projectiles, hits, sound and death effects remain; new spell impact marks accompany existing spell effects. Walk, attack, casting, throwing and death rig motions are separate. Existing team markers are stronger. Outfits use the existing palette values without changing ownership or prices.
 
Rivergate towers are original stone keeps with team-colored roofs and banners. Stone bridges have trim and lantern-like gems, the terrain has more contrast and the first arena ground palette is cooler. No change to arena dimensions, spawn/collision or tower hitboxes. Later unlocked fighters outside this pass retain their prior models.
 
The body mesh shares geometry across units of the same palette, uses seven bones, and renders in two passes (body and silhouette outline); Havoc has a third held bomb pass. Body geometry ranges from 3,664 to 6,444 triangles. This is not a promise of real-device FPS: the simulated browser was using software rendering. An actual staged live combat smoke check reported 91 calls and 200,814 triangles in its specific scene. Normal build 5,217,073 bytes versus 5,200,556 baseline (+16,517 bytes). Offline build 18,303,083 bytes (18.30 MB decimal), under the 25 MB target. Original asset files are byte-identical. New geometry is code, not large texture or model downloads.
 
## Pace
Surge is the production default (1.5× energy, 126s regulation, 84s overtime) for campaign, tutorial, bosses and events. The pace picker and lock are removed. Existing event modifiers, twists and card cooldowns are preserved. Classic and Fast profiles remain in the simulation solely for repeatable QA comparisons. Existing saved interrupted-match state is not rewritten; the persistence owner is handling Claude's storage issue separately.
 
Paired screening: 2 fixed seeds per level 1–15 per pace, starter deck at baseline rival level, adaptive bot, no boosters, 1/30 step. Classic 24/30 (80.0%), Fast 22/30 (73.3%), Surge 23/30 (76.7%). Surge averaged 54.1 spawn/cast events per match vs 51.5 Classic; counts include both sides. The sample is much smaller and its setup differs from Claude's 660-match check. These are bot results, not player win rates; do not infer that balance should change. Surge levels 13 and 15 had 0/2 wins in this screening; levels 1–4 were all wins. Per-level counts are in qa/v44/early-*.json. No difficulty adjustment was made.
 
## Changed files
- fighter-art.js (new): actual original custom fighter geometry, color palettes, shared mesh cache, seven-bone rig and animation adapter.
- arena-art.js (new): original tower/bridge geometry, spell sculpts and marks.
- game.js: connects the original assets to battlefield, Inspect and spell visuals, sets the single live pace, removes selector logic, updates version.
- looks.js: Greenfield palette only; existing cosmetic data unchanged.
- sim.js: default pace changes to Surge; explicit QA pace profiles retained.
- page.html: removes selector, updates version.
- visual-refresh.css: removes unused selector CSS.
- build.mjs: version label only.
- test_fairness.mjs: expected default rush rate accounts for Surge.
- test_v43.mjs: tests new default while retaining explicit pace comparisons.
- test_v43.py: tests picker removal, boss Surge and existing drag deployment rather than obsolete picker.
- test_v44_art.mjs (new): geometry, finite vertices, palette separation, mesh caching and pose regression tests.
- test_v44.py (new): actual browser starts and combat rendering checks.
- qa_v44_early.mjs (new): paired early-level simulation.
- capture_v44.py (new): staged phone-size render comparison.
- START_HERE.md, NOTES.md, CHANGES_v44.md: handoff and owner notes.
- qa/v44/: new screenshots, comparison board, seed result JSON and raw test logs. Before screenshot set is from the untouched V43 build, after is V44. The battle staging contains real engine units; some timing differs in the before shot (intro/spawn effects) and is not a frame-perfect comparison.
 
## Protected files
Verified byte-for-byte identical against the attached archive: meta.js, persistence.js, cards.js, vercel.json, OWNER_RULES.md, original art and audio. No reward, save, card, rival deck, cost or level 50 boss design edits. No main-branch updates.
 
## Test evidence and handoff
See qa/v44/logs for raw results. Core npm test, V43 pace Node checks (10), art checks (68), V44 geometry/animation groups (19), normal and offline builds passed. V35 integrity passed. Real simulated-phone V44 integration passed tutorial/boss/event Surge, live fighters and spell rendering (6 checks). Transaction suite passed. A legacy replay-payout test asserts a rule that the owner has explicitly left open; it failed on unchanged economy code, not corrected in this version. Browser suite was launched but several software-renderer navigations/screenshots timed out; it is not a clean full green run. See final QA_STATUS.md for exact observed status. No real iPhone or Safari/Claude artifact test was performed. These are preview files for Claude's independent red team, not production-ready certification.
