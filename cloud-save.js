// Cloud copy of the save. Runs BEFORE the game so an empty phone loads its cloud save first.
// It never relies on phone storage surviving a page reload, and never lets a lower save replace a higher one.
window.__tdSave=(()=>{
const KEYS=['ps-save','ps-save-1','ps-save-2','ps-save-3'],WAIT=12000,mem={};
let doc=null,aside=null,linked=false,cloudJson='',cloudProg=-1,checked=0,cfg=null,pend=null,timer=0,busy=false,booted=false,restoring=false,status='starting';
const wait=ms=>new Promise(r=>setTimeout(r,ms)),limit=(p,ms)=>Promise.race([p,wait(ms).then(()=>{throw Error('timeout')})]);
const parse=j=>{try{const o=JSON.parse(j);return o&&typeof o==='object'?o:null}catch{return null}};
const stars=o=>Object.values(o.st||{}).reduce((a,b)=>a+(+b||0),0);
const prog=o=>o?(+o.L||1)*1e6+stars(o)*1e3+Math.min(999,Math.floor((+o.xp||0)/100)):-1;
const fresh=o=>!o||((+o.L||1)<=1&&!stars(o)&&!o.wins);
function get(k){if(k in mem)return mem[k];try{return localStorage.getItem(k)}catch{return null}}
// If the phone refuses storage, keep going from memory, but only once the cloud copy is protecting progress.
function set(k,v){try{localStorage.setItem(k,v);if(localStorage.getItem(k)===v){delete mem[k];return}}catch(e){if(!linked)throw e}if(!linked)throw Error('storage did not keep it');mem[k]=v}
const local=()=>{for(const k of KEYS){const o=parse(get(k));if(o)return o}return null};
const say=t=>{try{cfg&&cfg.note(t)}catch{}};
async function read(){const s=await limit(doc.get(),40000);if(!s.exists&&s.metadata?.fromCache)throw Error('not sure yet');cloudJson=s.exists?(s.data()?.json||''):'';cloudProg=prog(parse(cloudJson));checked=Date.now()}
async function connect(){
 if(!window.claude?.use){status='none';return false}
 for(let n=0;;n++){
  try{
   if(!doc){const[db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);if(!db||!user){status='none';return false}
    const id=await limit(user.id(),15000);if(!id){status='none';return false}doc=db.doc('data/users/'+id+'/save');aside=db.doc('data/users/'+id+'/save_damaged')}
   await read();status='ready';return true
  }catch{status='retrying';await wait([1500,4000,10000,30000][Math.min(n,3)])}
 }}
const ready=connect().catch(()=>{status='none';return false});
async function boot(start){
 const mine=local();
 if(fresh(mine)&&window.claude?.use){
  const lt=document.getElementById('lt'),was=lt?.textContent;if(lt)lt.textContent='Loading your saved progress\u2026';
  const got=await Promise.race([ready,wait(WAIT).then(()=>false)]);
  if(got&&cloudProg>prog(mine)){mem['ps-save']=cloudJson;try{localStorage.setItem('ps-save',cloudJson)}catch{}booted=true}
  if(lt)lt.textContent=was}
 start()}
function link(){linked=true;status='linked';push(JSON.stringify(cfg.local()))}
function offer(){ // the cloud is ahead of what is being played: bring it in without a reload
 if(restoring)return;restoring=true;linked=false;clearTimeout(timer);pend=null;
 cfg.restore(cloudJson,()=>{restoring=false;linked=true;status='linked';say('Your saved progress is back: level '+cfg.local().L);push(JSON.stringify(cfg.local()))})}
async function attach(c){
 cfg=c;const slow=setTimeout(()=>{if(!linked&&fresh(cfg.local()))say('Still looking for your saved progress\u2026')},4000);
 const ok=await ready;clearTimeout(slow);
 if(!ok){if(window.claude&&fresh(cfg.local()))setTimeout(()=>say("Cloud save isn't available here, so progress may not be kept."),3000);return status}
 const o=parse(cloudJson);
 if(cloudJson&&(!o||!cfg.valid(o))){try{await aside.set({json:cloudJson,at:Date.now()})}catch{return status}cloudProg=-1} // keep a damaged copy aside
 if(cloudProg>prog(cfg.local()))offer();else{link();if(booted)setTimeout(()=>say('Welcome back. Level '+cfg.local().L+' loaded.'),1200)}
 return status}
function push(j){if(!linked||j===cloudJson)return;pend=j;clearTimeout(timer);timer=setTimeout(()=>flush(false),800)}
async function flush(leaving){
 if(busy||pend===null||!linked)return;busy=true;clearTimeout(timer);
 while(pend!==null&&linked){
  const j=pend;
  try{
   if(!leaving&&Date.now()-checked>30000){await read();if(cloudProg>prog(parse(j))){busy=false;offer();return}}
   if(pend===j)pend=null;
   await limit(doc.set({json:j,at:Date.now()}),15000);cloudJson=j;cloudProg=prog(parse(j));checked=Date.now()
  }catch{if(pend===null)pend=j;timer=setTimeout(()=>flush(false),5000);break}
 }
 busy=false}
// A backup code the player restores on purpose wins over the cloud, even if it is lower.
async function force(j){if(!doc)return;clearTimeout(timer);pend=null;linked=false;try{await limit(doc.set({json:j,at:Date.now()}),8000)}catch{}}
addEventListener('visibilitychange',()=>{document.hidden&&flush(true)});addEventListener('pagehide',()=>flush(true));
const notes=[];let nid='';function match(m){if(!doc)return;notes.push(m);nid||=Date.now().toString(36);window.claude.use('db').then(db=>window.claude.use('user').then(u=>u.id()).then(id=>db.doc('data/users/'+id+'/matches_'+nid).set({list:notes.slice(-80)}))).catch(()=>{})}
return{match,get,set,boot,attach,push,force,get status(){return status}}})();
