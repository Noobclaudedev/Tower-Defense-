// All storage paths share this checked, main-first commit. Backups are best-effort:
// running out of room on a rolling backup must not prevent the primary from saving.
export function commitSave(storage, value, check, {rotate=false}={}) {
  const bad=check(value);
  if(bad)return {ok:false,why:'a check failed ('+bad+')',rotated:false};
  let serialized, previous;
  try {
    serialized=JSON.stringify(value);
    const roundTripProblem=check(JSON.parse(serialized));
    if(roundTripProblem)return {ok:false,why:'a check failed ('+roundTripProblem+')',rotated:false};
    previous=storage.getItem('ps-save');
    storage.setItem('ps-save',serialized);
    if(storage.getItem('ps-save')!==serialized)return {ok:false,why:'storage did not keep it',rotated:false};
  }catch(e){return {ok:false,why:'the device refused ('+(e?.name||'error')+')',rotated:false}}
  let rotated=false;
  if(rotate&&previous&&previous!==serialized)try{
    if(!check(JSON.parse(previous))){
      for(let i=3;i>1;i--){
        const old=storage.getItem('ps-save-'+(i-1));
        if(old&&!check(JSON.parse(old)))storage.setItem('ps-save-'+i,old);
      }
      storage.setItem('ps-save-1',previous);rotated=true;
    }
  }catch{/* Primary is already committed. */}
  return {ok:true,why:'',rotated};
}

// Do not mutate live inventory or remove a pending drop until its commit succeeds.
export function claimInbox(save,id,apply,persist) {
  if(!save.inbox?.some(x=>x.id===id))return null;
  const next=structuredClone(save), i=next.inbox.findIndex(x=>x.id===id);
  const [entry]=next.inbox.splice(i,1), result=apply(next,entry.o);
  if(!persist(next))return null;
  Object.assign(save,next);
  return result;
}
