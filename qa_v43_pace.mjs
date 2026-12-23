// Paired-seed, starter-deck playtest sample. Not human win probabilities.
import {fresh,step,seed,rng,BASE} from './sim.js';
import * as M from './meta.js';
const rows=[],quick=process.argv.includes('--quick'),levels=quick?[2,12,32]:[2,4,8,12,19,22,28,32,42,52,58],nSeeds=quick?2:3;
for(const level of levels){
 const S={L:level,cur:level,lv:Object.fromEntries(BASE.map(k=>[k,M.levelDef(level).e])),st:{},fail:0,got:[],deck:[...BASE],evo:[],rl:{},rd:{}},V=M.levelInfo(S,level);
 if(V.boss)continue;
 for(const pace of ['classic','swift','surge']){
  let wins=0,draws=0,secs=0,plays=0;
  for(let i=0;i<nSeeds;i++){
   seed(level*7919+i);const G=fresh({...M.matchOpts(S,V,{r:rng}),auto:1,pace});G.adapt=1;
   let n=0;while(!G.over&&n++<24000){step(G,1/60);plays+=G.ev.filter(e=>e.e==='spawn'||e.e==='cast').length;G.ev.length=0}
   wins+=G.over==='win';draws+=G.over==='draw';secs+=G.t2;
  }
  rows.push({level,pace,wins,draws,avgSeconds:Math.round(secs/nSeeds),avgPlayed:Math.round(plays/nSeeds)});
 }
}
console.log(JSON.stringify({note:nSeeds+' paired seeds per ordinary level, simulated starter-deck bot, never human forecast',rows},null,2));
