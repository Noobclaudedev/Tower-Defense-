// Leveling, unlocks, chests and quests. Every number that shapes progression lives in this file.
import {K,KEYS,BASE} from './sim.js';
export const MAXL=60,TOP=999,PMAX=100;
// beat this level -> get this card
export const UNLOCK={3:'brunt',6:'balm',9:'bramble',12:'gaff',16:'mortar',20:'anthem',25:'morrow',10:'brine',28:'spark',30:'well',22:'moss',33:'leech',35:'fang',38:'gust',42:'aegis',47:'ember',52:'burrow',57:'colossus'};
export const UNLV=Object.fromEntries(Object.entries(UNLOCK).map(([l,k])=>[k,+l]));
export const NAMES=['Rusty','Old Moss','Barker','Twitch','Ironjaw','Cinder','Magpie','Doyle','The Widow','Lord Vesper','Pale Anna','Grit','Shiver','Brother Hale','The Frost King','Scorch','Nine Fingers','Mother Ash','The Hollow','Emberlord','Marlow','Tin Lizzie','Cobb','Salt Mary','The Harbormaster','Wick','Pollux','Dame Rook','Old Nocturne','The Night Judge','Amber Jack','Sable','Quill','Captain Dross','The Gilded Queen','Vex','Ruin','Sister Thorn','The Last Guard','The Crownless','Gravel','Old Tom Bellow','Marrow','Tinder','The Sunken King','Lantern Lil','Corvin','Mags Hollow','Duke Varrow','The Tide Witch','Spindle','Hook-Hand Hale','Ashen Rue','Thornwick','The Iron Abbess','Morrow the Elder','Glass Jack','Wren','Queen Sorrow','The Pond King'];
// player level: XP to go from l to l+1
export const xpNeed=l=>60+30*(l-1);
export const levelOf=xp=>{let l=1;while(l<PMAX&&xp>=xpNeed(l)){xp-=xpNeed(l);l++}return{l,xp,need:xpNeed(l)}};
export const capOf=pl=>Math.min(TOP,3+Math.floor(pl/2));   // highest card level this player level allows
export const capAt=c=>Math.max(1,(c-3)*2);                   // player level needed for card level c
export const coinMul=pl=>1+.02*(pl-1);
// Frontier defeats still provide comeback income; on a beaten level a loss must not outpay a win.
export const lossCoins=(V,dmg,replay=false)=>{
 const relief=Math.round(Math.max(40,(100+25*V.i)*(.2+.5*Math.max(0,Math.min(1,dmg)))*(V.boss?1.25:1)));
 return replay?Math.min(relief,Math.floor(V.re*.75)):relief;
};
export const COMEBACK=3;                                      // every third loss in a row on a level gives a Silver chest
export const winXp=(i,st,first)=>Math.round((40+4*i+15*st)*(first?1:.4));
// card upgrades: coins and copies
export const coinCost=l=>l<10?[0,60,120,200,320,480,720,1050,1500,2100][l]:Math.round(2100*1.25**(l-9)/50)*50,copyCost=l=>l<10?[0,2,3,5,8,12,18,26,36,48][l]:Math.round(48*1.22**(l-9));
// levels
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
export const deckFor=i=>{const r=rng(i*7919+11);for(let j=0;j<4;j++)r();const own=KEYS.filter(k=>BASE.includes(k)||UNLV[k]<i),hot=UNLOCK[i],D=hot?[hot]:[];if(i<3)return[...BASE];
 const take=p=>{const c=own.filter(k=>!D.includes(k)&&p(k));if(c.length)D.push(c[r()*c.length|0])};
 take(k=>k==='grimm'||k==='brunt');take(k=>k==='shade'||k==='volt');take(k=>K[k].spell);if(i>5)take(k=>K[k].spell);take(k=>k==='bone'||k==='kage');
 while(D.length<8)take(k=>!(K[k].hero&&D.some(q=>K[q].hero))&&!(K[k].bl&&D.some(q=>K[q].bl))&&!(K[k].spell&&D.filter(q=>K[q].spell).length>1));return D};
