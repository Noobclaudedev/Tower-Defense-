// V44: original articulated battlefield miniatures. No imported character meshes.
// Geometry is created once per palette and rigid-skinned to six animated joints.
// Two draws (color + ink) per fighter; Havoc's held bomb is a separate prop.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const REDONE=Object.freeze(['grimm','shade','havoc','volt','kage','bone','brunt','balm','brine','gaff']);
const colors={
 grimm:[0x2456ad,0x14253f,0xb1c3d7,0xe6b44c,0x74e4ff],
 shade:[0x1b778c,0x102632,0x7795a6,0x51bbd2,0x60ffe2],
 havoc:[0xd6651c,0x4c2823,0x9b7055,0xf7bc56,0xffcd6e],
 volt:[0x6335c2,0x241643,0x9e75e6,0xe6b851,0xe7afff],
 kage:[0x9f1f64,0x351327,0x9e729c,0xe3b75e,0xff9cdb],
 bone:[0xd8ceb5,0x332e35,0xe3d9bd,0xa57945,0x8cddff],
 brunt:[0x304d8b,0x263346,0x9cb2c3,0xbba066,0x92deff],
 balm:[0x77c9ad,0x1d6665,0xdedfd5,0xd9b86e,0xb5ffd6],
 brine:[0x2b92ae,0x164963,0x9fced6,0xe4ba72,0xa9f8ff],
 gaff:[0x36647c,0x182a37,0x8eabb9,0x82cff4,0x69e4ff]
};
const CACHE=new Map(),S=new T.SphereGeometry(1,12,8),B=new T.BoxGeometry(1,1,1),D=new T.OctahedronGeometry(1),CY=new T.CylinderGeometry(1,1,1,10),CO=new T.ConeGeometry(1,1,10);
const rad=Math.PI/180;
const ink=new T.MeshBasicMaterial({color:0x101827,side:T.BackSide});
ink.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.018;')};
function palette(k,team,fit){
 const [main,deep,steel,gold,glow]=colors[k],p={main,deep,steel,gold,glow,team,ink:0x111723,skin:0xdca57f,cream:0xf4e6cb,leather:0x80513a};
 if(fit){p.main=fit.body[1];p.deep=fit.body[0];p.steel=fit.steel;p.gold=fit.gold;p.glow=fit.glow}
 return p
}
const REST=[[0,0,0],[0,.76,0],[0,1.60,0],[-.54,1.38,0],[.54,1.38,0],[-.27,.72,0],[.27,.72,0]];
const parent=[-1,0,1,1,1,0,0];
function meshData(k,team,fit){
 const key=[k,team,fit?.n||''].join(':');if(CACHE.has(key))return CACHE.get(key);
 const p=palette(k,team,fit),parts=[],props=[];
 let dest=parts;
 const add=(base,color,bone,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{
  const g=base.clone(),q=new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),m=new T.Matrix4().compose(new T.Vector3(x,y,z),q,new T.Vector3(sx,sy,sz));g.applyMatrix4(m);
  for(const name of Object.keys(g.attributes))if(name!=='position'&&name!=='normal')g.deleteAttribute(name);
  if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
  const a=g.attributes.position,c=new T.Color(color),n=a.count,cs=new Float32Array(n*3),ids=new Uint16Array(n*4),weights=new Float32Array(n*4);
  // Hand-painted top-to-bottom value variation gives each piece a readable rounded form.
  for(let i=0;i<n;i++){const dy=(a.getY(i)-y)/Math.max(.12,Math.abs(sy)),f=T.MathUtils.clamp(.94+dy*.17,.74,1.12);cs.set([c.r*f,c.g*f,c.b*f],i*3);ids[i*4]=bone;weights[i*4]=1}
  g.setAttribute('color',new T.BufferAttribute(cs,3));g.setAttribute('skinIndex',new T.BufferAttribute(ids,4));g.setAttribute('skinWeight',new T.BufferAttribute(weights,4));dest.push(g);
 };
 const ell=(b,c,x,y,z,sx,sy,sz,rx=0,rz=0)=>add(S,c,b,x,y,z,sx,sy,sz,rx,0,rz);
 const box=(b,c,x,y,z,sx,sy,sz,rz=0)=>add(B,c,b,x,y,z,sx,sy,sz,0,0,rz);
 const gem=(b,c,x,y,z,sx,sy,sz,rz=0)=>add(D,c,b,x,y,z,sx,sy,sz,0,0,rz);
 const beam=(b,c,a,d,r0,r1=r0)=>{
  const A=new T.Vector3(...a),Q=new T.Vector3(...d),delta=Q.clone().sub(A),pos=A.addScaledVector(delta,.5),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.clone().normalize()),e=new T.Euler().setFromQuaternion(q);
  const g=new T.CylinderGeometry(r1,r0,delta.length(),9);add(g,c,b,pos.x,pos.y,pos.z,1,1,1,e.x,e.y,e.z);g.dispose()
 };
 const plate=(b,c,pts,x,y,z,depth=.09,bevel=.025,rx=0,ry=0,rz=0)=>{
  const sh=new T.Shape();pts.forEach(([a,d],i)=>i?sh.lineTo(a,d):sh.moveTo(a,d));sh.closePath();
  const g=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1,curveSegments:2});
  g.translate(0,0,-depth/2);add(g,c,b,x,y,z,1,1,1,rx,ry,rz);g.dispose()
 };
 const shieldPts=[[-.34,.47],[.34,.47],[.42,.26],[.34,-.25],[0,-.47],[-.34,-.25],[-.42,.26]];
 const belt=(w=.46)=>{ell(1,p.deep,0,.83,0,w,.14,.32);box(1,p.gold,0,.84,.32,.24,.20,.10);box(1,p.deep,0,.84,.385,.12,.10,.045)};
 const legs=(w=.19,boot=p.deep)=>{for(let i=0;i<2;i++){const b=i+5,x=i?.27:-.27;ell(b,p.main,x,.47,0,w,.30,w*1.03);ell(b,p.steel,x,.32,.12,w*1.08,.13,w*.84);ell(b,boot,x,.14,.105,w*1.18,.16,w*1.8);box(b,p.deep,x,.065,.11,w*2.05,.09,w*2.7)}};
 const torso=(w=.49,h=.43,c=p.main)=>{ell(1,p.deep,0,.99,0,w*.94,h,.34);ell(1,c,0,1.14,.025,w,h,.36);ell(1,p.steel,0,1.38,.04,w*.72,.10,.30);belt(w*.94)};
 const arm=(b,x,w=.18,c=p.main)=>{ell(b,c,x,1.21,0,w,.23,w);ell(b,p.deep,x*1.06,1.00,.02,w*.87,.17,w*.94);ell(b,p.steel,x*1.06,.98,.09,w*.99,.12,w);ell(b,p.skin,x*1.06,.79,.08,w*.90,.14,w*.9)};
 const arms=(w=.18)=>{arm(3,-.54,w);arm(4,.54,w)};
 const cape=(c,w=.47)=>plate(1,c,[[-w,.38],[w,.38],[w*1.1,-.42],[.06,-.57],[-w*.93,-.46]],0,1.03,-.32,.07,.025,.10);
 const visor=(c=p.glow,y=1.83,z=.39,w=.15)=>{plate(2,p.ink,[[-.38,.12],[.38,.12],[.31,-.13],[-.31,-.13]],0,y,z,.06,.02);for(const d of[-1,1])plate(2,c,[[-w,.02],[w,.055],[w*.62,-.045],[-w*.72,-.05]],d*.17,y+.01,z+.056,.026,.008,0,0,d*.12)};
 const hood=(c=p.main)=>{ell(2,c,0,1.79,0,.44,.50,.38);ell(2,p.deep,0,1.78,.13,.39,.33,.31);visor();plate(2,c,[[-.46,.18],[0,.39],[.46,.18],[.34,.02],[0,.15],[-.34,.02]],0,1.93,.31,.09,.025);ell(2,c,0,1.60,.16,.42,.16,.29)};
 const face=(c=p.skin)=>{ell(2,c,0,1.82,.04,.32,.33,.31);for(const d of[-1,1]){ell(2,p.cream,d*.125,1.86,.310,.085,.09,.025);ell(2,p.ink,d*.125,1.855,.334,.046,.060,.021);ell(2,p.cream,d*.14,1.887,.354,.016,.022,.009)}ell(2,c,0,1.77,.35,.065,.055,.07)};
 const shoulder=(w=.25)=>{for(const d of[-1,1]){const b=d<0?3:4;ell(b,p.deep,d*.55,1.39,0,w*1.24,w*.78,w*1.10);ell(b,p.steel,d*.55,1.44,.02,w*1.20,w*.65,w*1.05);ell(b,p.main,d*.55,1.50,.015,w*.93,w*.51,w*.85);gem(b,p.gold,d*.63,1.48,.19,w*.27,w*.29,.05)}};
 const blade=(b,x,y,z,angle=0,short=false)=>{
  const h=short?.64:.82;plate(b,p.steel,[[-.12,-h*.70],[-.19,h*.16],[0,h*.48],[.12,h*.12],[.09,-h*.70]],x,y,z,.065,.018,0,0,angle);
  plate(b,0xe4fbff,[[-.065,-h*.65],[-.135,h*.15],[0,h*.48],[.02,h*.11]],x,y,z+.045,.02,.004,0,0,angle);
  box(b,p.gold,x,y-h*.60,z,.28,.08,.13,angle);beam(b,p.deep,[x,y-h*.75,z],[x,y-h*.98,z],.055)
 };
 const wand=(b,x,z,c=p.glow)=>{beam(b,p.leather,[x,.25,z],[x,2.13,z],.065,.052);beam(b,p.gold,[x,1.88,z],[x,2.12,z],.10,.10);gem(b,c,x,2.22,z,.20,.26,.20);for(const d of[-1,1])beam(b,p.gold,[x+d*.16,2.08,z],[x+d*.18,2.27,z],.035,.018)};
 const hat=(c,big=true)=>{ell(2,p.deep,0,1.99,0,big?.71:.54,.075,big?.64:.50);ell(2,c,0,2.02,0,big?.68:.52,.095,big?.60:.47);add(CO,c,2,-.06,2.27,-.04,.40,.64,.39,0,0,.24);add(CO,c,2,-.25,2.54,-.045,.16,.35,.16,0,0,.65);ell(2,p.gold,0,2.082,0,.43,.064,.41);box(2,p.gold,0,2.09,.41,.24,.20,.09);box(2,p.deep,0,2.09,.465,.13,.105,.03)};
 // Hand-authored silhouettes: original card portrait design language.
 if(k==='grimm'){
  legs(.23);torso(.57,.46);arms(.24);shoulder(.32);cape(p.team,.51);
  plate(1,p.steel,[[-.47,.18],[0,.25],[.47,.18],[.37,-.18],[0,-.39],[-.37,-.18]],0,1.19,.33,.09,.035);plate(1,p.main,[[-.36,.12],[0,.18],[.36,.12],[.27,-.13],[0,-.30],[-.27,-.13]],0,1.19,.40,.055,.015);gem(1,p.gold,0,1.21,.47,.13,.15,.055);
  ell(2,p.ink,0,1.82,0,.49,.40,.43);ell(2,p.main,0,1.92,0,.49,.40,.43);ell(2,p.steel,0,1.82,.005,.51,.16,.44);visor(p.glow,1.80,.41,.14);plate(2,p.steel,[[-.48,.13],[0,.26],[.48,.13],[.40,-.015],[0,.09],[-.40,-.015]],0,1.94,.39,.07,.018);box(2,p.gold,0,2.26,0,.11,.18,.12);
  plate(2,p.team,[[-.08,-.03],[.07,.03],[.46,.13],[.58,.33],[.32,.31],[.01,.19]],-.04,2.33,-.05,.13,.03,0,0,.13);
  plate(3,p.steel,shieldPts,-.59,1.03,.40,.15,.055);plate(3,p.main,shieldPts.map(([x,y])=>[x*.83,y*.84]),-.59,1.03,.50,.07,.025);gem(3,p.gold,-.59,1.05,.57,.19,.26,.12);
  for(const a of[[-.78,1.30],[-.40,1.30],[-.73,.85],[-.45,.85]])gem(3,p.gold,a[0],a[1],.57,.05,.05,.035);
  blade(4,.68,1.11,.19,-.24);
 }else if(k==='shade'){
  legs(.17);torso(.38,.39);arms(.16);cape(p.team,.35);hood();ell(2,p.main,0,1.82,-.13,.43,.47,.26);
  plate(2,p.glow,[[-.38,.02],[-.12,.07],[.12,.04],[.38,.08],[.40,-.015],[-.38,-.025]],0,1.81,.49,.018,.003);
  ell(1,p.steel,0,1.19,.30,.32,.29,.07);gem(1,p.glow,0,1.25,.37,.075,.09,.03);
  // Crossbow stocks, sweeping cyan limbs and a clear glowing bolt.
  box(4,p.deep,.44,1.01,.53,.18,.13,.69);box(4,p.steel,.44,1.08,.59,.09,.06,.56);
  for(const d of[-1,1]){beam(4,p.steel,[.44,1.01,.59],[.44+d*.28,1.02,.74],.055,.037);beam(4,p.glow,[.44+d*.28,1.02,.74],[.44,1.02,.35],.015,.015)}
  beam(4,p.glow,[.44,1.11,.36],[.44,1.11,.97],.024,.010);
 }else if(k==='havoc'){
  legs(.19,0x3c2925);torso(.46,.42,0x986041);arms(.22);cape(p.main,.39);ell(1,p.main,0,1.49,.04,.44,.14,.33);
  ell(2,0x46312b,0,1.82,0,.42,.39,.36);ell(2,p.leather,0,1.92,-.02,.43,.33,.34);box(2,p.deep,0,1.89,.33,.80,.16,.12);
  for(const d of[-1,1]){ell(2,p.gold,d*.19,1.89,.35,.17,.17,.095);ell(2,p.ink,d*.19,1.89,.42,.135,.135,.05);ell(2,p.glow,d*.19,1.89,.48,.10,.10,.035);ell(2,p.steel,d*.39,1.83,-.015,.11,.20,.17)}
  plate(2,p.main,[[-.37,.06],[.37,.06],[.27,-.20],[0,-.26],[-.30,-.18]],0,1.67,.31,.115,.025);
  plate(1,p.main,[[-.30,.30],[0,.18],[.24,-.23],[-.10,-.35]],-.20,1.25,.31,.07,.025);box(1,p.leather,-.37,.85,.26,.22,.27,.16);box(1,p.gold,-.37,.91,.36,.16,.06,.03);
  dest=props;ell(4,p.ink,.55,1.02,.27,.32,.32,.32);ell(4,0x38404b,.53,1.06,.31,.30,.28,.27);box(4,p.gold,.55,1.34,.27,.15,.12,.15);beam(4,0xd5a75c,[.55,1.37,.27],[.70,1.52,.28],.028,.018);gem(4,0xffa72d,.70,1.53,.28,.087,.11,.08);ell(4,p.cream,.55,1.04,.566,.12,.13,.035);for(const d of[-1,1])ell(4,p.ink,.55+d*.045,1.06,.597,.033,.035,.01);box(4,p.cream,.55,.95,.585,.12,.055,.03);dest=parts;
 }else if(k==='volt'||k==='balm'){
  const heal=k==='balm';legs(.15);torso(.39,.37);arms(.16);cape(heal?p.main:p.deep,.47);
  plate(1,p.main,[[-.32,.25],[.32,.25],[.48,-.40],[.29,-.49],[-.34,-.49],[-.50,-.36]],0,.76,.16,.31,.035);plate(1,p.gold,[[-.31,.25],[-.24,.25],[-.36,-.39],[-.44,-.37]],0,.77,.35,.035,.008);plate(1,p.gold,[[.24,.25],[.31,.25],[.44,-.37],[.36,-.39]],0,.77,.35,.035,.008);belt(.38);
  if(heal){face();ell(2,p.deep,0,1.82,-.13,.36,.35,.23)}else{ell(2,p.deep,0,1.79,0,.34,.38,.31);visor(p.glow,1.80,.31,.115)}
  hat(heal?p.cream:p.main,true);ell(2,heal?p.main:p.main,0,1.57,.10,.34,.11,.27);wand(4,.60,.19);
  if(heal){box(1,p.cream,0,1.15,.36,.29,.08,.045);box(1,p.cream,0,1.15,.36,.08,.29,.045)}
  else {gem(1,p.gold,0,1.19,.36,.13,.15,.045);gem(1,p.glow,0,1.19,.405,.07,.10,.025)}
 }else if(k==='kage'){
  legs(.17);torso(.38,.36);arms(.17);hood();cape(p.main,.40);
  plate(2,p.main,[[-.37,.08],[-.64,.30],[-.78,.49],[-.43,.32],[-.08,.18]],0,1.69,-.12,.10,.025,0,0,.03);
  for(const y of[2.10,2.20]){beam(2,p.cream,[-.09,y,.29],[.09,y+.05,.30],.018);beam(2,p.cream,[.09,y,.29],[-.09,y+.05,.30],.018)}
  for(const d of[-1,1]){const b=d<0?3:4;ell(b,p.steel,d*.54,1.37,0,.20,.13,.19);blade(b,d*.64,1.04,.15,d*.68,true)}
  plate(1,p.deep,[[-.34,.16],[.32,.30],[.25,.09],[-.32,-.16]],0,1.16,.36,.08,.02);gem(1,p.gold,.12,1.19,.42,.10,.13,.035);
 }else if(k==='bone'){
  // Exaggerated skull and rib cage so individual Rattlers remain legible.
  for(const d of[-1,1]){const i=d<0?5:6,b=d<0?3:4;beam(i,p.cream,[d*.24,.68,0],[d*.23,.37,0],.095);beam(i,p.cream,[d*.23,.35,0],[d*.26,.13,.04],.075);ell(i,p.cream,d*.26,.11,.13,.13,.10,.20);beam(b,p.cream,[d*.52,1.33,0],[d*.58,1.11,.03],.105);beam(b,p.cream,[d*.58,1.12,.03],[d*.62,.88,.13],.075);ell(b,p.cream,d*.62,.87,.13,.14,.13,.13)}
  ell(1,p.deep,0,.86,0,.34,.16,.26);beam(1,p.cream,[0,.87,0],[0,1.52,0],.09);for(const yy of[1.04,1.18,1.33]){ell(1,p.cream,0,yy,0,.34,.09,.25);ell(1,p.deep,0,yy,.20,.22,.045,.08)}ell(1,p.team,0,1.47,.03,.37,.12,.30);plate(1,p.team,[[-.22,.12],[.22,.12],[0,-.35]],0,1.42,.28,.055,.02);
  ell(2,p.cream,0,1.91,0,.46,.43,.35);ell(2,p.main,0,1.74,.16,.395,.20,.29);ell(2,p.ink,0,1.66,.29,.28,.10,.09);for(let j=-2;j<=2;j++){box(2,p.cream,j*.095,1.69,.36,.07,.11,.06);box(2,p.cream,j*.095,1.61,.36,.07,.055,.06)}
  for(const d of[-1,1]){ell(2,p.ink,d*.18,1.91,.29,.17,.15,.08);ell(2,p.glow,d*.18,1.90,.357,.077,.056,.026)}gem(2,p.deep,0,1.78,.333,.07,.08,.03);
 }else if(k==='brunt'){
  legs(.24);torso(.52,.43);arms(.25);shoulder(.29);face();ell(2,p.steel,0,1.99,-.03,.40,.29,.33);plate(2,p.deep,[[-.43,.1],[0,.22],[.43,.1],[.25,-.08],[-.25,-.08]],0,1.96,.28,.10,.02);
  for(const d of[-1,1]){beam(2,p.cream,[d*.36,1.99,0],[d*.50,2.23,-.02],.11,.03);const b=d<0?3:4;ell(b,p.deep,d*.58,.91,.12,.32,.32,.28);ell(b,p.steel,d*.58,.94,.14,.32,.28,.27);for(const o of[-1,0,1])gem(b,p.gold,d*.58+o*.105,.98,.37,.055,.075,.075)}
  gem(1,p.gold,0,1.18,.37,.13,.17,.05);
 }else if(k==='brine'){
  legs(.20);torso(.52,.43);arms(.21);shoulder(.30);cape(p.team,.43);face();
  ell(2,p.main,0,1.99,-.03,.47,.36,.38);plate(2,p.steel,[[-.45,.13],[-.24,.33],[.24,.33],[.45,.13],[.31,-.04],[0,.10],[-.31,-.04]],0,1.94,.34,.11,.03);
  plate(2,p.main,[[-.44,.14],[.44,.14],[.29,-.17],[0,-.24],[-.29,-.17]],0,1.66,.33,.10,.025);
  plate(1,p.steel,[[-.43,.17],[0,.28],[.43,.17],[.31,-.22],[0,-.32],[-.31,-.22]],0,1.19,.34,.08,.03);gem(1,0xed6d60,0,1.22,.45,.15,.15,.06);
  plate(3,p.steel,shieldPts,-.58,1.04,.39,.15,.05);plate(3,p.main,shieldPts.map(([x,y])=>[x*.79,y*.84]),-.58,1.04,.49,.07,.02);gem(3,p.gold,-.58,1.04,.56,.18,.23,.09);blade(4,.60,1.12,.20,-.25);
 }else if(k==='gaff'){
  legs(.19);torso(.44,.42);arms(.20);shoulder(.20);cape(p.team,.35);
  ell(2,p.steel,0,1.83,0,.42,.42,.38);ell(2,p.deep,0,1.70,.14,.39,.22,.27);plate(2,p.ink,[[-.39,.11],[.39,.11],[.32,-.10],[-.32,-.10]],0,1.84,.34,.10,.018);plate(2,p.glow,[[-.34,.04],[.34,.04],[.32,-.035],[-.32,-.035]],0,1.85,.423,.04,.01);
  for(const d of[-1,1])ell(2,p.deep,d*.40,1.86,0,.1,.16,.15);gem(1,p.glow,0,1.24,.37,.1,.12,.05);
  beam(4,p.deep,[.59,.38,.17],[.59,1.75,.17],.075,.06);beam(4,p.gold,[.59,.63,.17],[.59,.80,.17],.09,.09);
  plate(4,p.steel,[[-.09,-.20],[-.09,.23],[.12,.40],[.34,.34],[.43,.15],[.36,-.12],[.20,.14],[.08,.19],[.07,-.26]],.59,1.8,.17,.12,.026);
 }
 // Geometry and skin weights are shared; only skeleton and one material per unit vary.
 const finish=a=>{const g=mergeGeometries(a);a.forEach(x=>x.dispose());g.computeBoundingSphere();return g};
 const out={body:finish(parts),prop:props.length?finish(props):null};CACHE.set(key,out);return out
}

