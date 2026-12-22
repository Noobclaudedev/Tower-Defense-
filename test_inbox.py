# python3 test_inbox.py : drops survive closing the app, are never rerolled, and are credited exactly once (v34, RT-01/RT-08)
import sys,json;sys.path.insert(0,'/home/claude/g');from t import run
R=[]
def ok(c,n):R.append(c);print(('PASS ' if c else 'FAIL ')+n)
def f(pg):
    E=lambda js,*a:pg.evaluate(js,*a)
    def reload():
        pg.reload(wait_until='domcontentloaded');pg.wait_for_function("window.__t&&document.body.dataset.m==='home'",timeout=90000,polling=300);pg.wait_for_timeout(600)
    def S():return json.loads(E("()=>localStorage.getItem('ps-save')"))
    E("()=>{const S=__t.save;S.tut=1;S.L=14;S.cur=12;S.gems=100;S.coins=1000;S.dly={d:0,n:1,c:1};__t.keep();0}");reload()
    def clear():
        E("()=>{__t.claimDaily(1);0}")
        for _ in range(8):
            if 'on' not in E("()=>document.querySelector('#rev').className").split():break
            pg.click('#rev');pg.wait_for_timeout(250)
    clear()
    # 1. buy a drop, cancel first: nothing spent
    g0=S()['gems'];E("()=>{__t.tab('S');0}");pg.wait_for_timeout(500)
    pg.click('#shp button >> nth=0');pg.wait_for_timeout(200);ok(E("()=>!document.querySelector('#cfm').hidden"),'buying opens a confirm dialog')
    pg.click('#cfn');pg.wait_for_timeout(200);ok(S()['gems']==g0,'Cancel spends nothing')
    pg.click('#shp button >> nth=0');pg.wait_for_timeout(200);pg.click('#cfy');pg.wait_for_timeout(300)
    s=S();ok(s['gems']==g0-12 and len(s['inbox'])==1,'Buy spends 12 gems and the drop is saved in the inbox at once')
    item=s['inbox'][0]
    # 2. close before opening
    reload();s=S();ok(s['gems']==g0-12 and len(s['inbox'])==1 and s['inbox'][0]['id']==item['id'],'after closing before opening: gems spent once, same drop still waiting')
    E("()=>{__t.openInbox('one');0}");pg.wait_for_timeout(300);ok(E("()=>document.querySelector('#rev').className.includes('chest')"),'the waiting drop is still there after a restart and opens from Rewards (v39: drops wait instead of popping open)')
    # 3. close after two taps: same drop, same contents (no reroll)
    pg.click('#rev');pg.wait_for_timeout(150);pg.click('#rev');pg.wait_for_timeout(150);reload();s=S()
    ok(len(s['inbox'])==1 and json.dumps(s['inbox'][0]['o'],sort_keys=True)==json.dumps(item['o'],sort_keys=True),'after two taps and a restart: contents unchanged')
    # 4. open fully
    E("()=>{__t.openInbox('one');0}");pg.wait_for_timeout(300);coins0=s['coins'];pg.click('#skp');pg.wait_for_timeout(400);s=S()
    ok(len(s['inbox'])==0 and s['coins']==coins0+item['o']['coins'],'opening credits the coins once and empties the inbox')
    reload();s2=S();ok(s2['coins']==s['coins'] and len(s2['inbox'])==0,'restart after opening: nothing granted twice')
    # 5. three queued drops, then a restart before any opens
    E("()=>{__t.openChest(1,'t');__t.openChest(2,'t');__t.openChest(3,'t');0}");reload();s=S();tot=sum(x['o']['coins'] for x in s['inbox']);c0=s['coins']
    ok(len(s['inbox'])==3,'three queued drops all survive a restart')
    E("()=>{__t.openInbox('all');0}");pg.wait_for_timeout(500);clear()
    s=S();ok(len(s['inbox'])==0 and s['coins']>=c0+tot,'all three open, each credited once')
    # 6. season carry-over: every carried drop, not just the biggest
    E("()=>{const S=__t.save;S.pcar=[{drop:2},{drop:2},{drop:3},{coins:50}];__t.passCarry();0}");s=S()
    ok(len(s['inbox'])==3 and sorted(x['t'] for x in s['inbox'])==[2,2,3],'season carry-over keeps all three drops (2, 2 and 3 stars)')
    E("()=>{__t.save.inbox=[];__t.keep();0}");reload();clear()
    # 7. one daily schedule; Claim all gives the login reward and finished quests
    E("()=>{const S=__t.save;S.dly={d:0,n:3,c:0};S.qs=(S.qs||[]).map(q=>({...q,got:0,n:999}));__t.keep();0}");reload()
    pg.wait_for_timeout(300)
    ok(E("()=>document.querySelector('#rev').className.includes('day')"),'the daily pop-up uses the one schedule')
    pg.click('#rev');pg.wait_for_timeout(300);s=S();ok(s['dly']['c']==1 and s['dly']['n']==3,'claiming from the pop-up marks day 3 claimed on the Rewards tab too')
    E("()=>{const S=__t.save;S.dly={d:S.dly.d,n:4,c:0};S.qs=S.qs.map(q=>({...q,got:0,n:999}));__t.keep();__t.tab('R');0}");pg.wait_for_timeout(400)
    n=E("()=>__t.save.qs.length");c0=S()['coins'];btn=E("()=>document.querySelector('#cla').textContent")
    E("()=>{document.querySelector('#cla').click();0}");pg.wait_for_timeout(300);s=S()
    ok(btn==f'Claim all ({n+1})' and s['dly']['c']==1 and all(q['got'] for q in s['qs']),f'Claim all ({n+1}) claims the login reward and all {n} quests')
    # 8. a device that refuses to save: a warning, and no crash
    E("()=>{window.__set=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};__t.save.coins+=1;window.__r=__t.keep();Storage.prototype.setItem=window.__set;0}")
    pg.wait_for_timeout(300);ok(E("()=>window.__r")==False and 'could not be saved' in E("()=>document.body.innerText"),'a refused save returns false and warns the player')
    # 9. a damaged main save loses to a good backup
    good=E("()=>localStorage.getItem('ps-save')")
    E("(g)=>{localStorage.setItem('ps-save-1',g);const b=JSON.parse(g);b.lv=null;localStorage.setItem('ps-save',JSON.stringify(b));0}",good)
    reload();ok(E("()=>__t.save.L")==json.loads(good)['L'] and E("()=>typeof __t.save.lv==='object'&&__t.save.lv!==null"),'a main save with null card levels is skipped and the backup loads')
run(f,w=390,h=844)
print('all passed' if all(R) else f'{R.count(False)} failed');sys.exit(0 if all(R) else 1)
