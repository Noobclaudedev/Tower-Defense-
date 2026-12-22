"""Export only already-rendered base portraits, no image generation or editing.
Run against the original V39 build before copying these assets into the new source.
"""
import base64,os
from pathlib import Path
from t import run
target=Path(os.environ['PORTRAIT_TARGET'])
def f(pg):
 data=pg.evaluate("()=>Object.fromEntries(__t.KEYS.map(k=>[k,__t.K[k].img]))")
 count=0
 for k,u in data.items():
  if u.startswith('data:image/webp;base64,') and not (target/(k+'.webp')).exists():
   b=base64.b64decode(u.split(',',1)[1]);assert b[:4]==b'RIFF' and b[8:12]==b'WEBP'
   (target/(k+'.webp')).write_bytes(b);count+=1
 print('Exported',count,'unchanged procedural base portraits')
run(f,w=390,h=844)
