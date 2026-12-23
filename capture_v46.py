"""Simulated phone, original portraits and matched staged combat. Debug save only."""
from t import run
from pathlib import Path
import os
out=Path(os.environ.get('TD_CAPTURE_DIR','qa/v46/after'));out.mkdir(parents=True,exist_ok=True)
keys=os.getenv('TD_KEYS','anthem,morrow,spark,leech,aegis,ember,burrow,colossus,moss,fang').split(',')
def f(pg):
 E=pg.evaluate; errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
 E("""()=>{const s=__t.save;s.tut=1;s.L=60;s.cur=2;s.got=['brunt','balm','bramble','brine','gaff','mortar','anthem','morrow','well','spark','leech','gust','aegis','ember','burrow','colossus','moss','fang'];s.dly={d:0,n:1,c:1};__t.claimDaily(1);__t.keep();for(let i=0;i<40&&__t.RV.on;i++){if(__t.RV.cur?.skip&&document.querySelector('#rev').dataset.phase!=='summary')__t.RV.cur.skip();__t.nextRv()}__t.home('C');__t.size()}""")
 for k in ([] if os.getenv('TD_BATTLE_ONLY') else keys):
  E("""k=>{__t.heroSet(k);__t.paintHome();document.querySelector('#deck-preview').click();window.__nr=1;for(let i=0;i<35;i++)__t.tick(.06);window.__nr=0;__t.tick(.016)}""",k)
  pg.wait_for_timeout(300);E("()=>document.querySelector('#note').className=''");pg.screenshot(path=str(out/(k+'.png')),timeout=90000);print('SHOT',k,flush=True)
  E("()=>document.querySelector('#inspect-close').click()")
 E("""()=>{__t.home('B');__t.battle();window.__nr=1;for(let i=0;i<75;i++)__t.tick(.04);const G=__t.G;G.bot=[false,false];G.u=[];G.p=[];G.ev=[];const rows=[['anthem',0,80,385],['morrow',0,155,395],['spark',0,220,325],['leech',0,280,405],['aegis',0,85,310],['ember',1,85,135],['colossus',1,170,170],['moss',1,250,140],['fang',1,280,205]];const hh=G.hand.map(h=>[...h]),dd=G.dq.map(h=>[...h]);for(const[k,s,x,y]of rows){G.hand[s][0]=k;G.en[s]=10;__t.play(G,s,0,x,y)}G.hand=hh;G.dq=dd;for(const u of G.u){u.in=0;u.cd=2;u.ang=u.s?0:Math.PI*.78}__t.tick(.001);window.__nr=0;__t.tick(.001);document.querySelector('#note').className='';__t.show(0)}""")
 pg.wait_for_timeout(2300);E("()=>{window.__nr=1;for(let i=0;i<18;i++)__t.tick(.035);window.__nr=0;__t.tick(.001);document.querySelector('#ban').className='';document.querySelector('#note').className='';__t.show(0)}");print('ROSTER',E("()=>({units:__t.G.u.length,rendered:__t.units.size,visible:__t.G.u.every(u=>__t.units.get(u.id)?.o.visible),custom:__t.G.u.filter(u=>__t.units.get(u.id)?.custom).length})"),flush=True)
 pg.screenshot(path=str(out/'battlefield.png'),timeout=90000)
 E("()=>{let i=__t.G.hand[0].findIndex(k=>!['meteor','frost','bramble','gust'].includes(k));document.querySelector('#h'+i).click()}");E("()=>__t.tick(.016)");pg.screenshot(path=str(out/'deploy.png'),timeout=90000)
 print('SHOT battle/deploy',flush=True);assert not errors,errors
run(f,w=int(os.getenv('TD_WIDTH','390')),h=int(os.getenv('TD_HEIGHT','844')),d=1)
