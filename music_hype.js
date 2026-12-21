// Writes the game's hype (trap) tracks. Only make_hype.py runs this; the game ships the finished files.
// Each track is rendered as 3 stems that loop in sync:
//   0 base  - pad chords and bell melody (menus play this alone)
//   1 groove - kick, 808 bass with slides, clap, hats
//   2 hype  - hat rolls, saw lead an octave up, risers and crashes (last minute and bosses)
// bpm, root midi note, scale, chord degrees per 4 bars, seed
const MIN=[0,2,3,5,7,8,10],HMIN=[0,2,3,5,7,8,11],PHR=[0,1,3,5,7,8,10];
export const HYPE=[[140,41,MIN,[0,5,3,4],7],[144,43,HMIN,[0,0,5,4],19],[146,38,PHR,[0,1,0,5],29],[140,45,MIN,[0,5,2,6],41],[150,36,PHR,[0,1,0,6],53]];
const hz=n=>440*Math.pow(2,(n-69)/12);
export async function composeHype(i,stem,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext){
 const[bpm,root,sc,prog,seed]=HYPE[i],B=60/bpm,S=B/4,BARS=16,len=BARS*4*B,boss=i===4;
 const o=new OC(2,Math.ceil(len*32000),32000);
 let sd=seed*7919;const R=()=>(sd=sd*16807%2147483647)/2147483647;for(let k=0;k<5;k++)R();
 const fin=o.createGain();fin.gain.value=.55;fin.connect(o.destination);
 const bus=o.createGain();bus.connect(fin);
 const dl=o.createDelay(1),fb=o.createGain(),wg=o.createGain();dl.delayTime.value=B*.75;fb.gain.value=.32;wg.gain.value=.22;dl.connect(fb).connect(dl);dl.connect(wg).connect(bus);
 const N=o.createBuffer(1,o.sampleRate,o.sampleRate),nd=N.getChannelData(0);for(let k=0;k<nd.length;k++)nd[k]=R()*2-1;
 const crv=new Float32Array(1024);for(let k=0;k<1024;k++){const x=k/511.5-1;crv[k]=Math.tanh(x*(boss?4.2:2.8))}
 const deg=(d,oct=0)=>root+12*oct+sc[((d%7)+7)%7]+12*Math.floor(d/7);
 const on=s=>s===stem;
 // pitched voice
 const tone=(s,t,d,f,ty,v,{cut=8000,to=cut,det=[0],a=.004,q=1,pan=0,wet=0,glide=0}={})=>{if(!on(s))return;const g=o.createGain(),b=o.createBiquadFilter(),p=o.createStereoPanner();b.type='lowpass';b.Q.value=q;b.frequency.setValueAtTime(cut,t);b.frequency.exponentialRampToValueAtTime(Math.max(60,to),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0006,t+d);b.connect(g);p.pan.value=pan;g.connect(p);p.connect(bus);if(wet)p.connect(dl);for(const c of det){const x=o.createOscillator();x.type=ty;x.frequency.setValueAtTime(glide||f,t);if(glide)x.frequency.exponentialRampToValueAtTime(f,t+.07);x.detune.value=c;x.connect(b);x.start(t);x.stop(t+d+.02)}};
 // noise hit
 const hit=(s,t,d,f,ty,v,q=.8,pan=0)=>{const off=R()*.5;if(!on(s))return;const x=o.createBufferSource(),b=o.createBiquadFilter(),g=o.createGain(),p=o.createStereoPanner();x.buffer=N;b.type=ty;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);p.pan.value=pan;x.connect(b).connect(g).connect(p).connect(bus);x.start(t,off,d+.02)};
 const kick=t=>{if(!on(1))return;const x=o.createOscillator(),g=o.createGain();x.frequency.setValueAtTime(190,t);x.frequency.exponentialRampToValueAtTime(48,t+.07);g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);x.connect(g).connect(bus);x.start(t);x.stop(t+.24);hit(1,t,.012,5000,'highpass',.3)};
 // 808: distorted sine with long tail, slides from the previous note
 let last808=0;const b808=(t,d,n,slide)=>{const f=hz(n),from=slide&&last808?last808:0;last808=f;if(!on(1))return;const x=o.createOscillator(),ws=o.createWaveShaper(),g=o.createGain(),lp=o.createBiquadFilter();ws.curve=crv;lp.type='lowpass';lp.frequency.value=boss?1400:900;x.type='sine';x.frequency.setValueAtTime(from||f*2.2,t);x.frequency.exponentialRampToValueAtTime(f,t+(from?.09:.04));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.42,t+.006);g.gain.setValueAtTime(.42,t+d*.5);g.gain.exponentialRampToValueAtTime(.001,t+d);x.connect(ws).connect(lp).connect(g).connect(bus);x.start(t);x.stop(t+d+.02)};
 const clap=(s,t,v=1.1)=>{for(let k=0;k<3;k++)hit(s,t+k*.011,.12+k*.03,1500,'bandpass',v*(k===2?1:.6),.9,(k-1)*.15);hit(s,t,.08,6000,'highpass',v*.35)};
 const hat=(s,t,v=.12,open=0)=>hit(s,t,open?.24:.035,open?7500:9500,'highpass',v*5,.7,(R()-.5)*.5);
 // patterns
 const KP=[[0,6,10],[0,3,10,14],[0,7,10],[0,6,9,12]][R()*4|0],KP2=[[0,6,10,11],[0,3,8,10,14],[0,7,10,13]][R()*3|0];
 const mel=[];{let st=0;const steps=[0,3,6,8,10,12,14,16,19,22,24,27,28,30];for(const s of steps)if(R()<.7){st=Math.max(0,Math.min(6,st+[-2,-1,0,1,1,2,3][R()*7|0]));mel.push([s,[0,2,4,2,4,6,7][st]])}}
 for(let bar=0;bar<BARS;bar++){const t0=bar*4*B,ch=prog[(bar>>1)%4],half=bar>=8,end4=bar%4===3,end8=bar%8===7;
  // pad
  for(const[n,d]of[[0,0],[1,2],[2,4]])tone(0,t0,4*B,hz(deg(ch+d,0)),'sawtooth',boss?.16:.14,{cut:boss?1100:850,to:600,det:[-12,0,12],a:.25,pan:(n-1)*.4});
  tone(0,t0,4*B,hz(deg(ch,-1)),'sine',.09,{cut:300,a:.2});
  // bell melody (2-bar phrase, varied in the second half)
  for(const[s,d]of mel){const bb=bar%2,ss=s-bb*16;if(ss<0||ss>=16)continue;const m=deg(d+(half&&s>20?1:0),2),t=t0+ss*S;tone(0,t,.42,hz(m),'triangle',1,{cut:5000,to:1800,wet:1,pan:.12});tone(0,t,.3,hz(m+12),'sine',.38,{wet:1,pan:-.12});
   tone(2,t,S*1.7,hz(m+12),'sawtooth',.4,{cut:4200,to:1500,det:[-10,0,10],wet:1})}
  // groove
  const kp=end4?KP2:KP;for(const k of kp)kick(t0+k*S);
  kp.forEach((k,j)=>{const nx=j+1<kp.length?kp[j+1]:16,d=(nx-k)*S+.05,n=deg(ch+(j===kp.length-1&&end4?4:0),-1);b808(t0+k*S,d,n,j>0&&R()<.45)});
  clap(1,t0+8*S);if(end4)clap(1,t0+15*S,.6);
  for(let s=0;s<16;s+=2)if(!(end4&&s>=12))hat(1,t0+s*S,s%4?.08:.12,s===6&&bar%2);
  if(end4){const tr=S*4/6;for(let k=0;k<6;k++)hat(1,t0+12*S+k*tr,.06+k*.012)}
  // hype layer
  for(let s=0;s<16;s++)if(s%2)hat(2,t0+s*S,.2);
  {const rs=[[12,4],[14,8],[6,3]][bar%3];for(let k=0;k<rs[1];k++)hat(2,t0+rs[0]*S+k*S/(rs[1]/2>2?4:2),.05+k*.01)}
  if(bar%8===0){hit(2,t0,1.8,5200,'highpass',.8,.5);hit(2,t0,.4,180,'lowpass',.5,.7)}
  if(end8){const x=on(2)?o.createBufferSource():null;if(x){const f=o.createBiquadFilter(),g=o.createGain();x.buffer=N;x.loop=true;f.type='bandpass';f.Q.value=2;f.frequency.setValueAtTime(400,t0);f.frequency.exponentialRampToValueAtTime(9000,t0+4*B);g.gain.setValueAtTime(.01,t0);g.gain.linearRampToValueAtTime(.6,t0+4*B-.02);g.gain.linearRampToValueAtTime(.0001,t0+4*B);x.connect(f).connect(g).connect(bus);x.start(t0);x.stop(t0+4*B)}for(let k=0;k<8;k++)clap(2,t0+(8+k)*S,.25+k*.06)}
  if(boss&&bar%2)tone(2,t0+8*S,B*1.5,hz(deg(ch,1)),'square',.3,{cut:2400,to:400,det:[-20,20]})}
 return o.startRendering()}
window.composeHype=composeHype;
