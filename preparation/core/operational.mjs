const matrix={outage:["critical","attention","watch"],deployment:["urgent","attention","watch"],test:["attention","attention","watch"],findingLow:["info","info","info"],findingMedium:["attention","watch","watch"],findingHigh:["urgent","attention","attention"],findingCritical:["critical","urgent","urgent"]};
const tier=t=>t==="production"?0:t==="staging"?1:2;
export function operationalSeverity(kind,environment){if(kind==="maintenance")return "info";if(!environment&&["deployment","test"].includes(kind))return "attention";return matrix[kind]?.[tier(environment)]??"attention";}
export function findingMessages(repoId,doc){
 const env=new Map((doc.environments??[]).map(e=>[e.id,e.type]));
 return (doc.findings??[]).filter(f=>!["resolved","accepted","dismissed"].includes(f.status)).map(f=>{
 const types=(f.environmentIds??[]).map(id=>env.get(id)).filter(Boolean);
 const t=types.includes("production")?"production":types.includes("staging")?"staging":"development";
 const key="finding"+f.impact[0].toUpperCase()+f.impact.slice(1);
 return {repoId,category:"finding",rootId:f.id,title:f.title,severity:operationalSeverity(key,t)};
 });
}
export function blockerMessages(repoId,doc){return (doc.decisions??[]).filter(d=>d.blocking&&["open","discussing","deferred"].includes(d.status)).map(d=>({repoId,category:"blocker",rootId:d.id,title:d.title,severity:"attention"}));}

