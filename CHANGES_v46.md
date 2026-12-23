# Version 46 — combat presentation and character preview
Base: exact TowerDefense_V45_mobile_performance_source.zip (not V42, despite the new brief's older version reference). No GitHub or Vercel action.

## Changes
- New original articulated models for Anthem, Morrow, Spark, Leech, Aegis, Ember, Burrow, Colossus, Moss, Old Fang, Imp and Little Giant. These replace the old fallback meshes. Existing original fighters retain their identity and gain improved shaded colors and team crests; full Inspect meshes use smoother curves and separate metal/cloth finishes without extra material slots. Original HD card portraits are unchanged. The design favors recognizable large shapes at small scale, not realistic proportions. Battle models stay compact, with team rings visible; reduced graphics can disable expensive outlines. The 3D viewer now renders on its own navy pedestal with warm key and cool rim lighting and subtle idle rotation (disabled for reduced motion). Old fighter-template startup decoding is skipped when a custom model exists. This is not a claim of final production-quality art: custom painted textures, richer individual motion, professional art review and actual phone performance remain open.
- Damage numbers default on for new profiles (existing explicit setting respected), stronger hit/tower flash, small quality-scaled particles, capped damage labels and short defeat rings/particles. The existing Counter detection now marks both deploying and target unit positions plus a restrained shake; no counter rule or combat result is changed. Full-health small floating level labels are removed; damaged units keep their health bars. Castle bars are bigger with narrow-screen adjustments. Existing spell, tower and troop stats unchanged.
- Legal deployment regions are projected on the actual board from canDrop. Includes spell targets, tunnelers, lanes opened by destroyed towers and the hero-already-present lock; previews are display only. Existing aim range circle kept; a dashed lane guide for tower-targeting and charging units shows intended lane, not a guaranteed path. Deployment remains the existing tap, drag, lane buttons or keyboard route. Session-only contextual command tips for Surge, Counter and first invalid deploy; do not write new save keys.
- Portrait hand shorter, retains all four cards, no extra expand tap. Lane buttons at least 44px on portrait, castle meters stronger contrast. Existing Campaign/Deck/Collection navigation, selected card/scroll restoration, modal viewer, collapsed Boosters/Rival & Rewards and upgrade shortcut retained and checked rather than rebuilt. No reward/economy or campaign difficulty changes.
- Set version label/build stamp to 46.

## Files
- fighter-art.js: original models, material finish, mesh detail, team crests and pose selection.
- game.js: version, damage-number initial preference, startup, Inspect scene, presentation feedback, deployment rendering and context tips, overlay bars and debug-only visual snapshot.
- deploy-visual.js (new): display-only legal-region derivation from simulation's canDrop.
- page.html, build.mjs: version stamp.
- visual-refresh.css: compact hand, touch buttons and castle HUD contrast.
- test_v45_models.mjs: report roster/outfit counts dynamically.
- test_v45_phone.py: parameterize expected version for regression reuse.
- test_v46_visual.mjs (new): legal-region and fighter coverage assertions.
- test_v46_phone.py (new): simulated low graphics and damage feedback checks, screenshot.
- capture_v46.py (new): same staged battle/Inspect capture routine for before and after.
- START_HERE.md, CHANGES_v46.md: handoff.
- qa/v46/: comparison images and test output. Older source and historical notes retained.

## Protected boundaries
Compared with exact V45 ZIP: sim.js, cards.js, meta.js, persistence.js, looks.js, vercel.json, OWNER_RULES.md, package.json and package-lock.json are byte-for-byte identical. Existing art portraits/music unchanged. No save format changes; existing damage-number preference reused. Surge remains the approved standard. No economy, rewards, quests, stats, rival/boss decks, or replay behavior changes. Do not reset the owner's save. No public deployment.

## QA
See qa/v46/QA_STATUS.md for completed and incomplete tests, measured simulation results, and capture notes.
