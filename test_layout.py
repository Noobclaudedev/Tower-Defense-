# python3 test_layout.py : screenshots and overflow checks on several phone sizes (v34)
import sys,json;sys.path.insert(0,'/home/claude/g');from t import run
SIZES=[(320,568),(360,640),(390,844),(430,932),(844,390)]
CHECK="""(sels)=>{const out=[],W=innerWidth,H=innerHeight;for(const sel of sels){for(const e of document.querySelectorAll(sel)){if(e.closest('[hidden]')||!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;const sc=(()=>{for(let p=e.parentElement;p;p=p.parentElement){const o=getComputedStyle(p).overflowY;if((o==='auto'||o==='scroll')&&p.scrollHeight>p.clientHeight+2)return p}return null})();if(r.right>W+1||r.left<-1||(r.bottom>H+1&&!sc))out.push(sel+(e.id?'#'+e.id:'')+' '+[r.left,r.top,r.right,r.bottom].map(Math.round).join(','))}}return out}"""
probs={}
def f(pg,w,h):
    E=lambda js,*a:pg.evaluate(js,*a)
    E("()=>{const S=__t.save;S.tut=1;S.L=24;S.cur=22;S.xp=9000;S.gems=60;S.coins=5000;for(let i=1;i<24;i++)S.st[i]=2;S.bst={full:3,hot:2,ward:1,free:2};S.dly={d:0,n:1,c:1};S.got=Object.values(__t.M.UNLOCK).slice(0,8);__t.keep();__t.claimDaily(1);__t.tab('B');0}")
    pg.wait_for_timeout(800)
    for _ in range(6):
        if 'on' not in E("()=>document.querySelector('#rev').className").split():break
        pg.click('#rev');pg.wait_for_timeout(200)
    tag=f'{w}x{h}'
    def shot(n,sels):
        pg.wait_for_timeout(700);pg.screenshot(path=f'/tmp/v34/{tag}_{n}.jpg',type='jpeg',quality=80)
        p=pg.evaluate(CHECK,sels)
        if p:probs[f'{tag} {n}']=p
    shot('campaign',['#go','#sheet nav button','#bts button','#cmp','#upg','#pnx'])
    E("()=>{__t.tab('S');0}");shot('shop',['#shp button','#bsh button','#tws button','#sheet nav button'])
    pg.click('#shp button >> nth=0');shot('confirm',['#cfy','#cfn','#cfm .bx']);pg.click('#cfn')
    E("()=>{__t.tab('B');__t.battle();0}");pg.wait_for_timeout(3500)
    E("()=>{window.__nr=1;for(let i=0;i<200;i++)__t.tick(.05);window.__nr=0;for(let i=0;i<6;i++)__t.tick(1/30);0}")
    shot('battle',['#hand .cd','#deploy-left','#deploy-right','#deploy-cancel','#tray','#frb','#hab','.sd'])
    E("()=>{__t.openChest(3,'t');0}");shot('drop',['#rev .cb','#skp','#rev h2'])
for w,h in SIZES:
    run(lambda pg:f(pg,w,h),w=w,h=h)
print(json.dumps(probs,indent=1) if probs else 'no element outside the screen at any size')
