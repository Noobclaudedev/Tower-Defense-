"""Reproducible 390x844 original-art review. Isolated simulated save; no player data."""
from t import run
from pathlib import Path
import os
out=Path(os.environ.get('TD_CAPTURE_DIR','qa/v44/after'));out.mkdir(parents=True,exist_ok=True)
keys=['grimm','shade','havoc','volt','kage','bone','brunt','balm','brine','gaff','meteor','frost','bramble']
def f(pg):
 E=pg.evaluate
 E("""()=>{const s=__t.save;s.tut=1;s.L=15;s.cur=2;s.got=['brunt','balm','bramble','brine','gaff'];s.dly={d:0,n:1,c:1};__t.claimDaily(1);__t.keep();for(let i=0;i<40&&__t.RV.on;i++){if(__t.RV.cur?.skip&&document.querySelector('#rev').dataset.phase!=='summary')__t.RV.cur.skip();__t.nextRv()}__t.home('C');__t.size()}""")
 for k in ([] if os.environ.get('TD_BATTLE_ONLY') else keys):
  E("""k=>{__t.heroSet(k);__t.paintHome();document.querySelector('#deck-preview').click();window.__nr=1;for(let i=0;i<75;i++)__t.tick(.04);window.__nr=0;__t.tick(.016)}""",k)
  pg.wait_for_timeout(230)
  pg.screenshot(path=str(out/(k+'.png')),timeout=60000)
  print('SHOT',k,flush=True)
  E("()=>document.querySelector('#inspect-close').click()")
 E("""()=>{__t.home('B');const p=document.querySelector('#pace-cycle');if(p&&!p.disabled){p.click();p.click()}__t.battle();window.__nr=1;for(let i=0;i<75;i++)__t.tick(.04);const G=__t.G;G.bot=[false,false];G.u=[];G.p=[];G.z=[];G.ev=[];const rows=[['grimm',0,90,375],['shade',0,160,390],['havoc',0,250,390],['volt',0,280,325],['kage',0,185,325],['bone',0,75,315],['brunt',1,92,155],['gaff',1,170,170],['balm',1,246,130],['brine',1,280,205]];const hh=G.hand.map(h=>[...h]),dd=G.dq.map(h=>[...h]);for(const[k,s,x,y]of rows){G.hand[s][0]=k;G.en[s]=10;__t.play(G,s,0,x,y)}G.hand=hh;G.dq=dd;for(const u of G.u){u.in=0;u.cd=2;u.ang=u.s?0:Math.PI*.78}for(let i=0;i<28;i++)__t.tick(.04);window.__nr=0;__t.tick(.001)}""")
 pg.wait_for_timeout(2300)
 # Render exact actual engine units at a staged battlefield composition.
 E("()=>{window.__nr=0;__t.show(0)}")
 pg.screenshot(path=str(out/'battlefield.png'),timeout=60000)
 print('SHOT battlefield',flush=True)
run(f,w=390,h=844,d=1)
