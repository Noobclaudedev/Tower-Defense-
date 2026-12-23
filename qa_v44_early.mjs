// Paired seeded early-campaign comparison (2 seeds per level/mode, no boosters).
// A quick screening sample, not human odds. Fixed 1/30 step for all modes.
import {fresh,step,seed,rng,BASE} from './sim.js';
import * as M from './meta.js';
const args=process.argv.slice(2),pace=args[0]||'surge',N=+(args[1]||2),dt=1/30,rows=[];
for(let level=1;level<=15;level++){
 const S={L:level,cur:level,lv:Object.fromEntries(BASE.map(k=>[k,M.levelDef(level).e])),st:{},fail:0,got:[],deck:[...BASE],evo:[],rl:{},rd:{}},V=M.levelInfo(S,level);let wins=0,draws=0,secs=0,plays=0,timeouts=0;
 for(let i=0;i<N;i++){seed(level*7919+i);const G=fresh({...M.matchOpts(S,V,{r:rng}),auto:1,pace});G.adapt=1;let n=0;while(!G.over&&n++<Math.ceil(400/dt)){step(G,dt);plays+=G.ev.filter(e=>e.e==='spawn'||e.e==='cast').length;G.ev.length=0}wins+=G.over==='win';draws+=G.over==='draw';timeouts+=!G.over;secs+=G.t2}
 rows.push({level,pace,n:N,wins,draws,timeouts,avgSeconds:Math.round(secs/N),avgActionEvents:Math.round(plays/N)});console.error(pace,level,wins+'/'+N)
}
console.log(JSON.stringify({note:'Paired starter-deck bots of equal level to baseline rival, 1/30 fixed dt, no boosts, two sides play automatically',pace,rows},null,2));
