// node test_guards.mjs : the red-team fixes from Version 32 stay fixed
import {fresh,step,play,canDrop,freeCast,K} from './sim.js';import * as M from './meta.js';
let bad=0;const ok=(c,n)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)bad++};
const lv=Object.fromEntries(Object.keys(K).map(k=>[k,5])),D=M.levelDef(5);
const mk=(o={})=>fresh({q:D.q,lv,elv:lv,tl:5,etl:5,deck:['grimm','havoc','bone','kage','brunt','shade','meteor','frost'],edeck:D.deck,stage:5,...o});
let G=mk();G.en[0]=10;const h0=G.hand[0].join();
ok(!play(G,0,0,NaN,400)&&G.en[0]===10,'NaN deploy rejected, no energy spent');
ok(!play(G,0,7,90,400)&&G.hand[0].join()===h0,'bad card slot rejected');
{const i=G.hand[0].findIndex(k=>!K[k].spell&&!K[k].dig);ok(i<0||!play(G,0,i,90,100)&&!(G.ln?.[0]?.[0]),'troop on the rival side rejected, lane stats untouched')}
{const i=G.hand[0].findIndex(k=>!K[k].spell&&!K[k].dig);ok(i<0||!play(G,0,i,90,262),'troop on the river rejected')}
{G.en[0]=0;const i=G.hand[0].findIndex(k=>K[k].c>0);ok(!play(G,0,i,90,400),'unaffordable card spends nothing')}
{const g=mk({free:'meteor'});ok(!freeCast(g,Infinity,10)&&g.free==='meteor','bad free meteor keeps the booster')}
{const g=mk();g.en[0]=10;const i=g.hand[0].findIndex(k=>K[k].spell);ok(i<0||play(g,0,i,180,40),'spells can still hit the rival castle')}
{const g=mk();g.t=0;g.ot=1;g.tb=1;g.w[0].hp=0;g.w[3].hp=50;for(const w of g.w)if(w.hp>0&&w!==g.w[3])w.hp=5000;for(let i=0;i<60&&!g.over;i++)step(g,.05);ok(g.over==='win','tiebreak ignores towers that were already down')}
{const g=mk();g.sim=1;g.A1=1;g.think[1]=-1;g.t2=99;g.lag=0;step(g,.05);ok(!g.plan,'a what-if simulation never starts another plan')}
{let bl=[];for(let i=1;i<=M.MAXL;i++){const d=M.levelDef(i);if(!(d.q>0&&d.q<=1.3)||new Set(d.deck).size!==8)bl.push(i)}ok(!bl.length,'all '+M.MAXL+' levels have valid difficulty and 8 different cards'+(bl.length?' (bad: '+bl.join(',')+')':''))}
console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0)
