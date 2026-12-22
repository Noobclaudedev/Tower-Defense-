# python3 make_hype.py : renders the 5 hype tracks (4 worlds + boss) from music_hype.js as 3 synced stems each -> assets_music/hype-<track>-<stem>.mp3 + hype.json (loop lengths)
import base64,subprocess,os,json,sys
from t import run
os.makedirs('assets_music',exist_ok=True)
only=[int(x) for x in sys.argv[1:]] or range(5)
def f(pg):
    pg.add_script_tag(content=subprocess.run(['npx','esbuild','music_hype.js','--bundle','--format=iife'],capture_output=True,text=True).stdout)
    meta=json.load(open('assets_music/hype.json')) if os.path.exists('assets_music/hype.json') else {}
    for w in only:
        raw=[];pk=0
        for s in range(3):
            b,sr,n,p=pg.evaluate("""async([w,s])=>{const b=await composeHype(w,s),a=b.getChannelData(0),c=b.getChannelData(1);let pk=0;for(let i=0;i<b.length;i++)pk=Math.max(pk,Math.abs(a[i]),Math.abs(c[i]));const o=new Float32Array(b.length*2);for(let i=0;i<b.length;i++){o[i*2]=a[i];o[i*2+1]=c[i]}const u=new Uint8Array(o.buffer);let t='';for(let i=0;i<u.length;i+=32768)t+=String.fromCharCode(...u.subarray(i,i+32768));return[btoa(t),b.sampleRate,b.length,pk]}""",[w,s])
            raw.append(base64.b64decode(b));pk=max(pk,p)
        import array
        for s in range(3):
            fl=array.array('f');fl.frombytes(raw[s]);g=.95/pk
            i16=array.array('h',(max(-32767,min(32767,int(x*g*32767))) for x in fl)).tobytes()
            pad=int(.3*sr)*4
            open('/tmp/h.raw','wb').write(i16[-pad:]+i16+i16[:pad*2])
            subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(sr),'-ac','2','-i','/tmp/h.raw','-b:a','64k','-ar','32000',f'assets_music/hype-{w}-{s}.mp3'],check=True)
        meta[str(w)]=n/sr;print(w,round(n/sr,2),'peak',round(pk,2),[os.path.getsize(f'assets_music/hype-{w}-{s}.mp3')//1024 for s in range(3)],'KB')
    json.dump(meta,open('assets_music/hype.json','w'))
run(f,d=1)