// rival card level on each level: hard levels and bosses sit above what you usually have when you arrive
export const RIVAL=[1,1,2,2,3, 4,4,5,5,6, 5,6,6,7,7, 7,7,8,7,8, 8,8,8,8,9, 8,9,9,9,9, 9,9,10,9,10, 9,10,10,10,10, 10,10,10,10,10, 10,10,10,10,10, 10,10,10,10,10, 10,10,10,10,10];
// the rival never falls far behind a strong player: from world 4 on it plays at about your level, bosses and hard levels a little above
// Rival card level follows a fixed curve by map level (never chases your cards). Safety net: never more than GAP above your deck.
export const curve=i=>i<=20?RIVAL[i-1]:8+2.2*Math.log(i/20);
export const GAP={n:1,h:1.5,b:2};
// Levels 4-15 match your cards (+ a little); 16-20 blend into the fixed curve; 21+ follow the curve with the safety net.
export const rivalLv=(V,a)=>{if(V.i<2)return V.e;if(V.i<4)return Math.round(easier(Math.max(V.e,a))*10)/10;const od=Math.max(V.e,a+(V.boss?.7:V.hard?.4:.1)),nw=Math.min(TOP,V.e,a+(V.boss?GAP.b:V.hard?GAP.h:GAP.n)),r=V.i<=15?od:V.i<=20?od+(nw-od)*(V.i-15)/5:nw;return Math.round(easier(Math.max(1,Math.min(TOP,r)-Math.min(2.8,.3*(V.f||0)+.25*Math.max(0,(V.f||0)-4))))*10)/10};
// v31: rivals a little weaker (EASE x their stat multiplier), tuned so win rates rise about 10 points. 0.9 was far too much.
export const EASE=.985;const easier=l=>Math.max(1,1+(EASE*(1+.08*(l-1))-1)/.08);
// a fractional level becomes a mix of whole card levels, so 8.6 means some cards at 8 and most at 9
export const mixLv=(keys,e,r=Math.random)=>Object.fromEntries(keys.map(k=>[k,Math.floor(e)+(r()<e%1?1:0)]));
export const isHard=i=>i>5&&i%5===3;
export const BOSS={5:['grimm','shade','havoc','bone','kage','meteor','frost','volt'],10:['brunt','balm','havoc','volt','frost','kage','meteor','shade'],15:['brunt','balm','bramble','gaff','havoc','volt','frost','shade'],20:['grimm','mortar','gaff','volt','havoc','frost','balm','kage'],25:['brunt','anthem','balm','volt','meteor','frost','gaff','shade'],30:['grimm','morrow','balm','havoc','volt','frost','gaff','bramble'],35:['brunt','well','anthem','volt','havoc','frost','gaff','balm'],40:['grimm','morrow','anthem','balm','volt','meteor','frost','gaff'],45:['colossus','spark','leech','balm','volt','gust','meteor','kage'],50:['aegis','ember','morrow','gaff','frost','spark','bramble','shade'],55:['colossus','burrow','anthem','ember','leech','frost','gust','havoc'],60:['aegis','burrow','colossus','balm','ember','volt','meteor','gust']};
// Rival decks after level 20, ranked weakest to strongest by simulation (v28). Levels walk up this list slowly.
export const RK=[["brunt","shade","bramble","gust","kage","moss","grimm","gaff"],["grimm","shade","bramble","meteor","bone","moss","anthem","spark"],["brunt","shade","meteor","gust","kage","moss","anthem","gaff"],["grimm","volt","gust","bramble","bone","moss","burrow","anthem"],["burrow","grimm","shade","gust","bramble","bone","spark","ember"],["gust","grimm","shade","meteor","bramble","bone","fang","gaff"],["brunt","volt","frost","bramble","kage","morrow","brine","grimm"],["grimm","shade","frost","gust","bone","anthem","burrow","balm"],["grimm","shade","bramble","frost","bone","burrow","spark","balm"],["grimm","morrow","balm","havoc","volt","frost","gaff","bramble"],["aegis","ember","morrow","gaff","frost","spark","bramble","shade"],["spark","grimm","volt","bramble","meteor","kage","mortar","moss"],["grimm","volt","meteor","bramble","bone","morrow","moss","gaff"],["brunt","shade","meteor","gust","kage","morrow","volt","spark"],["brunt","shade","meteor","bramble","bone","burrow","fang","anthem"],["grimm","volt","frost","gust","bone","burrow","brine","spark"],["brunt","shade","gust","frost","bone","leech","moss","aegis"],["brunt","volt","meteor","gust","bone","balm","spark","brine"],["grimm","volt","frost","meteor","bone","gaff","brine","havoc"],["fang","grimm","shade","frost","meteor","bone","gaff","anthem"],["brunt","shade","gust","meteor","kage","burrow","balm","fang"],["brunt","shade","bramble","gust","bone","havoc","spark","volt"],["brunt","shade","gust","frost","kage","morrow","gaff","volt"],["grimm","volt","meteor","frost","kage","morrow","shade","ember"],["moss","brunt","shade","frost","bramble","kage","balm","havoc"],["grimm","volt","bramble","frost","bone","moss","morrow","brunt"],["aegis","grimm","volt","frost","bramble","kage","balm","brunt"],["brunt","volt","meteor","bramble","bone","moss","morrow","havoc"],["brunt","shade","bramble","gust","kage","balm","volt","burrow"],["grimm","shade","bramble","frost","kage","moss","bone","burrow"],["grimm","volt","gust","bramble","kage","leech","colossus","fang"],["brunt","shade","bramble","frost","bone","mortar","havoc","grimm"],["morrow","grimm","volt","meteor","bramble","kage","havoc","shade"],["grimm","shade","bramble","frost","kage","volt","anthem","balm"],["grimm","volt","meteor","bramble","kage","havoc","brunt","brine"],["grimm","shade","frost","gust","kage","ember","brine","leech"],["brunt","shade","frost","gust","bone","anthem","ember","mortar"],["brunt","volt","gust","meteor","kage","morrow","anthem","fang"],["brunt","volt","frost","meteor","bone","burrow","aegis","shade"],["brunt","shade","gust","bramble","bone","burrow","anthem","leech"],["grimm","shade","bramble","frost","kage","volt","aegis","burrow"],["grimm","mortar","gaff","volt","havoc","frost","balm","kage"],["aegis","burrow","colossus","balm","ember","volt","meteor","gust"],["grimm","volt","frost","bramble","bone","kage","shade","moss"],["grimm","shade","meteor","bramble","kage","balm","morrow","havoc"],["grimm","volt","bramble","meteor","kage","well","shade","spark"],["grimm","shade","gust","bramble","bone","moss","aegis","morrow"],["brunt","shade","meteor","gust","kage","balm","aegis","leech"],["brunt","volt","gust","meteor","kage","moss","leech","ember"],["brunt","shade","frost","gust","kage","leech","mortar","moss"],["grimm","volt","bramble","meteor","kage","leech","havoc","morrow"],["grimm","shade","gust","bramble","bone","balm","ember","well"],["grimm","shade","meteor","bramble","bone","moss","well","havoc"],["brunt","anthem","balm","volt","meteor","frost","gaff","shade"],["brunt","well","anthem","volt","havoc","frost","gaff","balm"],["colossus","burrow","anthem","ember","leech","frost","gust","havoc"],["grimm","volt","meteor","bramble","kage","balm","havoc","anthem"],["grimm","shade","frost","meteor","kage","volt","spark","morrow"],["leech","grimm","shade","frost","meteor","bone","spark","anthem"],["grimm","volt","gust","bramble","kage","leech","gaff","brine"],["grimm","volt","gust","frost","bone","mortar","brunt","balm"],["grimm","volt","meteor","frost","kage","aegis","havoc","gaff"],["ember","grimm","shade","meteor","frost","bone","mortar","havoc"],["grimm","shade","frost","meteor","bone","volt","moss","gaff"],["brunt","volt","bramble","frost","bone","shade","leech","moss"],["colossus","brunt","volt","bramble","frost","kage","ember","well"],["brunt","volt","gust","meteor","bone","shade","anthem","well"],["brunt","shade","meteor","gust","bone","havoc","volt","grimm"],["brunt","volt","frost","bramble","bone","shade","colossus","spark"],["brunt","volt","bramble","meteor","kage","morrow","leech","aegis"],["grimm","shade","gust","frost","kage","volt","balm","ember"],["grimm","volt","meteor","bramble","bone","burrow","kage","balm"],["grimm","volt","meteor","frost","kage","havoc","moss","balm"],["grimm","morrow","anthem","balm","volt","meteor","frost","gaff"],["well","grimm","volt","bramble","meteor","bone","brunt","brine"],["grimm","shade","meteor","frost","kage","morrow","well","gaff"],["grimm","volt","frost","bramble","kage","well","balm","shade"],["grimm","volt","bramble","frost","bone","moss","havoc","shade"],["grimm","shade","bramble","meteor","kage","balm","fang","volt"],["brunt","volt","meteor","bramble","bone","leech","morrow","ember"],["brunt","volt","frost","meteor","kage","gaff","morrow","bone"],["brunt","volt","frost","meteor","kage","moss","balm","leech"],["brunt","shade","frost","gust","bone","leech","kage","gaff"],["brunt","volt","gust","frost","bone","balm","colossus","mortar"],["brunt","volt","meteor","frost","bone","leech","aegis","gaff"],["grimm","shade","frost","bramble","bone","balm","gaff","morrow"],["grimm","volt","bramble","meteor","bone","balm","fang","colossus"],["grimm","shade","meteor","bramble","kage","leech","well","spark"],["colossus","spark","leech","balm","volt","gust","meteor","kage"]];
export const deckAt=(i,boss,hard,fail=0)=>{const n=RK.length,r=rng(i*104729+7);r();const p=Math.min(1,(i-21)/200),j0=Math.max(0,Math.min(n-1,Math.round(Math.pow(p,1.3)*n+(hard?2:0)+(boss?(i>=45?5:3):0)+(r()*6-3)-Math.floor(fail/3)*4))),ok=D=>D.every(k=>BASE.includes(k)||UNLV[k]<i||k===UNLOCK[i]);let j=j0;for(let t=1;t<n&&!ok(RK[j]);t++){const a=j0+(t%2?-1:1)*Math.ceil(t/2);if(a>=0&&a<n&&ok(RK[a]))j=a}const d=ok(RK[j])?[...RK[j]]:deckFor(i),h=UNLOCK[i];if(h&&!d.includes(h))d[7]=h;return d};
// rival decks follow the same rule as the player's: one hero at most. Extra heroes are swapped for the next non-hero cards
// from the ranked deck list, and evolutions only name cards that are still in the deck. (v34, RT-06)
export const oneHero=d=>{let h=0;const o=[];for(const k of d){if(!K[k]||o.includes(k))continue;if(K[k].hero){if(h)continue;h=1}o.push(k)}for(const D of RK)for(const k of D)if(o.length<8&&!o.includes(k)&&!K[k].hero)o.push(k);return o.slice(0,8)};
export const levelDef=(i,fail=0)=>{const D=levelDef0(i,tidyN(fail));D.deck=oneHero(D.deck);if(i===50&&fail<3&&D.deck.includes('shade')&&!D.deck.includes('grimm'))D.deck=D.deck.map(k=>k==='shade'?'grimm':k);D.evo=(D.evo||[]).filter(k=>D.deck.includes(k));return D};
const levelDef0=(i,fail=0)=>{const boss=i%5===0,hard=isHard(i),w=Math.ceil(i/5)-1;return{i,boss,hard,w,n:NAMES[i-1],q:Math.max(.05,(i<2?.1:i<=4?.18+.09*(i-2):i<=10?.42+.035*(i-5)+(boss?.07:hard?.04:0):i<=20?.62+.035*(i-11)+(boss?.09:hard?.04:0):Math.min(1.3,1+.006*(i-20)+(boss?.08:hard?.04:0)))-Math.min(.12,fail*.02)),e:Math.round((curve(i)+(i>20?(boss?.8:hard?.5:0):0))*10)/10,f:fail,coins:(100+25*i)*(boss?2:1),re:Math.round((100+25*i)*(boss?2:1)*.08)*5,skin:boss?w+1:0,unlock:UNLOCK[i]||'',deck:i>20?deckAt(i,boss,hard,fail):boss?BOSS[i]:deckFor(i),evo:i>30&&fail<3?(i>20?deckAt(i,boss,hard,fail):boss?BOSS[i]:deckFor(i)).slice(0,Math.min(3,Math.floor((i-21)/10))):[],A:i<2?undefined:1,tw:i>24?TWIST[i%5]:''}};
// worlds 9 to 12 bend the rules on some levels
export const TWIST={1:'',2:'rush',3:'',4:'heavy',0:''};export const TWISTS={rush:['Double energy','Energy fills twice as fast for both sides.'],heavy:['Thick walls','Every tower has 40% more health.']};
// star drops: one box, 1 to 5 stars. Each tap before opening can add a star.
export const DROP={1:{n:'1-star drop',coins:70,cards:5,xp:10,gems:0,wild:0,b:.08,c:['#b9783f','#7c4a22','#e8c48e']},2:{n:'2-star drop',coins:160,cards:11,xp:18,gems:0,wild:0,b:.25,c:['#a9b9cf','#66758d','#eef5ff']},3:{n:'3-star drop',coins:360,cards:24,xp:32,gems:0,wild:3,b:.55,shd:.5,c:['#ffcb3a','#b87a0a','#fff0b0']},4:{n:'4-star drop',coins:760,cards:48,xp:55,gems:1,wild:10,b:1,shd:2,c:['#b46bff','#5b2bb8','#ffd86a']},5:{n:'5-star drop',coins:1600,cards:95,xp:90,gems:4,wild:25,b:2,shd:5,c:['#46e8ff','#1762b8','#ffe26a']}},CHEST=DROP;
export const TAPS=4,UPG=[0,.33,.27,.2,.15];                 // chance each tap moves 1->2, 2->3, 3->4, 4->5
export const DAILY=5;                                      // replay win drops per day; first clears always earn one
export const dropsToday=S=>S.dd?.d===day()?S.dd.n:0;
// First wins, including first boss clears, remain guaranteed; all replays use one shared cap.
export const winDropDue=(first,used)=>!!first||used<DAILY;
export function takeWinDrop(S,V,first){
 const used=dropsToday(S);if(!winDropDue(first,used))return 0;
 if(!first)S.dd={d:day(),n:used+1};
 return startStars(V,first);
}
// Events progress XP and quests without inflating campaign stars or granting uncapped large payouts.
export const eventPay=(L,win)=>({coins:win?Math.min(220,80+Math.max(0,L-3)*3):Math.min(65,25+Math.max(0,L-3)),xp:win?Math.min(60,40+Math.floor(L/3)):15});
export function matchQuestProgress(S,G,win,stars=0,event=false){
 if(win)bump(S,'win');
 const towers=G.w.filter(w=>w.s&&w.hp<=0).length;
 bump(S,'tower',towers);bump(S,'play',G.pc||0);bump(S,'spell',G.ps||0);
 if(!event)bump(S,'star',stars);
 if(win&&G.w[5]?.hp<=0)bump(S,'castle');
 if(event&&win)bump(S,'event');
}
export const startStars=(V,first)=>V.boss&&first?3:V.boss||V.hard&&first?2:1;
export const tapUp=(s,r=Math.random)=>s<5&&r()<UPG[s]?s+1:s;
// star gates: the first level of each world from 11 on needs this many stars
export const GATE=i=>i>10&&i%5===1?Math.floor((i-1)*2.3):0;
export const gated=(S,i)=>GATE(i)>0&&i>(S.gateFrom||0)&&!S.st[i]&&stars(S)<GATE(i);
// what gems buy
export const SHOP={d2:{n:'2-star drop',gems:12,chest:2},d3:{n:'3-star drop',gems:28,chest:3},coins:{n:'300 coins',gems:10,coins:300}},REVIVE=10,QGEM=0,QBGEM=4,STAR3=1,BOSSGEM=3;
// one-match boosts
export const BOOST={full:{n:'Full start',s:'Begin with 10 energy'},hot:{n:'Fast energy',s:'Energy fills faster for 45 seconds'},ward:{n:'Tower shield',s:'Each tower soaks up a first hit'},free:{n:'Free meteor',s:'One meteor that costs no energy'}},bGem=b=>b==='hot'?12:8,BMAX=2;
// come back every day: a missed day starts over
export const STREAK=[{coins:100},{bst:1},{gems:5},{chest:2},{bst:2},{gems:10},{chest:3}];
const days=n=>Math.round(Date.UTC(n/1e4|0,(n/100|0)%100-1,n%100)/864e5);
export const streakDue=(S,d=day())=>S.str.d!==d;
export const streakNext=(S,d=day())=>S.str.d&&days(d)-days(S.str.d)===1?S.str.n%7+1:1;
export function claimDay(S,r=Math.random){const n=streakNext(S);S.str={d:day(),n};const R=STREAK[n-1],o={n,coins:R.coins||0,gems:R.gems||0,chest:R.chest||'',bst:[]};S.coins+=o.coins;S.gems+=o.gems;const B=Object.keys(BOOST);for(let i=0;i<(R.bst||0);i++){const b=B[r()*4|0];S.bst[b]=(S.bst[b]||0)+1;o.bst.push(b)}return o}
export const LGEM=1;
export const FREE_H=3,STAR_STEP=10;
export const own=S=>KEYS.filter(k=>BASE.includes(k)||S.got.includes(k));
// what is inside a chest. Cards you play show up twice as often; a card left out of three chests in a row is guaranteed next.
export function roll(S,type,r=Math.random){const C=DROP[type],pl=levelOf(S.xp).l,n=Math.round(C.cards*(1+.045*(pl-1))),kinds=n<6?2:n<12?3:n<30?4:6,P=own(S).filter(k=>lv(S,k)<TOP),out={coins:Math.round(C.coins*coinMul(pl)*(.9+r()*.2)),gems:C.gems||0,xp:C.xp,cards:{},bst:r()<C.b?Object.keys(BOOST)[r()*4|0]:'',bst2:C.b>1?Object.keys(BOOST)[r()*4|0]:'',wild:C.wild?Math.round(C.wild*(.8+r()*.4)):0,shd:C.shd?(C.shd<1?(r()<C.shd?1:0):Math.round(C.shd*(.8+r()*.4))):0};
 if(!P.length){out.coins+=n*25;return out}
 const pick=[];const dry=P.filter(k=>(S.dry[k]||0)>=3&&UNLV[k]).sort((a,b)=>S.dry[b]-S.dry[a]);if(dry[0])pick.push(dry[0]);
 while(pick.length<Math.min(kinds,P.length)){const L=P.filter(k=>!pick.includes(k)),w=L.map(k=>S.deck.includes(k)?2:1);let t=r()*w.reduce((a,b)=>a+b);let j=0;while((t-=w[j])>0&&j<L.length-1)j++;pick.push(L[j])}
 let left=n;pick.forEach((k,i)=>{const q=i===pick.length-1?left:Math.max(1,Math.round(left/(pick.length-i)*(.7+r()*.6)));out.cards[k]=q;left-=q});for(const k of P)S.dry[k]=pick.includes(k)?0:(S.dry[k]||0)+1;return out}
