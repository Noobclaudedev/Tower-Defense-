// V48: pace, equal energy, early-rival strength, card counts, level climb, picture quality
import assert from 'node:assert/strict';
import {fresh,step,boost,PACE,eff,mul} from './sim.js';import * as M from './meta.js';import {cadence,nextTier} from './frame-quality.js';
let n=0;const check=(name,f)=>{f();n++;console.log('PASS',name)};
check('standard pace is 1.8x with a 2:00 clock, and 1.5x is available',()=>{const a=fresh({}),b=fresh({pace:'std'});assert.equal(a.t,120);assert.equal(b.t,120);assert.ok(Math.abs(a.rate[0]-2.8/1.8)<1e-9);assert.ok(Math.abs(b.rate[0]-2.8/1.5)<1e-9);assert.equal(PACE.surge.over,80)});
check('the rival gets the same energy at every skill',()=>{for(const q of[.05,.3,.7,1,1.3]){const g=fresh({q});assert.equal(g.rate[0],g.rate[1])}});
check('double energy in the last 40 seconds, and in overtime',()=>{const g=fresh({});g.bot=[false,false];g.t=40.01;assert.equal(boost(g),1);g.t=39.9;assert.equal(boost(g),2);g.t=0;step(g,.01);assert.equal(g.t,80)});
check('early rivals are weaker and reach full strength by level 20',()=>{const r=s=>{const g=fresh({stage:s});return eff(g,1,'grimm')/mul(g.L[1].grimm)};assert.ok(Math.abs(r(1)-.8)<1e-9);assert.ok(r(10)>r(5));assert.equal(r(20),1);assert.equal(r(45),1);const g=fresh({stage:1});assert.equal(eff(g,0,'grimm'),mul(g.L[0].grimm))});
check('rival card levels climb and the level 50 boss is unchanged',()=>{for(let i=21;i<60;i++)if(i!==49&&i!==50)assert.ok(M.curve(i+1)>=M.curve(i));assert.ok(Math.abs(M.curve(50)-(8+2.2*Math.log(2.5)))<1e-9);assert.ok(Math.abs(M.curve(43)-(10+2.2*Math.log(2.15)))<1e-9)});
check('cards played are counted for both sides',()=>{const g=fresh({auto:true,stage:3,q:.3});for(let i=0;i<3000&&!g.over;i++){step(g,1/60);g.ev.length=0}assert.ok(g.np[0]>3&&g.np[1]>3)});
check('a steady 30 frames a second does not lower the picture; real stutter does',()=>{let t={tier:1};for(let i=0;i<20;i++)t=nextTier(t,cadence(Array(60).fill(1/30)),{min:1});assert.equal(t.tier,1);for(let i=0;i<3;i++)t=nextTier(t,cadence(Array.from({length:60},(_,k)=>k%4?1/60:.06)),{min:1});assert.equal(t.tier,2)});
console.log(n+' V48 tests passed');
