# V45 — mobile rendering and deployment visibility

## User report and diagnosis
The owner's iPhone recording shows the original V44 Rivergate towers, Surge 2:06 and custom fighters, but the pause label incorrectly says Version 42. Both version labels in page.html were stale. The frame meter used a fixed 26 ms cutoff, so perfectly even 33.3 ms callbacks (30 FPS) were marked 100% slow, driving repeated quality downgrades. A screen recording or embedded WebView may cap callbacks, but the capture does not establish that cause. The player reported poor character population. We could not reproduce missing units in the staged mixed-army scene in the simulated browser: V44 and V45 both mapped 12 engine units to 12 visible models. This pass makes visual deployment and the crowded battlefield clearer rather than increasing the actual number of deployments without approval.

## Changes
- Use recent callback cadence rather than assuming 60 Hz. Delay percentage is relative to the observed 30/60 Hz reference, excluding suspended/hidden periods. A stable 30 Hz stream is not counted as entirely delayed. One lighter-tier probe is allowed at steady 30 Hz; continued steady 30 does not continually reduce quality. This is a frame pacing estimator, not hardware refresh-rate detection.
- Mobile begins at a more conservative balanced 1.15 renderer pixel ratio cap, down from 1.6, with antialiasing retained and UI/HUD pixel ratio unchanged. At equal CSS dimensions on DPR >=1.6 this reduces default 3D framebuffer pixel area by approximately 48%. No new setting or save changes.
- Early custom fighters use cached compact mesh geometry and Lambert lighting during phone battles. Full 3D Inspect and fallback portrait generation retain the original detailed meshes and Standard lighting. Body geometry across 20 fighter/team combinations falls from 101,160 to 63,760 triangles (37.0%). No model is removed. On the matched scene, render submissions fall from 247,646 to 167,074 triangles (32.5%); calls at that point remain 106. This is a renderer workload measure, not a frame-rate benchmark.
- Far background tree count and ground tessellation reduced on the phone path. Particle buffers submit only active points, not all 1,060 allocated slots. Decorative tower guards update at 15 Hz on coarse-pointer devices; live fighters and game simulation are not throttled. Prevent repeated canvas allocation for unchanged dimensions and redundant drawing when automatic quality changes.
- Lower purely visual entry height (28 world units instead of 105), with team circle and blob shadow fixed on the ground during entry and leaps; no change to spawn delays, placement, HP or attack behavior. Lower decoy emissive treatment keeps Kage's shape visible rather than a saturated silhouette. Team rings remain active at all quality levels. Custom outline can be removed at low/medium tiers to reduce work.
- Fix custom head bone name: the missing-HD outfit portrait fallback previously expected a bone named head, but V44 provided v44_2. Retain full-detail mesh in Inspect and portrait path. Reset pooled models to compact on mobile, key custom model pools by current team palette, and remove old preview ghosts/material/skeleton resources when cosmetics change. No economy or outfit ownership edits.
- Pause and menu labels now reflect V45.

## Files changed
- game.js: mobile quality, rendering, deployment visuals, version/debug, memory cleanup; no game rule changes.
- fighter-art.js: compact/full geometry, rendering materials, named bones, outline/detail toggles, disposal.
- frame-quality.js (new): pure cadence measurement and quality tier policy.
- page.html: title, both visible version labels and bundle entry.
- build.mjs: version constant only.
- test_v45_quality.mjs (new): stable 30/60, delayed frames, probe/recovery, invalid samples.
- test_v45_models.mjs (new): 20 team/model and 50 outfit combinations, detail transitions and geometry count.
- test_v45_phone.py (new): staged deployment visibility/reuse, simulated viewport, actual render counts, frame meter and version label.
- test_v45_cosmetics.py (new): browser test of real missing-HD outfit generation and Inspect.
- START_HERE.md, CHANGES_v45.md, qa/v45/* (new evidence, logs, status and screenshots).
No source art, sim.js, cards.js, meta.js, persistence.js, owner rules, package lock or vercel.json changes. No GitHub push. No Vercel deployment.

## Test notes
Fresh npm ci succeeded in an isolated directory with the same lock after an offline cache miss. Core tests pass (53 PASS lines, 3,000 damaged-save samples, 0 crashes). V44 geometry tests pass. New cadence logic, model/outfit tests and 390x844/320x568 phone checks passed. V45 offline build is 18.31 MB and the 430x932 offline phone smoke passed. The full browser regression suite is tracked individually in qa/v45/QA_STATUS.md; a timeout/unfinished test is not a pass. The shots are staged simulated Chromium renders, and the browser used software WebGL. No actual iPhone FPS guarantee; the owner's next playtest is required.
