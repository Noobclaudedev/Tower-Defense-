// node test_saves.mjs : save checks, migration to v13 and the daily schedule (v34, red-team RT-02 and RT-08)
import * as M from './meta.js';import {K,KEYS,BASE} from './sim.js';
let bad=0;const ok=(c,n)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)bad++};
const good=()=>({v:12,L:23,cur:22,lv:{grimm:9,shade:8},st:{1:3,2:2,22:1},coins:1234,gems:77,xp:5200,wild:3,shd:1,deck:[...BASE],got:['brunt'],sh:{},dry:{},bst:{full:1},str:{d:20261218,n:4},fail:2});
ok(M.saveProblem(good())==='','a healthy save passes');
for(const[n,f]of[['lv null',s=>s.lv=null],['st null',s=>s.st=null],['L 2.5',s=>s.L=2.5],['L 0',s=>s.L=0],['L 61',s=>s.L=61],['coins NaN',s=>s.coins=NaN],['gems negative',s=>s.gems=-4],['star 7',s=>s.st[3]=7],['card level 0',s=>s.lv.grimm=0],['inbox not a list',s=>s.inbox={}],]){const s=good();f(s);ok(M.saveProblem(s)!=='','rejects '+n)}
ok(M.saveProblem(null)!==''&&M.saveProblem('x')!==''&&M.saveProblem([1])!=='','rejects null, text and a list');
// migration keeps progress exactly and adds v13 fields
{const s=good(),before=JSON.stringify({L:s.L,lv:s.lv,st:s.st,coins:s.coins,gems:s.gems,xp:s.xp,deck:s.deck});M.migrate(s);const after=JSON.stringify({L:s.L,lv:s.lv,st:s.st,coins:s.coins,gems:s.gems,xp:s.xp,deck:s.deck});
 ok(before===after,'v12 save keeps level, cards, stars, coins, gems, XP and deck');ok(s.v>=13&&Array.isArray(s.inbox)&&s.fail===2&&typeof s.rd==='object','v13 fields added (inbox, replay snapshots), frontier losses kept');
 ok(s.dly&&s.dly.n===5&&s.dly.c===0,'old pop-up streak day 4 carries into the one schedule as day 5, nothing granted');ok(M.saveProblem(s)==='','migrated save passes the checks');
 const t=JSON.parse(JSON.stringify(s));M.migrate(t);ok(JSON.stringify(t)===JSON.stringify(s),'migrating twice changes nothing')}
{const s=good();s.dly={d:1,n:3,c:1};M.migrate(s);ok(s.dly.n===3,'an existing Rewards-tab schedule is kept as it is')}
{const s=good();s.inbox=[{id:'a',t:1,seq:[1,1,1,1],o:{coins:1,gems:0,xp:0,wild:0,shd:0,cards:{},bst:'',bst2:''}},{nope:1},null];s.v=13;delete s.v;s.v=12;M.migrate(s);ok(s.inbox.length===1,'broken inbox entries dropped, good ones kept')}
// very old save (v6) still migrates
{const s={v:6,L:9,lv:{grimm:3},st:{1:3,2:3,3:2,4:1,5:1,6:2,7:1,8:1},coins:500};M.migrate(s);ok(M.saveProblem(s)===''&&s.L===9&&s.deck.length===8,'a version 6 save migrates and passes')}
// decks
{const ow=M.own({got:['brunt','brine','moss']});ok(M.deckOk([...BASE],ow),'starter deck is valid');ok(!M.deckOk(['brine','moss',...BASE.slice(0,6)],ow),'two heroes is not a valid deck');
 const f=M.fixDeck(['brine','moss','brine','zzz','grimm'],ow);ok(M.deckOk(f,ow)&&f[0]==='brine'&&f.includes('grimm'),'deck repair keeps valid cards and the first hero only')}
// the old streak rule reset after a missed day; the game no longer uses it, the one schedule pauses instead
ok(M.streakNext({str:{d:20261218,n:4}},20261221)===1,'(legacy rule still resets; kept only for the migration above)');
{const s=good();s.v=13;s.inbox=[];s.lv.imp=6;s.lv.oldcard=3;s.sh.cub=2;ok(M.saveProblem(s)==='','a stray token or old card name in card levels does not reject the whole save');M.migrate(s);ok(!('imp' in s.lv)&&!('oldcard' in s.lv)&&!('cub' in s.sh)&&s.lv.grimm===9,'stray keys are removed on load, real card levels kept')}
console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0)
