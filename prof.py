from t import run
def f(pg):
    pg.evaluate("window.__nr=1;__t.battle();for(let i=0;i<30;i++)__t.tick(.05)")
    print('make one fighter (ms):',pg.evaluate("(()=>{const o={};for(const k of['grimm','shade','havoc','volt','kage','bone']){const t=performance.now();for(let i=0;i<10;i++)__t.mk(k,1);o[k]=+((performance.now()-t)/10).toFixed(2)}return JSON.stringify(o)})()"))
    print(pg.evaluate("""(()=>{const G=__t.G;G.bot=[true,true];G.rate=[1.4,1.4];const ts=[];let pk=0;for(let i=0;i<1500;i++){const t=performance.now();__t.tick(.033);ts.push(performance.now()-t);pk=Math.max(pk,G.u.length);if(G.over)break}ts.sort((a,b)=>a-b);const q=p=>ts[ts.length*p|0].toFixed(2);return 'game logic per frame: median '+q(.5)+'ms, 95% '+q(.95)+'ms, worst '+ts.at(-1).toFixed(1)+'ms, peak troops '+pk})()"""))
    print(pg.evaluate("""(()=>{const L=[];__t.sc.traverse(o=>{if((o.isMesh||o.isInstancedMesh)&&o.visible){const g=o.geometry,n=(g.index?g.index.count:g.attributes.position.count)/3*(o.count||1);L.push([n|0,o.type+' '+(o.name||'')+' par:'+(o.parent?.name||o.parent?.type)])}});L.sort((a,b)=>b[0]-a[0]);return L.length+' meshes; '+L.slice(0,7).map(x=>x.join(' ')).join(' | ')})()"""))
    u=pg.evaluate("(()=>{const o={};for(const k of['grimm','shade','havoc','volt','kage','bone']){let n=0;__t.mk(k,0).o.traverse(q=>{if(q.isMesh||q.isSprite)n++});o[k]=n}return JSON.stringify(o)})()");print('draws per fighter',u)
    pg.evaluate("window.__nr=0");print(pg.evaluate("__t.stat()"))
run(f,d=1)
