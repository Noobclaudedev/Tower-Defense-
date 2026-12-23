# Tower Defense V41 — Mobile navigation preview

Base: V40 preview commit e7ac5a489a2c81462918d38bee4f247cd623d749.
Owner's iPhone recording showed clipped victory dialogs (1:56, 5:38),
a cramped deck collection (2:04), and a large rewards banner (5:47–6:03).

## Changes
- Campaign: Start Battle stays below the scroll region and immediately above the persistent bottom tabs. The map and campaign panel no longer cover one another in portrait; the map centers on the current level. Remove the version footer from primary menus; show V41 in the title and settings.
- Deck: explicit Deck and Collection views, Next upgrade shortcut, bigger portraits on tall phones and compact cards on short phones. Character details (stats, quests, outfits and mastery) get an isolated view. 3D/Watch remain optional; selection and upgrade actions stay reachable. Quick Swap from Collection still uses the original two-tap transaction and hero restrictions. All existing IDs remain.
- The green Upgrade action is now coins-only. Missing copies get their own distinct button and the original purchase confirmation/transaction; no automatic substitution under the primary action. Copy purchase is rechecked at confirmation.
- Rewards: claimable content, inbox, daily login and drops appear before progress and event stats. Remove the large decorative 3D banner on portrait. Fix the daily claim callback: assigning claimDaily directly as onclick passed the MouseEvent as its quiet flag, granting the reward without refreshing the UI. Use an explicit non-quiet call, preserving transaction behavior and streak rules.
- End-of-match dialog: the oversized result previously scrolled as an outer modal, allowing the heading to disappear above the visible viewport. It now uses a bounded flex dialog with a fixed title, a single inner scrolling body, and bottom action buttons.
- Shared navigation and controls: 180 ms opacity transitions, 44px primary touch targets, safe-area padding, no duplicate repaint on repeated taps of the active tab. Portrait full-screen menus suppress covered 3D updates; optional preview remains.
- Original art/fonts, combat, levels, costs, rewards, save schema and key, audio, and battle rules are unchanged. No external assets or libraries added.

## Verification
The Node suite passed (including 3,000 damaged saves, zero crashes). Normal build succeeded using the existing locked dependencies; an offline npm ci could not complete because one package was not cached. V40's lockfile is unchanged.
Chromium/SwiftShader tests simulate phone viewports, not physical iOS Safari or the Claude artifact runtime. The new test_v41.py covers tab switching, CTA visibility, daily refresh, upgrades, confirmed purchases, swaps, details and results. Actual iPhone interaction, frame pacing and embedded viewport behavior require owner testing.
Release to a separate V41 preview branch only. Do not promote to production until owner approves the iPhone playtest.

## Claude handoff
Use the existing files; do not regenerate the game. npm ci && npm run build; npm run build:offline creates a self-contained HTML. Open it exactly as supplied if Claude's artifact supports WebGL/audio/storage. Export a backup code from Medals and stats before switching storage origins. Playtest menus for five minutes before asking for more features.
