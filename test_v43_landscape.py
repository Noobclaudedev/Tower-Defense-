"""Short landscape campaign options remain reachable; Start Battle remains fixed."""
from t import run
from pathlib import Path
def f(pg):
    E=pg.evaluate
    E("""()=>{const S=__t.save;S.tut=1;S.L=24;S.cur=22;S.xp=9000;S.got=Object.values(__t.M.UNLOCK).slice(0,8);S.dly={d:0,n:1,c:1};__t.claimDaily(1);__t.keep();for(let i=0;i<40&&__t.RV.on;i++){if(__t.RV.cur?.skip&&document.querySelector('#rev').dataset.phase!=='summary')__t.RV.cur.skip();__t.nextRv()}__t.home('B');__t.size()}""")
    r=E("()=>{const t=document.querySelector('#tB'),b=document.querySelector('#go'),r=b.getBoundingClientRect();return {h:t.clientHeight,content:t.scrollHeight,oy:getComputedStyle(t).overflowY,go:r.top}}")
    assert r['content']>r['h'] and r['oy']=='auto',r
    E("()=>document.querySelector('#tB').scrollTop=document.querySelector('#tB').scrollHeight")
    pg.wait_for_timeout(220)
    v=E("""()=>{const t=document.querySelector('#tB'),r=t.getBoundingClientRect(),a=document.querySelector('#ldt summary').getBoundingClientRect();return {scroll:t.scrollTop,visible:a.top>=r.top-1&&a.bottom<=r.bottom+1,go:document.querySelector('#go').getBoundingClientRect().top}}""")
    assert v['scroll']>0 and v['visible'] and abs(v['go']-r['go'])<1,(r,v)
    print('PASS short landscape optional controls reachable and Start Battle fixed',r,v)
    Path('qa/v43').mkdir(parents=True,exist_ok=True)
    pg.screenshot(path='qa/v43/844x390_campaign_scrolled.png',timeout=60000)
run(f,w=844,h=390,d=1)
