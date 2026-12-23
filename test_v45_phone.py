"""Simulated phone, never a real-device FPS claim. Deploy through the engine, verify each live unit has a model."""
from t import run
from pathlib import Path
import os
OUT=Path(os.environ.get('TD_V45_OUT','qa/v45/after'));OUT.mkdir(parents=True,exist_ok=True)
def f(pg):
 E=pg.evaluate;errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
 E("""()=>{const s=__t.save;s.tut=1;s.L=15;s.cur=2;s.got=['brunt','balm','bramble','brine','gaff'];__t.keep();__t.home('B');__t.battle();window.__nr=1;for(let i=0;i<80;i++)__t.tick(.04);const G=__t.G;G.bot=[false,false];G.u=[];G.p=[];G.ev=[];const hh=G.hand.map(h=>[...h]),dd=G.dq.map(h=>[...h]);for(const [k,s,x,y] of [['grimm',0,80,380],['shade',0,140,405],['havoc',0,245,400],['volt',0,285,330],['kage',0,185,345],['bone',0,75,310],['brunt',1,90,150],['gaff',1,170,170],['balm',1,245,130],['brine',1,280,205]]){G.hand[s][0]=k;G.en[s]=10;__t.play(G,s,0,x,y)}G.hand=hh;G.dq=dd;for(const u of G.u){u.cd=3;u.ang=u.s?0:Math.PI}__t.tick(.001);window.__nr=0;__t.show(0)}""")
 print('SPAWN',E("""()=>({engine:__t.G.u.length,rendered:__t.units.size,visible:__t.G.u.filter(u=>__t.units.get(u.id)?.o.visible).length})"""),flush=True)
 assert E("""()=>__t.G.u.every(u=>__t.units.get(u.id)?.o.visible)""")
 E("""()=>{window.__nr=1;for(let i=0;i<16;i++)__t.tick(.035);window.__nr=0;__t.tick(.001)}""")
 assert E("""()=>__t.G.u.every(u=>{const g=__t.units.get(u.id);return g&&g.o.visible&&g.m.scale.x>0&&[g.o.position.x,g.o.position.y,g.o.position.z].every(Number.isFinite)})""")
 print('RENDER',E('__t.stat()'),flush=True)
 pg.wait_for_timeout(4400);E("()=>{document.querySelector('#note').className='';__t.show(0)}");pg.screenshot(path=str(OUT/'battlefield.png'),timeout=90000)
 # Cycle out all troops then re-deploy to exercise pool reuse.
 E("""()=>{const G=__t.G;G.u=[];window.__nr=1;for(let i=0;i<90;i++)__t.tick(.025);const h=G.hand.map(h=>[...h]),d=G.dq.map(q=>[...q]);G.hand[0][0]='bone';G.en[0]=10;__t.play(G,0,0,90,380);G.hand=h;G.dq=d;__t.tick(.03);window.__nr=0;__t.show(0)}""")
 assert E("""()=>__t.G.u.length===3&&__t.G.u.every(u=>{const g=__t.units.get(u.id);return g?.o.visible&&g.ring.visible})""")
 print('PASS Rattler group of 3 visible on pooled deployment',flush=True)
 # Verify version label and frame meter only in new build.
 if not os.environ.get('TD_V45_BASELINE'):
  E('()=>{for(let i=0;i<150;i++)__t.quality(1/30);__t.pause()}');assert '30 FPS' in pg.locator('#fpt').inner_text();assert '0% delayed' in pg.locator('#fpt').inner_text();assert ('Version '+os.getenv('TD_EXPECT_VERSION','45')) in pg.locator('#pause .version-info').inner_text()
  assert not errors,errors
  print('PASS V45 pause version and zero page errors',flush=True)
run(f,w=int(os.environ.get('TD_WIDTH',390)),h=int(os.environ.get('TD_HEIGHT',844)),d=2)
