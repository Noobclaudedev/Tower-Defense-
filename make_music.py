# python3 make_music.py : renders the 8 tracks from sound.js once and saves them as music.json pieces (assets_music/)
import base64,subprocess,os,json,struct
from t import run
os.makedirs('assets_music',exist_ok=True)
def f(pg):
    pg.add_script_tag(content=subprocess.run(['npx','esbuild','music_maker.js','--bundle','--format=iife'],capture_output=True,text=True).stdout)
    for w in range(8):
        b,sr,n=pg.evaluate("""async w=>{const b=await compose(w),a=b.getChannelData(0),c=b.getChannelData(1),o=new Int16Array(b.length*2);let pk=0;for(let i=0;i<b.length;i++)pk=Math.max(pk,Math.abs(a[i]),Math.abs(c[i]));for(let i=0;i<b.length;i++){o[i*2]=a[i]/pk*31000;o[i*2+1]=c[i]/pk*31000}const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return[btoa(s),b.sampleRate,b.length]}""",w)
        raw=base64.b64decode(b);pad=int(.3*sr)*4
        open('/tmp/m.raw','wb').write(raw[-pad:]+raw+raw[:pad*2])   # wrap the ends so the loop has no gap
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(sr),'-ac','2','-i','/tmp/m.raw','-b:a','80k','-ar','32000','/tmp/m.mp3'],check=True)
        json.dump({'len':n/sr,'mp3':base64.b64encode(open('/tmp/m.mp3','rb').read()).decode()},open(f'assets_music/{w}.json','w'));print(w,round(n/sr,2),os.path.getsize(f'assets_music/{w}.json')//1024,'KB')
run(f,d=1)
