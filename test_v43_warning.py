"""Isolate refused-save warning from other reward screen timers."""
from t import run
def f(pg):
    E=pg.evaluate
    E("""()=>{window.__set=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};__t.save.coins+=1;window.__r=__t.keep()}""")
    assert E('window.__r') is False
    pg.wait_for_function("document.querySelector('#note').textContent.includes('Progress could not be saved')",timeout=5000,polling=100)
    assert pg.locator('#note').is_visible()
    E("()=>{Storage.prototype.setItem=window.__set;__t.keep()}")
    print('PASS refused save returns false and visible warning appears; storage restored')
run(f,w=390,h=844,d=1)
