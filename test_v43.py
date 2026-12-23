"""Simulated phone: mandatory Surge and real pointer drag through the existing deployment path."""
from t import run
from pathlib import Path
def f(pg):
    E=pg.evaluate
    checks=[]
    def ck(name,v):
        assert v,name
        checks.append(name);print('PASS',name,flush=True)
    E("""()=>{const s=__t.save;s.tut=1;s.L=60;s.cur=2;s.dly={d:0,n:1,c:1};__t.claimDaily(1);__t.keep();for(let i=0;i<40&&__t.RV.on;i++){if(__t.RV.cur?.skip&&document.querySelector('#rev').dataset.phase!=='summary')__t.RV.cur.skip();__t.nextRv()}__t.home('B');__t.size()}""")
    ck('No pace selector on Campaign',pg.locator('#pace-cycle').count()==0)
    E("()=>{__t.save.cur=50;__t.paintHome();__t.battle()}")
    ck('Level 50 starts on Surge',E("__t.G.pace==='surge'&&__t.G.t===126"))
    E("()=>{__t.home('B');__t.save.cur=2;__t.paintHome()}")
    Path('qa/v44/regression').mkdir(parents=True,exist_ok=True)
    pg.screenshot(path='qa/v44/regression/390x844_campaign.png',timeout=60000)
    pg.click('#go')
    E("()=>{window.__nr=1;for(let i=0;i<90;i++)__t.tick(.04);window.__nr=0;__t.tick(.001);const g=__t.G;g.bot=[false,false];g.en[0]=10;const h=g.hand[0],i=h.indexOf('grimm');if(i>=0)[h[0],h[i]]=[h[i],h[0]];else h[0]='grimm';__t.tick(.01)}")
    pg.wait_for_timeout(2100)
    ck('Surge engine active',E("__t.G.pace==='surge'&&__t.G.t<=126&&__t.G.rate[0]<2.8"))
    ck('intro cleared',E("__t.st().intro<=0"))
    q=E("""()=>{const tr=document.querySelector('#tray').getBoundingClientRect();for(let y=Math.floor(tr.top)-25;y>160;y-=10)for(let x=70;x<320;x+=30){const q=__t.at({clientX:x,clientY:y});if(q&&q.x>50&&q.x<310&&q.y>310&&q.y<420)return {x,y}}}""")
    assert q,'valid visible target not found'
    a=pg.locator('#h0').bounding_box();x=a['x']+a['width']/2;y=a['y']+a['height']/2
    pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(q['x'],q['y'],steps=10)
    ck('drag ghost visible and valid',not pg.locator('#drag-card').is_hidden() and pg.locator('#drag-card').get_attribute('data-state')=='ok')
    pg.screenshot(path='qa/v44/regression/390x844_drag.png',timeout=60000)
    pg.mouse.up()
    ck('one actual deployed Grimm and exact cost',E("__t.G.u.filter(u=>u.k==='grimm'&&u.s===0).length===1 && __t.G.en[0]===10-__t.K.grimm.c"))
    ck('ghost cleared on release',pg.locator('#drag-card').is_hidden())
    E("()=>{window.__nr=1;for(let i=0;i<15;i++)__t.tick(.04);window.__nr=0;__t.tick(.001)}")
    pg.screenshot(path='qa/v44/regression/390x844_battle.png',timeout=60000)
    print(len(checks),'checks passed',flush=True)
run(f,w=390,h=844,d=1)
