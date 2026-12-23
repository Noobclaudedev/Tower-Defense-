# Tower Defense V42 — navigation and presentation review

## Base and guardrails
Owner-supplied TowerDefense_V41_clean_source.zip, including OWNER_RULES.md. No work was copied from the older ChatGPT V41 branch. The owner has not approved any economy or balance changes, including the level 50 boss, replay payouts, draw accounting, weekly event rewards, replay drop limits, Quick Battle, mastery or display-font restoration. None were implemented.

## Changed files
| File | Change and reason |
|---|---|
| game.js | Cleaned up shared tab routing; separate in-memory Deck/Collection selection and scroll context; primary collection navigation, More menu, retained map scroll, actionable upgrade shortcut, fixed preview camera and preview-only light, immediate hidden-render suppression, clearer coin shortage, upgrade feedback, chest lighting. Existing purchase, upgrade, swap and reward transaction calls are retained. Outfit selection no longer opens the inspection modal automatically (which blocked Buy); 3D view explicitly previews the chosen outfit. |
| page.html | Bottom Collection and More buttons, stable campaign extras, independent inspection dialog, next-upgrade action near Upgrade, version title/script tag. Existing action/test IDs preserved except obsolete nested deck-list button replaced by existing tcd primary tab. |
| visual-refresh.css | Responsive nav, compact expandable campaign options, visible locked art, stronger selected-card elevation, fixed independent inspection, 180ms fades, reward glow and summary styling, safe-area spacing and reduced-motion rules. Existing system menu font retained. |
| build.mjs | Version marker 42 only. |
| test_app.py | Open Booster or More controls before exercising old flow; assertions unchanged. |
| test_v41.py | Open More to reach the existing Season/Shop buttons; assertions unchanged. |
| test_menu_polish.py | Recognize More as selected primary button while Season/Shop is shown. |
| test_v42.py | New mobile navigation, upgrade, ten chest sequences and geometry checks. |
| test_v42_layout.py | Five viewport geometry tests, rapid menu access and inspection stability. |
| test_v42_outfits.py | New outfit-purchase, explicit preview, quick swap and short-screen campaign regression. |
| START_HERE.md | Replace stale v34 handoff with V42 instructions. |
| NOTES.md | Append V42 history. |
| CHANGES_v42.md | This change record. |
| qa/v42/*.txt | Test output captured during development (including incomplete or failed runs). |

## Preserved
Byte-for-byte comparisons against the supplied source: sim.js, meta.js, persistence.js, cards.js, looks.js, sound.js, package-lock.json, vercel.json, OWNER_RULES.md. No original art or music changed. No new library, font, save field, drop roll, cost, balance, boss deck, payout, match/refund policy or XP rule. The UI-only changes do not add a transaction path. The 3D inspection light is removed on close; the battle camera and lighting remain unchanged.

## Presentation scope
The main improvement is navigation hierarchy and viewport stability. Chest artwork is existing approved art with stronger lighting and readable UI; this is not a replacement chest model or a new reward system. Upgrades use the existing sound and new post-transaction visual feedback. The campaign map and in-battle 3D models have not been redesigned. The inspection overlay uses the existing arena.

## Verification (simulated Chromium/SwiftShader, not physical iOS)
- Baseline corrected V41: npm test (53 checks plus 3,000 damaged-save probes, zero crashes), normal build, 19 app-flow checks, 16 inbox checks, 11 transaction checks, and V38 battle-interruption checks passed. The full baseline browser command was started; remaining V39/layout completion was not confirmed.
- V42 npm ci completed online after offline cache was incomplete; normal build passed; offline build also passed before the last compact CSS/label-only refinements. npm test passed (53 checks and 3,000 damaged-save probes, zero crashes). npm run test:integrity passed 68 checks. No package or lockfile changes.
- Development browser tests: 390x844 34 checks including ten consecutive chest openings with retained inbox credit; 320x568 15 checks; 41 geometry checks over 390x844, 320x568, 430x932, 360x640 and 844x390. Zero page exceptions in those runs. Actual card/CTA taps used for navigation; the ten chest openings advanced the real reveal state with the test hook, not ten physical touch gestures.
- V42 transaction suite: 11 passed. V40 reward-specific UI regression against V42: 23/23 passed at 390x844, including real button clicks, skip, a refused save and retry. Two HTTP 404 resource messages were observed during an overlapping rebuild; no JS exceptions. These are not physical-device FPS measurements.
- The full V42 browser command initially stopped at outfit buying: the preview modal hid the original purchase button. Fixed the presentation flow to make the preview explicit. Dedicated outfit regression subsequently passed outfit selection, preview return, cancel/confirm, and two-tap swap (with a harness selector correction). A further compact viewport check identified clipping, prompting the last CSS refinement. See exact logs.
- After the outfit fix: the full original app-flow rerun recorded all 19 PASS lines, including the outfit purchase, saved decks, Shop purchases and another battle. The stricter compact campaign check on the final build passed; both 44px optional summaries are fully inside the scroll region at 320x568 and Start Battle remains visible. The final normal build succeeded. The compact panel intentionally uses more vertical space on the shortest phone, leaving a smaller but scrollable map.
- test_v42_compact.py was added to isolate the stricter short campaign check (the earlier combined outfit smoke reached its last assertion before the compact refinements). Its output is in the QA logs.
- The entire npm run test:browser command has **not** finished successfully end-to-end on the final revision; legacy test_layout.py, the complete V38/V39 browser suite and all optional visual checks were not rerun to completion after the final changes. Run them on Claude's copy before any live update. No real iPhone or embedded Claude playback was tested on V42.

## Delivery
Source only, preserving all source paths and the owner rules. Screenshots are separate and show simulated viewports during the V42 refinement, not an iPhone recording or a production version. More extensive map and battlefield art, model replacement, and performance benchmarking are deferred. No GitHub push or Vercel deployment.
