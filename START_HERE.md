# Tower Defense V43 — controlled combat pace preview

Base: the owner's clean V42 source. Read OWNER_RULES.md before making any additional changes.

## What the owner requested
Try a more engaging match pace, improve direct deployment and bring the 3D art presentation closer to the original illustrated portraits. The owner approved working from V42 and graphical decisions; no other balance or economy changes were authorized.

## Run
`npm ci`, `npm test`, `node test_v43.mjs`, `npm run test:integrity`, `npm run build`.
Serve `dist/` with a local HTTP server (for example `python3 -m http.server 8080 --directory dist`). For the Claude artifact, use `npm run build:offline` and load the resulting self-contained `dist/index.html`. Do not add the build to the source zip.

## Playtest
Start an ordinary campaign level after the tutorial. Tap **Pace** to cycle Classic (original), Fast (1.25× energy, 2:33 regulation), Surge (1.5× energy, 2:06 regulation). Both sides receive the same energy multiplier. Classic remains the default on each fresh load. Bosses, tutorials, and events use Classic. Try the same level in each mode; drag a card directly onto the field or keep using tap/lane controls.

Review CHANGES_v43.md and qa/v43 for test evidence. Do not modify the save, rewards, pricing, card stats, or boss decks. Do not merge a preview into main without a specific owner approval. The visual pass updates existing materials and terrain; it does not replace the character meshes with custom models.
