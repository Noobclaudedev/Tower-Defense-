// node qa_climb.mjs [runs] [maxLevel] [out.json]  (v34, red-team RT-10)
// A free player climbing the campaign with NO boosters, through the same match setup as the game.
// Lower bound on income: only match coins/XP, win drops (daily cap, one "day" = 10 matches), the comeback drop and
// replays of beaten levels. Free drops, daily login, quests and the season pass are left out on purpose.
// The player is the built-in auto bot, not a human. Seeded: run r, level L, attempt a -> seed 100003*r + 101*L + a.
import fs from 'fs';import {fresh,step,K,seed,rng,BASE} from './sim.js';import * as M from './meta.js';
const RUNS=+process.argv[2]||2,MAXL=+process.argv[3]||60,OUT=process.argv[4]||'qa_climb.json',CAP=40;
const rank={};M.RK.forEach((D,i)=>D.forEach((k,j)=>{rank[k]=Math.min(rank[k]??1e9,i*8+j)}));
const best=S=>{const ow=M.own(S),d=[];let h=0;for(const k of[...ow].sort((a,b)=>(rank[a]??999)-(rank[b]??999))){if(d.length>=8)break;if(K[k].hero){if(h)continue;h=1}d.push(k)}return M.fixDeck(d,ow)};
const play=(S,L,sd)=>{seed(sd);S.cur=L;const V=M.levelInfo(S,L),o=M.matchOpts(S,V,{r:rng});o.auto=1;const G=fresh(o);G.adapt=1;let n=0;while(!G.over&&n<8000){step(G,.05);G.ev.length=0;n++}
 const en=G.w.slice(3),dm=1-en.reduce((a,w)=>a+Math.max(0,w.hp),0)/en.reduce((a,w)=>a+w.mx,0),st=G.over==='win'?1+(G.w[5].hp<=0)+(G.w[0].hp>0&&G.w[1].hp>0):0;return{V,o,st,dm}};
const drop=(S,t)=>{let s=t;for(let i=0;i<M.TAPS;i++)s=M.tapUp(s,rng);const o=M.roll(S,s,rng);S.coins+=o.coins;S.gems+=o.gems||0;for(const k in o.cards)S.sh[k]=(S.sh[k]||0)+o.cards[k];M.addXp(S,o.xp)};
const up=S=>{let f=1;while(f){f=0;for(const k of[...S.deck].sort((a,b)=>M.lv(S,a)-M.lv(S,b)))if(M.canUp(S,k)){const l=M.lv(S,k);S.coins-=M.coinCost(l);M.payCopies(S,k,M.copyCost(l));S.lv[k]=l+1;f=1;break}}};
const res=[];
for(let r=0;r<RUNS;r++){const S={coins:150,lv:{},st:{},L:1,cur:1,v:6};M.migrate(S);S.deck=best(S);let matches=0,dayDrops=0;const per=[];
 const tick=()=>{matches++;if(matches%10===0)dayDrops=0};
 for(let L=1;L<=MAXL;L++){S.fail=0;let a=0,grind=0;const avg0=S.deck.reduce((n,k)=>n+M.lv(S,k),0)/8;
  for(;;){const{V,o,st,dm}=play(S,L,100003*r+101*L+a);tick();a++;const pl=M.levelOf(S.xp).l;
   if(st){S.st[L]=st;S.coins+=Math.round(V.coins*M.coinMul(pl));M.addXp(S,M.winXp(L,st,true));if(V.unlock&&!S.got.includes(V.unlock)){S.got.push(V.unlock);S.lv[V.unlock]=Math.max(1,Math.round(avg0)-1);S.deck=best(S)}(S.rd??={})[L]=M.replayOf(V,o);drop(S,M.startStars(V,true));S.L=L+1;up(S);break}
   S.fail++;S.coins+=Math.round(M.lossCoins(V,dm)*M.coinMul(pl));M.addXp(S,20);if(S.fail%M.COMEBACK===0)drop(S,2);up(S);
   // grind: after every second loss, replay a beaten level (with its stored rival) for coins, XP and a capped drop
   if(L>2&&S.fail%2===0){const j=L-1-(S.fail%3);if(j>=1){const g=play(S,j,7e6+100003*r+101*L+a);tick();grind++;if(g.st){S.coins+=Math.round(g.V.re*M.coinMul(pl));M.addXp(S,M.winXp(j,g.st,false));if(M.winDropDue(false,dayDrops)){dayDrops++;drop(S,M.startStars(g.V,false))}}up(S)}}
   if(a>=CAP)break}
  per.push({level:L,attempts:a,grind,won:!!S.st[L],cardAvg:+avg0.toFixed(2),rivalLv:M.levelInfo(S,L).e,playerLevel:M.levelOf(S.xp).l,coins:S.coins});process.stdout.write(`${L}:${a}${S.st[L]?'':'X'} `);if(!S.st[L])break}
 res.push({run:r,reached:Math.max(0,...Object.keys(S.st).map(Number)),matches,per});console.log('\nrun',r,'reached level',res[r].reached,'in',matches,'matches')}
seed(null);fs.writeFileSync(OUT,JSON.stringify({mode:'free-player climb, no boosters, lower-bound income',runs:RUNS,maxAttemptsPerLevel:CAP,res},null,1));console.log('wrote',OUT)
