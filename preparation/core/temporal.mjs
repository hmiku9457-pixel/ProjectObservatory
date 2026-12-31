const berlin = new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit"});
export const severities=["info","watch","attention","urgent","critical"];
export function berlinDay(value){
 if(typeof value==="string" && /^\d{4}-\d{2}-\d{2}$/.test(value)){
  const ms=Date.parse(value+"T00:00:00Z");
  if(!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,10)!==value) throw new RangeError("Invalid date");
  return ms/86400000;
 }
 const d=new Date(value); if(!Number.isFinite(+d)) throw new RangeError("Invalid timestamp");
 const p=Object.fromEntries(berlin.formatToParts(d).map(x=>[x.type,x.value]));
 return Date.parse(p.year+"-"+p.month+"-"+p.day+"T00:00:00Z")/86400000;
}
export function temporalSeverity(date,now,impact="medium"){
 const days=berlinDay(date)-berlinDay(now);
 const base=days<=0?4:days<=3?3:days<=7?2:days<=14?1:0;
 return severities[Math.max(0,Math.min(4,base+(impact==="low"?-1:impact==="critical"?1:0)))];
}
export function refreshDue(now,lastAttempt){
 const hour=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Berlin",hour:"2-digit",hourCycle:"h23"}).format(new Date(now)));
 return hour>=8 && (lastAttempt==null||berlinDay(lastAttempt)<berlinDay(now));
}

