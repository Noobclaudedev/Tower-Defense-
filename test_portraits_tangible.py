from t import run
def f(pg):
 E=pg.evaluate
 a=E("""async()=>{const T=__t;return Promise.all(T.KEYS.map(async k=>{const i=new Image();i.src=T.K[k].img;try{await i.decode();return [k,i.naturalWidth,i.naturalHeight]}catch{return [k,0,0]}}))}""")
 assert all(w>0 and h>0 for _,w,h in a),a
 print('PASS all',len(a),'base portrait WebPs decoded',flush=True)
 print('home_ms',round(E('performance.now()')),flush=True)
run(f,w=390,h=844)
