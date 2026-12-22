import assert from 'node:assert/strict';
import * as M from './meta.js';
import {BASE} from './sim.js';
let n=0;const check=(name,fn)=>{fn();console.log('PASS',name);n++};
const save=()=>{let s={v:6,L:50,cur:50,coins:150,lv:{},st:{}};M.migrate(s);return s};
check('each of 60 campaign levels: replay loss payout below win at every damage sample and player level',()=>{
 for(let i=1;i<=60;i++){const v=M.levelDef(i);for(let d=0;d<=100;d++)for(let pl of [1,10,25,50]){
  assert(Math.round(M.lossCoins(v,d/100,true)*M.coinMul(pl))<Math.round(v.re*M.coinMul(pl)));
 }}
});
check('frontier loss relief unchanged for level 49 (80% damage)',()=>{const v=M.levelDef(49);assert.equal(M.lossCoins(v,.8),795);assert.equal(M.lossCoins(v,.8,true),397)});
check('boss and normal replays use same cap; first clears always grant their drops',()=>{
 const s=save();for(let i=0;i<M.DAILY;i++)assert(M.takeWinDrop(s,M.levelDef(i%2?5:4),false)>0);assert.equal(M.dropsToday(s),M.DAILY);
 assert.equal(M.takeWinDrop(s,M.levelDef(5),false),0);assert.equal(M.takeWinDrop(s,M.levelDef(4),false),0);
 assert.equal(M.takeWinDrop(s,M.levelDef(50),true),3);assert(M.takeWinDrop(s,M.levelDef(49),true)>0);assert.equal(M.dropsToday(s),M.DAILY);
});
check('daily rollover resets replay allowance',()=>{const s=save();s.dd={d:20000101,n:M.DAILY};assert.equal(M.takeWinDrop(s,M.levelDef(5),false),2);assert.equal(M.dropsToday(s),1)});
check('event quest progress: combat and event win count, campaign stars do not',()=>{
 const s=save();s.qd=M.day();s.qs=['win','tower','play','spell','castle','event','star'].map(k=>({k,n:0,got:0}));const w=[{s:0,hp:10},{s:0,hp:10},{s:0,hp:10},{s:1,hp:0},{s:1,hp:2},{s:1,hp:0}];M.matchQuestProgress(s,{w,pc:7,ps:3},true,3,true);
 const q=Object.fromEntries(s.qs.map(({k,n})=>[k,n]));assert.deepEqual(q,{win:1,tower:2,play:7,spell:3,castle:1,event:1,star:0});
});
check('weekly event payouts bounded and wins pay more',()=>{for(let L=1;L<=60;L++){const a=M.eventPay(L,true),b=M.eventPay(L,false);assert(a.coins>b.coins&&a.xp>b.xp&&a.coins<=220&&b.coins<=65)}});
check('level 50 one-card adjustment applies only to fresh rival; replay records remain exact',()=>{const s=save();s.deck=[...BASE];const v=M.levelDef(50);assert(v.deck.includes('grimm')&&!v.deck.includes('shade'));assert(v.evo.every(k=>v.deck.includes(k)));const old={...v,deck:v.deck.map(k=>k==='grimm'?'shade':k),evo:['brunt','shade']};s.rd={50:M.replayOf(old,{elv:Object.fromEntries(old.deck.map(k=>[k,11]))})};s.st[50]=1;s.L=51;assert.deepEqual(M.levelInfo(s,50).deck,old.deck);assert.deepEqual(M.levelInfo(s,50).evo,old.evo)});
check('extra comeback relief after the fourth failed frontier attempt',()=>{const v=M.levelDef(23,6);assert(M.rivalLv(v,10)<M.rivalLv(M.levelDef(23,4),10));assert.equal(M.rivalLv(M.levelDef(23,0),10),M.rivalLv({...v,f:0},10))});
console.log(n+'/'+n+' passed');
