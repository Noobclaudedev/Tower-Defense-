"""Menu/chest regression on the built game: touch-sized Chromium viewports.
Debug ticks deliberately exercise canvas rendering, while DOM clicks use the real handlers.
"""
import os,sys
from pathlib import Path
from t import run
out=Path(os.environ.get('POLISH_SHOTS','qa/polish'));out.mkdir(parents=True,exist_ok=True)
results=[]
def ok(c,m):
    results.append(bool(c));print(('PASS ' if c else 'FAIL ')+m,flush=True)
def suite(pg,w,h,opens):
    E=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    E("""()=>{const S=__t.save,M=__t.M;S.tut=1;S.L=24;S.cur=24;S.coins=50000;S.gems=500;S.got=Object.values(M.UNLOCK).slice(0,8);S.dly={d:0,n:1,c:1};S.inbox=[];__t.keep();try{__t.claimDaily(1)}catch(e){}for(let i=0;i<30&&__t.RV.on;i++)__t.nextRv();__t.home('B')}""")
    dims=f'{w}x{h}'
    if opens>1:
        for t,b in [('C','tcd'),('P','tps'),('R','trw'),('S','tsh'),('B','tbt')]:
            # Same button and competing tab presses with no transition wait.
            valid=E("""([t,b])=>{for(let i=0;i<3;i++){document.getElementById('tbt').click();document.getElementById(b).click();document.getElementById(b).click()}
            return document.body.dataset.t===t&&document.getElementById(b).getAttribute('aria-current')==='page'&&[...document.querySelectorAll('#sheet>div[id^=t]')].filter(e=>e.getBoundingClientRect().width&&getComputedStyle(e).display!=='none').length===1}""",[t,b])
            ok(valid,f'{dims} {t}: rapid tab presses select exactly one panel')
            pg.wait_for_timeout(250)
            if w==390:pg.screenshot(path=str(out/f'{dims}-menu-{t}.png'),animations='disabled',timeout=15000)
        for _ in range(4):
            E("""()=>{document.getElementById('gear').click();document.getElementById('rs').click();document.getElementById('plv').click();document.getElementById('stx').click();__t.ask('Test',1,()=>{});document.getElementById('cfn').click()}""")
        pg.wait_for_timeout(250)
        ok(E("""()=>document.body.dataset.m==='home'&&document.getElementById('sts').hidden&&document.getElementById('cfm').hidden"""),f'{dims} settings, stats and purchase dialog rapidly close')
    for j in range(opens):
        t=j%5+1 if opens>=5 else 5
        data=E("""(tier)=>{const T=__t;for(let i=0;i<30&&T.RV.on;i++)T.nextRv();T.openChest(tier,'polish-test');const it=T.save.inbox.find(x=>x.id===T.RV.cur.id);it.seq=Array(T.M.TAPS).fill(tier);
        for(let i=0;i<T.M.TAPS;i++){T.RV.t=0;document.getElementById('rev').click();for(let k=0;k<4;k++)T.tick(.04)}
        for(let k=0;k<12;k++)T.tick(.04);T.RV.t=0;document.getElementById('rev').click();
        const c=document.querySelector('#chc'),ctx=c.getContext('2d'),frames=[];
        for(let i=0;i<16;i++){T.tick(.04);const d=ctx.getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>24){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}frames.push([x0,y0,x1,y1])}
        const r=c.getBoundingClientRect(),btn=document.querySelector('#rev .tc').getBoundingClientRect();return {frames,box:[r.left,r.top,r.right,r.bottom],button:[btn.top,btn.bottom],w:c.width,h:c.height,open:T.DR.open,tier:T.DR.s} }""",t)
        f=data['frames']; margin=min(min(a,b,data['w']-1-c,data['h']-1-d) for a,b,c,d in f)
        # Transparent canvas border proves the open silhouette did not hit a raster edge.
        base=max(q[3] for q in f)-min(q[3] for q in f)
        x,y,r,b=data['box'];btnTop,btnBottom=data['button']
        ok(data['open']>=1 and margin>=2 and base<=5 and x>=-1 and y>=-1 and r<=w+1 and b<=h+1 and b<=btnTop+1 and btnBottom<=h+1,
           f'{dims} chest {j+1} tier {t}: open, canvas margin {margin}px, base drift {base}px, stage {list(map(round,data["box"]))}, button bottom {round(btnBottom)}, peak bounds {f[-1]}')
        if j==0 or (opens>=5 and t==5):pg.screenshot(path=str(out/f'{dims}-chest-{t}.png'),animations='disabled',timeout=15000)
        E("""()=>{for(let i=0;i<30&&__t.RV.on;i++)__t.nextRv()}""")
    ok(not errs,f'{dims} no page exceptions '+str(errs[:1]))
sizes=[(390,844,10),(320,568,1),(430,932,1),(844,390,1),(1280,800,1)]
if os.environ.get('POLISH_SIZES'):
    sizes=[tuple(map(int,s.split('x'))) for s in os.environ['POLISH_SIZES'].split(',')]
for w,h,n in sizes:
    run(lambda pg:suite(pg,w,h,n),w=w,h=h,d=2,mob=w<1000)
print(f'{sum(results)}/{len(results)} passed',flush=True)
sys.exit(0 if all(results) else 1)
