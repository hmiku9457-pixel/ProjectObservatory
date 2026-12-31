import {severities,temporalSeverity} from "./temporal.mjs";
export function denominations(n){
 if(!Number.isSafeInteger(n)||n<0) throw new RangeError("Invalid count");
 return [...Array(Math.floor(n/10)).fill(10),...Array(Math.floor(n%10/5)).fill(5),...Array(n%5).fill(1)];
}
export function groupMessages(messages){
 const unique=new Map();
 for(const m of messages){
  if(!severities.includes(m.severity)) throw new Error("Unknown severity");
  const key=JSON.stringify([m.repoId,m.category,m.rootId]);
  const old=unique.get(key);
  if(!old||severities.indexOf(m.severity)>severities.indexOf(old.severity)) unique.set(key,m);
 }
 const groups=new Map();
 for(const m of unique.values()){
  const key=JSON.stringify([m.repoId,m.category,m.severity]);
  if(!groups.has(key)) groups.set(key,{repoId:m.repoId,category:m.category,severity:m.severity,messages:[]});
  groups.get(key).messages.push(m);
 }
 return {total:unique.size,groups:[...groups.values()].map(g=>({...g,count:g.messages.length,denominations:denominations(g.messages.length)}))};
}
export function temporalMessages(repoId,doc,now){
 const preparations=new Map((doc.preparations??[]).map(p=>[p.id,p]));
 const out=[];
 for(const d of doc.dates??[]){
  if(d.status!=="pending") continue;
  const linked=(d.preparationIds??[]).map(id=>preparations.get(id)).filter(Boolean);
  for(const p of linked){
   if(!["open","inProgress"].includes(p.status)) continue;
   out.push({repoId,category:"temporal",rootId:p.id,severity:temporalSeverity(d.date,now,p.impact),title:p.title,dateId:d.id});
  }
  if(d.commitment==="binding" && d.type!=="event" && !linked.length)
   out.push({repoId,category:"temporal",rootId:d.id,severity:temporalSeverity(d.date,now,d.impact),title:d.title});
 }
 return out;
}

