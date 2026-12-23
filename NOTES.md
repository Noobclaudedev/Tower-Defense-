# Pond scrap: notes for the next version (do not build until the user says go)

## Done in version 16
Cleanup (one stylesheet, emotes out with refund), picture quality fix, Gaff pull and stun sway, boosters (max 2, 12 gems, Fast 20, shield 50%), gems tighter, Wellspring slowed, levels 17 and 19 at 7 and boss 20 at 8, medals + stats + Champion outfits, versus screen, 3D chests, sky drops, rubble, flying crowns, cheering, torches and crests, ability card art

## Next version
- Standing wish: improve graphics, card art, rewards and animations EVERY version, toward Clash Royale polish, with our own characters and art
- RULE from the user: cards do NOT all need to be balanced. Some weaker cards are fine; players decide and experiment. Only change a card if it breaks the game (wins nearly everything, or is useless everywhere). So: leave Bramble, Kage and the Havoc/Grimm/Rattlers trio alone. Balm: leave alone. Wellspring: check only, change only if truly broken
- No card tips (read from the same answer): let players discover tricks like Frost freezing towers
- Boosters stay strong on purpose (user likes Fast energy being "pretty OP", for people who pay to get through very hard levels). So do NOT weaken it: price by strength, Fast energy about 18 to 20 gems, others about 12. Never tune a level so it needs a booster: free players must be able to win by leveling up
- User worries cards will all hit level 10 quickly, and guesses Catapult, Anthem, Morrow and Wellspring are OP (only Wellspring tests high). Simulated (chests opened at once, wins, losses and replays mixed): deck averages 9.2 after beating level 40, 8-card deck maxed after about 145 matches, ALL 16 after about 170. So he is right: everything runs out right after level 40. One card to 10 costs 5,480 coins and 131 copies; level 6 is only about a fifth of that. LONGEVITY (user): must work like Toon Blast, new levels forever. Rival decks are already generated from the level number, so levels can be made automatically in batches; what is hand-set is the 40 rival card levels and the world list. Make: a generator that follows the same rhythm (easy, easy, hard, normal, boss), tested by the climb simulation before each batch, plus level twists so they don't feel the same (double energy, stronger towers, short match, rival starts with a building). DECIDED: all three. Suggested order: (1) character medals and stats page, since the game already tracks most of it, (2) new cards together with levels 41 to 60, (3) raise max card level only when those levels exist, so there is something to use it on. CONFIRMED for the next version: (1) character medals and stats page
- Solo weekend event (suggested, not confirmed), levels 41+ with twists, higher max level

## Feedback on version 16
- Likes: overall look ("much better"), versus screen ("way better"), tower fall and flying crown ("looks good")
- Volt went from "kind of trash" to "much better now": the version 15 buff worked, leave him alone
- His phone on version 16: 60 frames a second, 0% slow frames, picture best. So there is room for heavier graphics next version (richer fighters, more effects). Check again after each version
- Level 20 boss (rival cards 8): beat it on the FIRST try, "actually pretty fun". Simulated players needed about 13 tries, so the simulation underrates him a lot. Level 15 took 2 tries, level 13 took 2. He won COMFORTABLY. And he skipped 3-starring many earlier levels, yet still got through. User: players should have to grind before reaching 20. DECIDED: both, star gates plus tougher bosses ("grinding stars seems like the move"). Fix: (1) boss 20 and later bosses harder (rival a level up, smarter play), (2) star gates: each new world (levels 6, 11, 16...) needs a number of stars, so players go back and 3-star older levels, which also earns coins and chests. Tune gates with the climb simulation so a player who never 3-stars must replay a few levels per world

- Rival defense is "perfect": hard to take even the first tower in an even match, harder after that. Keep the rival's defense as is; when making bosses tougher, add attack pressure, not more defense, so three stars stay earnable

- His winning push: Grimm in front, Rattlers behind, then Kage. Idea for tougher bosses: carry counters to that kind of push (splash like Havoc, Volt, Meteor against Rattlers; Gaff or Frost against Kage), or adapt to the player's most used cards (stats already track them). DECIDED: no adapting. Each boss gets a strong set deck of its own, hand-picked and the same every time (its game plan still varies), built with at least one splash card and one answer to divers, so pushes like his get tested without the boss reading his cards

- Boss fights must look different (user): own look per boss (crown or glowing aura on the castle, banners in the boss's colors) AND changed arena scenery, e.g. darker sky, storm or fire light, boss-colored flags and torches, own music intensity. Same layout, so rules and balance don't change

- Boss win: much bigger celebration (user). Boss castle blows up in slow motion, screen flash, big banner, and a collectible trophy per boss, shown on the stats page
- 3D chests still "rudimentary, a little basic": need way more pizzazz and dopamine. Ideas: chest glows and charges up with each tap (2 or 3 taps), lid bursts open with light rays, a shower of coins that flies into the counter and ticks up, cards fly out one by one and flip, rare and epic cards get their own build-up (darker screen, color flash, slower reveal), finale screen where everything lands. Make the chest a real 3D model in the scene (not a 12-frame picture) so it can bounce, squash and shake

- REPLACE chest types with star drops like Clash Royale's Lucky Drops (user). One reward box rated 1 to 5 stars, rewards scale with stars. Opening: tap about 4 times, each tap has a chance to add a star, so the build-up IS the dopamine. Mostly 1 to 2 stars, 5 stars rare (Clash Royale's 4-tap odds were roughly 32/44/20/4/0.3% for 1 to 5 stars). Every win gives one. Boss wins start at 2 or 3 stars, star gates and streak give bonus stars. DECIDED: drops open RIGHT AWAY, no timers, no gems to skip, so slots and the skip button go. Gems lose that use; that's fine (boosters, outfits, revive, copies, shop drops). Since replays also give drops, rerun the climb simulation so the grind still feels right; possibly fewer stars on replays. Existing chests in slots convert to drops. Shop sells drops with a guaranteed starting star level
- DECIDED: wins give a drop for the first 5 wins a day only; after that wins pay coins and XP. More drops can be bought with gems in the Shop. Show "3 of 5 drops today" on the win screen and map. Lives: considered and dropped again, unlimited tries stays
- DECIDED: first-time level wins and boss wins ALWAYS give a drop, even after the 5 a day
- Asked, not answered: should rare reveals wait a beat longer

