export const W=360,H=520,R=260,LX=[90,270];
export const K={
 grimm:{n:'Grimm',r:'Tank',c:6,hp:1850,d:180,cd:1.4,rg:10,sp:25,rad:16,tw:1,s:"Ignores fighters, smashes towers",t:"At half health he raises a dome. Everyone standing inside it takes half damage."},
 shade:{n:'Shade',r:'Archer',c:3,hp:340,d:84,cd:.88,rg:96,sp:35,rad:10,s:"Shoots from far away",t:"Every second shot is a lance that goes through everything in its path."},
 havoc:{n:'Havoc',r:'Bomber',c:3,hp:380,d:84,cd:1.45,rg:62,sp:37,rad:12,sh:36,s:"Throws bombs that hit groups",t:"Each bomb bounces and goes off a second time. He explodes when he falls."},
 volt:{n:'Volt',r:'Storm mage',c:5,hp:560,d:150,cd:1.35,rg:88,sp:33,rad:11,s:"Zaps up to three enemies at once",t:"Every second cast calls a storm that strikes and stuns the whole area."},
 kage:{n:'Kage',r:'Assassin',c:4,hp:560,d:120,cd:.75,rg:8,sp:50,rad:10,s:"Jumps straight onto enemies",t:"She leaves a decoy behind, so they waste their attacks on it."},
 bone:{n:'Rattlers',r:'Swarm',c:2,hp:124,d:41,cd:.8,rg:6,sp:47,rad:8,num:3,s:"Three quick skeletons",t:"They put themselves back together once. Only bombs and spells keep them down."},
 meteor:{n:'Meteor',r:'Spell',c:5,d:400,rad:60,spell:1,s:"Big blast anywhere you tap",t:"The ground stays on fire and burns anyone who walks through."},
 frost:{n:'Frost',r:'Spell',c:2,d:80,rad:62,fz:3,spell:1,s:"Freezes enemies for 3 seconds",t:"Frozen enemies take 50% more damage, so hit them fast."},
 brunt:{n:'Brunt',r:'Charger',c:5,hp:1080,d:150,cd:1.35,rg:10,sp:31,rad:14,s:"Builds up speed, then rams",t:"After a short run he charges at double speed. The first hit lands for more than double."},
 balm:{n:'Balm',r:'Healer',c:3,hp:500,d:60,cd:1.1,rg:80,sp:33,rad:11,s:"Heals everyone around her",t:"Every second and a half she heals all your fighters nearby."},
 bramble:{n:'Bramble',r:'Spell',c:3,d:0,rad:58,spell:1,s:"Grows thorns across the ground",t:"Enemies inside move at half speed and keep taking damage."},
 gaff:{n:'Gaff',r:'Grappler',c:4,hp:800,d:108,cd:1.2,rg:10,sp:36,rad:13,s:"Hooks an enemy and drags it in",t:"He pulls one fighter to him from far away, then stuns it."},
 mortar:{n:'Catapult',r:'Building',c:4,hp:1060,d:142,cd:1.7,rg:140,sp:0,rad:17,bl:1,sh:32,s:"Guards a lane with big stones",t:"Towers-only fighters like Grimm go for it first. It wears out over time."},
 anthem:{n:'Anthem',r:'Banner',c:3,hp:680,d:90,cd:1,rg:8,sp:37,rad:11,s:"Speeds up everyone near the flag",t:"Fighters close to the banner walk and attack faster."},
 morrow:{n:'Morrow',r:'Summoner',c:6,hp:760,d:115,cd:1.35,rg:80,sp:31,rad:11,s:"Keeps raising small skeletons",t:"Two more climb out every few seconds until you stop him."},
 well:{n:'Wellspring',r:'Building',c:5,hp:430,d:0,cd:9,rg:0,sp:0,rad:16,bl:1,s:"Makes extra energy for you",t:"It pays you back over time, so keep it safe behind your towers."},
 spark:{n:'Spark',r:'Runner',c:2,hp:200,d:170,cd:1,rg:6,sp:64,rad:8,s:"Races in and blows up on the first thing it reaches",t:"The blast hits everything around it. Spark is used up."},
 leech:{n:'Leech',r:'Thief',c:3,hp:420,d:72,cd:.9,rg:74,sp:40,rad:10,s:"Shoots darts from range",t:"Every third dart steals energy from the rival and gives it to you."},
 gust:{n:'Gust',r:'Spell',c:2,d:55,rad:64,spell:1,s:"Blows enemies back toward their side",t:"Everything caught is pushed back and stunned for a moment."},
 aegis:{n:'Aegis',r:'Shield bearer',c:4,hp:720,d:105,cd:1.15,rg:10,sp:33,rad:13,s:"Walks in behind a huge shield",t:"The shield soaks up hits first. When it breaks he attacks twice as fast."},
 ember:{n:'Ember',r:'Fire mage',c:4,hp:470,d:105,cd:1.3,rg:86,sp:33,rad:11,s:"Throws fireballs from far away",t:"Every fireball leaves a patch of fire that keeps burning."},
 burrow:{n:'Burrow',r:'Tunneler',c:4,hp:640,d:110,cd:1.1,rg:8,sp:40,rad:11,dig:1,s:"Digs under the field. Place him anywhere",t:"He pops up with a blast that hurts everything next to him, towers too."},
 colossus:{n:'Colossus',r:'Giant',c:6,hp:2350,d:200,cd:1.6,rg:12,sp:22,rad:19,s:"A huge, slow giant who hits very hard",t:"When he falls he splits into two smaller giants who keep fighting."},
 brine:{n:'Captain Brine',r:'Hero',c:5,hp:1500,d:150,cd:1.1,rg:10,sp:36,rad:14,hero:1,ac:2,acd:9,an:'Shield charge',s:"Hero. Tap his power to charge through enemies",t:"Power (2 energy): charges forward, knocking back and stunning everything in his path."},
 moss:{n:'Moss',r:'Hero',c:4,hp:640,d:120,cd:1.4,rg:82,sp:33,rad:11,hero:1,ac:2,acd:10,an:'Hex storm',s:"Hero. Tap her power to hex the strongest enemies",t:"Power (2 energy): hexes the three strongest enemies nearby, stunning them."},
 fang:{n:'Old Fang',r:'Hero',c:5,hp:1350,d:170,cd:1.3,rg:10,sp:36,rad:15,hero:1,ac:1,acd:12,an:'Roar',s:"Hero. Tap his power to roar",t:"Power (1 energy): allies nearby attack and move faster, nearby enemies are blown back."},
 imp:{n:'Imp',r:'Minion',c:1,hp:95,d:38,cd:.8,rg:6,sp:46,rad:7,tok:1},
 cub:{n:'Little giant',r:'Minion',c:3,hp:760,d:95,cd:1.25,rg:10,sp:27,rad:13,tok:1}};
