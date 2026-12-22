# python3 test_tx.py : every earn and spend survives a refused save (v36). With storage refusing, nothing changes;
# once storage works again the same action counts exactly once. A refused save after a match is retried.
import sys,json;sys.path.insert(0,'/home/claude/g');from t import run
R=[]
def ok(c,n):R.append(c);print(('PASS ' if c else 'FAIL ')+n)
BREAK="()=>{window.__set=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};0}"
FIX="()=>{if(window.__set)Storage.prototype.setItem=window.__set;window.__set=null;0}"
def f(pg):
    E=lambda js,*a:pg.evaluate(js,*a)
    def setup():
        E("()=>{const S=__t.save,M=__t.M;S.tut=1;S.L=24;S.cur=22;S.gems=500;S.coins=99999;S.xp=60000;S.got=Object.values(M.UNLOCK).slice(0,8);S.sh.grimm=999;S.free=0;S.sc=0;for(let i=1;i<24;i++)S.st[i]=3;S.dly={d:0,n:2,c:0};S.qs=(S.qs||[]).map(q=>({...q,got:0,n:999}));S.cnt={kage:999999};S.med={};S.inbox=[];M.passOf(S).pts=999;M.passOf(S).got=0;__t.keep();__t.tab(window.__tab||'B');0}")
    snap=lambda:E("()=>JSON.stringify({live:__t.save,disk:localStorage.getItem('ps-save')})")
    def path(name,act,changed):
        setup();pg.wait_for_timeout(100);before=snap();b=json.loads(before)
        E(BREAK);E(act);pg.wait_for_timeout(400);after=json.loads(snap());E(FIX)
        live_same=json.dumps(after['live'],sort_keys=True)==json.dumps(b['live'],sort_keys=True);disk_same=after['disk']==b['disk']
        E("()=>{const r=document.querySelector('#rev');if(r)r.className='scr';0}")
        E(act);pg.wait_for_timeout(400);s=json.loads(E("()=>localStorage.getItem('ps-save')"))
        ok(live_same and disk_same and changed(json.loads(b['disk']),s),f'{name}: refused save changes nothing; retried, it counts once')
    # purchases go through the Buy dialog
    buy=lambda sel:f"()=>{{document.querySelector('{sel}').click();document.querySelector('#cfy').click();0}}"
    E("()=>{window.__tab='S';0}");setup();pg.wait_for_timeout(500)
    path('buy a 2-star drop',buy('#shp button'),lambda a,b:b['gems']==a['gems']-12 and len(b['inbox'])==1)
    path('buy a booster',buy('#bsh [data-b=hot]'),lambda a,b:b['bst']['hot']==a['bst'].get('hot',0)+1 and b['gems']==a['gems']-12)
    path('buy a tower style',buy('#tws [data-t=gold]'),lambda a,b:'gold' in b['towOwn'] and b['gems']==a['gems']-30)
    path('claim a quest',"()=>{__t.claimQuest(0);0}",lambda a,b:b['qs'][0]['got']==1 and b['coins']>a['coins'])
    path('claim the daily login',"()=>{__t.claimDaily(1);0}",lambda a,b:b['dly']['c']==1)
    path('claim a season reward',"()=>{__t.passClaim();0}",lambda a,b:b['pass']['got']==a['pass']['got']+1 if 'pass' in b and isinstance(b['pass'],dict) and 'got' in b['pass'] else b!=a)
    path('claim a medal',"()=>{__t.claimMedal('kage');0}",lambda a,b:(b['med'].get('kage',0))==1)
    E("()=>{window.__tab='R';0}");setup();pg.wait_for_timeout(500)
    path('open the free drop',"()=>{document.querySelector('#ex [data-x=free]').click();0}",lambda a,b:len(b['inbox'])==1 and b['free']>a['free'])
    E("()=>{window.__tab='C';0}");setup();pg.wait_for_timeout(500)
    path('upgrade a card',"()=>{document.querySelector('#up').click();0}",lambda a,b:b['coins']<a['coins'])
    # a refused save right after a match is retried automatically
    setup();E(BREAK);E("()=>{__t.save.coins+=777;__t.keep();0}");pg.wait_for_timeout(300);s1=json.loads(E("()=>localStorage.getItem('ps-save')"))['coins']
    E(FIX);pg.wait_for_timeout(5600);s2=json.loads(E("()=>localStorage.getItem('ps-save')"))['coins']
    ok(s2==s1+777,'a match result that could not be saved is saved automatically once storage works again')
    # a damaged main save with no good backup: kept in ps-save-damaged, player told, game still starts
    E("()=>{localStorage.clear();localStorage.setItem('ps-save','{\"L\":\"broken\",\"coins\":5');0}")
    pg.reload(wait_until='domcontentloaded');pg.wait_for_function("window.__t&&document.body.dataset.m==='home'",timeout=90000,polling=300);pg.wait_for_timeout(2200)
    ok(E("()=>localStorage.getItem('ps-save-damaged')")=='{"L":"broken","coins":5' and 'damaged' in E("()=>document.body.innerText"),'a damaged save is kept for recovery and the player is told')
run(f,w=390,h=844)
print('all passed' if all(R) else f'{R.count(False)} failed');sys.exit(0 if all(R) else 1)
