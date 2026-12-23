// Display-only legal regions. Read the authoritative rule at each candidate interval.
// The board is split at its lane and river/extension boundaries.
import {canDrop,R,W,H} from './sim.js';
export function deployRegions(G,k){
 const out=[];
 for(const [x0,x1] of [[0,W/2],[W/2,W]]){
  let run=null;
  for(const [y0,y1] of [[0,150],[150,R-32],[R-32,R+32],[R+32,H]]){
   if(canDrop(G,0,k,(x0+x1)/2,(y0+y1)/2)){
    if(run&&run.y1===y0)run.y1=y1;
    else {run={x0,x1,y0,y1};out.push(run)}
   }else run=null;
  }
 }
 return out;
}
