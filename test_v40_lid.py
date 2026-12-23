from t import run
import sys

def f(pg):
 E=pg.evaluate
 E("()=>{const s=__t.save;s.tut=1;__t.claimDaily(1);while(__t.RV.on)__t.nextRv();}")
 for n in range(10):
  t=n%5+1
  result=E("""t=>{__t.openChest(t,'test-lid');for(let j=0;j<__t.M.TAPS+1;j++)__t.nextRv();const c=document.getElementById('chc'),r=c.getBoundingClientRect(),x=c.getContext('2d');let bounds=[],frames=0;for(let j=0;j<8;j++){__t.tick(.075);const d=x.getImageData(0,0,c.width,c.height).data;let minx=c.width,miny=c.height,maxx=-1,maxy=-1;for(let y=0;y<c.height;y++)for(let xx=0;xx<c.width;xx++)if(d[(y*c.width+xx)*4+3]>20){minx=Math.min(minx,xx);maxx=Math.max(maxx,xx);miny=Math.min(miny,y);maxy=Math.max(maxy,y)}if(maxx>=0)frames++;bounds.push([minx,miny,maxx,maxy]);}return {bounds,frames,rect:[r.left,r.top,r.right,r.bottom],screen:[innerWidth,innerHeight],tier:__t.DR.s}}""",t)
  c=result['rect']; w,h=result['screen']; ok=result['frames']==8 and c[0]>=0 and c[1]>=0 and c[2]<=w+1 and c[3]<=h+1 and all(b[0]>0 and b[1]>0 and b[2]<479 and b[3]<549 for b in result['bounds'])
  print(('PASS' if ok else 'FAIL'),n+1,'opening tier',result['tier'],result['bounds'],flush=True)
  if not ok:sys.exit(1)
  E("()=>{document.getElementById('skp').click();while(__t.RV.on)__t.nextRv()}")
run(f,w=390,h=844,d=1)
