// V45: measure a recent display cadence. A stable ~30 Hz callback stream is
// not 100% missed frames; neither can it prove the display/GPU is capped at 30.
export function cadence(samples){
 const a=samples.filter(x=>Number.isFinite(x)&&x>0&&x<=.25);
 if(!a.length)return null;
 const sorted=[...a].sort((x,y)=>x-y),p20=sorted[Math.floor((a.length-1)*.2)];
 const hz=p20>=.027&&p20<=.039?30:60;
 const period=1/hz;
 const fps=a.length/a.reduce((x,y)=>x+y,0);
 const late=a.filter(x=>x>period*1.48).length/a.length;
 return {fps,hz,late,unstable:late>.12||fps<hz*.85};
}
export function nextTier(state,sample,{min=2,max=4,mobile=true}={}){
 let {tier,rough=0,good=0,probe=false}=state;
 if(!sample)return {tier,rough,good,probe};
 if(sample.unstable){good=0;if(++rough>=2&&tier<max){tier++;rough=0}}
 else{
  rough=0;
  // One lighter-tier probe for a steady 30 Hz mobile stream. If it remains
  // at 30, don't keep degrading the picture just because of its cadence.
  if(mobile&&sample.hz===30&&!probe&&tier<max){if(++good>=2){tier++;probe=true;good=0}}
  else if(sample.hz===60&&sample.fps>=57&&sample.late<.035){if(++good>=10&&tier>min){tier--;good=0}}
  else good=0;
 }
 return {tier,rough,good,probe};
}
