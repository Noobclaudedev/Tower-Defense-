"""V42 simulated mobile navigation and reward checks. Run after npm run build."""
import sys, os
from pathlib import Path
from t import run
SIZES=[(390,844),(320,568),(430,932),(844,390)]
def check(n,ok):
    assert ok,n
    print('PASS',n,flush=True)
def f(pg,w,h):
    E=pg.evaluate
    pg.set_default_timeout(30000)
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    E("""()=>{const s=__t.save;s.tut=1;s.L=24;s.cur=22;s.xp=9000;s.coins=50000;s.gems=500;s.got=Object.values(__t.M.UNLOCK).slice(0,8);s.sh.grimm=50;s.dly={d:0,n:1,c:1};__t.keep();__t.claimDaily(1);__t.tab('B');}""")
    def close_reveals():
        E("""()=>{for(let i=0;i<40&&__t.RV.on;i++){if(__t.RV.cur?.skip&&document.querySelector('#rev').dataset.phase!=='summary')__t.RV.cur.skip();__t.nextRv()}}""")
    close_reveals()
    def visible(sel):
        return E("""s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();return e.offsetWidth&&r.width>=44&&r.height>=44&&r.top>=-1&&r.bottom<=innerHeight+1&&r.left>=-1&&r.right<=innerWidth+1}""",sel)
    def shot(name):
        if os.getenv('TD_NO_SHOTS'):return
        Path('qa/v42').mkdir(parents=True,exist_ok=True)
        pg.screenshot(path=f'qa/v42/{w}x{h}_{name}.png',timeout=30000)
    check('battle CTA visible',visible('#go'))
    check('campaign extras start collapsed',E("!document.querySelector('#ldt').open&&!document.querySelector('#booster-details').open"))
    rect=E("document.querySelector('#go').getBoundingClientRect().toJSON()")
    pg.click('#booster-details summary',force=True)
    check('booster opened by tap',E("document.querySelector('#booster-details').open"))
    check('booster expansion does not move CTA',E("document.querySelector('#go').getBoundingClientRect().toJSON()")==rect)
    pg.click('#booster-details summary',force=True);E("document.querySelector('#campaign-options').scrollTop=0");shot('campaign')
    pg.click('#tcd');pg.click('#r-grimm');shot('deck')
    check('upgrade and primary nav fit',all(visible(s) for s in ['#up','#tcd','#collection-list','#trw','#more-nav']))
    before=E('__t.save.lv.grimm||1');pg.click('#up');check('upgrade exactly one level',E('__t.save.lv.grimm')==before+1)
    grid=E("document.querySelector('#ros').getBoundingClientRect().toJSON()")
    pg.click('#deck-preview');check('inspection opened without reflow',E("!document.querySelector('#inspect').hidden&&document.querySelector('#home').inert&&document.querySelector('#ros').getBoundingClientRect().toJSON().height=="+str(grid['height'])))
    E("()=>{window.__nr=1;for(let i=0;i<10;i++)__t.tick(.04);window.__nr=0;__t.tick(.04)}")
    shot('inspect')
    pg.click('#inspect-back');check('inspection closes, restores exact grid geometry',E("document.querySelector('#inspect').hidden&&!document.querySelector('#home').inert&&document.querySelector('#ros').getBoundingClientRect().toJSON()")==grid)
    pg.click('#collection-list');check('collection is primary tab',E("document.querySelector('#collection-list').getAttribute('aria-current')==='page'&&document.querySelector('#tcd').getAttribute('aria-current')==='false'"))
    E("document.querySelector('#deck-scroll').scrollTop=300")
    scroll=E("document.querySelector('#deck-scroll').scrollTop");shot('collection')
    pg.click('#tbt');pg.click('#collection-list');check('collection scroll restored',abs(E("document.querySelector('#deck-scroll').scrollTop")-scroll)<2)
    pg.click('#more-nav');check('more shows unlocked secondary tabs',visible('#tps') and visible('#tsh'))
    pg.click('#tsh');check('shop retained',E("document.body.dataset.t==='S'"))
    pg.click('#trw');check('rewards directly accessible',E("document.body.dataset.t==='R'"))
    E("()=>{for(let i=0;i<12;i++){document.querySelector('#tcd').click();document.querySelector('#collection-list').click();document.querySelector('#tbt').click()}}")
    check('rapid primary nav stable',E("document.body.dataset.t==='B'"))
    if w==390:
        for j in range(10):
            tier=j%5+1
            E(f"__t.openChest({tier},'test')")
            E("()=>{for(let i=0;i<6;i++)__t.tick(.04)}")
            check(f'chest {j+1} opening visible',visible('#rev .tc') and E("document.querySelector('#chc').getBoundingClientRect().top>=0"))
            E("()=>{for(let i=0;i<__t.M.TAPS+1;i++)__t.nextRv();for(let i=0;i<15;i++)__t.tick(.04)}")
            if j in (0,2,4):shot(f'chest{tier}')
            E("()=>{__t.RV.cur.skip();__t.nextRv()}")
            close_reveals()
            check(f'chest {j+1} credited and reveal closed',E("!__t.RV.on&&!__t.save.inbox.length"))
    check('no page errors',not errors)
for w,h in ([(int(sys.argv[1]),int(sys.argv[2]))] if len(sys.argv)==3 else SIZES):
    print(w,h,flush=True);run(lambda pg:f(pg,w,h),w=w,h=h,d=1)
