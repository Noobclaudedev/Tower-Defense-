import assert from 'node:assert/strict';
import {fresh,K,canDrop} from './sim.js';
import {REDONE,createFighter} from './fighter-art.js';
import {deployRegions} from './deploy-visual.js';
const G=fresh({pace:'surge'});
for(const k of ['grimm','meteor','burrow','aegis','brine'])for(const lost of [0,1,2,3]){
 G.w[3].hp=lost&1?0:1;G.w[4].hp=lost&2?0:1;
 const zones=deployRegions(G,k);
 for(let x=5;x<360;x+=10)for(let y=5;y<520;y+=10)if(y!==150&&y!==228&&y!==292)
 assert.equal(zones.some(r=>x>r.x0&&x<r.x1&&y>r.y0&&y<r.y1),canDrop(G,0,k,x,y),[k,lost,x,y].join(' '));
}
G.u.push({k:'brine',s:0,hp:1});assert.deepEqual(deployRegions(G,'brine'),[]);
for(const [k,d] of Object.entries(K))if(!d.spell&&!d.bl){
 assert(REDONE.includes(k),k);const f=createFighter(k,0,0x2f8bff,null,{},false,true);
 assert(f.m.children.filter(x=>x.isSkinnedMesh).length<=3);
 f.custom.dispose();
}
console.log('PASS legal-region equivalence, hero lock, full fighter roster, compact draw budget');