export const lv=(S,k)=>Math.min(TOP,S.lv[k]||1);
export const canUp=(S,k)=>{const l=lv(S,k);return own(S).includes(k)&&l<TOP&&l<capOf(levelOf(S.xp).l)&&S.coins>=coinCost(l)&&(S.sh[k]||0)+(S.wild||0)>=copyCost(l)};
// pay copies, using wild copies for whatever is missing
export const payCopies=(S,k,n)=>{const h=S.sh[k]||0,w=Math.max(0,n-h);S.sh[k]=Math.max(0,h-n);S.wild=(S.wild||0)-w};
// add XP; returns the player levels reached
export function addXp(S,n){const a=levelOf(S.xp).l;S.xp+=n;const b=levelOf(S.xp).l,up=[];for(let l=a+1;l<=b;l++){S.gems+=LGEM;up.push(l)}return up}
// quests
export const QUEST={win:['Win 2 matches',2,90],tower:['Knock down 5 towers',5,90],star:['Earn 5 stars in matches',5,110],chest:['Open 2 drops',2,80],play:['Play 25 cards',25,80],spell:['Play 5 spells',5,90],up:['Upgrade a card',1,80],castle:['Destroy 2 rival castles',2,110],event:['Win a weekly event match',1,100]};
export const day=(d=new Date)=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
export function quests(S){const d=day();if(S.qd!==d){const r=rng(d%2147483+77);for(let i=0;i<5;i++)r();const p=Object.keys(QUEST).filter(q=>q!=='win'&&(q!=='event'||S.L>=3)),a=['win'];while(a.length<3){const k=p.splice(r()*p.length|0,1)[0];a.push(k)}S.qd=d;S.qs=a.map(k=>({k,n:0,got:0}));S.qb=0}return S.qs}
export const bump=(S,k,n=1)=>{for(const q of quests(S))if(q.k===k)q.n=Math.min(QUEST[k][1],q.n+n)};
export const stars=S=>Object.values(S.st).reduce((a,b)=>a+b,0);
// old saves: keep every level, star, coin and upgrade; work out XP and unlocks from what was already beaten
// v34 save checks. A save is usable only if its core progress is sound. Small damage is repaired; progress is never invented.
const okN=v=>v==null||Number.isFinite(v)&&v>=0,isObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o),count=v=>Number.isSafeInteger(v)&&v>=0,card=k=>KEYS.includes(k);
const cardCounts=o=>isObj(o)&&Object.entries(o).every(([k,v])=>card(k)&&count(v));
// a stray key (an old or token name) in a saved card table is not damage: it is ignored here and removed by tidy() (v36)
const cardCountsLoose=o=>isObj(o)&&Object.entries(o).every(([k,v])=>!card(k)||count(v));
export function inboxEntryOK(x){
 if(!isObj(x)||typeof x.id!=='string'||!x.id||!Number.isInteger(x.t)||x.t<1||x.t>5||!Array.isArray(x.seq)||x.seq.length!==TAPS||!isObj(x.o))return false;
 let prev=x.t;for(const n of x.seq){if(!Number.isInteger(n)||n<prev||n>Math.min(5,prev+1))return false;prev=n}
 const o=x.o;return ['coins','gems','xp','wild','shd'].every(k=>count(o[k]))&&cardCounts(o.cards)&&['bst','bst2'].every(k=>o[k]===''||Object.hasOwn(BOOST,o[k]));
}
export function saveProblem(o){
 if(!isObj(o))return'not a save';if(!Number.isInteger(o.L)||o.L<1||o.L>MAXL)return'map level';
 if(!isObj(o.lv))return'card levels';if(Object.entries(o.lv).some(([k,v])=>card(k)&&(!Number.isInteger(v)||v<1||v>TOP)))return'a card level';
 if(!isObj(o.st))return'stars';if(Object.entries(o.st).some(([k,v])=>!/^\d+$/.test(k)||+k<1||+k>MAXL||!Number.isInteger(v)||v<0||v>3))return'a star count';
 for(const k of['coins','gems','xp','wild','shd'])if(!okN(o[k])||(o.v>=13&&!count(o[k]))||o[k]>(k==='xp'?1e10:1e9))return k;
 if(o.inbox!=null&&!Array.isArray(o.inbox))return'reward inbox';
 if(o.v>=13){
  if(!Array.isArray(o.got)||!o.got.every(card))return'owned cards';
  if(!Array.isArray(o.deck))return'deck';
  if(!cardCountsLoose(o.sh)||!cardCountsLoose(o.dry))return'card counters';
  if(!isObj(o.bst)||Object.entries(o.bst).some(([k,v])=>!Object.hasOwn(BOOST,k)||!count(v)))return'boosters';
  if(!Array.isArray(o.inbox)||!o.inbox.every(inboxEntryOK)||new Set(o.inbox.map(x=>x.id)).size!==o.inbox.length)return'reward inbox';
 }
 return''
}
export const deckOk=(d,owned)=>Array.isArray(d)&&d.length===8&&new Set(d).size===8&&d.every(k=>K[k]&&!K[k].tok&&(!owned||owned.includes(k)))&&d.filter(k=>K[k].hero).length<=1;
// keep every valid card already in the deck, then fill from owned cards, one hero at most
export function fixDeck(d,owned){const o=[];let h=0;for(const k of[...(Array.isArray(d)?d:[]),...BASE,...owned]){if(o.length>=8)break;if(!K[k]||K[k].tok||!owned.includes(k)||o.includes(k))continue;if(K[k].hero){if(h)continue;h=1}o.push(k)}return o}
// counters that only steer play (losses, current level, wins, star drops) are tidied on every load (v36 fuzz fix)
const tidyN=v=>Number.isFinite(v)&&v>0?Math.floor(Math.min(v,1e9)):0;
function tidy(S){for(const k of['coins','gems','xp','wild','shd']){if(S[k]==null)S[k]=0;else if(Number.isFinite(S[k])&&S[k]>=0)S[k]=Math.floor(S[k])}if('am' in S&&!amOk(S.am))delete S.am;for(const f of['lv','sh','dry'])if(isObj(S[f]))for(const k of Object.keys(S[f]))if(!KEYS.includes(k))delete S[f][k];for(const k of['fail','wins','sc'])S[k]=tidyN(S[k]);S.cur=Math.max(1,Math.min(S.L||1,tidyN(S.cur)||1))}
export function migrate(S){const g=migrate0(S);tidy(S);return g}
function migrate0(S){const g=toV7(S);tidy(S);if(S.v<8){S.v=8;S.mus=true;S.fit={};S.fitOwn=[];S.tow='stone';S.towOwn=['stone'];S.emo=['gg','lol'];S.bst={full:1,hot:1,ward:1,free:1};S.str={d:0,n:0};S.decks=[[...S.deck],null,null];S.dk=0;S.tut=Object.keys(S.st).length?1:0}if(S.v<9){S.v=9;const E={mad:300,cry:300,fire:600,clap:600,skull:900,crown:1500};for(const e of S.emo||[])S.coins+=E[e]||0;delete S.emo;S.cnt={};S.med={};S.stat={m:S.wins||0,w:S.wins||0,tw:0,cs:0,run:0,best:0,use:{}}}if(S.v<10){S.v=10;S.wild=0;S.dd={d:0,n:0};S.troph=[];S.gateFrom=S.L;for(let i=5;i<S.L;i+=5)if(S.st[i])S.troph.push(i);const T={wood:1,silver:2,gold:3,royal:4,star:3};S.oldDrops=(S.slots||[]).map(c=>T[c.t]||1);delete S.slots;delete S.cy}for(const l in UNLOCK)if(+l<S.L&&S.got&&!S.got.includes(UNLOCK[l])){S.got.push(UNLOCK[l]);S.sh[UNLOCK[l]]=(S.sh[UNLOCK[l]]||0)+2}
 if(S.v<12){S.v=12;S.evo=S.evo||[];S.shd=S.shd||0;S.aq=S.aq||{};S.aqt=S.aqt||{};S.dmgN=S.dmgN||0}if(S.v<13)toV13(S);if(S.v<11){S.v=11;for(const l in UNLOCK)if(+l<S.L&&!S.got.includes(UNLOCK[l])){S.got.push(UNLOCK[l]);S.sh[UNLOCK[l]]=(S.sh[UNLOCK[l]]||0)+2}}// Normalize optional containers (also repairs partial older backups without touching earned progress).
 for(const k of ['fit','cnt','med','aq','aqt','rd'])if(!isObj(S[k]))S[k]={};
 for(const k of ['fitOwn','troph','evo'])if(!Array.isArray(S[k]))S[k]=[];
 if(!Array.isArray(S.towOwn))S.towOwn=['stone'];if(!Array.isArray(S.skins))S.skins=[0];if(!Array.isArray(S.decks))S.decks=[[...S.deck],null,null];
 if(!isObj(S.stat))S.stat={m:S.wins||0,w:S.wins||0,tw:0,cs:0,run:0,best:0,use:{}};
 if(!isObj(S.stat.use))S.stat.use={};
 if(!['stone','gold','night','candy'].includes(S.tow))S.tow='stone';
 if(!Number.isInteger(S.cur)||S.cur<1||S.cur>MAXL)S.cur=S.L;
 if(!Number.isInteger(S.skin)||S.skin<0||S.skin>12)S.skin=0;
 for(const k in S.fit)if(!card(k)||!['gild','frost','lava','void','champ'].includes(S.fit[k]))delete S.fit[k];
 if(!count(S.wins))S.wins=0;
 return g}
