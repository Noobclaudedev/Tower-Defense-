# V44 QA status at packaging
Browser: Playwright Chromium with software WebGL, not Safari/iPhone. The concurrent suite suffered reload and screenshot timeouts. PASS means that entire file exited 0; partial PASS lines are not overall passes. Tests still running or queued at packaging are listed as incomplete. Do not use this preview as a release gate.

| Browser test | Status | Detail |
|---|---|---|
| test_app.py | FAIL / not completed | reload timeout |
| test_inbox.py | FAIL / not completed | reload timeout |
| test_tx.py | PASS | finished |
| test_v38.py | FAIL / not completed | reload timeout |
| test_v39.py | FAIL / not completed | reload timeout |
| test_layout.py | FAIL / not completed | screenshot timeout |
| test_v41.py | FAIL / not completed | screenshot timeout |
| test_menu_polish.py | FAIL / not completed | screenshot timeout |
| test_v40_lid.py | Incomplete at packaging | see raw log |
| test_v40_rewards.py | Incomplete at packaging | see raw log |
| test_v42.py | Incomplete at packaging | see raw log |
| test_v42_compact.py | Incomplete at packaging | see raw log |
| test_v42_layout.py | Incomplete at packaging | no completed result |
| test_v42_outfits.py | Incomplete at packaging | no completed result |
| test_v43.py | Incomplete at packaging | no completed result |
| test_v43_landscape.py | Incomplete at packaging | no completed result |
| test_v43_warning.py | Incomplete at packaging | no completed result |
| test_v44.py | PASS | 6 live integration checks |

## Retry results (longer reload timeout)
No retry completed at packaging.

## Extra historical Node checks
test_v35.mjs exit=0
test_tangible.mjs exit=1
test_rules.mjs exit=124
test_boost.mjs exit=124
test_boss.mjs exit=124
The replay payout assertion in test_tangible.mjs is an existing open owner decision. Rule/boost/boss exploratory simulations hit the 45s run cap.

Core Node suite, V43 pace tests, V35 integrity, V44 geometry, and both builds passed. Real phone testing is still required.