- MORE CHARACTERS to unlock and work toward (user), with different abilities. Plan: go to 30 like his Grok prompt (14 more), spread one about every 4 levels across levels 41 to 90, plus a few earlier gaps. Ability ideas not used yet: shield bearer that blocks shots, bomber that dives at towers, sniper with huge range, cloner, thief that steals energy, giant that splits into two on death, banshee that slows attack speed, totem that boosts tower damage, tunneler that pops up at a tower, mirror spell that copies the last card. Each needs its own look (model, outfit) and card art
- MORE LEVELS past 40 (user): levels 41 to 90 with the level maker and twists, four more worlds
- MORE RANDOM REWARDS (user): drops should mix it up, not just coins plus copies. Random contents by star: coins, copies of random cards, wild copies (count for any card), XP, gems, boosters, rarely a whole new card early or an outfit. Card copies are what level cards up, player level comes from XP

## Keep as is
- Match length and format, overall difficulty (level 8 felt tougher, level 10 is a wall), simple screens
- Favorites: Kage, Brunt

## Later
- TEAMS ARE BIG for the user, modeled on Toon Blast: join a team, shared goals, a weekly event that starts every Friday, teams compete for gems. Needs accounts, a server and moderation (names, chat), so it comes with the real app. Never show made-up teams as if they were real people
- Step that works now without a server: a solo weekend event, Friday to Sunday, with a goal ladder (chests and gems) reset each week. Later the same event becomes the team one
- Business model modeled on Toon Blast: free to play, starter bundle, bigger bundles, monthly or seasonal pass, boosters, weekly event. DECIDED: no lives, unlimited tries, always. Income comes from boosters, chests, outfits, bundles and a pass instead. Real-money sales need an app store release, plus refunds, age and tax rules: later
- MOVED TO NEXT VERSION. Permanent quests (not daily): benchmarks per character like 'deal X damage with Kage', paying chests, coins or both, so people try every character. Plus a stats page that keeps lifetime numbers (like Clash Royale)
- New levels added regularly, effectively endless
- Clans with team goals (needs servers and accounts)
- Gems sold for real money; everything buyable can also be earned
- More characters, worlds

## Watch
- User turned on "Faster, simpler graphics" on the real phone: ask for the frames-a-second number

## Version 17 (updated)
- Star drops replace chests: tap 4 times to add stars, 5 win drops a day, first and boss wins always drop, wild copies.
- Star gates on each world from 11 on. Bosses use full look-ahead and fixed decks; stormy boss arenas, boss-down blast, trophies.
- Boss check (sim): decent player wins 5-65%, sharp 30-100%.
- Waiting on: screenshot of the error the user saw. Next: new characters with levels 41-60.
- 17.1: fixed blurry screens after a drop (drop drew by shrinking the shared canvas), fixed boss arena darkening on each retry. Sharing fix: code and models now inside index.html, music as mp3, since sharing only reviews images, video, mp3/wav and the page.
- Player at level 22: cards 7.6 vs rival 7.
- Level 26: player cards 9.1 vs rival 8, no losses in a while. User: too soft. Plan: rival card levels follow how strong the player is (never more than about half a level behind from world 4 on), sharper AI on normal levels from level 21, slower card upgrades late.
- User asked about Unity for better graphics. Answer: game is Three.js in the browser, not Unity. Unity can't be run here and its web builds are heavy on phones. Graphics upgrade path: glow/bloom, outlines, better lighting and shadows, more detailed models, richer arenas.

## Version 18 (updated)
- Harder: rival card level follows the player from level 16 (normal -0.4, hard +0.15, boss +0.4, past 40 -0.2), mixed card levels; smarter play on normal levels from 21; late upgrades cost more copies and coins (level 7-10).
- Seven new characters: Spark (28), Leech (33), Gust (38), Aegis (42), Ember (47), Burrow (52), Colossus (57). Old saves get any unlock they already passed.
- Levels 41-60: four new worlds (Mirewood, Sandsea, Crystal Hollow, Stormcrown), bosses at 45/50/55/60 with decks using new cards, four new team colors. Twists: levels ending in 2/7 Double energy, 4/9 Thick walls.
- Graphics: stronger white hit flash, color finish (richer color, contrast, soft vignette), new weather per new world.
- Sharing: AVIF test picture removed from the 3D library; user has shared with outside guests. Guests stay on the shared version until the owner moves it forward in the share menu.
- Not yet run: long climb simulation for the new difficulty. Ask the user how level 26+ feels.
- 18.1: drop no longer cut off (wider camera, bigger box). More punch per tap: chest squash, screen shake, glow and sun rays brighten with each tap; on a star upgrade a short freeze, a white ring and a big word (Upgrade! / Big upgrade! / Huge! / LEGENDARY!).