// v13 (game v34): reward inbox, one daily schedule, frontier losses kept apart from replays, replay snapshots
function toV13(S){S.v=13;if(!Array.isArray(S.inbox))S.inbox=[];S.inbox=S.inbox.filter(inboxEntryOK);
 // the old pop-up streak (S.str) and the Rewards-tab schedule (S.dly) become one: keep whichever is further along, grant nothing
 if(!isObj(S.dly)&&isObj(S.str)&&S.str.n){S.dly={d:0,n:S.str.n%7+1,c:0}}if(isObj(S.str))S.str.old=1;
 if(!isObj(S.rd))S.rd={};
 for(const k in S.st)S.st[k]=Math.max(0,Math.min(3,Math.round(S.st[k])));for(const k in S.lv)S.lv[k]=Math.max(1,Math.round(S.lv[k]))}
function toV7(S){if(S.v>=7)return[];const won=Object.keys(S.st).map(Number),had=won.length>0;S.v=7;S.xp=0;S.gems=10;S.sh={};S.dry={};S.cy=0;S.free=0;S.sc=0;S.qd=0;S.got=[];S.deck=[...BASE];delete S.q;for(const i of won)S.xp+=winXp(i,S.st[i],true);const pl=levelOf(S.xp).l;S.gems+=5*(pl-1);const top=Math.max(0,...won);for(const l in UNLOCK)if(+l<=top)S.got.push(UNLOCK[l]);const av=Math.round(BASE.reduce((n,k)=>n+lv(S,k),0)/8)-1;for(const k of S.got)S.lv[k]=Math.max(1,Math.min(av,capOf(pl)));for(const k of BASE)S.sh[k]=had?4:2;return[...S.got]}

