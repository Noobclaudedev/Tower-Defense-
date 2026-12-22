from t import run
import json, os, sys
from pathlib import Path
R=[]; P=Path('qa/v40');P.mkdir(parents=True,exist_ok=True)
def ok(x,n):
 R.append(bool(x));print(('PASS ' if x else 'FAIL ')+n,flush=True)
def scenario(pg,w,h):
 E=pg.evaluate; tag=f'{w}x{h}';errors=[];pg.on('pageerror',lambda x:errors.append(str(x)))
 E("()=>{const S=__t.save;S.L=24;S.cur=24;S.tut=1;S.dly={d:0,n:1,c:1};__t.claimDaily(1);__t.keep();for(let i=0;i<20&&__t.RV.on;i++)__t.nextRv();}")
 def fit(sel):return E("s=>{const r=document.querySelector(s).getBoundingClientRect();return r.width>0&&r.height>=44&&r.top>=-1&&r.left>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}",sel)
 def drain():E("()=>{for(let n=0;n<30&&__t.RV.on;n++)__t.nextRv()}")
 def add(t):return E("t=>{const s=__t.save;__t.openChest(t,'v40-test');const q=s.inbox.at(-1);return {id:q.id,o:q.o,coins:s.coins}}",t)
 def tick():E("()=>{for(let i=0;i<9;i++)__t.tick(1/30)}")
 def shot(n):tick();pg.screenshot(path=str(P/f'{tag}-{n}.png'),timeout=15000)
 # open each tier with direct summary, one-tap animation, same stored reward totals
 for j,t in enumerate([1,2,3,4,5]):
  q=add(t);ok(fit('#rev .tc') and fit('#skp'),tag+f' tier {t} actions visible')
  if t==3:shot('closed')
  if j%2==0:
   pg.locator('#rev .tc').click();pg.wait_for_function("document.querySelector('#rev').dataset.phase==='reward'",timeout=5000,polling=100)
   if t==3:shot('reward')
   ok(fit('#rev .tc') and fit('#skp'),tag+f' tier {t} reward actions visible')
  pg.locator('#skp').click();pg.wait_for_function("document.querySelector('#rev').dataset.phase==='summary'",timeout=2000,polling=100)
  ok(fit('#rev .tc') and E("()=>!!document.querySelector('.spoils-meta').textContent.includes('XP')"),tag+f' tier {t} summary and XP visible')
  ok(E("q=>__t.save.coins===q.coins+q.o.coins&&!__t.save.inbox.some(x=>x.id===q.id)",q),tag+f' tier {t} saved exactly once')
  if t==3:shot('summary')
  drain()
 # skip in mid-animation; old timeout must not affect next screen
 q=add(3);pg.locator('#rev .tc').click();pg.locator('#skp').click();pg.wait_for_timeout(1600);ok(E("q=>__t.save.coins===q.coins+q.o.coins&&document.querySelector('#rev').dataset.phase==='summary'",q),tag+' skip mid-opening never double-credits');drain()
 # failure must not display a successful summary, retry must grant exactly once
 q=add(3);E("()=>{window._st=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw Error('storage refused')}}");pg.locator('#skp').click();ok(E("q=>__t.save.coins===q.coins&&__t.save.inbox.some(x=>x.id===q.id)&&document.querySelector('#rev').dataset.saveBlocked==='1'",q),tag+' blocked save retains drop');E("()=>Storage.prototype.setItem=window._st");pg.locator('#skp').click();ok(E("q=>__t.save.coins===q.coins+q.o.coins&&!__t.save.inbox.some(x=>x.id===q.id)",q),tag+' retry grants once');drain()
 E("()=>{__t.tab('B');__t.battle();__t.pause()}");pg.wait_for_timeout(250);ok(fit('#rs') and fit('#qt'),tag+' pause buttons visible');shot('pause');ok(not errors,tag+' no browser exceptions')
for w,h in [tuple(map(int,x.split('x'))) for x in os.environ.get('TD_SIZES','390x844,320x568,430x932,844x390').split(',')]:run(lambda pg:scenario(pg,w,h),w=w,h=h)
print(f'{sum(R)}/{len(R)} passed');sys.exit(0 if all(R) else 1)
