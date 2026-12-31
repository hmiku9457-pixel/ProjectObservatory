import {applyAttempt,singleFlight} from "./snapshot.mjs";
import {withTimeout} from "./timeout.mjs";
import {refreshDue} from "./temporal.mjs";
export function createRefreshCoordinator(sources,{clock=()=>new Date(),initial={},store=null,timeoutMs=10000}={}){const entries=Object.entries(sources);const saved=store?.load();let snapshots=new Map(Object.entries(saved?.snapshots??initial)),lastAttempt=saved?.lastAttempt??null,running=false;
 const refresh=singleFlight(async()=>{running=true;try{lastAttempt=clock().toISOString();const results=await Promise.all(entries.map(async([id,source])=>{let attempt;try{attempt=await withTimeout(signal=>source.acquire(signal),timeoutMs);if(!attempt||typeof attempt.ok!=="boolean")throw new Error("Invalid source result");}catch(e){attempt={ok:false,error:String(e?.message??e)};}return [id,applyAttempt(snapshots.get(id),attempt,clock().toISOString())];}));snapshots=new Map(results);store?.save(Object.fromEntries(snapshots),lastAttempt);return structuredClone(Object.fromEntries(snapshots));}finally{running=false;}});
 return {refresh,async tick(){return refreshDue(clock(),lastAttempt)?refresh():null;},get state(){return {running,lastAttempt,snapshots:structuredClone(Object.fromEntries(snapshots))};}};
}

