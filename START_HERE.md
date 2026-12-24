# Start here

Current version: 48. Read `CHANGES_v48.md` first.

- Build: `npm ci`, then `node build.mjs` (output in `dist`). Tests: `npm test`.
- Pushing to `main` updates the live site on Vercel. Only do that when the owner says so.
- `cloud-save.js` runs before the game and starts it. Outside the Claude app it only passes saves through to the phone's storage.
- Still open: difficulty of level 27, and the character art (one benchmark character first).
