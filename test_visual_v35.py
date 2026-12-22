"""Browser acceptance checks on the real V35 renderer and actual chest reveal.
Fixture reward contents are intentionally deterministic; no production saves touched."""
import os,sys,json,base64
from t import run
from pathlib import Path
OUT=Path(os.environ.get('TD_QA_DIR','../qa-v35/screens'));OUT.mkdir(parents=True,exist_ok=True)
def ck(v,n):
    print(('PASS ' if v else 'FAIL ')+n,flush=True)
    if not v: failures.append(n)
failures=[]
def shot(pg,path):
    cdp=pg.context.new_cdp_session(pg)
    png=cdp.send('Page.captureScreenshot',{'format':'png','captureBeyondViewport':False,'fromSurface':True})
    Path(path).write_bytes(base64.b64decode(png['data']))
fixture="""()=>{const S=__t.save;S.tut=1;S.L=55;S.cur=53;S.gems=100;S.xp=5000;S.got=Object.values(__t.M.UNLOCK);S.dly={d:__t.M.day(),n:1,c:1};__t.keep();
 const id=__t.grant(5,'preview QA');const e=S.inbox.find(x=>x.id===id);e.o={coins:1606,gems:4,wild:29,shd:4,xp:90,cards:{grimm:14,kage:26,havoc:22,volt:20,bone:13,aegis:21},bst:'full',bst2:'hot'};__t.keep();__t.reveal({type:'chest',id});return id}"""
def go(pg,w,h):
    E=lambda x,*a:pg.evaluate(x,*a)
    tag=f'{w}x{h}'
    if w==390 and not os.getenv('TD_SKIP_COSMETICS'):
        # Each portrait decoded from the actual in-game asset, not a mockup.
        dims=E("""async()=>Object.fromEntries(await Promise.all(['grimm','kage','havoc','volt','bone','aegis'].map(async k=>{let i=new Image;i.src=__t.K[k].img;await i.decode();return [k,[i.naturalWidth,i.naturalHeight]]})))""")
        ck(all(v==[512,512] for v in dims.values()),'six portraits decode 512px in the live card model')
        # Check all five existing skins on each new portrait fighter, then restore original.
        skins=E("""async()=>{const out=[];for(const k of ['grimm','kage','havoc','volt','bone','aegis']){const original=__t.K[k].img;const images=[];for(const f of ['gild','frost','lava','void','champ']){__t.save.fit[k]=f;__t.paintArt(k);const im=new Image;im.src=__t.K[k].img;await im.decode();images.push(__t.K[k].img);out.push([k,f,im.naturalWidth,im.naturalHeight,__t.K[k].img!==original,k==='grimm'?__t.K[k].img:''])}delete __t.save.fit[k];__t.paintArt(k);out.push([k,'restored',0,0,__t.K[k].img===original&&new Set(images).size===5])}__t.size();return out}""")
        ck(all(r[4] and (r[1]=='restored' or r[2:4]==[512,512]) for r in skins),'30 illustrated outfit portraits decode 512px, differ by outfit and restore base art')
        for item in skins:
            if len(item)>5 and item[5]:
                (OUT/f'grimm-{item[1]}.webp').write_bytes(base64.b64decode(item[5].split(',')[1]))
        (OUT/'cosmetic-check.json').write_text(json.dumps([r[:5] for r in skins],indent=2))
    id=E(fixture)
    pg.wait_for_timeout(700)
    ck(E("()=>{const a=document.querySelector('#skp').getBoundingClientRect(),b=document.querySelector('#rev h2').getBoundingClientRect();return a.bottom<=b.top||a.right<=b.left||a.left>=b.right||a.top>=b.bottom}"),tag+' Skip does not overlap the chest title')
    # Frame harness normally pauses rAF; step once so live 3D chest is rendered and captured.
    E("()=>{for(let i=0;i<6;i++)__t.tick(1/30)}")
    shot(pg,OUT/f'{tag}-opening.png')
    if w==390:
        # Advance through the real taps; render opened sprite before summary.
        E("()=>{for(let i=0;i<4;i++)__t.RV.cur.step()}")
        E("()=>__t.RV.cur.step()")
        E("()=>{for(let i=0;i<28;i++)__t.tick(1/30)}")
        pg.wait_for_timeout(500)
        shot(pg,OUT/'390x844-opened.png')
        # A new, protected pending item is needed for the storage-failure check.
        E("()=>{while(__t.RV.cur?.step?.()&&!document.querySelector('#rev .its')){};__t.nextRv();while(__t.RV.on)__t.nextRv()}")
        id=E(fixture);pg.wait_for_timeout(550)
    # Storage failure during the actual opening must not claim or remove anything.
    if w==390:
        ck(E("""()=>{const before=__t.save.coins;window.oldSet=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};document.getElementById('skp').click();Storage.prototype.setItem=window.oldSet;return __t.save.coins===before&&__t.save.inbox.length===1&&document.querySelector('#rev').dataset.saveBlocked==='1'}"""),'opening during a failed write leaves the reward pending')
    pg.locator('#skp').click(timeout=15000)
    pg.wait_for_timeout(1800)
    data=E("""()=>{const rev=document.querySelector('#rev'),tiles=[...rev.querySelectorAll('.it')],r=rev.querySelector('.rin').getBoundingClientRect(),tc=rev.querySelector('.tc').getBoundingClientRect();return {count:tiles.length,labels:tiles.map(t=>t.innerText),booster:[...rev.querySelectorAll('.bt2 .ar')].map(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height,getComputedStyle(e).backgroundImage.slice(0,32)]),overlap:tiles.some((t,i)=>tiles.slice(i+1).some(u=>{let a=t.getBoundingClientRect(),b=u.getBoundingClientRect();return Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1})),bad:tiles.filter(t=>{let r=t.getBoundingClientRect();return r.left<0||r.right>innerWidth+1}).length,cta:tc.bottom<=innerHeight+1,visible:rev.classList.contains('summary'),scroll:rev.querySelector('.rin').scrollHeight>rev.querySelector('.rin').clientHeight+2}}""")
    ck(data['count']==12 and data['visible'] and not data['bad'] and not data['overlap'] and data['cta'],tag+' summary shows 12 correctly laid-out tiles and Continue')
    ck(len(data['booster'])==2 and all(x[0]>10 and x[1]>10 and 'data:image/webp' in x[2] for x in data['booster']),tag+' both booster images have dimensions and embedded art')
    (OUT/f'{tag}-layout.json').write_text(json.dumps(data,indent=2))
    shot(pg,OUT/f'{tag}-summary.png')
    ck(E("(id)=>!__t.save.inbox.some(x=>x.id===id)",id),tag+' fixture reward credited once rather than left pending')
sizes=[(390,844),(320,568),(430,932),(844,390)]
if os.getenv('TD_PHONE_ONLY'):sizes=[(390,844)]
if os.getenv('TD_TEST_SIZE'):sizes=[tuple(map(int,os.environ['TD_TEST_SIZE'].split('x')))]
for w,h in sizes:
    run(lambda pg:go(pg,w,h),w=w,h=h,d=2)
print('all passed' if not failures else str(len(failures))+' failed',flush=True)
sys.exit(bool(failures))
