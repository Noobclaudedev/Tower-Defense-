// node test_fuzz.mjs [n] : thousands of randomly damaged saves. Each must be either rejected by the checks, or load and run
// the code the game runs on a loaded save (migrate, deck repair, level setup, quests, season, drops) without throwing. (v36)
import * as M from './meta.js';import {K,BASE,seed,rng} from './sim.js';
const N=+process.argv[2]||3000;seed(4242);
const good=()=>({v:13,L:23,cur:22,lv:{grimm:9,shade:8,brunt:5},st:{1:3,2:2,22:1},coins:1234,gems:77,xp:5200,wild:3,shd:1,deck:[...BASE],decks:[[...BASE],null,null],got:['brunt'],sh:{grimm:3},dry:{},bst:{full:1,hot:0,ward:0,free:0},str:{d:0,n:0,old:1},fail:2,inbox:[],rd:{},rl:{5:3},dly:{d:1,n:3,c:0},qs:[{k:'win',n:1,got:0}],pass:{s:1,pts:5,got:1},log:[{d:1,L:3,w:1}],med:{},cnt:{},stat:{m:1,w:1,tw:0,cs:0,run:0,best:0,use:{}},troph:[],evo:[],aq:{},aqt:{},fit:{},fitOwn:[],tow:'stone',towOwn:['stone'],dd:{d:0,n:0},pcar:[],am:{id:'m1',b:['full','hot'],lv:12,ev:0,g:20}});
const junk=()=>[null,undefined,-1,0,1.5,1e308,-1e308,NaN,'x','',[],[1,'a'],{},{a:1},true,1e12][rng()*16|0];
const paths=o=>{const out=[];const walk=(v,p)=>{out.push(p);if(v&&typeof v==='object')for(const k of Object.keys(v))walk(v[k],[...p,k])};walk(o,[]);return out.filter(p=>p.length)};
let rejected=0,loaded=0,crashes=[];
for(let n=0;n<N;n++){const S=good(),P=paths(S),m=1+(rng()*3|0);
 for(let j=0;j<m;j++){const p=P[rng()*P.length|0];let o=S;for(const k of p.slice(0,-1)){if(!o||typeof o!=='object'){o=null;break}o=o[k]}if(o&&typeof o==='object'){if(rng()<.15)delete o[p.at(-1)];else o[p.at(-1)]=junk()}}
 const raw=JSON.parse(JSON.stringify(S));let bad;try{bad=M.saveProblem(raw)}catch(e){crashes.push('saveProblem: '+e.message);continue}
 if(bad){rejected++;continue}
 try{M.migrate(raw);const ow=M.own(raw);if(!M.deckOk(raw.deck,ow))raw.deck=M.fixDeck(raw.deck,ow);if(M.saveProblem(raw))throw new Error('accepted save fails after migrate: '+M.saveProblem(raw));if('am' in raw&&!M.amOk(raw.am))throw new Error('a damaged battle note survived the load');if(raw.am){const b0={...raw.bst};for(const k of raw.am.b)raw.bst[k]=(raw.bst[k]||0)+1;if(Object.values(raw.bst).some(v=>!Number.isFinite(v)))throw new Error('refund made a bad booster count')}
  const V=M.levelInfo(raw,Math.min(raw.L,60));M.matchOpts(raw,V,{r:rng});M.quests(raw);M.passOf(raw);M.roll(raw,2,rng);M.stars(raw);M.levelOf(raw.xp);loaded++}
 catch(e){crashes.push(e.message.slice(0,90)+' @ '+(e.stack.split('\n')[1]||'').trim().slice(0,90))}}
const uniq=[...new Set(crashes)];console.log(`${N} damaged saves: ${rejected} rejected, ${loaded} loaded and ran, ${crashes.length} crashed`);uniq.slice(0,12).forEach(c=>console.log('  CRASH',c));
seed(null);process.exit(crashes.length?1:0)
