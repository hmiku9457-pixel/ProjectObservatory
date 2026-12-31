// Pure per-source cache transition; discovery/removal is a separate concern.
export function applyAttempt(previous,attempt,now){
 if(attempt.ok) return {value:attempt.value,lastAttemptAt:now,lastSuccessAt:now,state:"fresh"};
 return {value:previous?.value??null,lastAttemptAt:now,lastSuccessAt:previous?.lastSuccessAt??null,state:previous?.lastSuccessAt?"stale":"unknown",error:attempt.error??"Unknown failure"};
}
export function createMockSource(sequence){
 let index=0;
 return {async acquire(){if(!sequence.length)throw new Error("Empty mock sequence");return structuredClone(sequence[Math.min(index++,sequence.length-1)]);}};
}
export function singleFlight(acquire){
 let pending;
 return ()=>{if(!pending)pending=Promise.resolve().then(acquire).finally(()=>{pending=undefined;});return pending;};
}

