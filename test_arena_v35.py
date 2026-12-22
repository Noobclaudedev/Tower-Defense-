"""Actual canvas screenshots for the existing Greenfield and Crystal Hollow arenas."""
import os,json,base64
from pathlib import Path
from t import run
out=Path(os.getenv('TD_QA_DIR','../qa-v35/screens'));out.mkdir(parents=True,exist_ok=True)
def capture(pg,level):
    E=lambda js,*a:pg.evaluate(js,*a)
    E("""(L)=>{const S=__t.save;S.L=L;S.cur=L;S.tut=1;S.got=Object.values(__t.M.UNLOCK);S.gateFrom=L;__t.keep();__t.battle();window.__nr=1;for(let i=0;i<130;i++)__t.tick(.05);window.__nr=0;for(let i=0;i<8;i++)__t.tick(1/30)}""",level)
    pg.wait_for_timeout(500)
    E("()=>{for(let i=0;i<12;i++)__t.tick(1/30)}")
    result=E("()=>({mode:__t.st().mode,render:__t.stat(),level:__t.save.cur})")
    assert result['mode']=='play',result
    cdp=pg.context.new_cdp_session(pg);png=cdp.send('Page.captureScreenshot',{'format':'png','captureBeyondViewport':False,'fromSurface':True});(out/f'arena-level-{level}.png').write_bytes(base64.b64decode(png['data']))
    result=E("()=>({mode:__t.st().mode,render:__t.stat(),level:__t.save.cur})")
    assert result['mode']=='play',result
    print(f'PASS arena {level}: '+json.dumps(result),flush=True)
for level in ([int(os.environ['TD_ARENA_LEVEL'])] if os.getenv('TD_ARENA_LEVEL') else [1,53]):
    run(lambda pg:capture(pg,level),w=390,h=844,d=2)
