# V45 QA snapshot at handoff

Simulated Chromium software WebGL; no real iPhone test. A complete exit 0 is a pass; a run cap or incomplete run is not.

| Test | Status |
|---|---|
| test_app.py | PASS |
| test_inbox.py | Timed out at 180s; partial checks only |
| test_tx.py | PASS (direct run) |
| test_v38.py | Not completed at handoff; see log if present |
| test_v39.py | Not completed at handoff; see log if present |
| test_layout.py | Not completed at handoff; see log if present |
| test_v44.py | PASS (direct run, six checks) |
| test_v42_outfits.py | Not completed at handoff; see log if present |
| test_v40_lid.py | Not completed at handoff; see log if present |

Core npm test: PASS (53 PASS lines; 3,000 damaged-save samples, zero crashes). npm ci: PASS in isolated fresh dependency directory after offline cache miss.
V43 pace checks, V44 model groups, V45 cadence test, V45 model (20 team/model + 50 outfits), and real browser outfit fallback: PASS.
V45 phone 390x844 and 320x568 and offline 430x932: PASS; all 12 live units and all three reused Rattlers visible. Stable synthetic 30 FPS reports zero delayed frames.
Normal build 5,219,247 bytes; offline 18,305,259 bytes.
Baseline and after targeted phone captures use the same scene and 2x device-scale factor. Code uses different default 3D pixel ratio caps.
Actual end-to-end frame rate and thermal behavior need iPhone testing. Older historical tests outside the listed suite were not independently rerun. No production release or GitHub push.
