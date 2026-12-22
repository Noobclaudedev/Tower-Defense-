# Tower Defense v36 — Deck menu redesign

Base: GitHub commit `be79ff8fb03eee69b62c6073bd74f9abb897be51`. This is a review patch, not a deployment. Files under `source/` correspond to the readable source files at the Git repository root (or the `source/` directory in the handoff ZIP). Apply them there and rebuild.

## What changed and why

- **Independent scroll area:** the deck and collection scroll, not the whole Deck panel. Selecting a card no longer calls `sheet.scrollTo({top:0})`. Its name, level, energy, copies progress, Watch, Upgrade (including cost), and Swap (when eligible) remain accessible in a persistent bottom tray. A compact original portrait confirms selection.
- **Art-first grids:** four columns for the eight deck cards and three collection columns on portrait phones (four in landscape), with larger full-bleed original art, a shaded footer for name/level, an energy badge, a stable green upgrade-ready arrow, and a clear selection border. Locked cards still show the unlock level. No new images, fonts or dependencies.
- **Two-tap swap:** tap an owned collection card's dedicated Swap button, then tap one of the eight replacement cards. The collection and other controls are temporarily hidden; replacement targets are brought into view automatically. The selected-card tray's existing Swap into deck action also works. Cancel returns to the prior collection position. Ordinary card taps select, never silently replace. A hero-for-hero restriction uses the original rule and an invalid target leaves the picker available to try another target.
- **3D view:** default portrait mode prioritizes cards; the existing model is revealed with 3D view and hidden again with Hide 3D. Landscape preserves a live model alongside the Deck and places the action tray at the bottom of its side column. Outfit selection opens the preview. Watch still invokes the original demo. Entering swap mode closes the expanded preview to maximize replacement space on small screens.
- **Details:** stats, quests and outfits stay in the existing expandable details panel. Stat deltas remain there rather than taking permanent space. The max-level display reflects the existing `TOP` cap.
- **Render efficiency:** reuse the existing portrait grid DOM if the rendered card content is unchanged, and update selection attributes directly. Embedded HD images no longer get reparsed on each card selection or an unchanged rollback. This was added after the failed-storage test crashed Chromium during the earlier implementation; the focused failed-storage regression then passed.
- **Touch and accessibility:** 44 px minimum for the main Deck controls, sort, deck slots, quick-swap buttons and outfit swatches; keyboard focus styling; accessible card names, readiness and selected state; safe-area padding; native vertical scrolling. Existing navigation is retained.

## Integrity

- All requested IDs remain (`up`, `us`, `wa`, `ros`, `ben`, `dks`, `cdd`, `fts`, `tw3`, `hn`).
- The original Upgrade handler, coin/copy deductions and gem confirmation via `ask()` and `tx()` were not replaced. The new quick-swap shortcut routes into the same replacement handler. The deck replacement and saved-deck switch now use the existing `tx()` wrapper so a refused save rolls back the mutation; no schema, costs, card stats, battle rules, asset files or save key were changed.
- Existing `#dkt` deck advice remains. No changes to `dist/index.html`, no third-party dependencies, and no GitHub push/deployment.

## Verification

| Test | Result |
|---|---|
| `npm ci` | Passed; lockfile retained. |
| `npm test` | Passed on final source: 53 guards/save/fairness assertions; 3,000 malformed-save fuzz cases, 0 crashes. |
| `npm run build` | Passed on final source. Generated build not included. |
| `python3 test_app.py flow` | Passed 19/19 on final source, including old saves, outfits, saved decks, shop and battle. |
| `python3 test_layout.py` | Passed: no element outside the screen at 320×568, 360×640, 390×844, 430×932 and 844×390. |
| `python3 test_tx.py` | Passed 11/11 on final source (including upgrade refusal, retry and damaged-save recovery). Earlier runs crashed Chromium on the failed-upgrade path; after preserving the existing portrait DOM, the entire suite completed. |
| Focused Deck interaction checks | 64/64 across 390×844, 320×568, 430×932 and 844×390 on the visual redesign; selected actions in viewport, ≥44px key controls, scroll retained on selection, actual upgrade, cancel, two-tap replacement, 3D toggle. |
| Final focused save/swap checks | 8/8 after the portrait renderer fix: all eight targets visible at 320×568, expanded preview closes for swap, refused replacement and deck-slot writes rollback and retry, gem-copy confirmation/cancel preserves gems. |

## Screenshots and limits

The six PNGs in `screenshots/` are actual Chromium renders, not mockups. Before/after pairs use the same test fixture and viewport, with Kage selected. The baseline includes the game's transient unlock notice; the after render omits that temporary notice for a clear view. Additional after screenshots show the larger phone and landscape. The final caching fix does not alter the visual layout.

Testing used Playwright Chromium with software WebGL and simulated mobile viewports/touch; not physical iPhone hardware, iOS Safari, or the Claude app webview. Real device checks of safe areas, scroll feel, 3D performance and orientation changes remain recommended. The 320px screen necessarily scrolls to reach the collection; actions remain visible and there is no manual scrolling between selecting and upgrading or replacing a card. On a locked card or non-upgradeable card the existing eligibility/cost messaging is preserved.
