import assert from 'node:assert/strict';
import {REDONE,createFighter} from './fighter-art.js';
import {rivergateTower,rivergateBridges,spellArt,spellSigil} from './arena-art.js';
import * as T from 'three';
let n=0;
for(const k of REDONE){
 const f=createFighter(k,0,0x2a9bff,null,{Walk:{duration:1},Attack:{duration:1},Death:{duration:1}});
 const meshes=f.m.children.filter(m=>m.isSkinnedMesh),g=meshes[0].geometry;
 assert.equal(meshes.length,k==='havoc'?3:2);
 assert.equal(meshes[0].skeleton.bones.length,7);
 assert.ok(g.index.count/3<15000);
 assert.ok([...g.attributes.position.array].every(Number.isFinite));
 assert.equal(createFighter(k,0,0x2a9bff,null,{}).m.children[1].geometry,g);
 const rival=createFighter(k,1,0xf34b43,null,{});
 assert.notEqual(rival.m.children[1].geometry,g);
 for(const a of ['Walk','Attack','Death']){f.custom.set(a,{once:a!=='Walk'}); let b=meshes[0].skeleton.bones.map(x=>x.rotation.toArray().join()).join(); f.mx.update(.34);assert.notEqual(meshes[0].skeleton.bones.map(x=>x.rotation.toArray().join()).join(),b)}
 f.mx.stopAllAction();assert.equal(f.custom.state.name,'Idle');
 console.log('PASS',k,g.index.count/3,'triangles/body',meshes.length,'draws');n++
}
for(const g of [rivergateTower(0,0),rivergateTower(1,1),rivergateBridges(),...['meteor','frost','bramble'].flatMap(k=>[spellArt(k),spellSigil(k)])]){
 assert.ok(g.attributes.color.count===g.attributes.position.count);assert.ok([...g.attributes.position.array].every(Number.isFinite));n++
}
console.log(n,'geometry/animation groups passed');