export function createFighter(k,s,team,fit,clips,gh=false){
 const {body,prop}=meshData(k,team,fit),m=new T.Group(),o=new T.Group(),bones=REST.map(()=>new T.Bone());
 bones.forEach((b,i)=>{const v=REST[i],j=parent[i],par=j<0?[0,0,0]:REST[j];b.position.set(v[0]-par[0],v[1]-par[1],v[2]-par[2]);if(j>=0)bones[j].add(b);b.name='v44_'+i});
 m.add(bones[0]);o.add(m);m.updateMatrixWorld(true);const sk=new T.Skeleton(bones),mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.52,metalness:.12,envMapIntensity:1.12});
 const mesh=(geo,mt,role)=>{const x=new T.SkinnedMesh(geo,mt);m.add(x);x.bind(sk);x.frustumCulled=false;x.userData.role=role;return x};
 mesh(body,mat,'body');const stroke=mesh(body,ink,'ink');stroke.visible=!gh;
 const bomb=prop?mesh(prop,mat,'prop'):null;
 const actions={},act=n=>actions[n]??={timeScale:1},state={name:'Idle',t:0,once:false};
 let angle=0;
 const reset=()=>{bones.forEach((b,i)=>{b.rotation.set(0,0,0);const v=REST[i],j=parent[i],par=j<0?[0,0,0]:REST[j];b.position.set(v[0]-par[0],v[1]-par[1],v[2]-par[2])})};
 function pose(){
  reset();const n=state.name,t=state.t,d=Math.max(.25,clips[n]?.duration||1),a=Math.min(1,t/d),e=Math.sin(Math.PI*a),w=Math.sin(t*9.5),c=Math.cos(t*9.5),[root,chest,head,l,r,ll,rr]=bones;
  root.position.y=.014*Math.sin(t*4);chest.rotation.y=.045*Math.sin(t*3);head.rotation.y=.06*Math.sin(t*2.5);
  l.rotation.z=-.10;r.rotation.z=.10;
  if(/Walk|Run/.test(n)){ll.rotation.x=w*.61;rr.rotation.x=-w*.61;l.rotation.x=-w*.51;r.rotation.x=w*.51;root.position.y=.075*Math.abs(c);chest.rotation.y=w*.10;head.rotation.y=-w*.04}
  else if(/Death/.test(n)){root.rotation.x=-Math.PI*.47*Math.sin(a*Math.PI*.5);root.position.y=.14*e;chest.rotation.z=.18*a;l.rotation.x=-.6*a;r.rotation.x=-.75*a;ll.rotation.x=.35*a;rr.rotation.x=.35*a}
  else if(/Spawn|Jump_Land/.test(n)){root.position.y=.20*Math.sin(a*Math.PI);ll.rotation.x=rr.rotation.x=-e*.25;l.rotation.x=r.rotation.x=-e*.22}
  else if(/Cheer|Taunt/.test(n)){l.rotation.x=r.rotation.x=-1.4*Math.abs(w);root.position.y=.15*Math.abs(w)}
  else if(/Shoot|Aiming/.test(n)&&k==='shade'){r.rotation.x=-.64-e*.25;l.rotation.x=-.50;chest.rotation.y=-.13+e*.09}
  else if(/Throw/.test(n)){r.rotation.x=-.3-e*2.3;chest.rotation.y=-e*.38;root.position.y=.045*e;l.rotation.x=-e*.25}
  else if(/Spellcast/.test(n)){r.rotation.x=-.30-e*1.05;l.rotation.x=-e*1.42;chest.rotation.y=e*.18;root.position.y=.08*e}
  else if(/Attack|Stab|Slice|Punch|Chop/.test(n)){r.rotation.x=-.27-e*1.50;r.rotation.z=.12-e*.75;l.rotation.x=-.26-(k==='kage'?e*1.40:e*.22);chest.rotation.y=Math.sin(a*Math.PI*2)*.42;root.rotation.x=e*.13;root.position.y=.045*e}
  else if(k==='shade'){r.rotation.x=-.65;l.rotation.x=-.45}
  else if(k==='grimm'||k==='brine'){l.rotation.x=-.19;r.rotation.x=-.12}
  else if(k==='havoc')r.rotation.x=-.28;
 }
 pose();
 const mx={update(dt){state.t+=dt*(act(state.name).timeScale||1);if(!state.once&&state.t>600)state.t%=60;pose()},stopAllAction(){state.name='Idle';state.t=0;state.once=false;pose()}};
 const custom={set(n,{once=false,speed=1,from=0}={}){state.name=n;state.t=from;state.once=!!once;act(n).timeScale=speed;pose()},state};
 return {o,m,mat,mx,act,custom,cur:null,k,s,gh,bomb,hand:null,orb:null}
}
