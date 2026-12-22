# python3 test_v38.py : V37 red-team fixes RT37-01..03 stay fixed (v38)
import sys,json;sys.path.insert(0,'/home/claude/g');from t import run
R=[]
def ok(c,n):R.append(c);print(('PASS ' if c else 'FAIL ')+n)
BREAK="()=>{window.__set=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};0}"
FIX="()=>{if(window.__set)Storage.prototype.setItem=window.__set;window.__set=null;0}"
COUNT="()=>{window.__w=0;const o=Storage.prototype.setItem;if(!window.__wrapped){window.__wrapped=1;Storage.prototype.setItem=function(k,v){if(String(k).startsWith('ps-save'))window.__w++;return o.call(this,k,v)}}0}"
def f(pg):
    E=lambda js,*a:pg.evaluate(js,*a)
    def reload():
        pg.reload(wait_until='domcontentloaded');pg.wait_for_function("window.__t&&document.body.dataset.m==='home'",timeout=90000,polling=300);pg.wait_for_timeout(800)
        E("()=>{window.__wrapped=0;0}")
    def clear():
        for _ in range(10):
            if 'on' not in E("()=>document.querySelector('#rev').className").split():break
            pg.click('#rev');pg.wait_for_timeout(200)
    D=lambda:json.loads(E("()=>localStorage.getItem('ps-save')"))
    E("()=>{const S=__t.save,M=__t.M;S.tut=1;S.L=24;S.cur=22;S.coins=5000;S.gems=50;S.got=Object.values(M.UNLOCK).slice(0,8);S.bst={full:2,hot:1,ward:0,free:0};S.dly={d:0,n:1,c:1};S.fail=0;S.inbox=[];__t.keep();__t.claimDaily(1);0}");clear()
    # RT37-01: looking at cards writes nothing
    E("()=>{__t.tab('C');0}");pg.wait_for_timeout(1200);clear();E(COUNT)
    E("()=>{const cs=[...document.querySelectorAll('#ros button[data-k], #ben button[data-k]')];for(let i=0;i<30;i++)cs[i%cs.length].click();0}");pg.wait_for_timeout(400)
    t3=E("()=>{const b=[...document.querySelectorAll('button')].find(b=>/3D view/i.test(b.textContent));if(b){b.click();b.click()}return !!b}")
    pg.wait_for_timeout(400);w=E("()=>window.__w");ok(w==0,f'30 card taps and opening/closing the 3D view: {w} saves (Version 37: one per tap)')
    E("()=>{window.__w=0;const S=__t.save;S.pcar=[{coins:50}];__t.passCarry();0}");pg.wait_for_timeout(200)
    ok(E("()=>window.__w")>=1 and D().get('pcar')==[] ,'a real season carry-over still saves')
    # RT37-02: a sideways swipe on the Deck cards does not change tab
    def swipe(sel,dx,dy=0,primary=True):
        E(f"""()=>{{const el=document.querySelector('{sel}');const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
          const ev=(t,X,Y)=>el.dispatchEvent(new PointerEvent(t,{{bubbles:true,clientX:X,clientY:Y,pointerId:7,isPrimary:{str(primary).lower()},pointerType:'touch'}}));ev('pointerdown',x,y);ev('pointermove',x+{dx}/2,y+{dy}/2);ev('pointerup',x+{dx},y+{dy});0}}""")
        pg.wait_for_timeout(250);return E("()=>document.body.dataset.t")
    t1=[swipe('#ben button',-130),swipe('#ben button',130),swipe('#ros button',-130,30),swipe('#tC',-150)]
    ok(all(x=='C' for x in t1),'swipes on the Deck cards, deck and panel stay on Deck '+str(t1))
    E("()=>{__t.tab('P');0}");pg.wait_for_timeout(600);t2=swipe('#tP',-150)
    ok(t2=='R','a swipe on the Season panel still moves to the next tab (kept where it is safe)')
    E("()=>{__t.tab('P');0}");pg.wait_for_timeout(500);t3b=swipe('#tP',-150,0,False)
    ok(t3b=='P','a second-finger swipe never changes tab')
    # RT37-03: a refused save at battle start uses no booster and does not start the battle
    E("()=>{__t.tab('B');__t.BST.clear();__t.BST.add('full');0}");pg.wait_for_timeout(400)
    E(BREAK);E("()=>{__t.battle();0}");pg.wait_for_timeout(600);m=E("()=>document.body.dataset.m");b=E("()=>__t.save.bst.full");E(FIX)
    ok(m=='home' and b==2 and D()['bst']['full']==2,f'storage refused at battle start: no booster used, no battle (mode {m}, boosters {b})')
    # starting a battle saves the booster use and an in-progress marker; two fast starts use one booster
    E("()=>{__t.BST.clear();__t.BST.add('full');__t.battle();__t.battle();0}");pg.wait_for_timeout(1500)
    d=D();ok(d['bst']['full']==1 and d.get('am') and d['am']['b']==['full'],'battle start: one booster used and the match marked in progress, in one save; a double start uses one')
    # the app is closed mid-battle: boosters come back once
    reload();pg.wait_for_timeout(1500);d=D()
    ok(d['bst']['full']==2 and 'am' not in d and 'interrupted' in E("()=>document.body.innerText"),'app closed mid-battle: booster given back, player told')
    reload();ok(D()['bst']['full']==2,'restarting again does not give it back twice')
    # a finished match clears the marker; a lost third frontier match saves the comeback drop with the result
    E("()=>{const S=__t.save;S.fail=2;S.cur=S.L;__t.keep();__t.BST.clear();__t.battle();0}");pg.wait_for_timeout(1500)
    E("()=>{const G=__t.G;G.over='lose';for(const w of G.w)if(!w.s)w.hp=0;window.__nr=1;for(let i=0;i<120;i++)__t.tick(.05);window.__nr=0;0}");pg.wait_for_function("document.body.dataset.m==='again'||document.body.dataset.m==='end'",timeout=20000,polling=200);E("()=>{const b=document.getElementById('rv0');if(document.body.dataset.m==='again')b.click();0}");pg.wait_for_function("document.body.dataset.m==='end'",timeout=20000,polling=200);pg.wait_for_timeout(500);d=D()
    ok('am' not in d and d['fail']==3 and any(x.get('src')=='comeback' for x in d.get('inbox',[])),'a lost match clears the marker and the comeback drop is saved with the result')
    # quitting from the pause menu counts the boosters as used
    clear();E("()=>{__t.tab('B');__t.BST.clear();__t.BST.add('hot');__t.battle();0}");pg.wait_for_timeout(1500);h0=D()['bst'].get('hot',0)
    E("()=>{document.getElementById('qt').click();0}");pg.wait_for_timeout(600);reload();d=D()
    ok('am' not in d and d['bst'].get('hot',0)==h0,'quitting a battle counts its booster as used (no refund on restart)')
    # RT37-02: a touch that maps outside the board spends nothing
    E("()=>{__t.tab('B');__t.BST.clear();__t.battle();0}");pg.wait_for_timeout(5000)
    pt=E("""()=>{for(let y=40;y<innerHeight*.75;y+=6)for(const x of[2,4,innerWidth-3]){const q=__t.at({clientX:x,clientY:y});if(q&&!__t.onBoard(q))return[x,y,Math.round(q.x),Math.round(q.y)]}return null}""")
    if pt:
        E("()=>{const G=__t.G;G.en[0]=10;0}");n0=E("()=>__t.G.u.filter(u=>!u.s).length")
        E("()=>{document.querySelector('#h0').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,isPrimary:true,pointerId:3}));document.querySelector('#h0').dispatchEvent(new PointerEvent('pointerup',{bubbles:true,isPrimary:true,pointerId:3}));0}")
        E(f"()=>{{const c=document.querySelector('canvas');c.dispatchEvent(new PointerEvent('pointerdown',{{bubbles:true,clientX:{pt[0]},clientY:{pt[1]},isPrimary:true,pointerId:4}}));0}}")
        pg.wait_for_timeout(300);ok(E("()=>__t.G.en[0]")>=9.9 and E("()=>__t.G.u.filter(u=>!u.s).length")==n0,f'a tap that lands off the board (board point {pt[2]},{pt[3]}) spends no energy and places nothing')
    else:ok(True,'no screen point maps off the board in this view (nothing to reject)')
run(f,w=390,h=844)
print('all passed' if all(R) else f'{R.count(False)} failed');sys.exit(0 if all(R) else 1)
