// node econ.mjs : 30 days of a free player. Gems and boosters per day, card levels, map progress.
import * as M from './meta.js';
const DAYS=30,MATCHES=+process.argv[2]||10,WIN=+process.argv[3]||.6,R=Math.random;
const S={v:0,st:{},L:1,lv:{},got:[],sh:{},xp:0,coins:150,deck:[],skins:[0]};M.migrate(S);S.gems=10;S.bst={full:1,hot:1,ward:1,free:1};S.wild=0;S.shd=0;
let src={drop:0,quest:0,level:0,star3:0,boss:0,streak:0},bought=0,used=0;const days=[];
for(let d=1;d<=DAYS;d++){let drops=0,g0=S.gems;
 for(let m=0;m<MATCHES;m++){const i=S.L,V=M.levelDef(i),useB=S.gems>=8&&V.boss;if(useB){S.gems-=8;bought++}const win=R()<WIN+(useB?.15:0);if(!win)continue;
  const first=!S.st[i],st=1+(R()<.6)+(R()<.35);S.coins+=V.coins;const up=M.addXp(S,M.winXp(i,st,first));src.level+=up.length*M.LGEM;S.gems+=up.length*M.LGEM;
  if(st===3&&(S.st[i]||0)<3){S.gems+=M.STAR3;src.star3+=M.STAR3}if(V.boss&&first){S.gems+=M.BOSSGEM;src.boss+=M.BOSSGEM}S.st[i]=Math.max(S.st[i]||0,st);
  if(first||V.boss||drops<M.DAILY){if(!first&&!V.boss)drops++;let s=M.startStars(V,first);for(let t=0;t<M.TAPS;t++)s=M.tapUp(s);const o=M.roll(S,s);S.gems+=o.gems;src.drop+=o.gems;S.coins+=o.coins;S.shd+=o.shd||0;for(const k in o.cards)S.sh[k]=(S.sh[k]||0)+o.cards[k]}
  if(first&&i<M.MAXL&&!(i%5===0&&R()<.0))S.L=i+1;if(M.UNLOCK[i]&&!S.got.includes(M.UNLOCK[i]))S.got.push(M.UNLOCK[i])}
 if(MATCHES>=6){S.gems+=M.QBGEM;src.quest+=M.QBGEM}const sk=M.STREAK[(d-1)%7];if(sk.gems){S.gems+=sk.gems;src.streak+=sk.gems}
 for(const k of M.own(S))while(M.canUp(S,k)){const l=M.lv(S,k);S.coins-=M.coinCost(l);M.payCopies(S,k,M.copyCost(l));S.lv[k]=l+1}
 days.push(S.gems-g0)}
const avgLv=(M.own(S).reduce((n,k)=>n+M.lv(S,k),0)/M.own(S).length).toFixed(1);
console.log(`${MATCHES} matches a day, ${Math.round(WIN*100)}% wins: map level ${S.L}, player level ${M.levelOf(S.xp).l}, avg card level ${avgLv}, shards ${S.shd}`);
console.log(`gems earned per day ${((Object.values(src).reduce((a,b)=>a+b,0))/DAYS).toFixed(1)} =`,Object.entries(src).map(([k,v])=>k+' '+(v/DAYS).toFixed(1)).join(', '),`| boosters bought on bosses ${bought}`);
