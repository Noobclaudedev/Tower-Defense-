import assert from 'node:assert/strict';
import {REDONE,createFighter} from './fighter-art.js';
import {FITS} from './looks.js';
let full=0,compact=0;
for(const k of REDONE){
 for(const side of [0,1]){
  const f=createFighter(k,side,side?0xff3d4f:0x2f8bff,null,{},false,true);
  const b=f.m.children.find(x=>x.userData.role==='body'),low=b.geometry.index.count/3;
  assert(f.mat.isMeshLambertMaterial);
  assert(f.m.getObjectByName('head'));
  assert(low>0);
  const sk=b.skeleton;
  f.custom.detail(false);const hi=b.geometry.index.count/3;
  assert(f.mat.isMeshStandardMaterial);assert.equal(b.skeleton,sk);assert(low<hi);
  f.custom.outline(false);assert(!f.m.children.find(x=>x.userData.role==='ink').visible);
  f.custom.detail(true);assert.equal(b.geometry.index.count/3,low);assert.equal(b.skeleton,sk);
  assert(f.m.children.filter(x=>x.isSkinnedMesh).every(x=>x.geometry.attributes.position.count>0));
  full+=hi;compact+=low;
  f.custom.dispose();
 }
 for(const fit of Object.values(FITS)){
  const f=createFighter(k,0,0x2f8bff,fit,{},false,true);f.custom.detail(false);
  assert(f.m.getObjectByName('head'));assert(f.mat.isMeshStandardMaterial);assert(f.m.children.find(x=>x.userData.role==='body').geometry.attributes.color.count>0);
  f.custom.dispose();
 }
}
console.log(`PASS ${REDONE.length*2} team/model combinations and ${REDONE.length*Object.keys(FITS).length} outfit combinations`);
console.log('Full body triangles',full,'compact',compact,'reduction',((1-compact/full)*100).toFixed(1)+'%');