export const BASE=['grimm','shade','havoc','volt','kage','bone','meteor','frost'];
export const KEYS=Object.keys(K).filter(k=>!K[k].tok);
// what each card is a hard answer to
export const BEATS={grimm:[],shade:['havoc','grimm'],havoc:['bone'],volt:['bone'],kage:['shade','volt','havoc'],bone:['grimm','kage','gaff','brunt'],meteor:['shade','volt','bone','balm','morrow','mortar'],frost:['bone','kage','brunt'],brunt:['mortar'],balm:[],bramble:['bone','morrow'],gaff:['shade','volt','balm','morrow'],mortar:['bone','morrow'],anthem:[],morrow:['grimm'],well:[],imp:[],spark:['bone','shade','balm'],leech:['well','morrow'],gust:['brunt','kage','colossus','bone'],aegis:['shade','havoc','leech'],ember:['bone','morrow','balm'],burrow:['mortar','well','shade','volt'],colossus:[],cub:[],brine:['bone','shade','kage'],moss:['bone','morrow','grimm'],fang:['bone','spark','kage']};
export const MATCH=180,OVER=120;
// Surge is the standard. Classic/Fast remain explicit QA-only comparison profiles.
export const PACE=Object.freeze({
 classic:Object.freeze({energy:1,match:MATCH,over:OVER}),
 swift:Object.freeze({energy:1.25,match:153,over:102}),
 surge:Object.freeze({energy:1.8,match:120,over:80}),std:Object.freeze({energy:1.5,match:120,over:80})
});
export const paceOf=G=>Object.hasOwn(PACE,G.pace)?PACE[G.pace]:PACE.classic;
export const rateOf=q=>2.8*(1.4-.4*Math.min(1,q));
export const DOME=52;
export const mul=l=>{l=l||1;return l<=10?1+.08*(l-1):1.72+.035*(l-10)};
// every card's ability also grows with its level
export const AB={grimm:{n:'Dome lasts',f:l=>5+.4*(l-1),u:'s'},shade:{n:'Lance damage',f:l=>K.shade.d*1.2*mul(l)*(1+.04*(l-1))},havoc:{n:'Second blast',f:l=>K.havoc.d*mul(l)*(.5+.04*(l-1))},volt:{n:'Storm stun',f:l=>.6+.08*(l-1),u:'s'},kage:{n:'Decoy lasts',f:l=>3+.3*(l-1),u:'s'},bone:{n:'Comes back with',f:l=>Math.min(100,60+5*(l-1)),u:'% health'},meteor:{n:'Fire damage/sec',f:l=>48*mul(l)*(1+.04*(l-1))},frost:{n:'Freeze lasts',f:l=>3+.2*(l-1),u:'s'},
 brunt:{n:'Charge hit',f:l=>K.brunt.d*mul(l)*(2.3+.06*(l-1))},balm:{n:'Heals each time',f:l=>58*mul(l)*(1+.03*(l-1))},bramble:{n:'Damage/sec',f:l=>58*mul(l)*(1+.04*(l-1))},gaff:{n:'Stun after pull',f:l=>1+.12*(l-1),u:'s'},mortar:{n:'Stands for',f:l=>28+1.5*(l-1),u:'s'},anthem:{n:'Speed boost',f:l=>30+3*(l-1),u:'%'},morrow:{n:'New skeletons every',f:l=>5-.2*(l-1),u:'s'},well:{n:'Energy made',f:l=>5.5+.12*(l-1)},spark:{n:'Blast size',f:l=>34+1.5*(l-1)},leech:{n:'Energy stolen',f:l=>.7+.05*(l-1)},gust:{n:'Push distance',f:l=>42+2*(l-1)},aegis:{n:'Shield',f:l=>480*mul(l)*(1+.04*(l-1))},ember:{n:'Fire damage/sec',f:l=>40*mul(l)*(1+.04*(l-1))},burrow:{n:'Pop-up blast',f:l=>140*mul(l)*(1+.04*(l-1))},colossus:{n:'Each small giant',f:l=>K.cub.hp*mul(l)*(1+.03*(l-1)),u:' health'},brine:{n:'Charge damage',f:l=>220*mul(l)*(1+.04*(l-1))},moss:{n:'Hex damage',f:l=>260*mul(l)*(1+.04*(l-1))},fang:{n:'Roar boost',f:l=>40+2*(l-1),u:'%'}};