// medals: [bronze, silver, gold] targets for each card
export const MEDAL=k=>MG[k];
const MG={grimm:[6e3,3e4,1e5],shade:[14e3,7e4,23e4],havoc:[13e3,65e3,22e4],volt:[11e3,55e3,18e4],kage:[1e4,5e4,17e4],bone:[7e3,34e3,11e4],meteor:[65e2,32e3,11e4],frost:[30,140,450],brunt:[95e2,46e3,15e4],balm:[8e3,4e4,14e4],bramble:[85e2,42e3,14e4],gaff:[95e2,48e3,16e4],mortar:[13e3,65e3,21e4],anthem:[7e3,34e3,11e4],morrow:[5e3,25e3,8e4],well:[45,220,750],spark:[6e3,3e4,1e5],leech:[7e3,35e3,12e4],gust:[2e3,1e4,35e3],aegis:[8e3,4e4,14e4],ember:[9e3,45e3,15e4],burrow:[9e3,45e3,15e4],colossus:[11e3,55e3,18e4],brine:[8e3,4e4,14e4],moss:[8e3,4e4,14e4],fang:[9e3,45e3,15e4]};
export const medalOf=(S,k)=>{const n=S.cnt[k]||0;return MG[k].filter(g=>n>=g).length};

export const medalDue=(S,k)=>medalOf(S,k)>(S.med[k]||0);
// after a match: add what each card did
export function record(S,G,win,deck){for(const k in G.dk)S.cnt[k]=Math.round((S.cnt[k]||0)+G.dk[k]);const t=S.stat;t.m++;if(win){t.w++;t.run++;t.best=Math.max(t.best,t.run)}else t.run=0;for(const w of G.w)if(w.s&&w.hp<=0)w.big?t.cs++:t.tw++;for(const k in G.use||{})t.use[k]=(t.use[k]||0)+G.use[k]}

