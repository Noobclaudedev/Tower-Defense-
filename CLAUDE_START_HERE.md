# Claude handoff: Tower Defense V40
The owner rated V39 combat 7/10, reward satisfaction 2/10, character graphics 3/10, menus 3/10, return intent 5/10. ChatGPT implemented a narrowly scoped first V40 pass. Read CHANGES_v40.md first, then START_HERE.md, NOTES.md and prior change notes. Use the existing source rather than recreating the game. Keep the production deployment unchanged; review and test on iPhone first.

## Play in Claude
Attach the companion `TowerDefense_V40_Play.html` and ask Claude to open it as an interactive HTML artifact exactly as supplied (not rewrite or truncate). It embeds the original artwork, fonts, code and MP3s. If Claude's artifact sandbox restricts WebGL, localStorage, or HTML size, use the Vercel preview or a local HTTP server. The full source in this zip can rebuild the game: `npm ci && npm run build`; for single-file use `npm run build:offline`. Do not change gameplay rules or save keys. The preview and Claude may use separate storage origins; export a backup code from old version if transferring progress.

## Next playtest
Open a 1–2-star drop with the one-tap button. Use Reveal all in the middle of a different opening. Open a high-tier chest, check lid and summary scroll, upgrade from the deck, pause/resume during a match, compare audio and tap latency on iPhone. Owner should record 3–5 minutes in portrait. Do not add new reward currencies, card stats or monetization; focus on perceived quality.
