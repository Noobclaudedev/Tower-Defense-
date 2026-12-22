import assert from 'node:assert/strict';
import * as M from './meta.js';
import {BASE,KEYS} from './sim.js';
import {commitSave,claimInbox} from './persistence.js';
import fs from 'node:fs';
import sharp from 'sharp';
let n=0;const test=(name,fn)=>{fn();console.log('PASS '+name);n++};
const fresh=()=>{const S={v:6,L:1,cur:1,lv:{},st:{},coins:150};M.migrate(S);return S};
const drop=(id='a')=>({id,t:5,seq:[5,5,5,5],o:{coins:1606,gems:4,xp:90,wild:29,shd:4,cards:{grimm:14},bst:'full',bst2:'hot'}});
const mock=()=>{const m=new Map;return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}};
test('current empty and healthy migrated saves validate',()=>{const S=fresh();assert.equal(M.saveProblem(S),'');S.inbox=[drop()];assert.equal(M.saveProblem(S),'')});
for (const [name,mutation] of [
 ['null coins',s=>s.coins=null],['missing coins',s=>delete s.coins],['fractional levels',s=>s.lv.grimm=1.4],
 ['fractional stars',s=>s.st[1]=1.5],['missing owned cards',s=>delete s.got],['null inventory',s=>s.sh=null],
 ['missing reward sequence',s=>delete s.inbox[0].seq],['negative reward amount',s=>s.inbox[0].o.coins=-1],
 ['null reward XP',s=>s.inbox[0].o.xp=null],['unknown booster',s=>s.inbox[0].o.bst='oops'],
 ['unknown reward card',s=>s.inbox[0].o.cards.wrong=10],['duplicate inbox ID',s=>s.inbox.push(drop())]
])test('rejects '+name,()=>{const S=fresh();S.inbox=[drop()];mutation(S);assert.notEqual(M.saveProblem(S),'')});
test('invalid replay falls back to a valid deterministic rival',()=>{const S=fresh();S.rd={1:{deck:['bad']}};const V=M.levelInfo(S,1);assert.equal(V.deck.length,8);assert(V.deck.every(k=>KEYS.includes(k)));assert(Number.isFinite(V.e))});
test('failed primary write keeps inbox and balances exactly unchanged',()=>{const S=fresh();S.inbox=[drop()];const before=JSON.stringify(S);const result=claimInbox(S,'a',(next,o)=>{next.coins+=o.coins;return []},()=>false);assert.equal(result,null);assert.equal(JSON.stringify(S),before)});
test('retry commits once; second claim cannot pay again',()=>{const S=fresh();S.inbox=[drop()];const storage=mock();const apply=(s,o)=>{s.coins+=o.coins;return []},persist=s=>commitSave(storage,s,M.saveProblem).ok;
 assert(claimInbox(S,'a',apply,persist));assert.equal(S.coins,1756);assert.equal(S.inbox.length,0);assert.equal(claimInbox(S,'a',apply,persist),null);assert.equal(S.coins,1756);assert.equal(JSON.parse(storage.getItem('ps-save')).coins,1756)});
test('backup quota failure cannot block a valid primary write',()=>{const S=fresh(),store=mock();assert(commitSave(store,S,M.saveProblem).ok);S.coins+=10;const write=store.setItem;store.setItem=(k,v)=>{if(k!=='ps-save')throw Error('quota');write(k,v)};assert(commitSave(store,S,M.saveProblem,{rotate:true}).ok);assert.equal(JSON.parse(store.getItem('ps-save')).coins,S.coins)});
test('NaN cannot become null in persisted currency',()=>{const S=fresh(),store=mock();S.coins=NaN;assert(!commitSave(store,S,M.saveProblem).ok);assert.equal(store.getItem('ps-save'),null)});
for(const k of ['grimm','kage','havoc','volt','bone','aegis']){
 const m=await sharp('art/portraits/'+k+'.webp').metadata();
 test(k+' portrait is 512 × 512 WebP',()=>{assert.equal(m.width,512);assert.equal(m.height,512);assert.equal(m.format,'webp')});
}
// v39: art may be embedded (BUNDLE=1) or shipped as a byte-identical versioned file in dist/hd that the page names
const inBuild=(out,file)=>{const buf=fs.readFileSync(file);if(out.includes(buf.toString('base64')))return true;const base=file.split('/').pop().slice(0,-5);return fs.existsSync('dist/hd')&&fs.readdirSync('dist/hd').some(f=>f.startsWith(base+'.')&&out.includes('hd/'+f)&&fs.readFileSync('dist/hd/'+f).equals(buf))};
test('built offline page embeds portraits and no external game script',()=>{const out=fs.readFileSync('dist/index.html','utf8');for(const k of ['grimm','kage','havoc','volt','bone','aegis'])assert(inBuild(out,'art/portraits/'+k+'.webp'));assert(!out.includes('src="game-v35.js"'))});
for(const tier of [3,4,5])for(const state of ['shut','open']){
 const file='art/chests/'+tier+'-'+state+'.webp',m=await sharp(file).metadata(),stat=await sharp(file).stats();
 test(tier+' star '+state+' sprite is 512px transparent WebP',()=>{assert.equal(m.width,512);assert.equal(m.height,512);assert(m.hasAlpha);assert.equal(stat.channels[3].min,0);assert.equal(stat.channels[3].max,255)});
 const built=fs.readFileSync('dist/index.html','utf8');test(tier+' star '+state+' sprite included in build',()=>assert(inBuild(built,file)));
}
for(const k of ['grimm','kage','havoc','volt','bone','aegis'])for(const fit of ['gild','frost','lava','void','champ']){
 const path='art/portraits/'+k+'-'+fit+'.webp',m=await sharp(path).metadata();test(k+' '+fit+' is a distinct native 512px WebP',()=>{assert.equal(m.width,512);assert.equal(m.height,512);assert.equal(m.format,'webp');assert.notDeepEqual(fs.readFileSync(path),fs.readFileSync('art/portraits/'+k+'.webp'));assert(inBuild(fs.readFileSync('dist/index.html','utf8'),path))});
}
test('bad optional cosmetic and selected map state is repaired',()=>{const S=fresh();S.fit={grimm:'invalid'};S.cur=0;S.skin=99;S.tow='bad';M.migrate(S);assert.deepEqual(S.fit,{});assert.equal(S.cur,S.L);assert.equal(S.skin,0);assert.equal(S.tow,'stone')});
console.log(n+' passed');
