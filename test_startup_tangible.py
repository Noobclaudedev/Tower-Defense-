from t import run
def f(pg):
 print('home_ms',round(pg.evaluate('performance.now()')))
 print('render',pg.evaluate('__t.info()'))
run(f,w=390,h=844)
