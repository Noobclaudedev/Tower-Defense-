"""Fast UI regression on final build; no changes to persisted player saves."""
import sys
from pathlib import Path
from t import run
P=Path('qa/polish');P.mkdir(parents=True,exist_ok=True)
R=[]
def check(v,n):
    R.append(bool(v));print(('PASS ' if v else 'FAIL ')+n,flush=True)
def test(pg,w,h):
    E=pg.evaluate
    err=[];pg.on('pageerror',lambda e:err.append(str(e)))
    E("""()=>{const S=__t.save;S.L=24;S.cur=24;S.tut=1;S.got=Object.values(__t.M.UNLOCK).slice(0,8);__t.home('B');for(let i=0;i<25&&__t.RV.on;i++)__t.nextRv();document.getElementById('note').className=''}""")
    for t,b in [('C','tcd'),('P','tps'),('R','trw'),('S','tsh'),('B','tbt')]:
        valid=E("""([t,b])=>{for(let i=0;i<4;i++){document.getElementById('tbt').click();document.getElementById(b).click();document.getElementById(b).click()}
        const nav=document.querySelector('#sheet nav'),q=nav.querySelectorAll('[aria-current=page]'),r=nav.getBoundingClientRect(),p=document.getElementById('t'+t);return q.length===1&&q[0].id===(t==='P'||t==='S'?'more-nav':b)&&getComputedStyle(p).display!=='none'&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&getComputedStyle(q[0]).fontFamily.includes('system-ui')&&r.height>=44}""",[t,b])
        check(valid,f'{w}x{h} {t} rapid selection, nav fits, system font')
        pg.wait_for_timeout(250)
        if w==390 or (w==320 and t=='C'):
            E("()=>document.getElementById('note').className=''")
            pg.screenshot(path=str(P/f'{w}x{h}-menu-{t}.png'),timeout=15000)
    E("""()=>{for(let i=0;i<5;i++){document.getElementById('gear').click();document.getElementById('rs').click();document.getElementById('plv').click();document.getElementById('stx').click();__t.ask('Confirm',1,()=>{});document.getElementById('cfn').click()}}""")
    pg.wait_for_timeout(300)
    check(E("""()=>document.body.dataset.m==='home'&&document.getElementById('sts').hidden&&document.getElementById('cfm').hidden"""),f'{w}x{h} rapid modal close')
    # Real keyboard activation and no duplicate confirmation transaction.
    E("()=>{__t.ask('Test',1,()=>{window.__p=(window.__p||0)+1});}")
    pg.keyboard.press('Enter');pg.keyboard.press('Enter')
    pg.wait_for_timeout(220)
    check(E("()=>window.__p===1&&document.getElementById('cfm').hidden"),f'{w}x{h} rapid Enter confirms once')
    check(not err,f'{w}x{h} no exceptions')
for w,h in [(390,844),(320,568),(844,390)]:
    run(lambda pg:test(pg,w,h),w=w,h=h)
print(f'{sum(R)}/{len(R)} passed',flush=True)
sys.exit(0 if all(R) else 1)
