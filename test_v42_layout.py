"""V42 compact geometry smoke test on five simulated viewport sizes."""
from t import run
from pathlib import Path
SIZES=[(390,844),(320,568),(430,932),(360,640),(844,390)]
def f(pg):
    E=pg.evaluate;errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
    E("""()=>{const s=__t.save;s.tut=1;s.L=24;s.cur=22;s.xp=9000;s.coins=50000;s.gems=500;s.got=Object.values(__t.M.UNLOCK).slice(0,8);s.sh.grimm=50;s.dly={d:0,n:1,c:1};__t.keep();__t.claimDaily(1);__t.tab('B');for(let i=0;i<40&&__t.RV.on;i++){if(__t.RV.cur?.skip&&document.querySelector('#rev').dataset.phase!=='summary')__t.RV.cur.skip();__t.nextRv()}}""")
    P=Path('qa/v42/final');P.mkdir(parents=True,exist_ok=True)
    def rect(sel):return E("s=>document.querySelector(s).getBoundingClientRect().toJSON()",sel)
    def check(n,c):
        if not c:raise AssertionError(f'{w}x{h}: {n}')
        print(f'PASS {w}x{h} {n}',flush=True)
    def fit(sel,minheight=44):
        r=rect(sel);return r['height']>=minheight and r['width']>=44 and r['top']>=-1 and r['bottom']<=h+1 and r['left']>=-1 and r['right']<=w+1
    def click(sel):pg.locator(sel).click(force=True,timeout=30000)
    def shot(n):
        if w in (390,320,844):pg.screenshot(path=str(P/f'{w}x{h}_{n}.png'),timeout=45000)
    for w,h in SIZES:
        pg.set_viewport_size({'width':w,'height':h})
        E("()=>{__t.tab('B',1);__t.size();document.querySelector('#campaign-options').scrollTop=0;document.querySelector('#booster-details').open=false;document.querySelector('#ldt').open=false}")
        check('campaign CTA and level header visible',fit('#go') and rect('#ls')['top']>=rect('#sheet')['top'] and rect('#ln')['bottom']<rect('#go')['top'])
        check('campaign option row reachable',fit('#booster-details summary') and fit('#ldt summary'))
        before=rect('#go');click('#booster-details summary');check('expander stable',E("document.querySelector('#booster-details').open") and rect('#go')==before)
        click('#booster-details summary');E("document.querySelector('#campaign-options').scrollTop=0");shot('campaign')
        click('#tcd');check('upgrade, ready shortcut and nav visible',fit('#up') and fit('#next-ready') and fit('#collection-list'))
        E("()=>{document.getElementById('r-grimm').click();}");shot('deck')
        g=rect('#ros');click('#deck-preview');check('inspect visible and grid unchanged',fit('#inspect-close') and fit('#inspect-back') and g==rect('#ros'))
        E("()=>{window.__nr=1;for(let i=0;i<5;i++)__t.tick(.04);window.__nr=0;__t.tick(.04)}");shot('inspect')
        click('#inspect-back');check('close restores grid',g==rect('#ros') and E("document.querySelector('#inspect').hidden"))
        click('#collection-list');check('collection bottom tab selected',E("document.querySelector('#collection-list').getAttribute('aria-current')==='page'"));shot('collection')
        click('#more-nav');check('secondary actions available',fit('#tps') and fit('#tsh'))
        click('#tbt')
    check('no page errors',not errors)
run(f,w=390,h=844,d=1)
