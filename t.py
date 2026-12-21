import sys,http.server,threading,functools,time
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),functools.partial(H,directory='dist'));threading.Thread(target=srv.serve_forever,daemon=True).start()
def run(fn,w=390,h=780,d=2,mob=True):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=d,has_touch=mob,is_mobile=mob)
        pg.on('pageerror',lambda e:print('ERR',str(e)[:500],(e.stack or '')[:700]));pg.on('console',lambda m:print('LOG',m.text[:400]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'ERR_' not in m.text else None)
        pg.route('**/fonts.g*/**',lambda r:r.abort())
        pg.add_init_script("window.__noq=1;const _r=requestAnimationFrame;window.requestAnimationFrame=f=>window.__go?_r(f):(window.__f=f,0)")
        pg.goto('http://127.0.0.1:8123/index.html?debug=1',wait_until='domcontentloaded')
        pg.wait_for_function("document.body.dataset.m==='home'",timeout=90000,polling=300)
        fn(pg);b.close()
