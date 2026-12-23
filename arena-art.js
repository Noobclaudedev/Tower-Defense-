// V44 original Rivergate arena and spell sculpts. All geometry is visual only.
// The engine's tower coordinates, radius and damage are unmodified.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const cache=new Map(),B=new T.BoxGeometry(1,1,1),O=new T.OctahedronGeometry(1),I=new T.IcosahedronGeometry(1,1);
function kit(){
 const list=[];
 function add(base,c,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
  const g=base.clone();g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)));
  for(const a of Object.keys(g.attributes))if(a!=='position'&&a!=='normal')g.deleteAttribute(a);
  if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
  const cl=new T.Color(c),p=g.attributes.position,col=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){const f=T.MathUtils.clamp(.96+(p.getY(i)-y)/Math.max(.1,sy)*.085,.80,1.13);col.set([cl.r*f,cl.g*f,cl.b*f],i*3)}
  g.setAttribute('color',new T.BufferAttribute(col,3));list.push(g)
 }
 const box=(c,x,y,z,sx,sy,sz,ry=0,rx=0,rz=0)=>add(B,c,x,y,z,sx,sy,sz,rx,ry,rz);
 const cyl=(c,x,y,z,a,b,h,n=8,ry=0)=>{const g=new T.CylinderGeometry(a,b,h,n);add(g,c,x,y,z,1,1,1,0,ry);g.dispose()};
 const line=(c,a,b,r0,r1=r0)=>{const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),p=A.clone().addScaledVector(d,.5),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize()));const g=new T.CylinderGeometry(r1,r0,d.length(),7);add(g,c,p.x,p.y,p.z,1,1,1,e.x,e.y,e.z);g.dispose()};
 const gem=(c,x,y,z,sx,sy,sz,ry=0,rx=0)=>add(O,c,x,y,z,sx,sy,sz,rx,ry);
 const finish=()=>{const g=mergeGeometries(list);list.forEach(q=>q.dispose());g.computeBoundingSphere();return g};
 return {add,box,cyl,line,gem,finish}
}
export function rivergateTower(big,s){
 const id='tower'+big+s;if(cache.has(id))return cache.get(id);
 const {box,cyl,gem,finish}=kit(),base=0x465869,stone=0x788b99,light=0xa8bac4,deep=0x243744,team=s?0xbc493e:0x2869b5,shade=s?0x783328:0x21446e,gold=0xc4a366;
 if(!big){
  cyl(base,0,.07,0,.61,.67,.14,8);cyl(light,0,.16,0,.57,.61,.10);
  cyl(stone,0,.69,0,.43,.52,.96);cyl(deep,0,.36,0,.526,.53,.035);cyl(light,0,.98,0,.50,.46,.12);
  cyl(base,0,1.12,0,.56,.48,.16);cyl(team,0,1.22,0,.54,.54,.10);cyl(light,0,1.30,0,.60,.55,.10);
  for(let i=0;i<8;i++){let a=i*Math.PI/4;box(stone,Math.sin(a)*.51,1.42,Math.cos(a)*.51,.24,.23,.23,a);box(light,Math.sin(a)*.53,1.55,Math.cos(a)*.53,.27,.05,.25,a)}
  for(let i=0;i<4;i++){let a=i*Math.PI/2,x=Math.sin(a),z=Math.cos(a);box(deep,x*.479,.69,z*.479,.20,.40,.047,a);box(light,x*.504,.91,z*.504,.23,.08,.045,a);box(team,x*.51,.40,z*.51,.25,.30,.04,a);gem(gold,x*.538,.42,z*.538,.08,.12,.04,a)}
 }else{
  box(base,0,.065,0,1.85,.13,1.48);box(light,0,.18,0,1.76,.14,1.42);box(stone,0,.63,0,1.54,.87,1.18);box(deep,0,.35,0,1.58,.07,1.22);box(light,0,1.06,0,1.68,.15,1.28);
  for(const x of[-.61,.61])for(const z of[-.48,.48]){
   cyl(stone,x,.76,z,.29,.36,1.15,8);cyl(base,x,1.24,z,.34,.28,.12);cyl(light,x,1.32,z,.37,.32,.10);cyl(shade,x,1.41,z,.32,.36,.10);cyl(team,x,1.61,z,0,.36,.37,8);gem(gold,x,1.81,z,.06,.11,.06)
   box(deep,x,.88,z+Math.sign(z)*.30,.12,.25,.04);box(light,x,1.03,z+Math.sign(z)*.32,.18,.065,.04)
  }
  box(shade,0,1.15,0,1.08,.15,1.10);cyl(team,0,1.40,0,.05,.80,.47,4,Math.PI/4);
  for(const sgn of[-1,1]){box(deep,0,.46,sgn*.61,.50,.56,.05);box(gold,0,.75,sgn*.65,.57,.08,.07);box(team,0,.92,sgn*.655,.35,.21,.055);gem(gold,0,.93,sgn*.70,.12,.14,.06)}
 }
 const g=finish();cache.set(id,g);return g
}
export function rivergateBridges(){
 const id='bridges';if(cache.has(id))return cache.get(id);
 const {box,cyl,gem,finish}=kit(),deck=0x8799a6,edge=0x586e80,trim=0xc0a474;
 for(const x of[-90,90]){
  box(edge,x,0,0,46,8,79);box(deck,x,4,0,43,5,78);
  for(let i=0;i<7;i++)box(i%2?0xa3b3ba:0x96a7b0,x,6.5,-34+i*11.3,41,1.1,10.8);
  for(const d of[-1,1]){box(edge,x+d*22,8,0,3.5,4,77);box(trim,x+d*22,10.4,0,2.9,1,77);
   for(const z of[-35,35]){cyl(edge,x+d*23,11,z,3.3,4.3,13,6);cyl(trim,x+d*23,18,z,3.6,3.6,2,6);gem(0x8bc9e2,x+d*23,21,z,2.8,3.5,2.8)}
  }
 }
 const g=finish();cache.set(id,g);return g
}
export function spellArt(k){
 const id='spell'+k;if(cache.has(id))return cache.get(id);
 const {add,box,cyl,line,gem,finish}=kit();
 if(k==='meteor'){
  add(I,0x4e302a,0,0,0,12,12,12);for(let i=0;i<7;i++){let a=i*2.399,b=(i%3-1)*.85,x=Math.cos(a)*9,z=Math.sin(a)*9;gem(i%2?0xffb744:0xf1672e,x,b*10,z,4.3,5.1,4.4,a);line(0xff8d36,[x,b*10,z],[x*.5,b*10+7,z*.5],.75,.32)}
  gem(0xffd386,0,11,0,5,6,5)
 }else if(k==='frost'){
  gem(0x8ed7f5,0,0,0,5,7,3.2);for(let i=0;i<6;i++){let a=i*Math.PI/3,dx=Math.cos(a),dy=Math.sin(a);line(0xe2faff,[dx*3,dy*3,0],[dx*14,dy*14,0],1.05,.35);
   for(const d of[-1,1]){let b=a+d*.68;line(0xb4e8fb,[dx*9,dy*9,0],[dx*9+Math.cos(b)*5,dy*9+Math.sin(b)*5,0],.85,.22)}
   gem(0xc4f1ff,dx*14,dy*14,0,1.9,2.6,1.6,0,a-Math.PI/2)
  }
 }else{
  for(let i=0;i<12;i++){let a=i*Math.PI/6,b=a+Math.PI/6,A=[Math.cos(a)*8,Math.sin(a)*8,0],D=[Math.cos(b)*8,Math.sin(b)*8,0];line(0x447b35,A,D,1.4,1.4);line(0x9aca53,A,[Math.cos(a+.20)*12,Math.sin(a+.20)*12,3],1.1,.05);gem(0x75b652,Math.cos(a)*6,Math.sin(a)*6,2,2.8,1.3,1.8,0,a)}
  gem(0x7aa652,0,0,0,4,6,3)
 }
 const geometry=finish();cache.set(id,geometry);return geometry
}
export function spellSigil(k){
 const id='sigil'+k;if(cache.has(id))return cache.get(id);
 const {line,gem,finish}=kit();const c=k==='frost'?0x92ebff:k==='meteor'?0xffb35c:0x9ee85e,n=k==='frost'?6:8;
 for(let i=0;i<n;i++){const a=i*Math.PI*2/n,p=[Math.cos(a)*.22,0,Math.sin(a)*.22],q=[Math.cos(a)*.95,0,Math.sin(a)*.95];line(c,p,q,.035,.018);for(const d of[-1,1]){const b=a+d*.45;line(c,[Math.cos(a)*.56,0,Math.sin(a)*.56],[Math.cos(b)*.77,0,Math.sin(b)*.77],.028,.014)}}
 const g=finish();cache.set(id,g);return g
}
