import fs from 'fs';
import {fresh,step,K,seed,rng,BASE} from './sim.js';
import * as M from './meta.js';
const rank={};M.RK.forEach((D,i)=>D.forEach((k,j)=>rank[k]=Math.min(rank[k]??1e9,i*8+j)));
const ow=[...BASE,...Object.entries(M.UNLOCK).filter(([l])=>+l<50).map(([,k])=>k)];
const best=M.fixDeck([...ow].sort((a,b)=>(rank[a]??999)-(rank[b]??999)),ow);
const base={...M.levelDef(50),deck:['brunt','shade','gust','frost','bone','leech','moss','aegis'],evo:['brunt','shade']},n=Number(process.argv[2]||8);
const variants=[['gust→mortar',base.deck.map(k=>k==='gust'?'mortar':k)],['frost→meteor',base.deck.map(k=>k==='frost'?'meteor':k)],['shade→grimm',base.deck.map(k=>k==='shade'?'grimm':k)],['bone→kage',base.deck.map(k=>k==='bone'?'kage':k)]];
const results=[];
for(const [name,deck] of variants)for(const [policy,pd] of [['starter',BASE],['best',best]]){
 let wins=0,draws=0,towers=0,outcomes='';const S={L:50,cur:50,lv:Object.fromEntries(ow.map(k=>[k,Math.round(base.e)])),st:{},fail:0,got:ow.filter(k=>!BASE.includes(k)),deck:pd,evo:[],rl:{},rd:{}};
 const v=M.levelInfo(S,50);v.deck=deck;v.evo=base.evo.filter(k=>deck.includes(k));
 for(let i=0;i<n;i++){seed(7919*50+i);const o=M.matchOpts(S,v,{r:rng});o.auto=1;const g=fresh(o);g.adapt=1;for(let j=0;j<24000&&!g.over;j++){step(g,1/60);g.ev.length=0}wins+=g.over==='win';draws+=g.over==='draw';towers+=g.w.filter(w=>w.s===1&&w.hp<=0).length;outcomes+=(g.over||'t')[0]}
 const row={name,policy,n,wins,draws,towers,outcomes,deck};results.push(row);console.log(JSON.stringify(row))}
seed(null);fs.writeFileSync('qa/tangible_level50_extra.json',JSON.stringify(results,null,2));
