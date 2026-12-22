# python3 test_v39.py : the V38 red-team defects RT38-01..04 and the V39 reward/preview changes (v39)
import sys,json;sys.path.insert(0,'/home/claude/g');from t import run
R=[]
def ok(c,n):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n)
BREAK="()=>{window.__set=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};0}"
BREAK_AFTER="(n)=>{window.__set=Storage.prototype.setItem;let k=0;const o=window.__set;Storage.prototype.setItem=function(a,b){if(String(a)==='ps-save'&&++k>n)throw new DOMException('full','QuotaExceededError');return o.call(this,a,b)};0}"
FIX="()=>{if(window.__set)Storage.prototype.setItem=window.__set;window.__set=null;0}"
def f(pg):
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    E=lambda js,*a:pg.evaluate(js,*a)
    def reload():
        pg.reload(wait_until='domcontentloaded');pg.wait_for_function("window.__t&&document.body.dataset.m==='home'",timeout=90000,polling=300);pg.wait_for_timeout(2200)
    def clear():
        for _ in range(12):
            if 'on' not in E("()=>document.querySelector('#rev').className").split():break
            pg.click('#rev');pg.wait_for_timeout(200)
    D=lambda:json.loads(E("()=>localStorage.getItem('ps-save')"))
    def base(extra=''):
        E("()=>{const S=__t.save,M=__t.M;S.tut=1;S.L=24;S.cur=24;S.coins=5000;S.gems=50;S.fail=0;S.got=Object.values(M.UNLOCK).slice(0,8);S.bst={full:2,hot:1,ward:0,free:0};S.dly={d:0,n:1,c:1};S.inbox=[];delete S.am;"+extra+"__t.keep();try{__t.claimDaily(1)}catch(e){}0}");clear()
    def tick(n=60):E(f"()=>{{window.__nr=1;for(let i=0;i<{n};i++)__t.tick(.05);window.__nr=0;0}}")
    base()
    # RT38-01 a damaged battle note never breaks startup or makes boosters
    for bad,label in [("{id:'bad',b:{full:1},lv:24,ev:0}",'booster list is an object'),("{id:'d',b:['full','full'],lv:24,ev:0}",'duplicate boosters'),("{id:'u',b:['zzz'],lv:24,ev:0}",'unknown booster'),("{id:'',b:[],lv:24,ev:0}",'empty id'),("{id:'n',b:[],lv:999,ev:0}",'level out of range'),("{id:'g',b:[],lv:24,ev:0,g:1e9}",'huge revive gems'),("null",'null'),("[1,2]",'a list'),("'text'",'text')]:
        E("()=>{const S=__t.save;S.bst={full:2,hot:1,ward:0,free:0};S.gems=50;S.am="+bad+";localStorage.setItem('ps-save',JSON.stringify(S));0}");n0=len(errs);reload();d=D()
        ok(len(errs)==n0 and 'am' not in d and d['bst']['full']==2 and d['gems']==50 and d['L']==24,f'damaged battle note ({label}): game starts, note cleared, no boosters or gems made, progress kept')
    E("()=>{const S=__t.save;S.am={id:'ok1',b:['full'],lv:24,ev:0,g:20};localStorage.setItem('ps-save',JSON.stringify(S));0}");reload();d=D()
    ok(d['bst']['full']==3 and d['gems']==70 and 'am' not in d,'a valid note with a paid revive refunds the booster and the 20 revive gems once')
    reload();d=D();ok(d['bst']['full']==3 and d['gems']==70,'and never twice')
    # RT38-02 a refused event launch doesn't turn the next campaign battle into an event
    base();E("()=>{__t.tab('R');0}");pg.wait_for_timeout(500)
    E(BREAK);E("()=>{const b=document.getElementById('evt');if(b)b.click();0}");pg.wait_for_timeout(500);m=E("()=>document.body.dataset.m");E(FIX)
    E("()=>{__t.tab('B');0}");pg.wait_for_timeout(300);E("()=>{document.getElementById('go').click();0}");pg.wait_for_timeout(1500);d=D()
    ok(m=='home' and d.get('am',{}).get('ev')==0 and E("()=>__t.G.front===true&&__t.G.stage===__t.save.cur"),f'refused event launch then Start battle: a real campaign match (marker ev={d.get("am",{}).get("ev")})')
    # RT38-03 a refused quit does not leave; a refused result can't be left and saves itself later
    E("()=>{__t.G.over='lose';0}");tick(120);pg.wait_for_function("document.body.dataset.m==='again'||document.body.dataset.m==='end'",timeout=20000,polling=200)
    E("()=>{if(document.body.dataset.m==='again')document.getElementById('rv0').click();0}");pg.wait_for_timeout(800);E("()=>{document.getElementById('hb2').click();0}");pg.wait_for_timeout(500);clear()
    base();E("()=>{__t.BST.clear();__t.BST.add('full');__t.battle();0}");pg.wait_for_timeout(1500);tick(10)
    E(BREAK);E("()=>{__t.pause&&__t.pause();document.getElementById('qt').click();0}");pg.wait_for_timeout(500);m=E("()=>document.body.dataset.m");E(FIX)
    ok(m!='home' and D().get('am'),f'quit while saving is refused: stays in the battle (mode {m}); the quit is not half-done')
    E("()=>{document.getElementById('qt').click();0}");pg.wait_for_timeout(500);reload();d=D()
    ok('am' not in d and d['bst']['full']==1,'quit once saving works: booster counted as used, no refund on restart')
    base();E("()=>{__t.BST.clear();__t.battle();0}");pg.wait_for_timeout(1500);tick(10);c0=D()['coins']
    E(BREAK);E("()=>{const G=__t.G;G.over='win';for(const w of G.w)if(w.s)w.hp=0;0}");tick(120);pg.wait_for_function("document.body.dataset.m==='end'",timeout=20000,polling=200);pg.wait_for_timeout(400)
    un=E("()=>document.getElementById('end').classList.contains('unsaved')");E("()=>{document.getElementById('hm').click();0}");pg.wait_for_timeout(300);m=E("()=>document.body.dataset.m")
    ok(un and m=='end' and D()['coins']==c0,'a win that could not be saved shows Not saved and can\'t be left')
    E(FIX);pg.wait_for_timeout(5600);d=D()
    ok(d['coins']>c0 and 'am' not in d and not E("()=>document.getElementById('end').classList.contains('unsaved')"),'once storage works it saves by itself: coins kept, marker cleared, banner gone')
    E("()=>{document.getElementById('hm').click();0}");pg.wait_for_timeout(600);clear()
    # RT38-04 only the finger that started a drag can play the card
    base();E("()=>{__t.BST.clear();__t.battle();0}");pg.wait_for_timeout(1500);tick(80)
    pt=E("""()=>{for(let y=innerHeight*.35;y<innerHeight*.7;y+=4)for(let x=innerWidth*.2;x<innerWidth*.45;x+=4){const q=__t.at({clientX:x,clientY:y});if(q&&q.x>60&&q.x<120&&q.y>380&&q.y<430)return[x,y]}return null}""")
    E("()=>{const G=__t.G;G.en[0]=10;G.hand[0][0]='grimm';0}")
    ev=lambda t,pid,prim,x,y,el:f"document.querySelector('{el}').dispatchEvent(new PointerEvent('{t}',{{bubbles:true,clientX:{x},clientY:{y},pointerId:{pid},isPrimary:{prim},pointerType:'touch'}}));"
    hx=E("()=>{const r=document.getElementById('h0').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}")
    E("()=>{"+ev('pointerdown',1,'true',hx[0],hx[1],'#h0')+ev('pointermove',2,'false',pt[0],pt[1],'#hand')+ev('pointerup',2,'false',pt[0],pt[1],'#hand')+"0}");pg.wait_for_timeout(200)
    e1=E("()=>__t.G.en[0]")
    E("()=>{"+ev('pointermove',1,'true',pt[0],pt[1],'#hand')+ev('pointerup',1,'true',pt[0],pt[1],'#hand')+"0}");pg.wait_for_timeout(200);e2=E("()=>__t.G.en[0]")
    ok(e1>=9.9 and e2<=7.1,f'another finger can\'t finish the drag (energy {e1:.1f}); the same finger plays it once (energy {e2:.1f})')
    E("()=>{const G=__t.G;G.over='lose';0}");tick(120);pg.wait_for_function("document.body.dataset.m==='again'||document.body.dataset.m==='end'",timeout=20000,polling=200)
    E("()=>{if(document.body.dataset.m==='again')document.getElementById('rv0').click();0}");pg.wait_for_timeout(800);E("()=>{document.getElementById('hb2').click();0}");pg.wait_for_timeout(500);clear()
    # V39 Open all: one summary, exactly once, stops cleanly when saving fails partway
    base("for(let i=0;i<5;i++)__t.grant(1+i%3,'t');");reload();clear()
    ok(len(D()['inbox'])==5 and E("()=>document.body.dataset.m")=='home' and 'on' not in E("()=>document.querySelector('#rev').className").split(),'waiting drops no longer pop open at startup')
    E("()=>{__t.tab('R');0}");pg.wait_for_timeout(500);d=D();tot=sum(x['o']['coins'] for x in d['inbox']);first2=sum(x['o']['coins'] for x in d['inbox'][:2]);c0=d['coins']
    E(BREAK_AFTER,2);E("()=>{document.querySelector('#ibr [data-x=all]').click();0}");pg.wait_for_timeout(400);E(FIX);d=D()
    ok(len(d['inbox'])==3 and d['coins']==c0+first2,'saving fails on the third drop: two credited, three still waiting')
    clear();E("()=>{__t.tab('R');0}");pg.wait_for_timeout(300);E("()=>{document.querySelector('#ibr [data-x=all]').click();0}");pg.wait_for_timeout(500);d=D()
    ok(len(d['inbox'])==0 and d['coins']==c0+tot and 'sum' in E("()=>document.querySelector('#rev').className"),'Open all: every waiting drop credited once, one summary screen')
    clear();reload();ok(D()['coins']==c0+tot,'restart after Open all: nothing granted twice')
    # V39 Play again goes straight into the next battle; the win's drop waits in Rewards
    base("for(let i=1;i<24;i++)S.st[i]=3;S.cur=12;");E("()=>{__t.save.cur=12;__t.BST.clear();__t.battle();0}");pg.wait_for_timeout(1500);tick(10)
    E("()=>{const G=__t.G;G.over='win';for(const w of G.w)if(w.s)w.hp=0;0}");tick(120);pg.wait_for_function("document.body.dataset.m==='end'",timeout=20000,polling=200);pg.wait_for_timeout(400)
    E("()=>{document.getElementById('ag').click();0}");pg.wait_for_timeout(1200);clear();m=E("()=>document.body.dataset.m")
    ok(m=='play' and len(D()['inbox'])>=1,f'Play again: straight into the next battle (mode {m}), the drop waits in Rewards')
    E("()=>{const G=__t.G;G.over='lose';0}");tick(120);pg.wait_for_function("document.body.dataset.m==='again'||document.body.dataset.m==='end'",timeout=20000,polling=200)
    E("()=>{if(document.body.dataset.m==='again')document.getElementById('rv0').click();0}");pg.wait_for_timeout(800);E("()=>{document.getElementById('hb2').click();0}");pg.wait_for_timeout(500);clear()
    # V39 the Deck's 3D model is built only when visible
    E("()=>{__t.tab('C');0}");pg.wait_for_timeout(800);k=E("()=>{const b=[...document.querySelectorAll('#ben button[data-k]')].find(b=>b.dataset.k!==__t.heroK);b.click();return b.dataset.k}")
    p1=E("()=>__t.heroSet.pend");E("()=>{document.getElementById('deck-preview').click();0}");pg.wait_for_timeout(300);p2=E("()=>__t.heroSet.pend")
    ok(p1==k and not p2,f'3D view closed: picking {k} builds no model; opening 3D view builds it')
    ok(not errs,'no page errors'+(': '+errs[0][:120] if errs else ''))
run(f,w=390,h=844)
print('all passed' if all(R) else f'{R.count(False)} failed');sys.exit(0 if all(R) else 1)
