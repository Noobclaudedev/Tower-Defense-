"""Simulated phone: low mode keeps essential feedback. Not a hardware FPS test."""
from t import run
from pathlib import Path
import os,re
out=Path(os.getenv('TD_V46_OUT','qa/v46/after'));out.mkdir(parents=True,exist_ok=True)
def f(pg):
 E=pg.evaluate;errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
 assert E('__t.save.dmgN===1')
 E("""()=>{const s=__t.save;s.tut=1;s.L=15;s.cur=2;s.got=['brunt','balm','bramble','brine','gaff'];__t.keep();__t.home('B');__t.battle();window.__nr=1;for(let i=0;i<80;i++)__t.tick(.04);const G=__t.G;G.bot=[false,false];G.u=[];G.p=[];G.ev=[];const h=G.hand.map(a=>[...a]),d=G.dq.map(a=>[...a]);for(const[k,s,x,y]of [['aegis',0,90,350],['leech',0,270,355],['fang',1,90,170],['colossus',1,270,170]]){G.hand[s][0]=k;G.en[s]=10;__t.play(G,s,0,x,y)}G.hand=h;G.dq=d;for(const u of G.u){u.cd=4;u.in=0;u.ang=u.s?0:Math.PI}__t.tick(.001);window.__nr=0;__t.tick(.001)}""")
 pg.wait_for_timeout(2300)
 assert E("""()=>__t.G.u.length===4&&__t.G.u.every(u=>__t.units.get(u.id)?.custom&&__t.units.get(u.id)?.o.visible)""")
 def stat():
  return E('__t.stat()')
 high=stat()
 E("""()=>{__t.save.fast=1;__t.size();__t.tick(.016);const G=__t.G;let i=G.hand[0].findIndex(k=>!__t.K[k].spell);__t.sel=i;__t.hover={x:110,y:355};__t.tick(.016)}""")
 assert E("__t.visual().low&&__t.visual().regions>0&&__t.visual().aim")
 assert E("""()=>__t.G.u.every(u=>__t.units.get(u.id)?.ring.visible)""")
 low=stat()
 print('HIGH',high,'LOW',low,flush=True)
 assert int(re.search(r'(\d+) tris',low)[1])<int(re.search(r'(\d+) tris',high)[1])
 # Invoke an actual engine damage exchange; leave a damaged target for its floating bar.
 E("""()=>{const G=__t.G;__t.sel=-1;__t.hover=null;const a=G.u[0],b=G.u[2];a.x=b.x=90;a.y=310;b.y=325;a.cd=b.cd=0;a.in=b.in=0;window.__nr=1;for(let i=0;i<8;i++)__t.tick(.035);window.__nr=0;__t.tick(.001)}""")
 print('FEEDBACK',E('__t.visual()'),flush=True)
 assert E("""()=>__t.visual().nums>0||__t.G.u.some(u=>__t.units.get(u.id)?.hit>0)""")
 E("""()=>{const G=__t.G;__t.sel=G.hand[0].findIndex(k=>!__t.K[k].spell);__t.hover={x:100,y:365};__t.tick(.016);__t.show(0)}""")
 pg.screenshot(path=str(out/'low-graphics.png'),timeout=90000)
 assert not errors,errors
 print('PASS default damage numbers, legal area, aim, rings, lower draw workload and combat feedback',flush=True)
run(f,w=int(os.getenv('TD_WIDTH','390')),h=int(os.getenv('TD_HEIGHT','844')),d=1)
