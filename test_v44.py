"""V44 integration: actual menu starts and live rendering, isolated debug save."""
from t import run
def f(pg):
 E=pg.evaluate
 def ck(n,v):
  assert v,n
  print('PASS',n,flush=True)
 ck('pace selector removed',pg.locator('#pace-cycle').count()==0)
 E("()=>{__t.save.cur=1;__t.save.tut=0;__t.battle()}")
 ck('tutorial battle uses Surge',E("__t.G.pace==='surge'&&__t.G.t===126"))
 E("()=>{__t.home('B');__t.save.tut=1;__t.save.L=60;__t.save.cur=5;__t.battle()}")
 ck('boss battle uses Surge',E("__t.G.pace==='surge'&&__t.G.t===126"))
 E("()=>{__t.home('B');__t.save.cur=15;__t.home('R');__t.paintHome();document.querySelector('#evt').click()}")
 ck('weekly event uses Surge',E("__t.G?.pace==='surge'&&__t.G.t===126"))
 E("()=>{__t.home('B');__t.save.cur=2;__t.battle();window.__nr=1;for(let i=0;i<90;i++)__t.tick(.04);window.__nr=0;__t.tick(.001)}")
 ck('custom fighter renderer active',E("['grimm','shade','havoc','volt','kage','bone','brunt','balm','gaff','brine'].every(k=>__t.mk(k,0).custom&&__t.mk(k,1).custom)"))
 E("""()=>{const G=__t.G;G.bot=[false,false];const h=G.hand.map(h=>[...h]),d=G.dq.map(q=>[...q]);for(const k of ['grimm','shade','havoc','volt','kage','bone','meteor','frost','bramble']){G.hand[0][0]=k;G.en[0]=10;__t.play(G,0,0,110,350)}G.hand=h;G.dq=d;window.__nr=1;for(let i=0;i<100;i++)__t.tick(.03);window.__nr=0;__t.tick(.001)}""")
 ck('live troops and spells rendered',E("__t.G.u.length>0"))
 print('RENDER',E('__t.stat()'),flush=True)
run(f,w=390,h=844,d=1)
