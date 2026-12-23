"""V42 regression: outfit browsing does not trap the purchase under the 3D modal."""
from t import run
def f(pg):
    E=pg.evaluate
    E("""()=>{const s=__t.save;s.tut=1;s.L=24;s.cur=24;s.xp=9000;s.gems=500;s.coins=50000;s.got=Object.values(__t.M.UNLOCK).slice(0,8);s.dly={d:0,n:1,c:1};__t.claimDaily(1);__t.keep();for(let i=0;i<40&&__t.RV.on;i++){if(__t.RV.cur?.skip&&document.querySelector('#rev').dataset.phase!=='summary')__t.RV.cur.skip();__t.nextRv()}__t.tab('C')}""")
    def click(s):pg.locator(s).click(force=True,timeout=30000)
    click('#r-kage');click('#cdd summary');click('#fts [data-f=frost]')
    assert E("document.querySelector('#inspect').hidden&&!!document.querySelector('#fbuy')")
    print('PASS outfit selection leaves Buy accessible',flush=True)
    click('#deck-preview');assert E("!document.querySelector('#inspect').hidden")
    click('#inspect-back');assert E("!!document.querySelector('#fbuy')")
    print('PASS preview returns to same outfit purchase',flush=True)
    before=E('__t.save.gems');click('#fbuy');click('#cfn');assert E('__t.save.gems')==before
    click('#fbuy');click('#cfy');assert E("__t.save.fit.kage==='frost'&&__t.save.gems<"+str(before))
    print('PASS cancel is free; confirmation equips outfit',flush=True)
    click('#cdd summary');click('#collection-list')
    incoming=E("document.querySelector('#ben [data-swap]').dataset.swap")
    # The quick action can be below the fold; locator scrolls it into view first.
    click('#ben [data-swap="'+incoming+'"]');click('#r-grimm')
    assert E("k=>__t.save.deck.includes(k)",incoming)
    print('PASS quick swap uses two taps',flush=True)
    pg.set_viewport_size({'width':320,'height':568})
    E("()=>{__t.save.cur=22;__t.tab('B',1);__t.size();document.querySelector('#campaign-options').scrollTop=0}")
    pg.wait_for_timeout(250)
    assert E("""()=>{const v=document.querySelector('#campaign-options').getBoundingClientRect();return ['#booster-details summary','#ldt summary'].every(s=>{const r=document.querySelector(s).getBoundingClientRect();return r.top>=v.top-1&&r.bottom<=v.bottom+1})}""")
    print('PASS short campaign both optional controls fully visible',flush=True)
    pg.screenshot(path='qa/v42/final/320x568_campaign.png',timeout=40000)
run(f,w=390,h=844,d=1)
