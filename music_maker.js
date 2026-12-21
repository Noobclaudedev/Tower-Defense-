// Writes the game's dance tracks. Only make_music.py runs this; the game ships the finished files.
// ---------- music: one dance track per world, built once in the background and then looped
// bpm, root note, four chords, scale, melody seed, bass style
const MINOR=[0,2,3,5,7,8,10],MAJOR=[0,2,4,5,7,9,11],DORIAN=[0,2,3,5,7,9,10];
export const TRACKS=[[126,45,[0,5,3,4],MAJOR,3,0],[124,42,[0,5,2,6],MINOR,11,1],[122,47,[0,3,5,4],MAJOR,7,0],[130,40,[0,0,5,6],MINOR,19,2],[120,43,[0,4,5,3],DORIAN,5,1],[128,41,[0,5,6,4],MINOR,23,0],[126,46,[0,3,4,5],MAJOR,13,2],[132,38,[0,5,0,6],MINOR,31,1]];
const hz=n=>440*Math.pow(2,(n-69)/12);
export async function compose(i,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext){const[bpm,root,prog,sc,seed,style]=TRACKS[i%8],B=60/bpm,BARS=16,len=BARS*4*B;let o;try{o=new OC(2,Math.ceil(len*32000),32000)}catch{o=new OC(2,Math.ceil(len*44100),44100)}
 let sd=seed*7919;const R=()=>(sd=sd*16807%2147483647)/2147483647;for(let k=0;k<5;k++)R();
 const out=o.createDynamicsCompressor();out.threshold.value=-12;out.ratio.value=4;out.attack.value=.004;out.release.value=.12;const fin=o.createGain();fin.gain.value=.8;out.connect(fin).connect(o.destination);
 const drums=o.createGain(),syn=o.createGain(),wet=o.createDelay(1),fb=o.createGain(),wg=o.createGain();drums.connect(out);syn.connect(out);wet.delayTime.value=B*.75;fb.gain.value=.34;wg.gain.value=.26;syn.connect(wet);wet.connect(fb).connect(wet);wet.connect(wg).connect(out);
 const N=o.createBuffer(1,o.sampleRate,o.sampleRate),nd=N.getChannelData(0);for(let k=0;k<nd.length;k++)nd[k]=R()*2-1;
 const deg=(d,oct=0)=>root+12*oct+sc[((d%7)+7)%7]+12*Math.floor(d/7);
 const note=(t,d,f,ty,v,{cut=8000,to=cut,det=[0],dest=syn,a=.004,q=1,pan=0}={})=>{const g=o.createGain(),b=o.createBiquadFilter(),p=o.createStereoPanner?.();b.type='lowpass';b.Q.value=q;b.frequency.setValueAtTime(cut,t);b.frequency.exponentialRampToValueAtTime(Math.max(60,to),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,d*.6));g.gain.exponentialRampToValueAtTime(.0006,t+d);b.connect(g);if(p){p.pan.value=pan;g.connect(p).connect(dest)}else g.connect(dest);for(const c of det){const s=o.createOscillator();s.type=ty;s.frequency.value=f;s.detune.value=c;s.connect(b);s.start(t);s.stop(t+d+.02)}};
 const hit=(t,d,f,ty,v,hp)=>{const s=o.createBufferSource(),b=o.createBiquadFilter(),g=o.createGain();s.buffer=N;b.type=ty;b.frequency.value=f;b.Q.value=hp||.8;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(b).connect(g).connect(drums);s.start(t,R()*.5,d)};
 const kick=t=>{const s=o.createOscillator(),g=o.createGain();s.frequency.setValueAtTime(165,t);s.frequency.exponentialRampToValueAtTime(46,t+.09);g.gain.setValueAtTime(.95,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);s.connect(g).connect(drums);s.start(t);s.stop(t+.32);hit(t,.015,4000,'highpass',.25)};
 const mot=Array.from({length:8},()=>[0,2,4,4,5,7,9][R()*7|0]),rhy=[[0,.75,1.5,2,2.75,3.5],[0,.5,1.5,2,3,3.5],[0,.75,1.5,2.25,3,3.5]][R()*3|0];
 for(let bar=0;bar<BARS;bar++){const ph=bar>>2,t0=bar*4*B,ch=prog[bar%4],brk=ph===2,drop=ph===3||ph===1;
  for(let b=0;b<4;b++){const t=t0+b*B;if(!brk||bar===11&&b>1)kick(t);if(b%2&&!brk){hit(t,.16,1900,'bandpass',.5);hit(t+.012,.13,2600,'bandpass',.3)}if(!brk)hit(t+B/2,.07,8500,'highpass',.2);for(let k=0;k<4;k++)if(drop)hit(t+k*B/4,.025,10000,'highpass',k%2?.045:.08);
   if(!brk){syn.gain.setValueAtTime(.22,t);syn.gain.linearRampToValueAtTime(1,t+B*.62)}else syn.gain.setValueAtTime(1,t)}
  if(bar===11)for(let k=0;k<16;k++)hit(t0+k*B/4,.06,1800+k*160,'bandpass',.1+k*.022);if(bar===8||bar===0)hit(t0,1.6,6500,'highpass',.2);if(brk&&bar>9){const s=o.createBufferSource(),f=o.createBiquadFilter(),g=o.createGain();s.buffer=N;s.loop=true;f.type='bandpass';f.Q.value=1.5;const p=(bar-10)/2;f.frequency.setValueAtTime(500+p*3000,t0);f.frequency.exponentialRampToValueAtTime(500+(p+.5)*6500,t0+4*B);g.gain.setValueAtTime(.02+p*.07,t0);g.gain.linearRampToValueAtTime(.02+(p+.5)*.07,t0+4*B);s.connect(f).connect(g).connect(drums);s.start(t0);s.stop(t0+4*B)}
  const bn=hz(deg(ch,-1));if(!brk)for(let k=0;k<8;k++){const t=t0+k*B/2;if(style===0&&k%2===0)continue;if(style===1&&[0,4].includes(k))continue;note(t+(style===2?B/4*(k%2):0),B*.42,bn*(k===7?1.5:1),'sawtooth',.3,{cut:900,to:180,det:[-6,6],q:5});note(t,B*.4,bn/1,'sine',.34,{cut:400})}else note(t0,4*B,bn,'sine',.22,{cut:300,a:.2});
  const tri=[0,2,4,7].map(d=>deg(ch+d,1));if(brk)for(const[n,m]of tri.entries())note(t0,4*B*.98,hz(m),'sawtooth',.045,{cut:500+(bar-8)*700,to:900+(bar-8)*900,det:[-11,0,11],a:.35,pan:(n-1.5)*.35});
  if(drop)for(const s of[0,.75,1.5,2.5,3.25])for(const[n,m]of tri.entries())note(t0+s*B,B*.5,hz(m),'sawtooth',ph===3?.062:.042,{cut:ph===3?5200:2600,to:900,det:[-14,-6,6,14],pan:(n-1.5)*.4});
  for(let k=0;k<16;k++){if(brk&&k%2)continue;const m=tri[[0,1,2,3,2,1,3,2][(k+bar)%8]]+12;note(t0+k*B/4,B*.2,hz(m),'square',ph===0?.032:.022,{cut:2600,to:700,pan:Math.sin(k)*.5})}
  if(ph)rhy.forEach((s,k)=>{const d=mot[(k+(bar%2)*3)%8]+ch*(k%3===0?1:0)-(k%3===0?0:0),m=deg(d,2);note(t0+s*B,B*(k===rhy.length-1?.45:.62),hz(m),ph===3?'sawtooth':'triangle',ph===3?.085:.11,{cut:ph===3?4600:3000,to:1400,det:ph===3?[-9,0,9]:[0],pan:.1})})}
 return o.startRendering()}
window.compose=compose;
