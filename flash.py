import sys,io
from t import run
from PIL import Image,ImageStat
def f(pg):
    pg.add_style_tag(content="#ban,#hp,#tray,#top{visibility:hidden!important}")
    pg.evaluate("window.__nr=1;__t.battle();for(let i=0;i<30;i++)__t.tick(.05);var G=__t.G;G.think=[999,999];var P=(s,k,x,y)=>{G.en[s]=10;G.hand[s][0]=k;return __t.play(G,s,0,x,y)};P(1,'bone',90,190);P(1,'grimm',90,170);G.u.forEach(u=>u.sh=4);for(let i=0;i<30;i++)__t.tick(.033);P(0,'meteor',90,185);for(let i=0;i<24;i++)__t.tick(.033);window.__nr=0")
    r=[]
    for i in range(16):
        pg.evaluate("__t.tick(.033)");im=Image.open(io.BytesIO(pg.screenshot(timeout=90000))).convert('L').crop((0,150,390,500))
        h=im.histogram();r.append((round(sum(h[:22])/sum(h)*100,1),round(ImageStat.Stat(im).mean[0])))
        if i in(5,8):pg.screenshot(path=f'f{i}.png',timeout=90000)
    print('dark% / mean per frame',r)
run(f,d=1)
