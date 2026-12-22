# Tower Defense V35 — art and integrity preview
**Prepared December 21, 2026. Review-only; not deployed.**  
Base: the supplied V33 complete source plus Claude's V34 integrity delta. The V35 source patch is to be applied **after** V34. No combat balance, card stats, drop odds, cost, or progression curve was deliberately changed.

## 1. Player-facing art integration
- Six unique 512 × 512 original portraits: Grimm, Kage, Havoc, Volt, Rattlers, Aegis. They are embedded WebP images used by the real deck/hand/reward/versus UI through `K[k].img`.
- Thirty new outfit portraits (Gilded, Glacier, Inferno, Phantom, Champion on each of those six fighters), also native 512 × 512. `paintArt` resolves the equipped variant; removing an outfit returns the original image. Other cards continue to use actual 3D renders; equipped legacy portraits render at 600 × 720 rather than 300 × 360.
- Actual three-, four- and five-star chest art: six 512 × 512 transparent closed/open WebP sprites, animated in the existing reward canvas. The two lower tiers retain the 3D chest renderer. Existing upgrade taps, skip, particles, sound and actual loot are retained. New illustrated vault background, reward tiles, labels and brass/purple visual theme. No decorative UI elements that imply fictitious rewards.
- New illustrated coin, emerald, evo shard and fast-energy art; existing full-start and other booster images now correctly fill tiles. All twelve items from the user's example can be reviewed in-game.
- Existing Crystal Hollow has a batched peripheral crystal decoration mesh; no hitboxes, path changes or extra unit effects. Greenfield and other arenas retain the existing original 3D scene. The new illustrations are not a substitute for new 3D character meshes or complete arena-texture replacement.
- Local-only `review.html` opens the existing renderer with sample chest presets and all five outfit options. The URL uses `?debug=1&review=1`, with review saves namespaced separately. Do not include this harness in the production deployment. Running a normal game still uses the original save keys.

## 2. Independent red-team findings and fixes
| ID | Risk | V35 change | Verification |
|---|---|---|---|
| RT35-01 | Critical: V34 could remove a pending chest and mutate live balances despite failed persistence. | New `claimInbox` creates a candidate state, persists first, then commits live state. Failed writes leave the inbox and balances unchanged, suppress the success sound and allow retry. | Unit test and actual forced QuotaExceededError on reward opening. |
| RT35-02 | High: null/missing balances, fractional levels/stars, missing inventories, invalid booster IDs, invalid chest sequences and duplicate pending IDs could pass V34 validation. | Validate current schema counters and inbox entries; safely normalize optional old-save display/cosmetic fields. Damaged main save still falls back to a valid backup. | Existing 50 rule/save/fairness checks plus new malformed-state tests. |
| RT35-03 | High: a failed rolling-backup write could prevent an otherwise viable primary write. | `commitSave` validates raw and serialized records, writes/verifies primary first, then attempts backup rotation. | Mock quota failure on backup, verified primary. |
| RT35-04 | Medium: malformed stored replay snapshot can feed invalid cards/levels to a battle. | Validate snapshot shape/levels/deck; use previous stored rival level or deterministic level definition when invalid. | Regression test. Schema remains V13. |
| RT35-05 | Medium: overlapping currency animation may display stale balance after a purchase; loading tips interval continued after load. | Per-element animation revision rejects stale frame callbacks; clear loading tips interval after success/failure. | Code inspection and general browser flow. |
| RT35-06 | Medium: chest render did 12 offscreen renders per tier although only two were used. | Predecoded HD sprite tiers use no offscreen chest rendering; two fallback tiers produce only open/closed endpoints: 60 to 4 capture renders with successful sprite decoding. Shared character GLTFs are parsed once, then skeleton-cloned before character-specific prep. | Successful build, browser rendering and character/outfit regression. |
| RT35-07 | Medium: V34 booster tiles could be blank and title/Skip placement overlap; a landscape grid could overlap its own rows. | Explicit image box dimensions, responsive grids, fixed Skip placement, labels and CTA. | Actual 12-item screenshots at multiple viewport sizes; overlap test strengthened after catching landscape issue. |

## 3. QA and performance
- V34 supplied rule regression: **50/50** reproduced locally. New V35 suite: **68/68** including compiled asset embedding, 36 distinct portraits, six chest sprites, corrupt-save checks, failed-write retry and bad replay fallback.
- Browser: actual Chromium/SwiftShader, simulated phones, not physical iPhone/Android. Test reports inside `qa/` provide the exact executed results. A test harness screenshot timeout during the first pass was solved with direct browser screenshot capture; it was not a gameplay exception. An early experimental geometry merge bug was corrected before final packaging.
- Outfit validation: exercised all 30 new equipped card-art mappings, decoded native 512px artwork, verified five unique variants per character and exact original-art restoration. V34 has live 3D outfit material colors; those remain in battle; newly illustrated trim and geometry are **not yet imported as full 3D model changes**. In an earlier run the existing five skins on each of the six were also separately rendered as legacy 600 × 720 portraits.
- Seeded campaign smoke test, no boosters, starter policy, 2 games each: L1 2/2, L24 1/2, L50 0/2, L60 2/2. Every result (except runtime) exactly matched V34. This is a small scripted paired sample, not a human win-rate estimate or the full 60-level sweep. `sim.js` remains byte-identical.
- Startup workload drops: six default portrait WebGL renders avoided, up to 30 equipped new portraits avoid WebGL capture, chest capture renders 60 → 4, shared GLTFs parsed once per source. Actual mobile FPS, peak heap, GPU upload time and cold-start duration were **not measured**. HD art increases the raw built HTML from about 4.95 MB (V34) to about 10.0 MB (V35); compressed transfer and mobile memory need measuring before deployment. No unsupported FPS claim.
- Physical-device launch, real touch, GPU performance, and Safari/WebKit storage testing remain release gates.

