// node test_fairness.mjs : v34 red-team fixes RT-03..RT-09 stay fixed
import {fresh,step,play,act,options,canDrop,heroUp,fairView,clearCombat,K,BASE,seed,rng,mul} from './sim.js';import * as M from './meta.js';
let bad=0;const ok=(c,n)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)bad++};
const lv=n=>Object.fromEntries(Object.keys(K).map(k=>[k,n]));
const mk=(o={})=>{const g=fresh({lv:lv(5),elv:lv(5),tl:5,etl:5,...o});g.bot=[false,false];g.en=[10,10];return g};
// RT-05 evolved spells get the evolution bonus on direct hits
const hit=evo=>{seed(1);const g=mk({lv:{...lv(10),meteor:10},evo:evo?['meteor']:[]});g.hand[0][0]='meteor';const hp=g.w[3].hp;play(g,0,0,90,95);for(let i=0;i<60;i++)step(g,1/60);return hp-g.w[3].hp};
{const a=hit(false),b=hit(true);ok(Math.abs(a-227.04)<.01&&Math.abs(b-249.744)<.01,`Meteor on a tower, level 10: normal ${a.toFixed(2)}, evolved ${b.toFixed(3)} (+10%)`)}
// RT-06 hero powers stop when the match is over or in a tiebreak; one hero of a kind on the field
{seed(2);const g=mk();g.hand[0][0]='brine';play(g,0,0,90,350);for(let i=0;i<10;i++)step(g,.05);g.en[0]=10;g.over='lose';ok(!act(g,0)&&g.en[0]===10,'hero power after the match: refused, no energy spent');g.over='';g.tb=1;ok(!act(g,0)&&g.en[0]===10,'hero power during a tiebreak: refused');g.tb=0;ok(!act(g,3),'hero power for a bad side: refused')
 g.hand[0][1]='brine';ok(heroUp(g,0,'brine')&&!play(g,0,1,90,380)&&g.en[0]===10,'a second Captain Brine while one is alive: refused, no energy spent')}
{const bad2=[];for(let i=1;i<=60;i++)for(const f of[0,3,6]){const d=M.levelDef(i,f);if(d.deck.filter(k=>K[k].hero).length>1)bad2.push(i)}ok(!bad2.length,'no rival deck has two heroes, at any level or loss count (was 22 and 35)')}
{let b2=0;for(let s=0;s<200;s++){seed(s);const ow=M.own({got:['brine','moss','fang','brunt']}),d=M.fixDeck([...ow].sort(()=>rng()-.5),ow);if(!M.deckOk(d,ow))b2++}ok(!b2,'200 random drafts all make valid one-hero decks')}
// RT-09 the planner sees its own live Wellspring; a tiebreak clears every lingering effect
{seed(3);const g=mk();g.hand[0][0]='well';play(g,0,0,90,400);step(g,.05);g.hand[0][0]='well';g.en[0]=10;g.t=30;ok(!options(g,0).some(x=>x&&x[0]===0),'with a Wellspring up, the planner offers no second one')}
{seed(4);const g=mk();g.fi.push({x:1,y:1,t:5});g.z.push({k:'meteor',t:1});g.plan={};g.t=0;g.ot=1;for(const w of g.w)w.hp=w.mx;step(g,.05);ok(g.tb===1&&!g.fi.length&&!g.z.length&&!g.u.length&&g.plan===null,'tiebreak clears fighters, spells, ground fire and plans')}
// RT-04 the rival never reads the player's hidden hand or next cards
{seed(5);const g=fresh({lv:lv(5),elv:lv(5),tl:5,etl:5});const v=fairView(g,1);ok(v.hand[0].every(k=>BASE.includes(k))&&v.dq[0].every(k=>BASE.includes(k))&&JSON.stringify(v.hand[0])!==JSON.stringify(g.hand[0])||JSON.stringify(g.hand[0])===JSON.stringify(BASE.slice(0,4)),'the planning snapshot replaces the hidden hand with public cards')}
function plan(perm){seed(77);const g=fresh({lv:lv(6),elv:lv(6),tl:6,etl:6,deck:['grimm','havoc','bone','kage','brunt','shade','meteor','frost'],q:1.1});g.bot=[false,true];g.A1=1;g.lag=0;g.t2=5;
 if(perm){const all=[...g.hand[0],...g.dq[0]].reverse();g.hand[0]=all.slice(0,4);g.dq[0]=all.slice(4)}
 g.u.push();let P=null,n=0;while(n++<4000){step(g,1/60);if(!P&&g.plan)P=g.plan;if(P&&g.plan!==P)break}return P&&{b:JSON.stringify(P.b),sc:JSON.stringify(P.sc)}}
{const a=plan(0),b=plan(1);ok(a&&b&&a.b===b.b&&a.sc===b.sc,'same board and seed, player hand shuffled: rival picks the same play with the same scores')}
{seed(9);const g=fresh({lv:lv(6),elv:lv(6),tl:6,etl:6,q:1.1});g.bot=[false,true];g.A1=1;g.lag=0;g.t2=5;let n=0;while(!g.plan&&n++<2000)step(g,1/60);const P=g.plan;g.w[0].hp=0;step(g,1/60);ok(P&&g.plan!==P&&g.pst.fall>=1,'a plan made before a tower fell is dropped and the rival falls back to its quick play')}
function plan2(poke){seed(31);const g=fresh({lv:lv(6),elv:lv(6),tl:6,etl:6,q:1.1});g.bot=[false,true];g.A1=1;g.lag=0;g.t2=5;let P=null,n=0;while(n++<4000){if(P&&poke){g.en[1]=Math.min(10,g.en[1]+.7);g.pln=[n,n]}step(g,1/60);if(!P&&g.plan)P=g.plan;if(P&&g.plan!==P)break}return P&&JSON.stringify(P.sc)}
{const a=plan2(0),b=plan2(1);ok(a&&a===b,'the live match changing while the rival plans does not change its scores (all scored from one snapshot)')}
// RT-03 / RT-07 shared setup and exact replays
{const S={L:30,cur:27,lv:lv(8),st:{},fail:0,deck:[...BASE],evo:[],got:[]};const V=M.levelInfo(S,27),o=M.matchOpts(S,V,{r:()=>.5});ok(V.tw==='rush'&&o.tw==='rush'&&Math.abs(fresh(o).rate[0]-2.8/2/1.5)<1e-9,'level 27 rush twist reaches the match through the shared setup')
 const V2=M.levelInfo(S,29),g2=fresh(M.matchOpts(S,V2,{r:()=>.5})),g0=fresh({...M.matchOpts(S,V2,{r:()=>.5}),tw:''});ok(V2.tw==='heavy'&&g2.w[0].mx===Math.round(g0.w[0].mx*1.4),'level 29 heavy twist: towers 40% tougher')}
{const S={L:24,cur:24,lv:lv(7),st:{},fail:3,deck:[...BASE],evo:[],got:['brunt','balm','bramble','gaff','mortar','anthem']};const V=M.levelInfo(S,24),o=M.matchOpts(S,V,{r:()=>.3});S.rd={24:M.replayOf(V,o)};S.L=25;S.fail=6;for(const k in S.lv)S.lv[k]=9;
 const R=M.levelInfo(S,24),o2=M.matchOpts(S,R,{r:()=>.9});ok(R.e===V.e&&R.q===V.q&&R.deck.join()===V.deck.join()&&V.deck.every(k=>o2.elv[k]===o.elv[k]),'replaying a beaten level: same rival deck, skill and card levels, even after new losses and upgrades')}
{const S={L:24,cur:24,lv:lv(7),st:{},rl:{20:6.5},deck:[...BASE],evo:[],got:[]};ok(M.levelInfo(S,20).e===6.5,'old saves with only a stored rival level still replay that level')}
seed(null);console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0)