// evolutions: a card at level 10 or more can evolve once, with shards. Evolved cards get 10% more health and damage and 50% more ability.
export const EVO_LV=10,EVO_COST=10;export const canEvo=S=>k=>own(S).includes(k)&&!(S.evo||[]).includes(k)&&lv(S,k)>=EVO_LV&&(S.shd||0)>=EVO_COST;
// ability quests: three steps for every card, counted from what its ability actually did in matches
export const AQ={grimm:'Raise domes',shade:'Hit enemies with lances',havoc:'Set off second blasts',volt:'Call storms',kage:'Leave decoys',bone:'Get back up',meteor:'Drop meteors',frost:'Freeze enemies',brunt:'Land charge hits',balm:'Heal fighters',bramble:'Grow thorns',gaff:'Pull enemies in',mortar:'Throw stones',anthem:'Speed up fighters',morrow:'Raise skeletons',well:'Make energy',spark:'Set off blasts',leech:'Steal energy',gust:'Blow enemies back',aegis:'Break shields',ember:'Leave fire patches',burrow:'Pop up',colossus:'Split in two',brine:'Charge through enemies',moss:'Cast hex storms',fang:'Roar'};
const AQN={grimm:[5,25,100],shade:[25,120,500],havoc:[20,100,400],volt:[10,50,200],kage:[10,50,200],bone:[15,75,300],meteor:[10,50,200],frost:[25,120,500],brunt:[10,50,200],balm:[30,150,600],bramble:[10,50,200],gaff:[10,50,200],mortar:[40,200,800],anthem:[30,150,600],morrow:[20,100,400],well:[15,75,300],spark:[10,50,200],leech:[10,50,200],gust:[20,100,400],aegis:[5,25,100],ember:[20,100,400],burrow:[5,25,100],colossus:[5,25,100],brine:[5,25,100],moss:[5,25,100],fang:[5,25,100]};
export const AQPAY=[{coins:150,shd:1},{coins:400,shd:3},{gems:2,shd:6}];
export const aqStep=(S,k)=>(S.aqt||{})[k]||0;export const aqNeed=(S,k)=>AQN[k]?.[aqStep(S,k)];export const aqDue=S=>Object.keys(AQ).some(k=>own(S).includes(k)&&aqNeed(S,k)&&((S.aq||{})[k]||0)>=aqNeed(S,k));
export function aqClaim(S,k){const n=aqNeed(S,k),i=aqStep(S,k);if(!n||((S.aq||{})[k]||0)<n)return null;const p=AQPAY[i];S.aqt[k]=i+1;S.coins+=p.coins||0;S.gems+=p.gems||0;S.shd=(S.shd||0)+p.shd;return p}
// boss taunts on the versus screen
export const TAUNT={5:"You picked the wrong pond.",10:"My towers have never fallen.",15:"Cold hands, colder heart.",20:"I've burned better than you.",25:"The tide always wins.",30:"Order in my court!",35:"Kneel to the gilded crown.",40:"There is no crown for you.",45:"The mud will swallow you.",50:"Dust to dust, little one.",55:"Shatter like glass.",60:"Every pond has one king."};

