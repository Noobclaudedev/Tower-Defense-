// node qa_sweep_old.mjs N levels out.json : the v33 sweep, unchanged rules of the test, but seeded (seed = 1000*level + match)
import fs from 'fs';import {fresh,step,K,seed} from './sim.js';import * as M from './meta.js';
const N=+process.argv[2]||10,out=process.argv[4]||'qa_old.json';
const lvls=(process.argv[3]||'1-60').split(',').flatMap(p=>{const[a,b]=p.split('-').map(Number);return b?Array.from({length:b-a+1},(_,i)=>a+i):[a]});
const DECK=['grimm','havoc','bone','kage','brunt','shade','meteor','frost'],all=n=>Object.fromEntries(Object.keys(K).map(k=>[k,Math.max(1,Math.round(n))]));
const rows=[];for(const L of lvls){const D=M.levelDef(L);let w=0,t=0,o=[];
 for(let i=0;i<N;i++){seed(1000*L+i);const G=fresh({auto:1,q:D.q,boss:D.boss,stage:L,lv:all(D.e),elv:all(D.e),tl:Math.round(D.e),etl:Math.round(D.e),deck:DECK,edeck:D.deck,eevo:D.evo||[]});
  let s=0;while(!G.over&&s<20000){step(G,.05);G.ev.length=0;s++}w+=G.over==='win';t+=s*.05;o.push(G.over[0])}
 rows.push({level:L,boss:D.boss,hard:D.hard,wins:w,n:N,winRate:+(w/N).toFixed(2),avgSeconds:Math.round(t/N),outcomes:o.join('')});process.stdout.write(L+' ')}
seed(null);fs.writeFileSync(out,JSON.stringify({mode:'old v33 sweep, seeded',dt:.05,matchesPerLevel:N,rows},null,1));console.log('\nwrote',out)
