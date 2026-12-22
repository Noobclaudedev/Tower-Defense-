# Tower Defense: red-team pack (Version 34)

This is the game's readable source code, a playable build, and tools to test and measure gameplay. It is sent back and forth between two AI assistants (Claude builds, ChatGPT red-teams) for one owner, who playtests.

**Your job:** find what makes the gameplay worse and fix it in the source code. That covers balance, difficulty curve, rival AI, card design, bugs, exploits and feel. Then send back only what you changed, in the format at the bottom.

## Folders

| Folder | What it is |
|---|---|
| `play/` | The current game. Open `play/index.html` in a browser with WebGL (or run `python3 -m http.server` inside `play/`). Keep the mp3 files next to it. |
| `source/` | The code you edit. Build it into `source/dist/` with the steps below. |
| `qa/` | Baseline measurements from this version (`qa_report.json`, `sweep.txt`). Compare your results against them. |

## Build and test (Node 18 or newer)

```sh
cd source
npm install            # esbuild, three, purgecss, csso (sharp and gltf-transform are only for re-packing models)
node build.mjs         # writes dist/index.html plus the mp3s
npm test               # rule, save and fairness checks (test_guards, test_saves, test_fairness), all must pass
node qa_campaign.mjs --levels 1-60 --n 6   # realistic seeded campaign sweep through the game's own match setup
node qa_climb.mjs 2 60 # free-player climb, no boosters
node qa_sweep.mjs 10 1-60      # balance sweep: 10 matches per level, about 3 minutes
node qa_sweep.mjs 10 1-60 -1   # same, with the player one card level behind the rival
node test_rules.mjs    # card-by-card balance check (slow, about 3 minutes)
```

`qa_sweep.mjs` plays the real battle rules with no graphics: an auto-playing player deck against each campaign rival. A win rate is a scripted bot's, not a human's. Use it to compare before and after your change, not as an absolute target.

Browser tests (`test_app.py`, `t.py`) need Python Playwright and a server on port 8123 serving `dist/`. They are optional. If you cannot render WebGL, say so in your notes rather than guessing what the screen looks like.

## Where things live

| File | Contents |
|---|---|
| `sim.js` | **Battle rules, no graphics.** `K` = every card's stats. `fresh(opts)` makes a match, `step(G,dt)` advances it, `play(G,side,slot,x,y)` deploys a card, `canDrop` = legal placement, `freeCast` = free meteor booster, `bot` / `options` / `score` = rival AI, `adapt` = rival adjusting during a match, `rateOf(q)` = energy regen from rival skill. The board is 360 by 520, the river is at y=260, the player is at the bottom. |
| `meta.js` | **Progression and economy.** `levelDef(i)` = each campaign level: rival skill `q`, rival card level `e`, deck, rewards. `curve` / `RIVAL` / `rivalLv` / `EASE` = the difficulty curve. `MAXL` = 60 levels. Also XP, coins, `SHOP`, `BOOST`, quests, daily streak, medals, evolutions, season pass. |
| `game.js` | **Everything on screen**: 3D scene, menus, input, rewards, tutorial. Its sections are marked with `// ----` comments: save, renderer, view, interface, level map, cards, rewards, shop, reveals, tutorial, loop. |
| `cards.js`, `looks.js`, `sound.js` | Card art, colors and icons, sound effects. |
| `page.html`, `style.css`, `command.css`, `menu.css` | Page markup and styles. `menu.css` is the newest look (navy, glowing tiles). |
| `art/` | Menu art (WebP) and the Lilita One font, embedded at build time. Use them as `<span class="ar ar-NAME"></span>`. |
| `assets.js`, `assets_music/` | Packed 3D models and music. Do not edit. |
| `NOTES.md` | Full version history and the owner's feedback. Read the last few versions before changing anything. |

## Rules for changes

1. **Edit the source files, never `dist/index.html`.** Version 32 edited the compiled build, and it had to be ported back by hand.
2. Keep the save key `ps-save` and its fields. If you must change the save shape, add a migration in `meta.js` (`migrate`) so old saves keep their progress.
3. `node test_guards.mjs` must still pass. Add a check there for any new rule you fix.
4. Keep the game free to play: no real payments or ads, those come later.
5. Use plain words in anything the player sees, and US spelling.
6. Our own characters and art only. No names or art from other games.
7. Small, explained changes beat a rewrite. Say what you measured before and after.

## What we want most right now

- A difficulty curve a free player can climb. Levels 51 to 60 look too hard in the sweep (about 18% for an even bot), and levels 11 to 20 drop sharply after the first ten.
- A rival AI that feels smart but fair: no unfair energy, and readable plays.
- Cards that are too strong or too weak (`test_rules.mjs` prints a win rate per card).
- Bugs or exploits in deploys, the tiebreaker, boosters, rewards or saves.
- Anything that makes a match feel slow, confusing or unfair to a phone player.

## How to send it back

Return **one zip** named `TowerDefense_return_<short-topic>.zip` that holds:

```
CHANGES.md        <- fill in CHANGES_TEMPLATE.md
source/...        <- only the files you changed, at the same paths
qa/qa_report.json <- your sweep after the change (and before, if you re-ran it)
```

No `dist/` folder, no `node_modules`, and no rebuilt `index.html`: Claude rebuilds, tests on a simulated phone and updates the game.