// tower defenders for your two side towers
// free season pass: 30 steps, 10 points each. A win is 3 points, a loss 1, three stars +1. A new season every 30 days.
export const PASS=[{coins:200},{wild:3},{bst:1},{drop:2},{coins:300},{shd:2},{wild:5},{drop:2},{coins:400},{gems:3},{bst:1},{wild:6},{drop:3},{coins:500},{shd:3},{wild:8},{bst:1},{drop:3},{coins:600},{gems:5},{wild:10},{shd:4},{drop:3},{coins:800},{bst:1},{wild:12},{drop:4},{coins:1000},{shd:6},{drop:5}];
export const season=()=>Math.floor(Date.now()/864e5/30);
// a new season never throws away rewards you already earned: they wait in S.pcar until the game hands them over
// true when passOf() would start a new season (so a carry-over may be due) (v39)
export const passStale=S=>!S.ps||S.ps.s!==season();
// the optional 'battle in progress' marker (v38): checked on its own, so a damaged marker never costs a good save (v39, RT38-01)
export const amOk=a=>isObj(a)&&typeof a.id==='string'&&a.id.length>0&&a.id.length<=40&&Array.isArray(a.b)&&a.b.length<=4&&new Set(a.b).size===a.b.length&&a.b.every(k=>typeof k==='string'&&Object.hasOwn(BOOST,k))&&Number.isInteger(a.lv)&&a.lv>=1&&a.lv<=MAXL&&(a.ev===0||a.ev===1)&&(a.g==null||Number.isInteger(a.g)&&a.g>=0&&a.g<=1000);
export function passOf(S){if(!S.ps||S.ps.s!==season()){if(S.ps){const st=Math.min(PASS.length,Math.floor(S.ps.pts/10));if(st>S.ps.got)(S.pcar||(S.pcar=[])).push(...PASS.slice(S.ps.got,st))}S.ps={s:season(),pts:0,got:0}}return S.ps}
export const passStep=S=>Math.min(PASS.length,Math.floor(passOf(S).pts/10));
export const passDays=()=>30-Math.floor(Date.now()/864e5)%30;

