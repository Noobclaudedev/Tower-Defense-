# python3 slow.py : a cheap phone. Small screen, processor slowed 4x. Measures the game's own work per frame in a real battle.
import sys;sys.path.insert(0,'.');from t import run
def f(pg):
    cdp=pg.context.new_cdp_session(pg);cdp.send('Emulation.setCPUThrottlingRate',{'rate':4})
    print(pg.evaluate("""()=>{const M=__t.M,S=__t.save;S.tut=1;S.L=30;S.got=Object.values(M.UNLOCK).slice(0,12);S.cur=25;S.deck=['grimm','shade','havoc','volt','kage','bone','meteor','frost'];__t.battle();const G=__t.G;G.bot=[true,true];window.__nr=1;for(let i=0;i<100;i++)__t.tick(.04);window.__nr=0;const ts=[];for(let i=0;i<240;i++){const t=performance.now();__t.tick(1/30);ts.push(performance.now()-t)}ts.sort((a,b)=>a-b);return 'slow phone, frame work ms median '+ts[ts.length>>1].toFixed(1)+' 90% '+ts[ts.length*.9|0].toFixed(1)+' worst '+ts.at(-1).toFixed(1)+' | picture tier '+__t.fps.top}"""))
run(f,w=360,h=640,d=2)
