# Tower Defense

A lane-battle tower defense game that runs in the browser (Three.js, WebGL). Free to play, single page, no server.

## Play the supplied build

From the extracted project directory, run:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://127.0.0.1:8000/ in a WebGL-capable browser. See CHANGES.md for the V39 polish and QA report. The included build does not require installing Node dependencies to play.

## Run it

```sh
npm ci
node build.mjs        # builds dist/index.html and the music files
cd dist && python3 -m http.server 8000   # then open http://127.0.0.1:8000
```

## Deploy on Vercel

Import this repository in Vercel. `vercel.json` already sets the install command (`npm ci`), the build command (`node build.mjs`) and the output folder (`dist`), so no settings need changing.

## Test

```sh
node test_guards.mjs        # rule checks, all must pass
node qa_sweep.mjs 10 1-60   # headless balance sweep across all 60 levels
```

Working with an AI red-team? Read `START_HERE.md` and `CHANGES_TEMPLATE.md`. Version history and design notes are in `NOTES.md`.
