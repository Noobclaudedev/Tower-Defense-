import assert from 'node:assert/strict';
import {fresh,step,boost,PACE,MATCH,OVER} from './sim.js';
let n=0;const check=(name,f)=>{f();console.log('PASS',++n,name)};
check('Surge is standard; explicit Classic remains for comparison',()=>{for(const pace of [undefined,'bad','constructor','surge']){const g=fresh({pace});assert.equal(g.t,126);assert.equal(g.rate[0],2.8/1.5);assert.equal(g.pace,'surge')}const g=fresh({pace:'classic'});assert.equal(g.t,MATCH);assert.equal(g.rate[0],2.8)});
for(const [pace,p] of Object.entries(PACE)){
 check(pace+' both sides receive equal multiplier, including rush twist',()=>{for(const tw of ['', 'rush']){const base=fresh({q:.8,tw,pace:'classic'}),g=fresh({q:.8,tw,pace});assert.equal(g.t,p.match);for(let s=0;s<2;s++)assert.ok(Math.abs(g.rate[s]*p.energy-base.rate[s])<1e-9);assert.deepEqual(g.w,base.w)}});
 check(pace+' proportional final phase and overtime',()=>{const g=fresh({pace});g.bot=[false,false];g.t=60*p.match/MATCH+.01;assert.equal(boost(g),1);g.t-=.02;assert.equal(boost(g),2);g.t=0;step(g,.01);assert.equal(g.ot,1);assert.equal(g.t,p.over);assert.equal(boost(g),2);g.t=60*p.over/OVER;assert.equal(boost(g),3)});
 check(pace+' generation and no extra cost',()=>{const g=fresh({pace});g.bot=[false,false];g.t=100;g.en=[0,0];g.lag=0;step(g,.5);assert.ok(Math.abs(g.en[0]-.5/g.rate[0]*boost(g))<1e-9);assert.ok(Math.abs(g.en[1]-.5/g.rate[1]*boost(g))<1e-9)});
}
console.log(n+' pace tests passed');