## 4. Outstanding security/design work for Claude (do not silently change balance)
1. **P0 — durable transactions for all earning and spending.** V35 makes *chest credit* atomic, not every save mutation. Review `grant` callers, `buyG`, first-win/daily/medal/pass claims and upgrades for storage refusal between mutation and commit. A storage-denied device cannot guarantee a durable earn. Use the same candidate/commit approach or an explicit pending transaction with idempotent retry. Add fault injection per pathway. Never double-charge or double-reward.
2. **P1 — deeper schema and backup recovery.** V35 rejects corrupt critical V13 data but does not validate every optional nested season/quest/log field. Fuzz backup import (malformed types, huge counters, invalid season rows), ensure readable errors and no crash. Keep safe v6–v13 migrations; do not reset healthy progress. Distinguish a blank save from corrupted data and preserve damaged payload for recovery when feasible.
3. **P1 — planner snapshot consistency audit.** V34 fairView masks hidden hand, and its regression passes. In `sim.js` the planner's auxiliary `planTaste`, `read` and wait scores still consult live `G` rather than the same `P.snap` used for rollout; timing could influence score ordering. Investigate with seeded, frozen-snapshot tests. Draw scoring also currently uses a loss-style terminal penalty; test neutral utility separately. Do not bundle these behavior changes with the graphics release without paired campaigns.
4. **P1 — mobile graphics release gate.** Measure on a real iPhone and budget Android. Test board during large swarms, all reveal tiers including upgrades 2→3, skip, rotate, pause/reload and reduced motion. Measure compressed initial JS/HTML, decode and memory. Consider lazy independent WebP requests/cache if the single-file format becomes too heavy. No lower quality art without showing comparisons.
5. **P2 — art parity.** After approval, extend the 512px illustrated default/outfit style to the other twenty cards, and build actual optimized 3D material/mesh variations (gold engraving, ice crystals, molten armor, phantom accents, champion trim) using the existing model pipeline. Ensure opponents' team identification stays obvious. Show before/after live battle screenshots before merging. A complete arena redraw is a separate art pass.
6. **P2 — level 50.** Keep the boss as-is in V35. Separately test a single-card alternative against the original on identical seeds, decks, levels and booster conditions; use real-player playtests to decide. Do not make an unapproved boss balance change.

## 5. Efficient Claude prompt (copy with the V35 handoff ZIP)
```
You are maintaining my original Tower Defense game. Apply the attached V35 delta
to the already-merged V34 source; do NOT reset saves, modify unrelated assets,
change reward odds/card balance, push GitHub, or deploy.

A. Review CHANGES/QA. Run npm ci, npm test, npm run build, then npm run test:integrity.
   Run browser app, inbox, visual and art-review checks (CHROME_BIN if necessary).
   Compare screenshots at 320x568, 390x844, 430x932 and 844x390.
B. Work only on red-team issues P0 and P1 in the report, in separate small commits.
   First record a failing regression for each issue. Use candidate-state commits
   and fault-injection tests. Preserve old save migration and all earned rewards.
C. Keep gameplay sim behavior unchanged until you document a seeded paired
   experiment and I explicitly approve balance changes.
D. Measure real-device graphics performance and identify payload/memory bottlenecks.
   Keep the new 36 portraits, 6 chest assets and vault art intact. If a new mesh
   or arena art update is needed, show several finished options and actual live-game
   screenshots; don't claim static illustrations are new 3D models.
E. Return the minimal changed source patch, exact commands/results, explicit
   unresolved risks, before/after screenshots, and a new review-only build.
   STOP for my approval before shipping or pushing anything.
```

## 6. Build / review
```bash
npm ci
npm run build
npm test
npm run test:integrity
# optional browser check with a Chromium executable:
CHROME_BIN=/path/to/chromium npm run test:browser
CHROME_BIN=/path/to/chromium npm run test:visual
# Preview only; never copy review.html into a production release:
cp review.html dist/review.html
cd dist && python3 -m http.server 8080
```
Open `http://localhost:8080/review.html` for safe art presets or `http://localhost:8080/index.html` to play. The downloadable playtest ZIP already contains both pages and soundtrack files.

## Final local run summary
- 50 existing Node pass lines; 68 new integrity/asset pass lines.
- 19 app-flow pass lines; 16 inbox/save pass lines; 19 visual pass lines; 1 reviewer integration pass line.
- Four 12-item simulated viewport summaries: 320×568, 390×844, 430×932, 844×390.
- Arena simulation on L1 and L53 started and rendered; original arena 3D artwork retained, no claim of a full 3D replacement.