## Next version plan (user, Dec 17 evening)
- Goal: endless game, maybe 3000+ levels. User at level 30 with cards 9.9 vs cap 10, so stats alone can't carry difficulty.
- No max card level: cards keep leveling forever for stat grinders. Copy and coin costs keep growing steeply, and each level adds a bit less. Rival level keeps following the player (rivalLv), so grinding helps but never trivializes. UI must handle levels past 10 (badges, stats, medals).
- Evolutions: a card at a set level (around 10) can evolve into a second form with an upgraded ability and a new look. Evolution shards come from drops, and extra copies can feed them.
- Ability quests per character: quests tied to each card's ability (e.g. Grimm: shield 2000 damage with the dome; Gaff: pull 20 enemies; Leech: steal 15 energy; Burrow: pop-up blast hits 3 towers), paying coins, gems, shards or cosmetics. Separate from daily quests.
- Also proposed and not yet decided: a level generator (seeded by level number: world, twist, rival deck, boss every 5, sawtooth difficulty), more twists (sudden death, no spells, short clock, fog, rival starts with more energy), and level goals (win in under 2 minutes, 3 crowns, no tower lost). Ask whether goals are wanted.
- Stars = crowns (user): 1 star for one side tower, 2 for both side towers, 3 for the crown/castle tower. Replaces the old rule (win, take castle, lose no towers). Star gates may need retuning after this.
- Stars only count on a win (a loss keeps no stars, even with towers down).
- End of match: go straight to rewards (no long crown-by-crown screen), so players get to the next level fast.
- Next level: both ways. 'Next level' after a win starts the battle right away; tapping a level on the map opens the level screen (rival deck, boosters).
- Battle: health bars only by default; a setting turns on damage numbers popping off fighters and towers.
- Boss taunts: one short line per boss on the versus screen (text only, no extra load). Only if it costs nothing in speed.
- Gems too easy (user). Today: drops 2★=1, 3★=3, 4★=7, 5★=18 gems; 2 per quest; 3 per player level; 2 per first 3-star win. Proposal: gems only in 4★ (2) and 5★ (6) drops, 3 gems only for finishing all daily quests, 1 per player level, 1 per first 3-star win, 5 for a first boss win. Gems become the bridge when you're underranked: boosters matter, paid gems feel valuable.
- Harder climb (user): from world 5 the rival sits a bit above you (normal around +0.3, bosses around +0.8), so you need to grind or use boosters. When the rival is above you, the level screen suggests a booster.
- Daily challenge level (pure skill, fixed decks): asked, not answered yet.
- Target: a free player affords about 1 booster a day. Plan: free income about 8-10 gems a day (all daily quests 6, plus level-ups, 4-5 star drops, first wins); boosters 8 gems, Fast energy 12. Run the economy sim to check.
- No daily challenge yet (user). Focus: more dopamine and hit feel in battle.
- Ideas to pick from: hype callouts (Wipeout! when a spell kills 3+, Counter! when your card beats the threat, Double kill), energy trade callout (+3 energy trade), card slam on play, last-10-seconds heartbeat countdown, overtime fire border, low-castle danger glow, slow-mo on the winning hit, coins flying into the counter after a win.

## Version 19 (updated)
- No max card level (TOP=999). Past 10: copies 48*1.22^(l-9), coins 2100*1.25^(l-9); stats +3.5% per level (was +8%); abilities stop growing at 15. Player level still caps cards (3 + level/2).
- Evolutions: level 10+ and 10 shards; +10% health and damage, ability +50%; EVO badge, pink-gold sparkles in battle. Shards from 3-5 star drops and ability quests.
- Ability quests: 3 steps per card, counted from real ability use (sim G.au); pays coins/shards, last step 2 gems. Cards tab dot when due.
- Stars = crowns, only on a win. End screen rows: One tower / Both side towers / Crown tower. Rewards pop up ~0.7s after the match.
- Gems: drops only 4★ (2) and 5★ (6); quests 0 each, 6 for all three; level-up 1; first 3-star 1; first boss win 5. Boosters 8, Fast energy 12.
- Harder from level 21: rival +0.3 normal, +0.5 hard, +0.8 boss over your average. Level panel suggests a booster when behind.
- Damage numbers off by default, toggle in the pause menu. Boss taunts on the versus screen. Hype callouts: Wipeout!, Counter!, Great trade! Last-10-seconds countdown ticks.
- Not done: level generator, more twists. Economy sim for gems per day not run in code; estimate ~8/day.
- 19.1: user reported card levels reset while map stayed at 31. A v11 save loads into v19 with levels intact, so cause unknown (maybe a different device or browser storage). Added a one-time repair: if map level is 15+ and deck averages under 3, cards are set to the rival level for that map level (deck +1), capped by player level. Asked user for a screenshot if still wrong.
- 19.2: user restarted (new save) and found early game way too easy. Rival now follows the player from level 4: levels 4-20 normal +0.3, hard +0.6, boss +1.0; level 21+ normal +0.5, hard +0.8, boss +1.2. Faster rival thinking and energy early (q starts at .3 from level 4). Found: look-ahead AI is no stronger than the simple bot (45% vs 43% head to head), so card level is the real difficulty lever; improving the rival AI is a future task.
- Team colors removed (user): no team color rewards on bosses, shop section hidden.