// ---- one match setup, shared by the game and the tests (v34, RT-03/RT-07). Pure: pass a save-like object.
const deckAvg=S=>(S.deck||[]).reduce((n,k)=>n+lv(S,k),0)/8;
// the rival for level i. A beaten level replays the exact rival it was beaten against (S.rd); older saves fall back to S.rl.
const validReplay=r=>isObj(r)&&Number.isFinite(r.e)&&r.e>=1&&r.e<=TOP&&Number.isFinite(r.q)&&r.q>=0&&r.q<=2&&deckOk(r.deck)&&Array.isArray(r.evo)&&r.evo.every(card)&&isObj(r.elv)&&r.deck.every(k=>Number.isInteger(r.elv[k])&&r.elv[k]>=1&&r.elv[k]<=TOP);
export function levelInfo(S,i){const V=levelDef(i,i===S.L?(S.fail||0):0),raw=S.rd&&S.rd[i],rd=validReplay(raw)?raw:null,r=Number.isFinite(S.rl?.[i])&&S.rl[i]>=1&&S.rl[i]<=TOP?S.rl[i]:null;
 if(rd&&Array.isArray(rd.deck)){V.e=rd.e;V.q=rd.q;V.deck=[...rd.deck];V.evo=[...(rd.evo||[])];V.tw=rd.tw||'';V.elv=rd.elv||null}
 else if(r!=null)V.e=r;else if(i<S.L)V.e=Math.round(V.e*10)/10;else{try{V.e=rivalLv(V,deckAvg(S))}catch{}}
 V.fix=!!rd||r!=null||i<S.L;return V}
// what fresh() needs for that match. boost = boosters turned on; r = random source for the rival's card-level mix
export function matchOpts(S,V,{boost=[],evt=null,r=Math.random}={}){const elv={...mixLv(KEYS,V.e,r),...(V.elv||{})};
 return{q:V.q,stage:evt?0:V.i,boss:V.boss,lv:{...S.lv},elv,tl:Math.round(deckAvg(S)),etl:Math.round(V.e),deck:[...(evt?.pd||S.deck)],edeck:[...V.deck],eevo:[...(V.evo||[])],full:boost.includes('full'),evo:[...(S.evo||[])],pln:S.pln||[0,0],hot:boost.includes('hot')?45:0,ward:boost.includes('ward'),free:boost.includes('free')?'meteor':'',tw:evt?'':(V.tw||'')}}
// written on a level's first win: everything needed to replay that exact rival
export const replayOf=(V,o)=>({e:V.e,q:V.q,deck:[...V.deck],evo:[...(V.evo||[])],tw:V.tw||'',elv:Object.fromEntries(V.deck.map(k=>[k,o.elv[k]]))});
