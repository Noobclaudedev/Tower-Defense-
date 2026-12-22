"""Validate the optional local art review page and isolated inventory."""
import os,sys,json
from t import run,PORT
def f(pg):
    prior=pg.evaluate("()=>localStorage.getItem('ps-save')")
    pg.goto(f'http://127.0.0.1:{PORT}/review.html',wait_until='domcontentloaded')
    pg.wait_for_function("document.getElementById('status').textContent.startsWith('Ready')",timeout=90000,polling=300)
    pg.locator('[data-chest="5"]').click()
    frame=pg.frame_locator('#game')
    frame.locator('#skp').click()
    frame.locator('#rev .its').wait_for(timeout=20000)
    assert frame.locator('#rev .it').count()==12
    pg.locator('#character').select_option('grimm')
    pg.locator('#outfit').select_option('frost')
    pg.locator('#show').click()
    assert pg.evaluate("()=>document.querySelector('#game').contentWindow.__t.save.fit.grimm")== 'frost'
    assert pg.evaluate("()=>localStorage.getItem('ps-save')")==prior
    assert pg.evaluate("()=>!!localStorage.getItem('v35-art-review:ps-save')")
    print('PASS review chest preset, outfit selector, isolated review save',flush=True)
run(f,w=1000,h=850,d=1,mob=False)
