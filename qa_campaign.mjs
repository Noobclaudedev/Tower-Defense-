// node qa_campaign.mjs [options]  (v34, red-team RT-03)
// Plays campaign matches through the SAME setup the game uses (meta.levelInfo + meta.matchOpts + sim twists), seeded.
//   --levels 1-60,24     levels to play            --n 6          matches per level (paired seeds: 7919*level + match)
//   --deck best|starter  player deck policy         --offset 0     player card level vs the level's base rival curve
//   --losses 0           frontier losses so far     --replay       replay a level already beaten (exact stored rival)
//   --boost full,hot     boosters turned on         --dt 0.0166667 fixed step (the game uses 1/60)
//   --noadapt            turn off in-match rival adaptation (on in real play)   --out file.json
// Win rates are a scripted bot's, not a human's. Compare runs on the same seeds; don't read them as player odds.
import fs from 'fs';import {fresh,step,K,seed,rng,BASE} from './sim.js';import * as M from './meta.js';
const A=Object.fromEntries(process.argv.slice(2).join(' ').split('--').filter(Boolean).map(x=>{const[k,...v]=x.trim().split(/\s+/);return[k,v.join(' ')||true]}));
const lvls=String(A.levels||'1-60').split(',').flatMap(p=>{const[a,b]=p.split('-').map(Number);return b?Array.from({length:b-a+1},(_,i)=>a+i):[a]});
const N=+A.n||6,OFF=+(A.offset||0),LOSS=+(A.losses||0),DT=+(A.dt||1/60),POL=A.deck||'best',BO=A.boost&&A.boost!==true?String(A.boost).split(','):[],ADAPT=!A.noadapt,REP=!!A.replay;
// card preference for the 'best' policy: earlier in the ranked rival decks = preferred
const rank={};M.RK.forEach((D,i)=>D.forEach((k,j)=>{rank[k]=Math.min(rank[k]??1e9,i*8+j)}));
const ownedAt=L=>[...BASE,...Object.entries(M.UNLOCK).filter(([l])=>+l<L).map(([,k])=>k)];
function deckFor(ow){if(POL==='starter')return[...BASE];const d=[];let h=0;for(const k of[...ow].sort((a,b)=>(rank[a]??999)-(rank[b]??999))){if(d.length>=8)break;if(K[k].hero){if(h)continue;h=1}d.push(k)}return M.fixDeck(d,ow)}
function saveAt(L){const ow=ownedAt(L),base=M.levelDef(L).e,pl=Math.max(1,Math.round(base+OFF)),lv=Object.fromEntries(ow.map(k=>[k,pl]));
 const S={L,cur:L,lv,st:{},fail:LOSS,got:ow.filter(k=>!BASE.includes(k)),deck:deckFor(ow),evo:[],rl:{},rd:{}};return S}
const rows=[],t0=Date.now();
for(const L of lvls){let S=saveAt(L),wins=0,draws=0,crowns=0,secs=0,timeouts=0;const out=[];
 if(REP){seed(7919*L+999);const V0=M.levelInfo(S,L),o0=M.matchOpts(S,V0,{r:rng});S.rd[L]=M.replayOf(V0,o0);S.L=L+1}
 const V=M.levelInfo(S,L);
 for(let i=0;i<N;i++){seed(7919*L+i);const o=M.matchOpts(S,V,{boost:BO,r:rng});o.auto=1;const G=fresh(o);G.adapt=ADAPT?1:0;
  let n=0;const cap=Math.ceil(400/DT);while(!G.over&&n<cap){step(G,DT);G.ev.length=0;n++}
  if(!G.over)timeouts++;const c=G.w.filter(w=>w.s===1&&w.hp<=0).length;wins+=G.over==='win';draws+=G.over==='draw';crowns+=c;secs+=n*DT;out.push((G.over||'t')[0])}
 seed(null);
 const r={level:L,boss:V.boss,hard:V.hard,twist:V.tw||'',rivalCardLv:V.e,rivalSkill:+V.q.toFixed(3),rivalDeck:V.deck.join(' '),rivalEvo:(V.evo||[]).join(' '),playerCardLv:S.deck.map(k=>S.lv[k])[0],playerDeck:S.deck.join(' '),n:N,wins,winRate:+(wins/N).toFixed(3),draws,timeouts,avgCrowns:+(crowns/N).toFixed(2),avgSeconds:Math.round(secs/N),outcomes:out.join('')};
 rows.push(r);process.stdout.write(`L${L}${V.boss?'B':V.hard?'H':''}${V.tw?'('+V.tw+')':''} ${wins}/${N}  `)}
const meta={mode:'realistic campaign (shared game setup)',deckPolicy:POL,offset:OFF,frontierLosses:LOSS,replay:REP,boosters:BO,dt:DT,adapt:ADAPT,matchesPerLevel:N,seeds:'7919*level + match',playerPolicy:'built-in auto bot (side 0), not a human',seconds:Math.round((Date.now()-t0)/1000)};
const file=A.out&&A.out!==true?A.out:`qa_campaign_${POL}_off${OFF}_loss${LOSS}${REP?'_replay':''}.json`;fs.writeFileSync(file,JSON.stringify({...meta,rows},null,1));console.log('\nwrote',file)
