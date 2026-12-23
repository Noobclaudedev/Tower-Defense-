"""Check monster head anchor and real fallback art for early outfits not in the HD atlas."""
from t import run
def f(pg):
 E=pg.evaluate;errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
 E("""()=>{const s=__t.save;s.L=15;s.cur=2;s.tut=1;s.got=['brunt','balm','bramble','brine','gaff'];__t.home('C');s.fit.balm='gild';__t.paintArt('balm');__t.size();__t.heroSet('balm');document.querySelector('#deck-preview').click();__t.tick(.035)}""")
 assert E("__t.K.balm.img.startsWith('data:image/webp')")
 assert E("(()=>{const g=__t.mk('balm',0);return !!g.m.getObjectByName('head')&&g.custom.compact})()")
 assert not errors,errors
 print('PASS missing-HD outfit generates portrait, opens Inspect, retains compact battle fighter',flush=True)
run(f,w=390,h=844,d=1)