## Version 20 (updated)
- Rival brain: waiting no longer gets a free +400 (full energy now punished), look-ahead 13 s (was 5), the other side replies during the look-ahead with the simple bot, reads the player's energy (attacks when they overspend), supports surviving defenders, skips low-value spells, remembers the player's favorite lane within and across matches (save.pln). Head to head vs the simple bot: rival wins 75% (was 43%). Rival level offsets trimmed: 4-20 normal +0.1, hard +0.4, boss +0.7; 21+ normal +0.3, hard +0.6, boss +1.0.
- Backup code (copy and restore, two-tap confirm) and play log (last 150 matches, Copy play log) in Medals and stats.
- Economy sim (econ.mjs): 10 matches/day ≈ 11 gems/day while climbing, 5/day ≈ 5. Trimmed: 4★ drop 1 gem, 5★ 4, streak 5 and 10, all quests 4, first boss 3.
- Code split: per-character tables moved to cards.js. game.js still large; more splitting later.
- Load: character models quantized, page 6.6 MB to 5.6 MB.
- New characters have their own gear (shield, rocks, miner helmet and pick, vials, flames).
- slow.py: 4x slower processor at 360x640: median 5 ms, 90% 10 ms of game work per frame.
- Fixed: shard icon style clashed with the battle HUD 'You/Rival' panels.

## Version 21 (updated)
- Fixed: legs sideways and smeared models. Cause: v20 squeezed vertex positions (quantize), which breaks animated (skinned) characters. Now only normals and weights are squeezed. Page 5.8 MB.
- Card art: Kage's full black helmet removed (lower mask and headband, eyes visible), slash effect moved below his face; Rattler portrait framed wider.
- Difficulty: user beat levels 1-5 of v20 without ever feeling in danger. From level 4 the rival always uses the full brain; strength q = 0.8 + 0.02 per level (+0.15 boss, +0.08 hard), capped 1.3. Rival energy now as fast as the player around level 5 and ~14% faster by level 20.
- Movement: fighters now ease apart instead of stacking (heavier move less, buildings never move).
- Fixed a stuck "0.0s" on cards that just became affordable. Removed dead code.
- Watch: 20+ may now be too hard (faster energy + higher card levels + full brain). Ask the user, use the play log.

## Version 22 (updated)
- Camera: tilt 72° (was 62°), Clash Royale style: arena fills width, both king towers visible above the tray. User sent a Clash Royale screenshot as reference.
- Physics: knockback in sim (hits ≥90 shove away from attacker, light fighters fly further, buildings and towers never move, river-safe), flung tumbling deaths along the last shove, more bouncing rubble (meteor, big bombs, Colossus split, Burrow pop), scorch marks last 6 s, river splashes.
- Heroes (one per deck): Captain Brine (level 10, shield charge, 2 energy, 9 s), Moss (22, hex storm on the 3 strongest nearby, 2 energy, 10 s), Old Fang (35, roar: allies faster, enemies blown back, 1 energy, 12 s). Power button bottom right with cooldown ring. Rival uses hero powers (heroBrain). Rival decks max one hero. Players past an unlock level get the card on load.
- Tower defenders (Shop): Archer, Cannon (level 15: slow splash), Healer (level 30: weaker, heals nearby fighters). Rival bosses from 20 use cannons, levels 40+ mix cannon/healer.
- Season pass (Rewards): 30 steps × 10 points (win 3, loss 1, 3 stars +1), new season every 30 days, gems only at steps 10 and 20.
- Card voices: short synthesized bark per card when you play it.
- Checks: rival brain 83% vs simple bot, economy ~11 gems/day, speed fine.
- Not done (user skipped): replays, practice mode, weekly events.

## Version 23 (updated)
- Fixed: the hero power button showed as an empty purple circle with a pink dot when no hero was in play. Cause: a display rule beat the hidden attribute; now [hidden] always hides (also hid the leftover team color dots in the Shop).
- Tower health numbers: italic 900 Saira, 15px, thinner outline.
- Menus: richer sheet background, gold section headings with a fading line, chunky Clash-style panels (top highlight, 4px drop shadow, press-down on tap), green ready states, full-width booster rows, bigger matchup numbers, the "rival is stronger" hint moved under the row, rival deck cards outlined in their color.
- Cleanup: removed the team color picker code and markup, unused BMAT, skipT and MPAY. "1 shard" plural fixed.

