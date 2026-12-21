// node qa_sweep.mjs [matches per level] [levels like 1-10,15,20] [player card level offset]
// Plays the real battle rules headless: an auto-playing player deck vs each campaign rival.
// Player cards sit at the rival's average card level plus the offset (0 = even match, -1 = a level behind).
// Writes qa_report.json and prints a table. Use it before and after a balance change.
import fs from 'fs';import {fresh,step,K} from './sim.js';import * as M from './meta.js';
const N=+process.argv[2]||8,OFF=+(process.argv[4]||0);
const lvls=(process.argv[3]||'1-60').split(',').flatMap(p=>{const[a,b]=p.split('-').map(Number);return b?Array.from({length:b-a+1},(_,i)=>a+i):[a]});
const DECK=['grimm','havoc','bone','kage','brunt','shade','meteor','frost'],all=n=>Object.fromEntries(Object.keys(K).map(k=>[k,Math.max(1,Math.round(n))]));
const rows=[];
for(const L of lvls){const D=M.levelDef(L),pl=Math.max(1,D.e+OFF);let w=0,t=0,tw=0;
 for(let i=0;i<N;i++){const G=fresh({auto:1,q:D.q,boss:D.boss,stage:L,lv:all(pl),elv:all(D.e),tl:Math.round(pl),etl:Math.round(D.e),deck:DECK,edeck:D.deck,eevo:D.evo||[]});
  let s=0;while(!G.over&&s<20000){step(G,.05);G.ev.length=0;s++}
  w+=G.over==='win';t+=s*.05;tw+=G.w.filter(x=>x.s===1&&x.hp<=0).length}
 const r={level:L,boss:D.boss,hard:D.hard,rivalCardLv:D.e,rivalSkill:+D.q.toFixed(3),playerCardLv:pl,winRate:+(w/N).toFixed(2),avgSeconds:Math.round(t/N),rivalTowersTaken:+(tw/N).toFixed(2)};
 rows.push(r);console.log(`L${String(L).padStart(2)}${D.boss?' boss':D.hard?' hard':'     '} rival Lv ${D.e} skill ${r.rivalSkill} | win ${Math.round(r.winRate*100)}% | ${r.avgSeconds}s | towers ${r.rivalTowersTaken}`)}
fs.writeFileSync('qa_report.json',JSON.stringify({matchesPerLevel:N,playerOffset:OFF,deck:DECK,rows},null,1));console.log('wrote qa_report.json')
