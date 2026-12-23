"""V41 phone regression: viewport, actual taps, reward UI, upgrade and separate gem action."""
import os,sys
from t import run
from pathlib import Path
SIZES=[(320,568),(390,844),(430,932),(844,390)]
def f(pg,w,h):
    E=pg.evaluate
    def check(n,v):
        assert v, f'{w}x{h}: {n}'
        print(f'PASS {w}x{h}: {n}',flush=True)
    def view(sel):
        return E("""s=>{const e=document.querySelector(s);if(!e||!e.offsetWidth)return false;const r=e.getBoundingClientRect();return r.x>=-1&&r.y>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.height>=44}""",sel)
    def shot(n):
        pg.screenshot(path=f'qa/v41/{w}x{h}_{n}.png')
    E("""()=>{const S=__t.save;S.tut=1;S.L=24;S.cur=22;S.xp=9000;S.gems=500;S.coins=50000;S.got=Object.values(__t.M.UNLOCK).slice(0,8);S.dly={d:0,n:1,c:0};S.inbox=[];S.sh.grimm=50;S.sh.shade=0;S.wild=0;__t.keep();while(__t.RV.on)__t.nextRv();__t.tab('B')}""")
    pg.wait_for_timeout(250)
    check('campaign action on-screen',view('#go'))
    check('map not covered by campaign panel',E("()=>{const a=document.querySelector('#map').getBoundingClientRect(),b=document.querySelector('#sheet').getBoundingClientRect();return a.bottom<=b.top+1||a.right<=b.left+1}"))
    shot('campaign')
    for tab in ['tcd','trw','tps','tsh','tbt']:
        if tab in ('tps','tsh'):pg.click('#more-nav')
        pg.locator('#'+tab).click(timeout=20000)
    E("()=>{for(let i=0;i<10;i++)for(const id of ['tcd','trw','tps','tsh','tbt'])document.getElementById(id).click()}")
    check('rapid switch returns to campaign',E("document.body.dataset.t")== 'B')
    pg.click('#trw');pg.wait_for_timeout(250);shot('rewards')
    check('claim all visible',view('#cla'))
    before=E('__t.save.coins');pg.click('#dlc')
    pg.wait_for_timeout(250)
    check('daily tap refreshes the UI, credits exactly once',E("__t.save.dly.c===1&&!document.querySelector('#dlc')&&__t.save.coins>="+str(before+100)))
    pg.click('#tcd');pg.wait_for_timeout(250);shot('deck')
    check('upgrade visible',view('#up'))
    check('next ready visible',view('#next-ready'))
    pg.click('#r-grimm');before=E('__t.save.lv.grimm||1');pg.click('#up')
    check('upgrade credits next level',E('__t.save.lv.grimm')==before+1)
    pg.click('#r-shade');check('cannot accidentally buy copies via upgrade',E("document.querySelector('#up').disabled&& !document.querySelector('#buy-copies').hidden"))
    before=E('__t.save.gems');pg.click('#buy-copies');pg.click('#cfn');check('cancel purchase leaves gems',E('__t.save.gems')==before)
    pg.click('#collection-list');check('collection visible',E("document.querySelector('.deck-collection').offsetWidth>0"))
    q=E("document.querySelector('#ben [data-swap]').dataset.swap")
    pg.click('#ben [data-swap]');pg.click('#ros button');check('two-tap swap',E(f"__t.save.deck.includes('{q}')"))
    pg.click('#cdd summary');pg.wait_for_timeout(100);check('details view isolates card info',E("document.querySelector('#cdd').open&&!document.querySelector('.deck-active').offsetWidth"));shot('details')
    pg.click('#cdd summary')
    pg.click('#tbt')
    E("()=>{__t.battle();for(let i=0;i<80;i++)__t.tick(.05);const G=__t.G;G.w[3].hp=G.w[4].hp=G.w[5].hp=0;G.over='win';__t.tick(.02)}")
    pg.wait_for_timeout(1200)
    E("()=>{for(let i=0;i<40&&__t.RV.on;i++){if(__t.RV.cur?.skip&&document.querySelector('#rev').dataset.phase!=='summary')__t.RV.cur.skip();__t.nextRv()}}")
    pg.wait_for_timeout(250)
    check('reward reveal closed',not E('__t.RV.on'));shot('result');print(E("()=>({mode:document.body.dataset.m,rv:__t.RV.on,boxes:['#end','#end .bx','#et','#ag','#hm'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [s,r.x,r.y,r.width,r.height]})})"),flush=True);check('result heading and all actions on-screen',view('#ag') and view('#hm') and E("document.querySelector('#et').getBoundingClientRect().top>=0"))
    shot('result')
    check('results have one scroll owner',E("getComputedStyle(document.querySelector('#end-scroll')).overflowY==='auto'"))
for w,h in ([(int(sys.argv[1]),int(sys.argv[2]))] if len(sys.argv)==3 else SIZES):
    run(lambda pg:f(pg,w,h),w=w,h=h,d=1)
