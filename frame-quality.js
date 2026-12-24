// Picture quality follows real stutter. A steady 30 frames a second is a normal phone rhythm, not a reason to blur the picture.
export function cadence(samples){
 const a=samples.filter(x=>Number.isFinite(x)&&x>0&&x<=.25);if(!a.length)return null;
 const sorted=[...a].sort((x,y)=>x-y),p20=sorted[Math.floor((a.length-1)*.2)],hz=p20>=.027&&p20<=.039?30:60,period=1/hz;
 const fps=a.length/a.reduce((x,y)=>x+y,0),late=a.filter(x=>x>period*1.48).length/a.length;
 return{fps,hz,late,unstable:late>.12||fps<hz*.85}}
export function nextTier(state,s,{min=1,max=4}={}){let{tier,rough=0,good=0}=state;if(!s)return{tier,rough,good};
 if(s.unstable){good=0;if(++rough>=3&&tier<max){tier++;rough=0}}else{rough=0;if(s.late<.035&&++good>=10&&tier>min){tier--;good=0}}
 return{tier,rough,good}}
