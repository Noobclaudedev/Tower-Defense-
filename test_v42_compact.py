"""Check that short-screen campaign actions are fully inside their scroll region."""
from t import run
def f(pg):
    E=pg.evaluate
    E("""()=>{const s=__t.save;s.tut=1;s.L=24;s.cur=22;s.xp=9000;s.coins=50000;s.gems=500;s.got=Object.values(__t.M.UNLOCK).slice(0,8);s.dly={d:0,n:1,c:1};__t.claimDaily(1);__t.keep();for(let i=0;i<40&&__t.RV.on;i++){if(__t.RV.cur?.skip&&document.querySelector('#rev').dataset.phase!=='summary')__t.RV.cur.skip();__t.nextRv()}__t.tab('B',1);__t.size();document.querySelector('#campaign-options').scrollTop=0}""")
    pg.wait_for_timeout(200)
    r=E("""()=>Object.fromEntries(['#sheet','#tB','#campaign-options','#booster-details summary','#ldt summary','#go'].map(s=>[s,document.querySelector(s).getBoundingClientRect().toJSON()]))""")
    print(r,flush=True)
    pg.screenshot(path='qa/v42/final/320x568_campaign.png',timeout=40000)
    v=r['#campaign-options']
    assert all(r[s]['top']>=v['top']-1 and r[s]['bottom']<=v['bottom']+1 for s in ['#booster-details summary','#ldt summary'])
    print('PASS short campaign both optional controls fully visible',flush=True)
run(f,w=320,h=568,d=1)
