"""Browser integration: actual WebGL context loss, real result handlers, save integrity."""
from t import run
import sys
R=[]
def ck(v,n):
 R.append(bool(v));print(('PASS ' if v else 'FAIL ')+n,flush=True)
def f(pg):
 E=pg.evaluate;err=[];pg.on('pageerror',lambda e:err.append(str(e)))
 print('home_ms',round(E('performance.now()')),flush=True)
 E("""()=>{const T=__t,S=T.save;S.L=24;S.cur=24;S.tut=1;S.got=Object.values(T.M.UNLOCK).slice(0,8);S.coins=10000;S.gems=100;S.dly={d:T.M.day(),n:1,c:1};S.qd=T.M.day();S.qs=['win','tower','play','event','star'].map(k=>({k,n:0,got:0}));S.inbox=[];T.keep();for(let i=0;i<25&&T.RV.on;i++)T.nextRv();T.tab('R')}""")
 E("()=>document.getElementById('evt').click()")
 pg.wait_for_function("document.body.dataset.m==='play'",timeout=30000,polling=200)
 E("()=>{window.__nr=1;for(let i=0;i<70;i++)__t.tick(.05);window.__nr=0}")
 # Actual WebGL loss extension, not fake events.
 available=E("""()=>{const gl=document.getElementById('cv').getContext('webgl2');window.__loss=gl?.getExtension('WEBGL_lose_context');return !!window.__loss}""")
 if available:
  before=E("()=>({t:__t.G.t2,am:__t.save.am?.id,coins:__t.save.coins})")
  E("()=>window.__loss.loseContext()")
  pg.wait_for_function("!document.getElementById('gpu-recovery').hidden",timeout=10000,polling=200)
  E("()=>{for(let i=0;i<10;i++)__t.tick(.05)}")
  ck(E("()=>__t.G.t2")==before['t'],'GPU context loss freezes live simulation')
  pg.wait_for_timeout(1500)
  E("()=>window.__loss.restoreContext()")
  pg.wait_for_function("document.getElementById('gpu-recovery').hidden",timeout=30000,polling=200)
  ck(E("()=>__t.save.am?.id")==before['am'] and E("()=>__t.save.coins")==before['coins'],'GPU restore preserves battle marker and currency')
  E("()=>{window.__nr=1;__t.tick(.05);window.__nr=0}")
  ck(E("()=>__t.G.t2")>before['t'],'GPU restored: simulation resumes')
 else: print('SKIP WEBGL_lose_context unavailable',flush=True)
 # Force a result through actual game finish; inspect saved economy and quest counters.
 old=E("""()=>{const S=__t.save;return {xp:S.xp,coins:S.coins,stars:JSON.stringify(S.st),level:S.L}}""")
 E("""()=>{const T=__t,G=T.G;G.pc=8;G.ps=3;G.w[3].hp=0;G.w[5].hp=0;G.over='win';T.tick(.05)}""")
 pg.wait_for_function("document.body.dataset.m==='end'",timeout=20000,polling=200)
 d=E("""()=>{const T=__t,S=T.save;return {xp:S.xp,coins:S.coins,stars:JSON.stringify(S.st),level:S.L,qs:Object.fromEntries(S.qs.map(x=>[x.k,x.n])),pay:T.M.eventPay(S.L,true),mode:document.body.dataset.m,am:S.am}}""");d['old']=old
 print('event result',d,flush=True)
 ck(d['mode']=='end' and d['xp']-d['old']['xp']==d['pay']['xp'] and d['coins']-d['old']['coins']==d['pay']['coins'],'event result grants configured coins and XP')
 ck(d['qs']['win']==1 and d['qs']['tower']>=2 and d['qs']['play']==8 and d['qs']['event']==1 and d['qs']['star']==0,'event advances quests but not campaign stars')
 ck(d['level']==d['old']['level'] and d['stars']==d['old']['stars'] and not d.get('am'),'event preserves campaign progression and clears active match marker')
 ck(not err,'no page exceptions '+str(err[:1]))
run(f,w=390,h=844)
print(f'{sum(R)}/{len(R)} passed',flush=True)
sys.exit(0 if all(R) else 1)
