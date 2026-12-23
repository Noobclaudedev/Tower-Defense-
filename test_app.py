"""python3 test_app.py look|flow|stress|music   (one harness for everything on screen)"""
import sys
FAILS=[]
from t import run
from PIL import Image
OLD="{v:7,xp:700,gems:60,coins:900,L:10,cur:10,st:{1:3,2:2,3:3,4:2,5:3,6:3,7:2,8:1,9:2},skins:[0,1],skin:0,lv:{volt:3,kage:4,brunt:4},got:['brunt','balm','bramble'],deck:['grimm','shade','havoc','volt','kage','brunt','meteor','frost'],sh:{kage:9},dry:{},cy:3,slots:[],free:0,sc:1,qd:0,wins:9,fail:2}"
class T:
    def __init__(s,pg,tag=''):s.pg=pg;s.tag=tag;s.shots=[]
    def J(s,e):return s.pg.evaluate(e)
    def S(s,n):p=f'shot_{s.tag}{n}.png';s.pg.screenshot(path=p,timeout=120000);s.shots.append(p)
    def T(s,n=30):s.J(f"window.__nr=1;for(let i=0;i<{n};i++)__t.tick(.04);window.__nr=0;__t.tick(.001)")
    def load(s,sv):s.J("localStorage.setItem('ps-save',JSON.stringify(%s))"%sv if sv else "localStorage.clear()");s.pg.reload(wait_until='domcontentloaded');s.mode('home',90000);s.pg.wait_for_timeout(500)
    def mode(s,m,t=20000):s.pg.wait_for_function(f"document.body.dataset.m==='{m}'",timeout=t,polling=100)
    def fx(s,n=6):
        for _ in range(n):s.J("window.__nr=1;__t.tick(.03);window.__nr=0")
    def tap(s,q):
        if q in ('#tsh','#tps') and s.pg.locator('#more-menu').is_hidden():s.pg.click('#more-nav')
        if q.startswith('#bts ') and not s.J("document.querySelector('#booster-details').open"):s.pg.click('#booster-details summary')
        s.pg.click(q,force=True);s.pg.wait_for_timeout(60)
    def skip(s):
        for _ in range(25):
            if not s.J("__t.RV.on"):return
            s.pg.wait_for_timeout(460);s.pg.mouse.click(s.W//2,60)
def sheet(shots,out,w,h,c):
    A=Image.new('RGB',(w*c,h*(-(-len(shots)//c))))
    for i,p in enumerate(shots):A.paste(Image.open(p).resize((w,h)),(i%c*w,i//c*h))
    A.save(out)
def look(pg):
    t=T(pg,f'{W}_');t.W=W;t.load(OLD);t.fx();t.S('day');t.skip();t.S('map')
    t.tap('#tcd');t.tap('#r-kage');t.T(50);t.S('cards');t.tap('#fts [data-f=lava]');t.T(50);t.S('fit')
    t.tap('#trw');t.T();t.S('rewards');t.tap('#stb');t.J("__t.save.cnt={kage:52000,grimm:7000};__t.save.stat.use={kage:40};document.getElementById('plv').click()");t.pg.wait_for_timeout(200);t.S('stats');t.tap('#stx');t.tap('#tsh');t.T();t.S('shop')
    t.J("__t.openChest('gold')");t.pg.wait_for_timeout(700);t.fx(3);t.S('chest0')
    for i in range(4):t.pg.wait_for_timeout(700);t.pg.mouse.click(W//2,60);t.pg.wait_for_timeout(1250 if i==0 else 300);t.fx(5);(i in(1,2)) and t.S(f'chest{i}')
    for i in range(6):
        t.pg.wait_for_timeout(460);t.pg.mouse.click(W//2,60);t.pg.wait_for_timeout(250)
        if t.J("!!document.querySelector('#rev .its')"):t.fx(4);t.S('chest9');break
    t.skip();t.J("__t.reveal({type:'card',k:'gaff'})");t.pg.wait_for_timeout(900);t.fx(4);t.S('newcard');t.skip()
    t.J("__t.reveal({type:'lvl',l:7})");t.pg.wait_for_timeout(700);t.fx(4);t.S('level');t.skip()
    t.tap('#tbt');t.tap('#bts [data-b=ward]');t.tap('#bts [data-b=free]');t.tap('#go');t.pg.wait_for_timeout(950);t.S('vs');t.T(75);t.pg.wait_for_timeout(1900);t.S('battle')
    t.J("var G=__t.G;G.w[3].hp=G.w[5].hp=0;G.over='win';__t.tick(.02)");t.mode('end');t.pg.wait_for_timeout(1900);t.fx(6);t.S('win');t.pg.wait_for_timeout(900);t.skip()
    t.tap('#hb2');t.tap('#go');t.T(30);t.J("G=__t.G;G.w[5].hp=410;G.w[4].hp=0;G.tk={brunt:900,shade:300};G.leak=23;G.rv=1;G.w[2].hp=0;G.over='lose';__t.tick(.02)");t.mode('end');t.pg.wait_for_timeout(900);t.S('lose')
    over=t.J("[...document.querySelectorAll('button,h2,b')].filter(b=>b.offsetParent&&b.scrollWidth>b.clientWidth+3).map(b=>(b.id||b.className||b.tagName)+':'+b.textContent.slice(0,20)).join(' | ')");print('text overflow:',over or 'none')
    sheet(t.shots,f'look{W}.png',W,H,5)
def flow(pg):
    t=T(pg,'f_');t.W=390;ck=lambda n,v:(print('PASS' if v else 'FAIL',n),None if v else FAILS.append(n))
    t.load('');ck('new player: no popups, tutorial ready',not t.J("__t.RV.on"));t.tap('#go');t.T(40);ck('tutorial opens',t.J("__t.TUT.i")==0);t.S('tut1');t.tap('#tub');t.T(4);t.tap('#tub');t.T(4);ck('asks for Grimm',t.J("__t.G.hand[0][0]")=='grimm');t.S('tut2')
    t.tap('#h0');t.pg.mouse.click(100,400);t.T(4);ck('Grimm placed',t.J("__t.G.u.some(u=>u.k=='grimm')"));t.T(50);t.tap('#tub');t.T(4);t.tap('#h0');t.pg.mouse.click(100,420);t.T(70);ck('defend step',t.J("__t.TUT.i")==5);t.tap('#h1');t.pg.mouse.click(100,420);t.T(8);t.tap('#tub');t.T(4);ck('tutorial finished',t.J("__t.save.tut")==1 and t.J("__t.TUT.i")==-1)
    t.load(OLD);ck('daily reward shows',t.J("__t.RV.cur?.type")=='day');c=t.J("__t.save.coins");t.skip();ck('daily coins paid',t.J("__t.save.coins")==c+100);t.load("{...__t.save}");ck('not twice a day',not t.J("__t.RV.on"))
    ck('old save kept',t.J("__t.save.L==10&&__t.save.lv.brunt==4&&__t.save.got.length==3"))
    t.tap('#bts [data-b=full]');t.tap('#bts [data-b=free]');t.tap('#bts [data-b=hot]');ck('third booster refused',t.J("__t.BST.size")==2);n=t.J("__t.save.bst.full");t.tap('#go');t.T(60);ck('full start and free meteor',t.J("__t.G.en[0]")>=9.9 and t.J("__t.G.free")=='meteor' and t.J("__t.save.bst.full")==n-1)
    t.tap('#frb');t.pg.mouse.click(100,200);t.T(3);ck('free meteor cast, no energy spent',t.J("__t.G.free")=='' and t.J("__t.G.en[0]")>=9.9);ck('boss starts level',t.J("__t.G.en[1]")<8)
    c=t.J("__t.save.coins");t.J("G=__t.G;G.rv=1;G.w[4].hp=0;G.w[5].hp*=.4;G.w[2].hp=0;G.over='lose';__t.tick(.02)");t.mode('end');print('  loss at boss 10 pays',t.J("__t.save.coins")-c,'coins | fails',t.J("__t.save.fail"));t.pg.wait_for_timeout(2800);t.fx();ck('third loss gives a chest',t.J("__t.RV.cur?.type")=='chest');t.skip()
    t.J("__t.home('C')");t.tap('#r-kage');t.J("document.getElementById('cdd').open=true");t.tap('#fts [data-f=frost]');t.T(5);t.tap('#fbuy');t.tap('#cfy');ck('outfit bought and worn',t.J("__t.save.fit.kage")=='frost');t.tap('#cdd summary');t.tap('#dks [data-d="1"]');t.tap('#collection-list');t.tap('#r-balm');t.tap('#us');t.tap('#r-volt');t.tap('#dks [data-d="0"]');ck('decks saved',t.J("__t.save.deck.includes('volt')&&__t.save.decks[1].includes('balm')"))
    t.J("__t.save.coins=5000;__t.save.gems=90;__t.save.bst.hot=1");t.tap('#tsh');t.tap('#tws [data-t=gold]');t.tap('#cfy');t.tap('#bsh [data-b=hot]');t.tap('#cfy');ck('shop purchases',t.J("__t.save.tow=='gold'&&__t.save.bst.hot>=2"));t.T(5);t.tap('#tbt');t.tap('#go');t.T(60);t.S('gold');ck('battle runs after purchases',t.J("document.body.dataset.m")=='play')
    sheet(t.shots,'flow.png',390,780,3)
def stress(pg):
    print(pg.evaluate("""()=>{window.__nr=1;const M=__t.M,S=__t.save;S.tut=1;S.L=40;S.got=Object.values(M.UNLOCK);S.fit={kage:'lava',grimm:'void'};const out=[],ts=[];for(const L of [6,12,20,30,40]){S.cur=L;S.deck=L%4?[...S.got]:['grimm','shade','volt','kage','balm','mortar','gaff','frost'];__t.battle();const G=__t.G;G.bot=[true,true];let n=0;while(!G.over&&n++<2800){const t=performance.now();__t.tick(.04);ts.push(performance.now()-t)}out.push(L+' '+G.pl+' '+(G.over||'running'));__t.home('B')}ts.sort((a,b)=>a-b);return out.join(', ')+' | frame work ms median '+ts[ts.length>>1].toFixed(2)+' 99% '+ts[ts.length*.99|0].toFixed(2)+' worst '+ts.at(-1).toFixed(1)}"""))
def music(pg):
    pg.mouse.click(200,300);pg.wait_for_timeout(500);print(pg.evaluate("""async()=>{const c=__t.snd(),o=[c?.state];for(let w=0;w<8;w++){const d={len:[30.47621875,30.96775,31.4754375,29.53846875,32.0,30.0,30.47621875,29.0909375][w]},b=await c.decodeAudioData(await(await fetch('music-'+w+'.mp3')).arrayBuffer());const a=b.getChannelData(0),r=b.sampleRate,S=Math.round(.3*r),E=Math.round((.3+d.len)*r);let e=0;for(let i=0;i<400;i++)e=Math.max(e,Math.abs(a[S+i]-a[E+i]));o.push(w+': '+b.duration.toFixed(1)+'s needs '+(d.len+.3).toFixed(1)+' loop seam '+e.toFixed(3))}return o.join('\\n')}"""))
def art(pg):
    pg.evaluate("()=>{const z=document.createElement('div');z.style='position:fixed;inset:0;background:#223;z-index:99;display:grid;grid-template-columns:repeat(8,1fr);gap:4px';document.body.append(z);for(const k of __t.KEYS)z.innerHTML+='<img style=\"width:100%\" src=\"'+__t.K[k].img+'\">'}");pg.wait_for_timeout(400);pg.screenshot(path='art.png')
def moves(pg):
    t=T(pg,'m_');t.W=390;t.load(OLD);t.skip();t.J("__t.save.L=12;__t.save.cur=8;__t.home('B')");t.tap('#go');t.J("window.__nr=1;for(let i=0;i<70;i++)__t.tick(.04)");pg.wait_for_timeout(2200)
    t.J("window.G=__t.G;G.bot=[false,false];G.plan=null;window.PL=(s,k,x,y)=>{const H=JSON.stringify([G.hand,G.dq]);G.en[s]=10;G.hand[s][0]=k;const r=__t.play(G,s,0,x,y);[G.hand,G.dq]=JSON.parse(H);return r};0")
    step=lambda n,dt=.0333:t.J(f"window.__nr=1;for(let i=0;i<{n};i++)__t.tick({dt});window.__nr=0;__t.tick(.001)")
    t.J("PL(0,'brunt',90,330);PL(0,'shade',180,330)")
    for i in range(3):step(3);t.S(f'a{i}')
    t.J("G.u.length=0;PL(1,'gaff',90,175);PL(0,'shade',90,296);G.u.forEach(u=>u.in=0)");n=0
    while not t.J("G.u.some(u=>u.pull)") and n<200:step(1);n+=1
    for i,k in enumerate((4,4,5,9)):step(k);t.S(f'h{i}')
    t.J("G.u.length=0;G.w[3].hp=1;PL(0,'kage',90,296);G.u[0].in=0;G.u[0].y=150;G.u[0].x=90");n=0
    while t.J("G.w[3].hp>0") and n<200:step(1);n+=1
    for i in range(3):step(5);pg.wait_for_timeout(120);t.S(f't{i}')
    sheet(t.shots,'moves.png',390,780,5)
def fits(pg):
    t=T(pg,'x_');t.W=390;t.load(OLD);t.skip();t.tap('#tcd');sh=[]
    for k in('kage','grimm'):
        for f in('','gild','frost','lava','void'):
            t.tap('#r-'+k);t.J("document.getElementById('cdd').open=true");t.tap(f'#fts [data-f="{f}"]');t.T(70);p=f'shot_x{k}{f}.png';pg.screenshot(path=p,clip={'x':70,'y':50,'width':250,'height':190});sh.append(p)
    sheet(sh,'fits.png',250,190,5)
W,H=390,780
w=sys.argv[1]
if w=='look':
    W,H=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (390,780);run(look,w=W,h=H,d=1)
else:run({'flow':flow,'stress':stress,'music':music,'art':art,'fits':fits,'moves':moves}[w],**({'w':1240,'h':380} if w=='art' else {}),d=1)

if FAILS:print(len(FAILS),'failed');sys.exit(1)