## Next version proposals (user, Dec 18 evening, after v23)
- User reached level 7 without challenge; difficulty rose but the rival doesn't seem smarter. Asked about dynamic difficulty.
- Proposed adaptive rival: a hidden skill rating updated after every match (result, crowns, your towers' health left, energy wasted, match time); it sets rival card level offset, energy speed, reaction time and aggression. Rival decks built to counter the cards you play most (BEATS). Light in-match adaptation: if you're crushing, the rival switches to all-in pushes.
- Proposed UI/UX list: claim-all rewards, skip button on drop openings, one settings screen from home (sound, music, haptics, picture quality, damage numbers, text size), deck builder with average cost and suggestions, card info by long-press in battle, full-energy warning pulse, big Play button that always starts your next level, loss screen with one concrete tip and a counter card, interactive first-match tutorial, loading tips, swipe between tabs.
- Waiting for the user to pick.
- Correction (user): dynamic difficulty should happen inside a single match, not only between matches. Plan: rival reads the match live (crown and tower health lead, damage traded, energy you waste, how well your counters work) and adapts within seconds: plays sharper and faster when you're ahead, holds counters for the cards it has seen you play, learns your card cycle and lane habits this match, baits your favorite answers. Small capped energy edge (max ~15%) only when you're far ahead; mostly smarter play, not stats.

## Version 24 (updated)
- In-match adaptive rival (sim adapt()): reads how far ahead the player is (tower health, crowns, damage traded), smoothed. When the player leads: rival thinks up to 38% faster, favors attacks, and gets up to 15% faster energy (starts at a small lead). When the rival leads big it slows a little. It remembers cards the player has played and holds counters for them. Test: vs a stand-in player with 2 extra card levels, rival wins 41% (30% without).
- UX: settings screen from a gear on home (music, graphics, damage numbers, vibration, bigger text); Claim all on Rewards (quests and pass); Skip on drop opening; "Next: level N" button on the map; deck average energy and one tip; hold a card in battle for its info; full energy warning pulse; loss tip suggests an owned counter missing from the deck; ghost-hand drag hint for the first 3 plays; loading tips; swipe between tabs.
- Fixes: map sky band for world 8 covered worlds 9-12; claim-all clicked stale buttons.
- User plans to play until they lose; ask how far they got and for the play log.
- 24.1: user 3-starred level 2 in 40 s. Cause: levels 1-3 rival used the fixed beginner card level and a slow, mostly simple brain. Now from level 2 the rival matches the player's card level, levels 2-3 use the full brain with faster thinking, and live adapt raises rival sharpness (q up to +0.6, full brain once the player leads) as well as speed and energy (still max 15%). Stand-in player at level 2-3: 65% wins, ~3.5 min matches. Enemy tower numbers moved above the towers (archers visible).
- Proposed next UI/UX list (not built yet): see reply.

## Menu redesign request (user, Dec 19)
- Difficulty now good: user lost at level 7 and felt challenged. Watch later levels for "impossible".
- Keep the battle as is. Menus need to be more intuitive and less noisy.
- Upgrading must be front and center (today you scroll down the Cards tab to level up).
- Season pass becomes its own separate screen/tab.
- Proposed: card popup with a big Upgrade button on tap, green upgrade arrows on cards, own Pass tab with a reward road, slimmer level panel (details tucked away), medals/stats into a profile, icons in the bottom nav, one font family and one main button per screen.

## Version 25 (updated)
- Menus: five-tab bottom bar with icons and red number badges (Levels, Cards, Pass, Rewards, Shop). Cards tab: name, copies bar and Upgrade button at the top; stats, medals, ability quest, evolution and outfits folded under "Stats, quests and outfits" (red dot when something is ready); tapping any card scrolls back up. Cards ready to level up show a green arrow. Levels tab shows "N cards can level up" (tap goes to Cards). Level panel: rival deck and rewards folded under "Rival deck and rewards". Pass: own tab with a sideways reward road, Claim button, current step highlighted. Rewards: drops and quests, small links for Medals and stats and How to play. Menus use the Saira font throughout.
- Fixed: on Rewards/Pass/Shop the 3D camera sat inside the player's king tower (lineup hidden); now it frames the three lined-up fighters.
- Tests: flow test opens the folded details before outfit taps.

## Version 26 (live 1797714573-b973)
- Blur after upgrade: menus always full quality (tq()), size() on tier change and after evolve.
- Lag/tap delay: rival planning capped at 2 ms per frame (BUD in sim.js). Crowd frame work median 6.2->3.0, 90% 9.2->5.6 ms. Rival still 78% vs simple bot.
- Menus tighter: smaller gaps, 50px tab bar, deck average shown as a chip by "Your deck", deck tip only when off.
- Cleanup: removed rewardsReady, old __t helpers. 0 console errors over all tabs and 3 battles.
- Wide window cut-off: page doesn't overflow; likely the claude.ai side panel covering it.
- Referral Q answered: in-game rewards to the inviter OK; cash commission on IAP not advised.
- Ideas next: battle speed-up for early levels, clearer elixir-leak cue, rematch button, card tray hit targets.

## Version 27 (live 1797715417-3451)
- Rival level locks on first win: save.rl[i]=V.e in finish(). lvInfo uses save.rl[i]; beaten levels with no record fall back to the level's base rival level (V.e from levelDef). Frontier level still scales with the player's deck.
- Panel note on beaten levels short of 3 stars: "Same rival you beat before. Take the king tower for ★★★".
- Rematch button on the end screen after a win (shows missing stars); loss button says "Rematch".
- Bug: tapping Skip within 0.33 s of a drop crashed a timer (mid(null)). Guarded.
- "+1 gem" wording.
- Design thinking log: show the goal where the decision is made (panel note), put the replay action where the player feels the loss of a star (end screen), use gold for "go for more stars" and green for "you're fine".

## Version 28 (live 1797725943-3a7f) - renamed Tower Defense
- Difficulty: meta.curve(i) fixed rival level (levels 1-20 = old RIVAL table, then 8+2.2 ln(i/20); hard +.5, boss +.8). rivalLv = min(curve, your deck + GAP{n:1,h:1.5,b:2}) - min(2, .3*losses). Levels 2-3 unchanged.
- Rival decks after 20: RK = 89 decks ranked weakest->strongest by sim (stand-in 12 vs rival 10). deckAt(i) walks up RK over ~200 levels (p=(i-21)/200, ^1.3), hard +2, boss +3 (+5 at 45+), jitter +-3, minus 4 per 3 losses; only cards unlocked by that level; level's unlock card injected.
- q for i>20: 1.2+.005(i-20)+boss .08/hard .04, cap 1.3. Boss king x1.3 (was 1.5). Twists from level 25. Rival evolutions from 31 (up to 3), dropped after 3 losses.
- Sim results (stand-in = simple bot + 2 card levels of skill credit, N=12): levels 21-60 avg win, 2 levels ahead: old 8%, new 20%. Safety net after 6 losses: 33-58% on stubborn levels. Stand-in is much weaker than a human; use as relative only.
- Removed cannon/healer defenders, TOWERK, twk. Rewards: Medals and Stars tiles (#rtl, Stars jumps to first level short of 3 stars). How to play = pill on map (#how). Cards: upgrade stat preview (#upv), sort Ready/Level/Cost (save.srt). Pass: next big reward card, You marker, big nodes.
- Icons: shaded SVG boosters, shard, wild; CSS coin and gem. looks.js BICO/ICO are getters that make unique gradient ids per use (shared ids broke when first copy sat in a hidden tab).
- Card art: soft self-shadow (flags restored after, units are pooled), vignette, sheen. Removed gold shoulder-pad rim torus from model (looked like a hoop across chest in portraits).
- Bug: Skip tap within 0.33 s crashed (mid(null)) fixed in v27; header crowding fixed.
- Rare 40 s frame stall seen only on swiftshader test machine, also in v27. Not user reported.
- Review page: artifact 01f2d203-762f-4816-8724-e5e479a5d3aa (source /home/claude/review/index.html, data /tmp/pr).

## Version 29 (live 1797790245-8c5d)
- Early rival: levels 4-15 = max(base, your cards + .1/.4/.7) like before v28; 16-20 blend linearly into curve rule; 21+ curve + safety net. Loss ease applies to all.
- Saves: okSave() check; main 'ps-save' + rolling 'ps-save-1..3' (rotated at most once a minute when changed); load falls back to newest good backup and shows a notice.
- Top bar: dark gradient backdrop; phone: ? button round at left, upgrade pill and Next pill stacked at right (<=820px).
- Battle: fixed 1/60 s ticks (FX acc, max 5 per frame), positions blended between ticks (u.ox/u.oy, FX.a). Reset at battle start.
- Camera: CAMA {tall:56, wide:50, fov:30} (was 72/55, fov 19). Board fit search unchanged.
- Font: Lilita One (Google Fonts) for heavy text (was Saira italic 900); canvas labels with 900 use Lilita. Test machine needs /root/.fonts/LilitaOne.ttf (harness blocks Google Fonts).
- Tab bar: full-colour SVG icons (svg.ci, gradient ids nv1-nv7). Header label "Level".
- Models: squeeze.mjs applies EXT_meshopt_compression (QUANTIZE method = no position quantization) + reorder to assets.js. Loader uses MeshoptDecoder. Page 5.9 MB -> 4.4 MB. Run squeeze.mjs after pack.mjs if repacking. Uncompressed copy in /tmp/bk28b/assets.js.
- Perf on test machine is noisy today (v28 also 3.5-7.6 ms median in crowd test); stress test median 0.20 ms.

## Version 30 (live 1797795319-11b3)
- Hype music: music_hype.js (trap, 5 tracks: 4 worlds + boss #4) rendered by make_hype.py into assets_music/hype-<t>-<stem>.mp3 (stems: 0 pad+bell, 1 kick/808/clap/hats, 2 hat rolls/saw lead/risers), shared peak normalization; build copies to dist and defines HYPE_LEN. Publish must include the 15 hype mp3s (done in v30).
- sound.js music(mode,w,boss): modes menu/battle/hot/drop; HMIX stem gains; drop = last 30 s or overtime; boss battles never below hot. save.mst 'classic' plays old tracks (toggle #mst on pause/settings). sfx.fall on tower down, trap victory stinger in sfx.win.
- King wake-up already existed (o.on, wake()); now shows "Zz" over sleeping kings and "King awake!" with shake.
- Daily login: save.dly {d:local day number,n 1-7,c claimed}; DAILY rewards; missed day resets to 1. First win of the day +100 coins +1 gem (save.fwd).
- Weekly event: evWeek()/evMode() rotates double/mirror/draft; save.ev {w,wins,got}; 3 wins -> 5 gems + 3-star drop; event battles via EVT global, evV(), evEnd(); no level progress.
- End screen MVP card (#mvp from G.dk, skips balm/well/frost).
- Juice: countTo() counters with count-up and bump; rewards fly from last tap into counter; button squish; tab slide (tinL/tinR).
- Tab unlocks: Rewards L3, Pass L5, Shop L7 (save.tu, NEW badge, note). Existing L>=7 saves get all silently.
- Rewards tab content re-renders every second (timers) -> tests click via mouse coordinates.

## Pending: white paper audit (Dec 20) - on hold while user plays free-to-play run
Must-fix: streak pauses not resets; auto-grant unclaimed pass rewards at season end; real confirm dialog for gem purchases; "good session" stopping card; decide money model (A: gems earn-only + cosmetic paid currency, B: buyable gems, shop cosmetic-only).
Ideas: overtime storm (Squeeze), pick-1-of-3 in-match drafts on tower kill, Clutch/Comeback win banners, share card, challenge-a-friend code, earned titles. Later: online co-op, helper mode.
Ads: /tmp/rec/build_ads2.py (Ad_D_whitepaper best). Source recording upload RecordIt-1797803760.mp4.

## Version 31 (live 1797854501-9bf5)
- Easier: meta EASE=.985 applied to rivalLv output via easier() (stat multiplier x.985 -> ~0.2-0.4 card levels). 0.9 tested: far too easy (+35-70 pts). .985: about +10-15 pts stand-in win rate.
- Phones (coarse) had no post pass -> no colour grade. Now rn.toneMapping=PLAYTM: CustomToneMapping = ACES + vibrance .42 + contrast pow 1.12 + warm/cool split. Desktop keeps OutputPass grade.
- Towers/castle get INK2 outline (sn*.011) and a contact shadow disc. Frozen emissive .38 + ice sparkles.
- Daily streak: missed day pauses (no reset). Pass: earned-unclaimed rewards carried to S.pcar at season change and auto-granted (passCarry).
- Next: white paper doc on ads/continue, gem economy, leveling depth/endless, clans + team events.

## Feedback on v31 (Dec 21)
- Colours crisper, but characters and menus didn't visibly improve. Next version must focus on: character look (in battle and card art) and menu visual polish. Free assets only (no paid packs, no engine switch).
- Ideas to raise: toon ramp shading on characters, thicker/cleaner outlines, bigger character scale or camera framing, idle/hit animation polish, richer card frames by rarity, menu panels with depth/texture, illustrated backgrounds, animated buttons.
- User plan: game stays free for now as an organic test; add basic analytics before launch; ads/gems later.
- User (Dec 21): characters and menus matter equally. Also make progression the game's edge: a robust reward and leveling system with lots of quests and daily challenges, so higher levels never feel monotonous. Build from white paper section "Deeper leveling" (evolution tiers 1-3, card mastery ranks, player level unlocks every 5 + Crown Ranks, collection book) plus daily/weekly challenges.

## Version 32 (Command Edition, outside build) — Dec 21
- User supplied a rebuilt bundle from a separate Claude red-team session. Only index.html changed; music identical.
- Checked: no outside network calls, no eval; same save keys (ps-save, ps-save-1..3). All tabs plus a battle on a simulated 390x844 phone: 0 console errors.
- A v31 save at level 23 loaded with level, coins, gems, XP and stars unchanged.
- Artifact version 1797891359-51a6. Rollback: republish v31 dist (this folder, or /tmp/bk31).
- NOTE: our source tree is still v31. Future versions must port v32's engine fixes and UI from the bundle, or the user picks a base.

## Queued for next version: shop and menu icons from user's mockup (Dec 21) — NOT shipped
- Source: user's shop mockup, made with another assistant ("Chat" is helping with menu design). Saved at /home/claude/next/src/shop_mock.png.
- Cutouts (256x256, clear background, PNG plus WebP, 169 KB of WebP total) in /home/claude/next/icons/:
  drop2, drop3, coins, full_start, fast_energy, tower_shield, free_meteor, tower_stone, tower_golden, tower_obsidian, tower_candy.
- Scripts: next/scripts/cut.py (rembg isnet), next/scripts/candy.py (edge-connected key plus rembg). Candy tower has a faint purple fringe; ask for a cleaner one if possible.
- Plan:
  - replace the drawn SVG icons in Shop: drop tiles, coin pack, 4 boosters, Tower style row;
  - reuse the same images in battle booster pills, reward popups, the pass track and the chest-open screen;
  - in the build, inline them as base64 WebP (about 230 KB) so the game stays a single page;
  - copy the mockup's layout:
    - bold uppercase titles;
    - a price pill (gem plus number) above a dark "HAVE n" chip;
    - stars above the drop chests, drawn by the game;
    - purple style tiles with the label at the bottom;
    - section headers with a thin trailing rule.
- Waiting for the rest of the menu design from the user. Base the work on v32 (live), not v31 source; port v32 first.

## Version 33 — Dec 21
- Ported every v32 (Command Edition) change into the readable source: engine guards (NaN, off-board, slot, river, affordability checked before spending or telemetry), tiebreak counts living towers only, no nested AI lookahead, staged adaptation (G.stage), smoother early q curve, rival regen capped (rateOf min(1,q)), deploy status bar with Left/Right/Cancel, castle health bars, labeled deck tiles, stricter backup restore, debug hook only with ?debug=1 (t.py now loads ?debug=1). v32 styles kept in command.css.
- New art from the user's two mockups (made with ChatGPT): boosters, drops, coins, tower styles, crossed swords, card stack, crown, laurels, chest, five bottom-bar icons, castle landscape. art/*.webp, embedded by build.mjs as .ar-NAME classes. Lilita One embedded (woff2), so no outside font.
- menu.css: campaign panel, bottom bar, shop, tower styles restyled to match the mockups; other tabs moved to the same navy family; green glossy buttons. BICO (looks.js) now uses the art, so boosters show it in shop, pass, reward screens. Free meteor battle button uses the art.
- Red-team pack for ChatGPT: /home/claude/redteam/TowerDefense_v33_RedTeam_Pack.zip (START_HERE.md, PROMPT_FOR_CHATGPT.txt, CHANGES_TEMPLATE.md, play/, source/, qa/). Returns come back as CHANGES.md + changed source files + qa_report.json.
- New tools: test_guards.mjs (10 rule checks), qa_sweep.mjs (headless balance sweep). Baseline even-level bot win rate: L1-10 80%, 11-20 46%, 21-30 40%, 31-40 47%, 41-50 48%, 51-60 18%.
- Tests: flow 19 PASS, 0 console errors, unlocks/daily/event OK, stress median 0.30 ms / 99% 7.3 ms, guards pass, v31-style save keeps level, coins, gems, XP, stars.

## GitHub and Vercel — Dec 21
- Repo: github.com/babylemonader/Tower-Defense- (branch main). First commit 873327b = Version 33. vercel.json: npm ci, node build.mjs, output dist.
- Local clone: /home/claude/tower-defense-. Future versions: copy source there, commit, push; Vercel redeploys on each push.

## Version 34 — Dec 21 (from the ChatGPT red-team report on v33)
- Pass A: saved reward inbox (save.inbox, grant/credit/dropLater): drops are saved when earned, decided then, credited once; resume on startup. Save checks in meta (saveProblem/deckOk/fixDeck), save v13 migration (inbox, rd, one login schedule). keep() validates, rotates only good backups, warns once on failure. One daily schedule (dly); pop-up claims it. Claim all via claimDaily/claimQuest. Purchase confirm dialog ask() replaces tap-twice. Season carry-over grants every drop.
- Pass B: shared match setup meta.levelInfo/matchOpts/replayOf used by game and QA; twists in sim.twist; seeded rng for tests (sim.seed/rng). Fair planner (fairView snapshot, common random numbers, stale-plan fallback, per-frame 2 ms budget, G.pst stats). eff() for evolved spells. act() guards, heroUp (one hero of a kind on field), oneHero rival decks and drafts. Exact replays (save.rd), frontier-only loss reset (G.front), play log uses G.bst. clearCombat for tiebreak/revive; planner Wellspring check.
- Pass C: QA tools qa_campaign.mjs (realistic, seeded), qa_sweep_old.mjs (old mode seeded), qa_climb.mjs (free climb). Results in qa/. No balance changes: L50 boss skill ease tested and reverted (deck is the cause; owner decision). Free climbs reach 60 with no boosters.
- Pass D: test_layout.py 5 sizes clean; Skip/title overlap fixed. Frame work median 0.20 / 99% 5.9 ms.
- Tests: npm test (guards, saves, fairness), test_app.py flow 19/19 (exits non-zero on failure), test_inbox.py 17/17. CHANGES.md has the full write-up.

## Version 35 — Dec 21 (ChatGPT art + red-team delta, applied on v34)
- 36 illustrated portraits (6 fighters x default + 5 outfits), 3/4/5-star chest sprites, vault background, reward icons (art/portraits, art/chests, art/reward_*). Embedded via build defines HD_ART/HD_CHESTS. Page about 10 MB.
- persistence.js commitSave (main first, backups best-effort); claimInbox candidate-then-commit; stricter save and replay-snapshot checks; visual-refresh.css; review.html is local-only (not in dist).
- Checked here: npm test 3/3, test:integrity 68/68, flow 19/19, inbox all, 0 console errors, layout 5 sizes clean, v12 save keeps level 23. sim.js unchanged.
- Open items from their report: durable transactions for every earn/spend (P0), deeper backup fuzzing, planner snapshot consistency, real-device performance with the 10 MB page.

## Version 36 — Dec 21
- tx() transactions for every earn/spend, save retry, fuzz-hardened saves (stray keys ignored, counters tidied, damaged save kept), planner scores from the snapshot. See CHANGES_v36.md.

## Version 37 — Dec 21 (ChatGPT deck menu return)
- Deck screen: cards scroll on their own, selected card has a bottom action tray (Watch, Upgrade with cost, Swap), bigger art-first cards (4 deck columns, 3 collection), two-tap swap with a quick Swap button, 3D view collapsed by default (3D view / Hide 3D), deck swaps and deck-slot changes go through tx(). game.js, page.html, visual-refresh.css. See CHANGES_deck_menu.md.
- Checked: npm test, integrity 68, flow 19/19, tx 11/11, inbox, 0 errors, layout 5 sizes, upgrade from bottom of list without scrolling at 390 and 320.

## Version 38 — Dec 22 (ChatGPT v37 report core pass)
- tx() skips unchanged writes; Deck/Rewards no tab swipe, one-finger swipes, off-board touches ignored; battle start = booster use + save.am marker in one tx, unsettled match refunds boosters on restart (owner policy), quit counts boosters used, comeback drop in the result save; 3D drawing skipped behind full menu panels (hid3/cover3). See CHANGES_v38.md, qa/v38.

## Version 39 — Dec 22 (ChatGPT v38 review)
- amOk/tidy for save.am; launch intent; settled() and unsaved() result gate; revive gems in the note and refunded (owner); pointer-id drags; snapshot checks am id + EVT; HD art split to dist/hd (BUNDLE=1 for offline); lazy Deck 3D model; Open all / Open one in Rewards (#ibr), drops wait, Play again skips openings. See CHANGES_v39.md, qa/v39.

## Version 42 — private review (Dec 23)
- Built from the owner's corrected V41 clean source, not a prior ChatGPT branch. OWNER_RULES.md remains authoritative.
- Collection now has its own bottom navigation button; unlock timing of Rewards, Season and Shop is unchanged. Season and Shop live in More; upgrade-ready shortcut stays in thumb reach.
- Campaign level and Start Battle remain fixed while optional boosters and rival details open within a separate region. Deck/Collection remember selection and scroll context in memory.
- 3D inspection is a full-screen modal with a camera sized for the available area and additional preview-only lighting; outfits can be tried explicitly using the existing 3D action. No models or combat lighting changed.
- Chest presentation polish (vault contrast, glow, particles/summary look); card upgrade feedback. Existing reward credit, contents, probabilities and timing are retained. No new economy or balance decisions.
- See CHANGES_v42.md and QA logs. No GitHub push; wait for the owner.

## V43 preview (December 23, 2026)
Classic pace remains the default. Fast and Surge are session-only choices for ordinary campaign battles. Tutorials, all bosses (including level 50) and weekly events retain Classic. The relative late-game energy phase is preserved. This is an experiment, not a final balance recommendation; compare identical levels on the owner's real iPhone. Rewards, save schema, card stats and deck generation remain unchanged. No new art, libraries, or fonts.

## V44 follow-up (owner decisions still required)
- Surge has explicit approval. The early bot screen is not a human playtest and is not sufficient to justify altering difficulty.
- Keep level 50 unchanged. No changes to rewards/coins/gems/level stats, boss decks, quests or events without written approval.
- For the next iPhone playtest, ask the owner to track three signals: how quickly their first meaningful deployment happens, whether they can identify units from behind, and whether the combat tempo feels enjoyable over five consecutive matches.
- Future ideas only: more distinctive chapter scenery, a short optional first-match control lesson, and an obvious next-chapter preview after a win. Any gameplay or reward changes need a separate approval.
- Remaining fighters beyond level 15 still use their prior models. Real-device frame pacing, thermal behavior, and Claude artifact storage are open.
