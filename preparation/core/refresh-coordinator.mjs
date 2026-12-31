import {applyAttempt,singleFlight} from "./snapshot.mjs";
import {refreshDue} from "./temporal.mjs";
export function createRefreshCoordinator(sources,{clock=()=>new Date(),initial={}}={}){const entries=Object.entries(sources);let snapshots=new Map(Object.entries(initial)),lastAttempt=null,running=false;
 const refresh=singleFlight(async()=>{running=true;try{lastAttempt=clock().toISOString();const results=await Promise.all(entries.map(async([id,source])=>{let attempt;try{attempt=await source.acquire();if(!attempt||typeof attempt.ok!=="boolean")throw new Error("Invalid source result");}catch(e){attempt={ok:false,error:String(e?.message??e)};}return [id,applyAttempt(snapshots.get(id),attempt,clock().toISOString())];}));snapshots=new Map(results);return Object.fromEntries(snapshots);}finally{running=false;}});
 return {refresh,async tick(){return refreshDue(clock(),lastAttempt)?refresh():null;},get state(){return {running,lastAttempt,snapshots:Object.fromEntries(snapshots)};}};
}