const ab=(G,s,k)=>{const v=AB[k].f(Math.min(15,G.L[s][k]||1));if(!G.E?.[s]?.includes(k))return v;return k==='morrow'?v/1.5:k==='bone'?Math.min(100,v*1.5):v*1.5};
// what each player card's ability did this match, for ability quests
const au=(G,s,k,n=1)=>{if(!s&&!G.sim)G.au[k]=(G.au[k]||0)+n};
const heal=(G,o,n)=>{if(o.hp<=0||o.hp>=o.mx)return 0;const a=Math.min(n,o.mx-o.hp);o.hp+=a;return a};
// what each of the player's cards did this match, for medals: damage for most, their own job for the rest
export const JOB={balm:'health healed',well:'energy made',frost:'enemies frozen'};
const did=(G,s,k,n)=>{if(!s&&k&&!G.sim){if(k==='imp')k='morrow';if(k==='cub')k='colossus';G.dk[k]=(G.dk[k]||0)+n}};
// seeded randomness for repeatable tests; live play keeps Math.random
export const mulberry=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd=Math.random;export const seed=s=>{rnd=s==null?Math.random:mulberry(s)};export const rng=()=>rnd();
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuf=a=>{a=[...a];for(let i=a.length;i-->1;){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const tower=(id,s,x,y,big,m)=>({id,s,x,y,tw:1,big,hp:Math.round((big?2900:1750)*m),mx:Math.round((big?2900:1750)*m),rad:big?30:22,cd:0,fz:0,m});
// how a rival fights this match. One is picked at random every time, and it can change its mind once.
export const PLANS=['rush','wall','push','split','even'];
const WANT={rush:()=>5+rnd()*1.5,wall:()=>8+rnd()*1.8,push:()=>8.6+rnd()*1.2,split:()=>6+rnd()*2,even:()=>6.5+rnd()*3};
const planWait=(G,s)=>s?{rush:-110,wall:60,push:G.en[s]<8.8?170:-60,split:-20,even:0}[G.pl]:0;
// the rival reads the match as it goes: pa is how far ahead the player is (-1 to 1)
function adapt(G,dt){const f=s=>{const T=G.w.filter(w=>w.s===s);return T.reduce((n,w)=>n+Math.max(0,w.hp),0)/T.reduce((n,w)=>n+w.mx,0)},down=s=>G.w.filter(w=>w.s===s&&w.hp<=0).length,t=clamp((f(0)-f(1))*1.6+(down(1)-down(0))*.35+clamp(((G.dealt?.[0]||0)-(G.dealt?.[1]||0))/3000,-.3,.3),-1,1);G.pa=(G.pa||0)+(t-(G.pa||0))*Math.min(1,dt*.6);const p=G.pa;
 if(G.qb===undefined){G.qb=G.q;G.Ab=G.A1}const u=clamp(p*2.2,0,1),easy=G.stage>0&&G.stage<=10,assist=G.stage>0?.28+.38*clamp((G.stage-10)/20,0,1):1;
 G.q=G.qb+(Math.min(1.3,G.qb+.6*assist)-G.qb)*u;G.A1=easy?Math.min(.22,(G.Ab||0)+.18*u):Math.min(.8,(G.Ab??clamp((G.q-.12)/.95,0,.8))+.12*u*assist);G.tx=1-.45*assist*Math.max(0,p)+.25*Math.max(0,-p-.3);G.ex=G.stage>0?1:1+.15*assist*clamp((p-.05)/.45,0,1)}
function read(G,s,o){const[i,x,y]=o,k=G.hand[s][i],d=K[k],me=s?-1:1,own=(y-R)*me,l=x<180?0:1,fe=G.en[1-s],atk=own<100&&!d.spell&&!d.bl;let v=0;
 if(s&&G.pa!==undefined){if(atk)v+=150*Math.max(0,G.pa);const seen=G.seen?.[0];if(seen)for(const c of seen)if(BEATS[k]?.includes(c)){const live=G.u.some(u=>u.s!==s&&u.k===c&&u.hp>0&&Math.hypot(u.x-x,u.y-y)<160);v+=live?90:atk?-70:0}}
 if(atk&&fe<3.5)v+=170+(3.5-fe)*60;
 if(atk&&fe>8&&own<40&&!d.tw&&d.hp<700)v-=120;
 const pal=G.u.filter(u=>u.s===s&&!u.decoy&&!u.bl&&u.hp>u.mx*.35&&(u.y-R)*me<60&&(u.y-R)*me>-120);if(atk&&pal.some(u=>Math.abs(u.x-x)<70))v+=140;
 const fav=G.ln?.[1-s];if(fav&&!atk&&!d.spell&&Math.abs(fav[0]-fav[1])>=2&&l===(fav[0]>fav[1]?0:1))v+=60;
 if(d.spell){const hit=G.u.filter(u=>u.s!==s&&!u.decoy&&Math.hypot(u.x-x,u.y-y)<d.rad).reduce((n,u)=>n+worth(u),0);if(hit<d.c*.9&&!(k==='meteor'&&G.w.some(w=>w.s!==s&&w.hp>0&&Math.hypot(w.x-x,w.y-y)<d.rad)))v-=250}
 return v}
function planTaste(G,s,o){if(!s||!o)return 0;const[i,x,y]=o,k=G.hand[s][i],l=x<180?0:1,atk=(y-R)*-1<95&&!K[k].spell;let v=0;if(G.pl==='rush')v=atk&&l===G.side?90:0;if(G.pl==='wall')v=atk?-60:K[k].bl?110:20;if(G.pl==='push')v=K[k].tw||K[k].hp>700?110:0;if(G.pl==='split'&&atk)v=G.lastL===l?-70:80;return v+(rnd()-.5)*70}
export function fresh(o={}){
 const G=twist(fresh0(o),o.tw),mode=Object.hasOwn(PACE,o.pace)?o.pace:globalThis.__pace||'surge',p=PACE[mode];
 if(p!==PACE.classic){G.pace=mode;G.t=p.match;G.rate=G.rate.map(r=>r/p.energy)}
 return G
}
function fresh0(o){const L=[o.lv||{},o.elv||{}],m=[mul(o.tl),mul(o.etl)],q=[o.deck||BASE,o.edeck||BASE].map(shuf);
 return{ln:[o.pln?[...o.pln]:[0,0],[0,0]],TL:[o.tl||1,o.etl||1],A1:o.A1,stage:o.stage||0,E:[o.evo||[],o.eevo||[]],au:{},pl:o.pl||PLANS[rnd()*PLANS.length|0],side:rnd()*2|0,lag:rnd()*2.2,bst:{hot:o.hot||0},free:o.free||'',kd:{},tk:{},dk:{},leak:0,id:10,t:MATCH,ot:0,en:[o.full?10:5,5],rate:[2.8,2.8],q:o.q??.5,bot:[!!o.auto,true],think:[2,2],want:[6,6],L,hand:q.map(a=>a.slice(0,4)),dq:q.map(a=>a.slice(4)),over:'',why:'',ev:[],fi:[],dealt:[0,0],u:[],p:[],z:[],
 w:[tower(1,0,90,425,0,m[0]),tower(2,0,270,425,0,m[0]),tower(3,0,180,480,1,m[0]),tower(4,1,90,95,0,m[1]),tower(5,1,270,95,0,m[1]),tower(6,1,180,40,1,m[1]*(o.boss?1.3:1))].map(w=>(o.ward&&!w.s&&(w.wd=w.wx=Math.round(w.mx*.5)),w))}}
// level twists live in the rules, so the game and the tests play the same match: rush = double energy for both, heavy = thick walls
export function twist(G,tw){if(tw==='rush')G.rate=G.rate.map(q=>q/2);if(tw==='heavy')for(const w of G.w){w.hp=w.mx=Math.round(w.mx*1.4)}G.tw=tw||'';return G}
export function freeCast(G,x,y){const k=G.free;if(!k||G.over||G.tb||!onBoard(x,y))return false;G.free='';G.z.push({k,s:0,x,y,t:.7,m:mul(Math.max(1,G.TL[0])),id:G.id++});G.kd[G.id-1]=k;G.ev.push({e:'cast',k,s:0,x,y});return true}
const all=G=>[...G.u,...G.w].filter(o=>o.hp>0);
// early rivals play as often as you do, with weaker fighters: 80% on level 1, full strength by level 20
export const eff=(G,s,k)=>(s&&G.stage?Math.min(1,.8+.2*(G.stage-1)/19):1)*mul(G.L[s][k])*(G.E?.[s]?.includes(k)?1.1:1);
function add(G,k,s,x,y,dl=0){const d=K[k],m=eff(G,s,k);G.kd[G.id]=k;G.u.push({id:G.id++,k,s,x:clamp(x,14,W-14),y:clamp(y,24,H-12),hp:d.hp*m,mx:d.hp*m,m,rad:d.rad,cd:.05,in:.38+dl+(d.dig?1.1:0),dig:d.dig?1:0,n:0,slow:0,fz:0,st:0,run:0,tk:k==='gaff'?.4:1.2,wd:k==='aegis'?ab(G,s,'aegis'):0,bl:d.bl,tok:d.tok,sh:0,used:0,born:G.t2||0,dash:0,ang:s?0:Math.PI,mv:0,at:0})}
const onBoard=(x,y)=>Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<=360&&y>=0&&y<=520;
export const heroUp=(G,s,k)=>!!K[k]?.hero&&G.u.some(u=>u.s===s&&u.k===k&&u.hp>0);
export function canDrop(G,s,k,x,y){if(!K[k]||!onBoard(x,y)||heroUp(G,s,k))return false;if(K[k].spell)return true;if(Math.abs(y-R)<32)return false;if(K[k].dig)return true;if(s===0){if(y>=R+32)return true;const l=x<180?0:1;return G.w[3+l].hp<=0&&y>=150}if(y<=R-32)return true;return G.w[x<180?0:1].hp<=0&&y<=370}
// every check happens before anything is spent or recorded
export function play(G,s,i,x,y){if(!G||(s!==0&&s!==1)||!Number.isInteger(i)||i<0||i>3||!onBoard(x,y))return false;
 const k=G.hand[s][i],d=K[k];if(!d||G.tb||G.over||G.en[s]<d.c||!canDrop(G,s,k,x,y))return false;
 if(d.bl){const w=G.w.find(w=>w.hp>0&&Math.hypot(w.x-x,w.y-y)<w.rad+14);if(w){y=w.y-(s?-1:1)*(w.rad+20);if(!canDrop(G,s,k,x,y))return false}}
 if(!G.sim){(G.seen??=[new Set,new Set])[s].add(k);if(!d.spell)(G.ln??=[[0,0],[0,0]])[s][x<180?0:1]++}
 if(s)G.lastL=x<180?0:1;G.en[s]-=d.c;if(!G.sim)(G.np??=[0,0])[s]++;G.hand[s][i]=G.dq[s].shift();G.dq[s].push(k);
 if(d.spell){G.z.push({k,s,x,y,t:k==='meteor'?.7:k==='bramble'?.3:.2,m:eff(G,s,k),id:G.id++});G.kd[G.id-1]=k;G.ev.push({e:'cast',k,s,x,y})}
 else{const n=d.num||1;for(let j=0;j<n;j++)add(G,k,s,x+(n>1?[-12,12,0][j]:0),y+(n>1?[-8,-8,11][j]:0),j*.08);G.ev.push({e:'spawn',k,s,x,y})}return true}
function wake(G,c){c.on=1;c.cd=2.5;G.ev.push({e:'wake',s:c.s,x:c.x,y:c.y})}
function hurt(G,o,d,s,by,blast){if(o.hp<=0)return;if(!o.tw){if(G.u.some(g=>g.sh>0&&g.s===o.s&&Math.hypot(g.x-o.x,g.y-o.y)<DOME))d*=.5;if(o.fz>0&&blast!==2)d*=1.5}if(o.wd>0){const b=Math.min(o.wd,d);o.wd-=b;d-=b;if(o.wd<=0){G.ev.push({e:'ward',x:o.x,y:o.y,s:o.s,u:o.tw?0:o.id});if(o.k==='aegis'){o.rage=1;au(G,o.s,'aegis')}}}const r=Math.min(o.hp,d);o.hp-=d;{const k=G.kd[by];if(k&&!JOB[k])did(G,s,k,r)}if(o.tw&&!o.s){const k=G.kd[by]||(blast?'spell':'');if(k)G.tk[k]=(G.tk[k]||0)+r}G.dealt[s]+=r;G.ev.push({e:'hurt',id:o.id,x:o.x,y:o.y,d,s:o.s,tw:o.tw});
 // knockback: a big hit shoves the target away from whoever hit it; light fighters fly further, buildings never move
 if(!o.tw&&!o.bl&&!o.leap&&!o.pull&&!o.dig&&d>=90){const a=G.u.find(u=>u.id===by);if(a&&a!==o){const dx=o.x-a.x,dy=o.y-a.y,z=Math.hypot(dx,dy)||1,kb=Math.min(18,d/o.mx*50+(blast?5:0))*Math.min(1.6,13/Math.max(8,o.rad));if(kb>1.5){const y0=o.y,nx=dx/z,ny=dy/z;o.x=clamp(o.x+nx*kb,12,348);o.y=clamp(o.y+ny*kb,24,H-12);if(Math.abs(o.y-R)<26&&Math.abs(o.x-LX[o.x<180?0:1])>16)o.y=y0;o.st=Math.max(o.st,.1);o.kx=nx*kb;o.ky=ny*kb}}}
 if(o.k==='grimm'&&!o.used&&o.hp>0&&o.hp<o.mx/2){o.used=1;o.sh=ab(G,o.s,'grimm');au(G,o.s,'grimm');G.ev.push({e:'shield',id:o.id,x:o.x,y:o.y,s:o.s})}
 if(o.big&&!o.on)wake(G,o);
 if(o.hp<=0){if(o.tw&&!o.big){const c=G.w.find(w=>w.s===o.s&&w.big);if(!c.on)wake(G,c)}if(o.k==='bone'&&!o.re&&!blast&&o.in<=0){add(G,'bone',o.s,o.x,o.y,1.9);const n=G.u[G.u.length-1];n.hp=n.mx*ab(G,o.s,'bone')/100;n.re=1;n.s0=1;au(G,o.s,'bone')}
  if(o.k==='colossus'&&!o.decoy){for(const q of[-1,1]){add(G,'cub',o.s,o.x+q*16,o.y,.25);const c=G.u[G.u.length-1];c.m=o.m;c.hp=c.mx=ab(G,o.s,'colossus')}G.ev.push({e:'split',x:o.x,y:o.y,s:o.s});au(G,o.s,'colossus')}
  G.ev.push({e:'die',id:o.id,dc:o.decoy,k:o.k,tw:o.tw,big:o.big,x:o.x,y:o.y,s:o.s,kx:o.kx||0,ky:o.ky||0});if(o.k==='havoc'&&!o.decoy)boom(G,o.x,o.y,44,130*o.m,o.s,1,o.id)}}
function boom(G,x,y,r,d,s,big,by){G.ev.push({e:'boom',x,y,r,big});for(const o of all(G))if(o.s!==s&&Math.hypot(o.x-x,o.y-y)<r+o.rad*.7)hurt(G,o,d,s,by,1)}
function goal(G,u){const e=G.w.filter(w=>w.s!==u.s),l=u.x<180?0:1,t=e[l].hp>0?e[l]:e[2];if(K[u.k].tw){let m=150,q=null;for(const b of G.u)if(b.bl&&b.s!==u.s&&b.hp>0&&b.in<=0){const z=dist(b,u);if(z<m){m=z;q=b}}if(q)return q}return t}
// fighters don't stand inside each other: overlapping pairs ease apart, heavier ones move less, buildings never move
function sep(A,dt){const U=A.filter(u=>u.hp>0&&!u.tw&&!(u.in>0)&&!u.leap&&!u.pull&&!u.dig),f=Math.min(1,dt*10);for(let i=0;i<U.length;i++){const a=U[i];for(let j=i+1;j<U.length;j++){const b=U[j];if(a.bl&&b.bl)continue;const dx=b.x-a.x,dy=b.y-a.y,r=(a.rad+b.rad)*.72,d2=dx*dx+dy*dy;if(d2>=r*r)continue;const d=Math.sqrt(d2),nx=d>.01?dx/d:(a.id<b.id?1:-1),ny=d>.01?dy/d:0,o=(r-d)*f,ma=a.bl?1e9:a.rad*a.rad,mb=b.bl?1e9:b.rad*b.rad,wa=mb/(ma+mb),wb=ma/(ma+mb);if(!a.bl){a.x=clamp(a.x-nx*o*wa,12,348);a.y-=ny*o*wa}if(!b.bl){b.x=clamp(b.x+nx*o*wb,12,348);b.y+=ny*o*wb}}}}
// heroes: one per deck, with a power the player taps (costs energy, then cools down)
export const heroOf=(G,s)=>G.u.find(u=>u.s===s&&K[u.k].hero&&u.hp>0&&!(u.in>0)&&!u.decoy);
export function act(G,s){if(!G||G.over||G.tb||(s!==0&&s!==1))return false;const h=heroOf(G,s);if(!h||h.acd>0)return false;const d=K[h.k];if(G.en[s]<d.ac)return false;G.en[s]-=d.ac;h.acd=d.acd;const m=h.m,foes=G.u.filter(u=>u.s!==s&&u.hp>0&&!u.decoy&&!(u.in>0)&&!u.dig);au(G,s,h.k);
 if(h.k==='brine'){let t=foes.filter(u=>!u.tw).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0],a=t?Math.atan2(t.x-h.x,t.y-h.y):(s?0:Math.PI);const L=60,x0=h.x,y0=h.y;let x1=clamp(x0+Math.sin(a)*L,14,346),y1=clamp(y0+Math.cos(a)*L,24,H-12);if(Math.abs(y1-R)<28&&Math.abs(x1-LX[x1<180?0:1])>16)y1=R+(y0<R?-30:30);for(const u of foes){if(u.tw||u.bl)continue;const px=u.x-x0,py=u.y-y0,dx=x1-x0,dy=y1-y0,l2=dx*dx+dy*dy||1,t2=clamp((px*dx+py*dy)/l2,0,1),cx=x0+dx*t2,cy=y0+dy*t2;if(Math.hypot(u.x-cx,u.y-cy)<u.rad+h.rad+6){hurt(G,u,ab(G,s,'brine'),s,h.id);u.st=Math.max(u.st,1);const n=Math.hypot(u.x-cx,u.y-cy)||1;u.x=clamp(u.x+(u.x-cx)/n*18+Math.sin(a)*10,12,348);u.y=clamp(u.y+(u.y-cy)/n*18+Math.cos(a)*10,24,H-12)}}h.x=x1;h.y=y1;h.ang=a;G.ev.push({e:'act',k:h.k,id:h.id,x:x0,y:y0,x2:x1,y2:y1,s})}
 else if(h.k==='moss'){const T=foes.filter(u=>Math.hypot(u.x-h.x,u.y-h.y)<135).sort((a,b)=>b.hp-a.hp).slice(0,3);for(const u of T){hurt(G,u,ab(G,s,'moss'),s,h.id);if(!u.tw)u.st=Math.max(u.st,.7)}G.ev.push({e:'act',k:h.k,id:h.id,x:h.x,y:h.y,s,pts:T.map(u=>[u.x,u.y])})}
 else if(h.k==='fang'){const v=ab(G,s,'fang')/100;for(const u of G.u)if(u.s===s&&u.hp>0&&Math.hypot(u.x-h.x,u.y-h.y)<100){u.hst=5;u.hv=v}for(const u of foes){if(u.tw||u.bl)continue;const dx=u.x-h.x,dy=u.y-h.y,z=Math.hypot(dx,dy);if(z<75){const n=z||1;u.x=clamp(u.x+dx/n*24,12,348);u.y=clamp(u.y+dy/n*24,24,H-12);if(Math.abs(u.y-R)<26)u.y=R+(dy>0?28:-28);u.st=Math.max(u.st,.5)}}G.ev.push({e:'act',k:h.k,id:h.id,x:h.x,y:h.y,s})}
 return true}
function heroBrain(G,s){const h=heroOf(G,s);if(!h||h.acd>0||G.en[s]<K[h.k].ac)return;if((G.hb??=[0,0])[s]>G.t2)return;G.hb[s]=G.t2+.5;const near=r=>G.u.filter(u=>u.s!==s&&u.hp>0&&!u.decoy&&!u.tw&&!(u.in>0)&&Math.hypot(u.x-h.x,u.y-h.y)<r);
 if(h.k==='brine'&&(near(70).length>=2||near(70).some(u=>u.mx>900)))act(G,s);
 else if(h.k==='moss'&&(near(135).reduce((n,u)=>n+u.hp,0)>900||G.u.some(w=>w.tw&&w.s!==s&&w.hp>0&&w.hp<ab(G,s,'moss')&&Math.hypot(w.x-h.x,w.y-h.y)<135)))act(G,s);
 else if(h.k==='fang'&&(near(75).length>=2||G.u.filter(u=>u.s===s&&!u.tw&&Math.hypot(u.x-h.x,u.y-h.y)<100).length>=3))act(G,s)}
function walk(u,q,dt,G){let x=q.x,y=q.y;const l=LX[u.x<180?0:1],a=u.y<R?-1:1,b=y<R?-1:1,wet=Math.abs(u.y-R)<26;
 if(a!==b||wet){if(wet){x=l;y=R+b*34}else if(Math.abs(u.x-l)>12){x=l;y=R+a*34}else{x=l;y=R-a*34}}
 const d=Math.hypot(x-u.x,y-u.y)||1,v=K[u.k].sp*(u.slow>0?.5:1)*(u.hst>0?1+u.hv:1)*(u.run>1.5?2:1)*dt;let X=(x-u.x)/d,Y=(y-u.y)/d;
 for(const w of G.w){if(w.hp<=0||w===q)continue;const nx=u.x-w.x,ny=u.y-w.y,z=Math.hypot(nx,ny)||1,lim=w.rad+u.rad*.7+18;if(z>lim)continue;const a=nx/z,b=ny/z,dt2=X*a+Y*b;if(dt2>=.05)continue;let t=X*-b+Y*a;if(!u.turn||u.turnw!==w.id){u.turn=Math.abs(t)>.2?Math.sign(t):(w.big?(u.x<180?1:-1)*Math.sign(b||1)*-1:(w.x<180?-1:1)*Math.sign(b||1));u.turnw=w.id}const k=u.turn;X=-b*k+a*(z<lim-12?.22:-.05);Y=a*k+b*(z<lim-12?.22:-.05);const l=Math.hypot(X,Y);X/=l;Y/=l}
 const f=Math.min(1,dt*9);if(u.hx===undefined||u.mv<=0){u.hx=X;u.hy=Y}u.hx+=(X-u.hx)*f;u.hy+=(Y-u.hy)*f;const hl=Math.hypot(u.hx,u.hy)||1;X=u.hx/hl;Y=u.hy/hl;u.x+=X*v;u.y+=Y*v;u.ang=Math.atan2(X,Y);u.mv=.15}
const shot=(G,a,b,k,d,v,o)=>G.p.push({id:G.id++,k,by:a.id,s:a.s,x:a.x,y:a.y,x0:a.x,y0:a.y,to:b.id,tx:b.x,ty:b.y,d,v,...o});
export function bot(G,s){
 const me=s?-1:1,mine=G.u.filter(u=>u.s===s),foe=G.u.filter(u=>u.s!==s),own=y=>(y-R)*me,hand=G.hand[s],lane=u=>u.x<180?0:1;
 const th=foe.filter(u=>own(u.y)>-45).sort((a,b)=>own(b.y)-own(a.y))[0],smart=Math.min(1.1,s?G.q:G.q0??.6);let best=null,bs=0;
 const put=(i,x,y,v)=>{v*=1+(rnd()-.5)*(1.7-1.3*smart);if(v>bs){bs=v;best=[i,x,y]}};
 for(let i=0;i<4;i++){const k=hand[i],d=K[k];if(G.en[s]<d.c)continue;
  if(k==='well'){if(!th&&!mine.some(u=>u.k==='well')&&G.t>45)put(i,LX[rnd()*2|0]+(rnd()-.5)*30,R+me*205,G.en[s]>5?9:3);continue}
  if(k==='mortar'){if(!mine.some(u=>u.k==='mortar')&&(th||G.en[s]>8))put(i,LX[th?lane(th):rnd()*2|0]*.75+45,R+me*96,th?5:4);continue}
  if(d.spell){for(const c of foe){if(c.in>0)continue;const g=foe.filter(u=>dist(u,c)<d.rad*.8),val=g.reduce((n,u)=>n+Math.min(u.hp,k==='meteor'?320:k==='bramble'?190:160)/(K[u.k].hp*(K[u.k].num||1))*K[u.k].c,0);if(k==='meteor'?val>3.2:k==='bramble'?g.length>1&&val>1&&own(c.y)>-60:g.length>1&&val>1.4&&own(c.y)>-20)put(i,clamp(c.x,10,350),c.y+(c.mv>0?me*8:0),val*2)}
   if(k==='meteor'){const w=G.w.find(w=>w.s!==s&&w.hp>0&&w.hp<105*mul(G.L[s].meteor));if(w)put(i,w.x,w.y,40)}continue}
  if(th){const l=lane(th),pk=foe.filter(u=>dist(u,th)<48).length,def=mine.filter(u=>own(u.y)>-30&&lane(u)===l).length;if(def>2)continue;
   let v={grimm:1,shade:4,havoc:pk>2?9:3,volt:pk>1?7:4,kage:th.k==='shade'||th.k==='volt'||th.k==='havoc'?8:4,bone:th.k==='grimm'?9:th.k==='havoc'?1:4,brunt:3,balm:def?3:1,gaff:5,anthem:def?3:1.5,morrow:3.5,spark:pk>1?6:3,leech:4,aegis:3,ember:pk>1?6:3.5,burrow:3,colossus:1}[k]??3;if(BEATS[k].includes(th.k))v+=2+3*smart;if(BEATS[th.k].includes(k))v*=1-.6*smart;put(i,LX[l]+(rnd()-.5)*40,R+me*clamp(own(th.y)+(d.rg>30?62+26*Math.min(1,smart):26),36,200),v)}
  else{const tank=mine.find(u=>(u.k==='grimm'||u.k==='brunt'||u.k==='gaff')&&own(u.y)<150);if(G.en[s]<(tank?d.c+1:G.want[s]))continue;
   const e=G.w.filter(w=>w.s!==s),l=tank?lane(tank):e[0].hp<=0?1:e[1].hp<=0?0:e[0].hp<e[1].hp?0:e[1].hp<e[0].hp?1:rnd()*2|0;
   put(i,LX[l]+(rnd()-.5)*34,R+me*(tank?clamp(own(tank.y)+36,38,170):k==='grimm'?150:70+rnd()*60),tank?{grimm:1,shade:6,havoc:6,volt:6,kage:4,bone:4,brunt:3,balm:8,gaff:3,anthem:7,morrow:6,spark:5,leech:6,aegis:4,ember:6,burrow:3,colossus:2}[k]??3:{grimm:7,shade:3,havoc:4,volt:3,kage:3,bone:3,brunt:6,balm:1,gaff:5,anthem:1.5,morrow:4,spark:4,leech:3,aegis:5,ember:3,burrow:5,colossus:8}[k]??3)}}
 if(best&&play(G,s,...best))G.want[s]=s?WANT[G.pl]():6.5+rnd()*3}
// ---- thinking ahead: copy the board, try a card, play out the next seconds, keep the best result.
// It only uses what is on the field, never the other side's hand or next card.
const cp=o=>{const n={...o};for(const k of['leap','pull','zap'])if(n[k])n[k]={...n[k]};if(n.ln)n.ln=[...n.ln];return n};
const copy=G=>({...G,u:G.u.map(cp),w:G.w.map(cp),p:G.p.map(cp),z:G.z.map(cp),fi:G.fi.map(cp),en:[...G.en],hand:G.hand.map(a=>[...a]),dq:G.dq.map(a=>[...a]),dealt:[0,0],tk:{},dk:{},kd:{},ev:[],bot:[false,false],plan:null,over:'',sim:1});
const worth=u=>u.decoy?0:u.tok?.5:u.bl?K[u.k].c*.8*u.hp/u.mx:K[u.k].c/(K[u.k].num||1)*(.3+.7*u.hp/u.mx)*(u.fz>0?.8:1);
export function score(G,s){let v=0;for(const w of G.w){const q=w.s===s?1:-1,h=Math.max(0,w.hp);v+=q*(h/w.mx*(w.big?2400:1750)+(h>0?w.big?6000:900:0))}const me=s?-1:1;for(const u of G.u){const a=(u.y-R)*(u.s?-1:1);v+=(u.s===s?1:-1)*worth(u)*(200+(a<0?Math.min(70,-a*.5):0))}return v+G.en[s]*150}
export function options(G,s){const L=[null],me=s?-1:1,foe=G.u.filter(u=>u.s!==s&&!u.decoy),mine=G.u.filter(u=>u.s===s&&!u.bl),own=y=>(y-R)*me,e=G.w.filter(w=>w.s!==s);
 for(let i=0;i<4;i++){const k=G.hand[s][i],d=K[k];if(G.en[s]<d.c)continue;const add=(x,y)=>{x=clamp(x,16,344);y=clamp(y,24,500);if(canDrop(G,s,k,x,y))L.push([i,x,y])};
  if(d.spell){const c=foe.filter(u=>!(u.in>0)).sort((a,b)=>worth(b)-worth(a)).slice(0,3);for(const u of c)add(u.x,u.y+(u.mv>0&&k!=='frost'?(u.s?1:-1)*K[u.k].sp*.45:0));if(k==='meteor')for(const w of e)if(w.hp>0&&w.hp<w.mx*.3)add(w.x,w.y);continue}
  if(k==='well'){if(!G.u.some(u=>u.s===s&&u.k==='well'&&u.hp>0))add(G.w[s?3:0].hp>0?105:255,R+me*205);continue}
  const th=foe.filter(u=>own(u.y)>-70).sort((a,b)=>own(b.y)-own(a.y)).slice(0,2);for(const u of th){const l=LX[u.x<180?0:1];add(u.x,R+me*clamp(own(u.y)+(d.rg>30?80:22),36,205));if(d.rg>30||d.bl)add(l*.6+72,R+me*clamp(own(u.y)+60,60,200))}
  if(d.dig)for(const w of e)if(w.hp>0&&!w.big)add(w.x+(w.x<180?14:-14),w.y+me*(w.rad+16));
  if(d.bl)continue;for(const l of[0,1]){add(LX[l],R+me*40);add(LX[l]*.9+18,R+me*(d.tw?190:120));if(e[l].hp<=0)add(LX[l],R-me*55)}
  const t=mine.filter(u=>K[u.k].hp>700&&own(u.y)<160)[0];if(t)add(t.x,R+me*clamp(own(t.y)+40,36,200))}
 return L}
const LOOK=130,CHUNK=34; // 13 seconds ahead, worked out in small slices so a frame never waits on it
// in the browser the rival's planning gets at most 2 ms of each frame, so crowded battles stay smooth and taps feel instant
const NOW=()=>performance.now(),BUD=typeof window!=='undefined'?2:0;
// the 2 ms is shared by every fixed tick in one screen frame, not given to each tick
let W0=0,WU=0;const budget=()=>{const t=NOW();if(t-W0>14){W0=t;WU=0}return Math.max(0,BUD-WU)};
const alive=G=>G.w.filter(w=>w.hp>0).length;
// what the rival is allowed to know: the board, energy and cards the player has already shown. The player's real hand and
// next cards are replaced by a guess built only from cards they have played, padded with the public starter set.
export function fairView(G,s){const g=copy(G),o=1-s,seen=[...(G.seen?.[o]||[])].filter(k=>K[k]&&!K[k].tok),pool=[...seen,...BASE.filter(k=>!seen.includes(k))].slice(0,8);g.hand[o]=pool.slice(0,4);g.dq[o]=pool.slice(4,8);return g}
const stat=G=>G.pst??={n:0,fall:0,ms:[]};
// every option is tried from the same frozen snapshot with the same random numbers, so options are compared fairly
// a slow phone must not hold the rival back: after 1.8 seconds it plays the best idea found so far
function ponder(G,s,n){const P=G.plan;if(G.t2-P.t0>1.8&&P.i>3&&alive(G)===P.tw){G.plan=null;stat(G).n++;if(P.b){const[i,x,y]=P.b;G.hand[s][i]===P.h[i]&&play(G,s,i,x,y)||bot(G,s)}return}if(G.t2-P.t0>4||alive(G)!==P.tw){G.plan=null;stat(G).fall++;return bot(G,s)}
 const t0=NOW(),lim=BUD?budget():Infinity,r0=rnd;
 try{while(n-->0&&(!BUD||NOW()-t0<lim)){if(!P.g){if(P.i>=P.L.length){G.plan=null;stat(G).n++;if(P.b){const[i,x,y]=P.b;if(!(G.hand[s][i]===P.h[i]&&play(G,s,i,x,y))){stat(G).fall++;bot(G,s)}}return}
  const o=P.L[P.i];P.g=copy(P.snap);P.r=mulberry(P.seed);P.n=0;rnd=P.r;const okp=!o||play(P.g,s,...o);rnd=r0;if(!okp){P.g=null;P.i++;continue}P.g.think=[99,99];{P.g.bot=[s===1,s===0];P.g.think[1-s]=.6;P.g.q=Math.max(P.g.q,.8)}}
 const g=P.g;rnd=P.r;for(let c=CHUNK;c-->0&&P.n<LOOK&&!g.over;P.n++){step(g,.1);g.ev.length=0;if(BUD&&(c&3)===0&&NOW()-t0>lim)break}rnd=r0;
 if(P.n>=LOOK||g.over){const o=P.L[P.i];let v=score(g,s);if(g.over)v+=g.over===(s?'lose':'win')?2e4:-2e4;const F=P.snap;v+=o?(rnd()-.5)*P.noise+planTaste(F,s,o)+read(F,s,o):(F.en[s]>=9?-450:F.en[s]>=7?-120:P.wait*.4)+planWait(F,s);/* every score from the same frozen snapshot (v36) */if(v>P.bs){P.bs=v;P.b=o}(P.sc??=[]).push(Math.round(v));P.g=null;P.i++}}}finally{rnd=r0;const d=NOW()-t0;if(BUD)WU+=d;const S=stat(G);S.ms.push(d);if(S.ms.length>400)S.ms.shift()}}
// clears fighters, shots, pending spells, ground effects and any half-made rival plan (tiebreak, revive, exit)
export function clearCombat(G,keep){if(keep){G.u=G.u.filter(keep)}else G.u=[];G.p=[];G.z=[];G.fi=[];G.plan=null}
export const boost=G=>{
 const p=paceOf(G),last=60*(G.ot?p.over/OVER:p.match/MATCH);
 return G.ot?(G.t<=last?3:2):G.t<=last?2:1
};
function skill(G,o,dt,A){const k=o.k,up=(t,c)=>{if(o.tk<=0){o.tk=t;c()}};
 if(o.bl){o.hp-=dt*o.mx/ab(G,o.s,'mortar')*(k==='well'?28/30:1);if(o.hp<=0){G.ev.push({e:'die',id:o.id,k,x:o.x,y:o.y,s:o.s});return}if(k==='well'&&o.tk<=0){const n=ab(G,o.s,'well');o.tk+=30/n;did(G,o.s,'well',1);G.en[o.s]=Math.min(10,G.en[o.s]+1);au(G,o.s,'well');G.ev.push({e:'mint',id:o.id,x:o.x,y:o.y,s:o.s})}}
 else if(k==='balm')up(1.5,()=>{let n=0;const h=ab(G,o.s,'balm');for(const a of G.u)if(a.s===o.s&&!a.bl&&!a.decoy&&a.in<=0&&dist(a,o)<66)n+=heal(G,a,h);did(G,o.s,'balm',n);if(n)au(G,o.s,'balm');if(n)G.ev.push({e:'heal',x:o.x,y:o.y,s:o.s})});
 else if(k==='anthem'){const v=ab(G,o.s,'anthem')/100;let n=0;for(const a of G.u)if(a.s===o.s&&a!==o&&!a.decoy&&dist(a,o)<64){a.hst=.15;a.hv=v;n++}if(n&&o.tk<=0){o.tk=1;au(G,o.s,'anthem',n)}}
 else if(k==='morrow')up(ab(G,o.s,'morrow'),()=>{for(const q of[-1,1]){add(G,'imp',o.s,o.x+q*15,o.y+(o.s?9:-9),.35);const u=G.u[G.u.length-1],m=o.m;u.m=m;u.hp=u.mx=K.imp.hp*m}G.ev.push({e:'raise',x:o.x,y:o.y,s:o.s});au(G,o.s,'morrow',2)});
 else if(k==='gaff'&&o.tk<=0){let q=null,m=128;for(const e of A)if(!e.tw&&!e.bl&&!e.decoy&&!e.leap&&e.s!==o.s&&e.hp>0&&e.in<=0&&e.k!=='grimm'){const z=dist(e,o);if(z>34&&z<m){m=z;q=e}}if(q){o.tk=6;const a=Math.atan2(q.x-o.x,q.y-o.y);let x=o.x+Math.sin(a)*(o.rad+q.rad+3),y=o.y+Math.cos(a)*(o.rad+q.rad+3);if(Math.abs(y-R)<26)x=clamp(x,LX[x<180?0:1]-15,LX[x<180?0:1]+15);q.pull={x0:q.x,y0:q.y,x1:x,y1:y,t:0,by:o.id,st:ab(G,o.s,'gaff')-.15};q.zap=null;o.ang=a;o.at=.35;o.cd=.4;au(G,o.s,'gaff');G.ev.push({e:'hook',id:o.id,to:q.id,x:o.x,y:o.y,x2:q.x,y2:q.y,s:o.s})}}}
export function step(G,dt){if(G.over)return;if(!G.sim&&G.t<95*paceOf(G).match/MATCH&&!G.turn){G.turn=1;if(rnd()<.45){G.pl=PLANS[rnd()*PLANS.length|0];G.side=rnd()*2|0}}if(G.tb)G.t=0;else G.t-=dt;G.t2=(G.t2||0)+dt;const x=boost(G);if(!G.sim&&G.bot[1]&&(!G.bot[0]||G.adapt))adapt(G,dt);
 if(!G.tb)for(const s of[0,1]){if(!s&&G.en[0]>=10)G.leak+=dt;G.en[s]=Math.min(10,G.en[s]+dt/G.rate[s]*x*(!s&&G.bst.hot>G.t2?1.6:1)*(s?G.ex||1:1));if(s&&G.t2<G.lag)continue;if(G.plan&&G.plan.s===s){ponder(G,s,G.fast||1);continue}if(G.bot[s]&&(G.think[s]-=dt)<0){G.think[s]=((s?Math.max(.25,2.1-1.85*G.q):.5)+rnd()*(s?Math.max(.4,1.6-1.2*G.q):.6))*(s?G.tx||1:1)/(s?paceOf(G).energy:1);const A=(s?G.A1:G.A0)??(s?clamp((G.q-.12)/.95,0,.8):0);if(rnd()<A&&!G.sim&&!G.plan)G.plan={s,L:shuf(options(G,s)),h:[...G.hand[s]],i:0,b:null,bs:-1e9,wait:150,noise:420*(1-A),snap:fairView(G,s),seed:rnd()*4294967296>>>0,t0:G.t2||0,tw:alive(G)};else bot(G,s)}}
 const A=all(G);sep(A,dt);for(const u of A)if(u.acd>0)u.acd-=dt;for(const s of[0,1])if(G.bot[s]&&!G.sim)heroBrain(G,s);
 for(const o of A){if(o.hp<=0)continue;if(o.fz>0){o.fz-=dt;continue}if(o.st>0){o.st-=dt;continue}o.cd-=dt;
  if(o.tw){
   if(o.cd<=0&&(!o.big||o.on)){let e=null,m=o.big?132:154;for(const u of G.u)if(u.s!==o.s&&u.hp>0&&u.in<=0){const z=dist(u,o);if(z<m){m=z;e=u}}if(e){o.cd=.95;shot(G,o,e,'bolt',60*o.m,380);G.ev.push({e:'tshot',x:o.x,y:o.y,s:o.s,tx:e.x,ty:e.y})}}continue}
  if(o.in>0){o.in-=dt;if(o.in<=0&&o.dig){o.dig=0;G.ev.push({e:'pop',id:o.id,x:o.x,y:o.y,s:o.s});au(G,o.s,'burrow');boom(G,o.x,o.y,42,ab(G,o.s,'burrow'),o.s,0,o.id)}continue}
  if(o.pull){const l=o.pull;l.t=Math.min(1,l.t+dt/.42);const p=l.t*l.t*(3-2*l.t);o.x=l.x0+(l.x1-l.x0)*p;o.y=l.y0+(l.y1-l.y0)*p;if(l.t>=1){o.pull=null;o.st=l.st;G.ev.push({e:'landed',x:o.x,y:o.y,s:o.s})}continue}
  if(o.leap){const l=o.leap;l.t=Math.min(1,l.t+dt/.24);o.x=l.x0+(l.x1-l.x0)*l.t;o.y=l.y0+(l.y1-l.y0)*l.t;if(l.t>=1){o.leap=null;const e=A.find(a=>a.id===l.q&&a.hp>0);if(e)hurt(G,e,K.kage.d*2*o.m,o.s,o.id);G.ev.push({e:'slash',k:'kage',x:o.x,y:o.y,a:o.ang})}continue}
  if(o.decoy){o.decoy-=dt;if(o.decoy<=0){o.hp=0;G.ev.push({e:'die',id:o.id,dc:1,k:o.k,x:o.x,y:o.y,s:o.s})}continue}
  o.slow=Math.max(0,o.slow-dt);o.sh=Math.max(0,o.sh-dt);o.mv=Math.max(0,o.mv-dt);o.at=Math.max(0,o.at-dt);o.dash-=dt;o.tk-=dt;if(o.hst>0){o.hst-=dt;o.cd-=dt*o.hv}
  if(K[o.k].tok===undefined||o.bl)skill(G,o,dt,A);if(o.bl&&o.k==='well'||o.hp<=0)continue;
  const d=K[o.k];let q=null,m=o.k==='kage'?135:125;
  if(o.bl)m=d.rg+12;if(!d.tw)for(const e of A)if(!e.tw&&e.s!==o.s&&e.hp>0&&e.in<=0){const z=dist(e,o);if(z<m&&(Math.sign(e.y-R)===Math.sign(o.y-R)||z<d.rg+e.rad||(o.k==='kage'&&o.dash<=0))){m=z;q=e}}
  if(!q){q=goal(G,o);for(const w of G.w)if(w.s!==o.s&&w.hp>0&&!q.bl&&dist(w,o)<dist(q,o))q=w}
  if(o.bl&&dist(o,q)>d.rg+q.rad)continue;
  const z=dist(o,q);
  if(o.k==='kage'&&o.dash<=0&&!q.tw&&z>26&&z<115){const a=Math.atan2(q.x-o.x,q.y-o.y);{const c=G.u.length;add(G,'kage',o.s,o.x,o.y);const n=G.u[c];n.hp=n.mx=220*o.m;n.in=0;n.decoy=ab(G,o.s,'kage');n.ang=o.ang;n.dash=99}au(G,o.s,'kage');G.ev.push({e:'blink',x:o.x,y:o.y,x2:q.x,y2:q.y,s:o.s});let lx=clamp(q.x-Math.sin(a)*(q.rad+9),14,W-14),ly=clamp(q.y-Math.cos(a)*(q.rad+9),20,H-10);if(Math.abs(ly-R)<30&&Math.min(Math.abs(lx-90),Math.abs(lx-270))>17)ly=R+(Math.sign(q.y-R)||1)*32;o.ang=a;o.leap={x0:o.x,y0:o.y,x1:lx,y1:ly,t:0,q:q.id};o.dash=5;o.cd=.35;o.at=.3;o.n++;continue}
  if(z<=d.rg+q.rad+(d.rg<20?o.rad:0)){o.ang=Math.atan2(q.x-o.x,q.y-o.y);
   if(o.cd<=0){o.cd=d.cd*(o.slow>0?1.5:1)*(o.rage?.5:1);o.n++;o.at=Math.min(.32,d.cd);const D=d.d*o.m;G.ev.push({e:'atk',id:o.id,k:o.k,x:o.x,y:o.y,n:o.n});
    if(o.k==='shade'){if(o.n%2)shot(G,o,q,'dart',D,400,{dl:.05});else{const a=o.ang;shot(G,o,q,'lance',ab(G,o.s,'shade'),430,{dl:.05,ln:[],tx:o.x+Math.sin(a)*165,ty:o.y+Math.cos(a)*165,to:-1})}}
    else if(o.k==='spark'){au(G,o.s,'spark');boom(G,o.x,o.y,ab(G,o.s,'spark'),D,o.s,1,o.id);o.hp=0;G.ev.push({e:'die',id:o.id,k:o.k,x:o.x,y:o.y,s:o.s,pop:1})}
    else if(o.k==='leech'){shot(G,o,q,'dart',D,420,{dl:.05,lk:o.n%3===0})}
    else if(o.k==='moss')shot(G,o,q,'hex',D,300,{dl:.1});
    else if(o.k==='ember')shot(G,o,q,'fire',D,260,{dl:.12});
    else if(o.k==='havoc')shot(G,o,q,'bomb',D,185,{sh:d.sh,dl:.14});
    else if(o.k==='mortar')au(G,o.s,'mortar'),shot(G,o,q,'stone',D,150,{sh:d.sh,dl:.18});
    else if(o.k==='balm'||o.k==='morrow')shot(G,o,q,o.k==='balm'?'mote':'hex',D,300,{dl:.1});
    else if(o.k==='volt')o.zap={t:.14,to:q.id,D};
    else if(o.k==='brunt'&&o.run>1.5){o.zap={t:.06,to:q.id,D:ab(G,o.s,'brunt'),hit:2};o.run=0}
    else o.zap={t:o.k==='grimm'?.2:.1,to:q.id,D,hit:1}}
  o.run=0}else if(o.at<=0||o.k==='bone'||o.k==='kage'||o.k==='imp'){walk(o,q,dt,G);if(o.k==='brunt'){const w=o.run;o.run=o.slow>0?0:o.run+dt;if(w<=1.5&&o.run>1.5)G.ev.push({e:'charge',id:o.id,x:o.x,y:o.y,s:o.s})}}
  if(o.zap&&(o.zap.t-=dt)<=0){const e=A.find(a=>a.id===o.zap.to&&a.hp>0),D=o.zap.D,hit=o.zap.hit;o.zap=null;
   if(e&&hit){hurt(G,e,D,o.s,o.id);if(hit===2){au(G,o.s,'brunt');G.ev.push({e:'ram',x:e.x,y:e.y,s:o.s})}G.ev.push({e:'slash',k:o.k,x:(o.x+e.x)/2,y:(o.y+e.y)/2,a:o.ang})}
   else if(e&&o.n%2===0){const L=A.filter(a=>a.s!==o.s&&a.hp>0&&!(a.in>0)&&dist(a,e)<62+a.rad).slice(0,7);au(G,o.s,'volt');G.ev.push({e:'storm',x:e.x,y:e.y,s:o.s,pts:L.map(a=>[a.x,a.y])});for(const a of L){hurt(G,a,D,o.s,o.id);if(!a.tw)a.st=ab(G,o.s,'volt')}}
   else if(e){const c=[e],pts=[[o.x,o.y,26]];for(let i=0;i<2;i++){const l=c[c.length-1],n=A.filter(a=>a.s!==o.s&&a.hp>0&&!c.includes(a)&&dist(a,l)<62+a.rad&&!(a.in>0)).sort((a,b)=>dist(a,l)-dist(b,l))[0];if(!n)break;c.push(n)}
    c.forEach((a,i)=>{pts.push([a.x,a.y,a.tw?44:15]);hurt(G,a,D*[1,.7,.5][i],o.s,o.id);if(!a.tw)a.st=.35});G.ev.push({e:'zap',pts,s:o.s})}}}
 for(let i=0;i<G.u.length;i++)for(let j=i+1;j<G.u.length;j++){const a=G.u[i],b=G.u[j];if(a.leap||b.leap||a.pull||b.pull)continue;const z=dist(a,b)||.1,m=(a.rad+b.rad)*.9;if(z<m){const f=(m-z)/2*Math.min(1,dt*8),X=(a.x-b.x)/z||.5,Y=(a.y-b.y)/z,wa=a.bl?0:a.k==='grimm'?.3:1,wb=b.bl?0:b.k==='grimm'?.3:1;a.x+=X*f*wa;a.y+=Y*f*wa;b.x-=X*f*wb;b.y-=Y*f*wb}}
 for(const u of G.u){if(u.leap||u.pull||u.bl)continue;for(const w of G.w)if(w.hp>0){const z=dist(u,w),m=w.rad+u.rad*.7;if(z<m&&z>0){u.x+=(u.x-w.x)/z*(m-z);u.y+=(u.y-w.y)/z*(m-z)}}u.x=clamp(u.x,14,W-14);u.y=clamp(u.y,20,H-10);if(Math.abs(u.y-R)<22){const l=LX[u.x<180?0:1];u.x=clamp(u.x,l-17,l+17)}}
 for(const p of G.p){if(p.dl>0){p.dl-=dt;continue}if(p.ln){for(const a of A)if(a.s!==p.s&&a.hp>0&&!p.ln.includes(a.id)&&Math.hypot(a.x-p.x,a.y-p.y)<9+a.rad){p.ln.push(a.id);au(G,p.s,'shade');hurt(G,a,p.d,p.s,p.by);G.ev.push({e:'spark',k:'goo',x:a.x,y:a.y,s:p.s})}}
  const e=A.find(o=>o.id===p.to&&o.hp>0);if(e){p.tx=e.x;p.ty=e.y}const z=Math.hypot(p.tx-p.x,p.ty-p.y),v=p.v*dt;
  if(z<=v+(e?.tw?e.rad*.6:3)){p.end=1;if(p.k==='bomb'||p.k==='stone'){if(p.bn)au(G,p.s,'havoc');boom(G,p.x,p.y,p.sh,p.d,p.s,0,p.by);if(!p.bn&&p.k==='bomb'){const a=Math.atan2(p.x-p.x0,p.y-p.y0);G.p.push({id:G.id++,k:'bomb',by:p.by,s:p.s,x:p.x,y:p.y,x0:p.x,y0:p.y,to:-1,tx:p.x+Math.sin(a)*38,ty:p.y+Math.cos(a)*38,d:ab(G,p.s,'havoc'),v:120,sh:p.sh*.8,bn:1})}}else if(e){hurt(G,e,p.d,p.s,p.by);G.ev.push({e:'spark',k:p.k,x:p.x,y:p.y,s:p.s});if(p.lk){const n=Math.min(G.en[1-p.s],ab(G,p.s,'leech'));G.en[1-p.s]-=n;G.en[p.s]=Math.min(10,G.en[p.s]+n);G.ev.push({e:'steal',x:p.x,y:p.y,s:p.s,n});if(n>0)au(G,p.s,'leech')}if(p.k==='fire')au(G,p.s,'ember'),G.fi.push({x:e.x,y:e.y,r:22,t:2.5,n:.2,s:p.s,m:1,e:1,id:p.by});if(p.k==='goo'&&!e.tw)e.slow=2.2}}else{p.x+=(p.tx-p.x)/z*v;p.y+=(p.ty-p.y)/z*v}}
 for(const z of G.z){z.t-=dt;if(z.t<=0){const d=K[z.k];G.ev.push({e:z.k,x:z.x,y:z.y,s:z.s});if(z.k==='meteor'||z.k==='bramble')au(G,z.s,z.k);if(z.k==='bramble'){G.fi.push({x:z.x,y:z.y,r:d.rad,t:5,n:.1,s:z.s,m:z.m,v:1,id:z.id});continue}for(const o of A)if(o.s!==z.s&&o.hp>0&&Math.hypot(o.x-z.x,o.y-z.y)<d.rad+o.rad*.5){if(d.fz){o.fz=ab(G,z.s,'frost');did(G,z.s,'frost',1);au(G,z.s,'frost')}if(z.k==='gust'&&!o.tw&&!o.bl&&!o.leap&&!o.pull){const p=ab(G,z.s,'gust')*(o.k==='colossus'?.5:1),me=z.s?1:-1;o.y=clamp(o.y+me*p,24,H-12);if(Math.abs(o.y-R)<26)o.y=R+me*28;o.st=Math.max(o.st,.6);o.run=0;au(G,z.s,'gust')}hurt(G,o,d.d*z.m*(o.tw?.33:1),z.s,z.id,d.fz?2:1)}if(z.k==='meteor')G.fi.push({x:z.x,y:z.y,r:40,t:3,n:.5,s:z.s,m:z.m,id:z.id})}}
 for(const f of G.fi){f.t-=dt;f.n-=dt;if(f.n<=0){f.n=.5;for(const o of A)if(o.s!==f.s&&o.hp>0&&!(o.tw)&&Math.hypot(o.x-f.x,o.y-f.y)<f.r+o.rad*.5){if(f.v&&!o.bl)o.slow=.7;hurt(G,o,ab(G,f.s,f.v?'bramble':f.e?'ember':'meteor')/2,f.s,f.id,f.v?2:1)}}}G.fi=G.fi.filter(f=>f.t>0);
 G.z=G.z.filter(z=>z.t>0);G.p=G.p.filter(p=>!p.end);G.u=G.u.filter(u=>u.hp>0);
 const c=s=>G.w.filter(w=>w.s===s&&w.hp>0).length,h=s=>G.w.filter(w=>w.s===s).reduce((n,w)=>n+Math.max(0,w.hp)/w.mx,0),a=G.w[2].hp<=0,b=G.w[5].hp<=0,df=c(0)-c(1);
 if(a||b)G.over=a&&b?'draw':a?'lose':'win';
 else if(G.ot&&df&&!G.tb)G.over=df>0?'win':'lose',G.why='First tower in overtime wins it.';
 else if(G.tb){const d=dt*260,alive=G.w.filter(w=>w.hp>0);for(const w of alive)w.hp-=d;const L=s=>Math.min(...alive.filter(w=>w.s===s).map(w=>w.hp)),l0=L(0),l1=L(1);if(Math.min(l0,l1)<=0){G.over=Math.abs(l0-l1)<1?'draw':l0>l1?'win':'lose';G.why='Decided by tiebreaker: the weakest surviving tower fell first.'}}
 else if(G.t<=0){if(df)G.over=df>0?'win':'lose',G.why='Time ran out with more crowns on one side.';else if(!G.ot){G.ot=1;G.t=paceOf(G).over;G.ev.push({e:'ot'})}else{const a=G.w.filter(w=>w.hp>0);G.tb=1;G.t=0;clearCombat(G);for(const w of a)w.on=1;G.ev.push({e:'tb'})}}}
