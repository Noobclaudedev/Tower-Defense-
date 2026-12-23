# V46 QA — simulated phones, not a real iPhone

## Completed
- Clean npm ci: passed (55 packages); package lock unchanged.
- npm test: all rule, save, guard and fairness assertions passed. Fuzz: 3,000 damaged saves, zero crashes.
- test_v44_art.mjs: 31 geometry/animation groups passed.
- test_v45_models.mjs: 44 team/model combinations and 110 outfit combinations. Full body triangle aggregate 412,968; compact 155,384 (62.4% reduction relative to full Inspect geometry; not a measurement against V45).
- test_v45_quality.mjs: pass (30/60 frame classification, bounded probe/recovery).
- test_v46_visual.mjs: pass (canDrop equivalence across sampled board coordinates, both lane tower states, spell, dig, hero lock; entire troop roster covered, compact draw budget).
- Normal and offline build passed. Offline index is 18,315,435 bytes (18.3 MB decimal); below 25 MB. No actual device FPS claim.
- test_v46_phone.py: final 390×844 and 320×568 simulated phone smoke pass. Actual engine deployment produces visible custom fighters, damage feedback remains in LOW, team markers, valid deployment areas and aim stay present. Damage numbers default on for a new profile. Final narrow screen retest passed after bar spacing adjustment.
- Same staged 4-fighter scene: 126,650 tris normal vs 109,318 low (13.7% fewer); 71 vs 69 draw calls. Pixel ratio reduction is additional. This is workload measured in software Chromium, not hardware FPS. Dedicated full-detail Inspect scene is intentionally separate from the compact battle renderer.
- test_app.py flow retry: 19 PASS, exit 0 (first attempt timed out).
- test_tx.py: 11 PASS, exit 0.
- test_v42_layout.py: 41 PASS, exit 0, including 320×568 and 844×390. 
- test_v42_compact.py: 1 PASS, exit 0.
- test_v42_outfits.py: 5 PASS, exit 0.
- test_menu_polish.py: 24/24, exit 0.
- test_v45_phone.py (expected version 46): pass; 12/12 engine units visible, pooled Rattler group visible; version/quality labels and no page errors.
- test_v45_cosmetics.py: pass; missing HD outfit regenerates portrait and opens Inspect with compact battle model still valid.
- capture_v46.py: before/after matched 9-fighter scene, 9 rendered and visible in both; all 9 original custom models in V46, zero custom in the staged V45 set. Ten new Inspect screenshots, five matched before screenshots. Captures use an isolated debug profile, staged units, and may clear transient intro messages for inspection. A few hand draws differ because live deck order is randomized; this is not a paired-seed gameplay comparison.

## Incomplete, not a release gate pass
- General test_layout.py timed out without a final result. 
- test_v42.py printed 50 passing assertions, including 10 chest openings and credits with no page errors on 390×844; process timed out in the next 430×932 run. Do not call full script passed.
- The longer browser regression batch was launched; only scripts with completed results above are certified. Remaining inbox, interruption, versioned pace/reward/chest tests need a full clean run by Claude; see browser-status.txt for additional completed results at archive freeze. No full-browser-suite pass claim.
- Actual iOS Safari and Claude app hardware, sustained late-match frame rate, thermal behavior, and real save recovery are not checked on a real phone by ChatGPT. User's existing persistence issue is outside this scope and unchanged.
- Art still uses stylized procedural models. While new silhouettes, identity, readability and presentation are stronger, high-end sculpting, individual handcrafted animations, texture authoring and final visual taste review remain work. In particular, some curved shapes still look simplified compared with the illustrated card portraits.
- A transient existing unlock toast can obscure the small-screen top of the board in a staged high-level profile. No changes to unlock or save behavior were made; this is a follow-up presentation item.
- Small-screen health labels are improved but very dense at 320×568. Recheck on device before shipping.
- No gameplay balance, save format, rewards, economy, boss or rival deck changes. No push. Preview only.

## Next action
Claude: rebuild from the source, run remaining tests fully, install offline V46 in the existing artifact without clearing its save, then ask owner for a short real-phone recording of two or three matches, including a low/high graphics comparison and at least one inspect. Do not merge into main until owner approves.
