export function planProgress(doc,plan){
 const byId=new Map((doc.developmentPackages??[]).map(p=>[p.id,p]));
 const segments=plan.packageIds.map(id=>{const p=byId.get(id);if(!p)throw new Error("Missing package "+id);return p;}).filter(p=>p.status!=="cancelled").map(p=>({id:p.id,title:p.title,completed:p.status==="completed"}));
 return {segments,completed:segments.filter(p=>p.completed).length,total:segments.length};
}
export function outstanding(doc){
 const plans=doc.developmentPlans??[],packages=doc.developmentPackages??[];
 const owned=new Set([...plans.flatMap(p=>p.packageIds),...packages.flatMap(p=>p.childPackageIds??[])]);
 return {plans:plans.filter(p=>!["completed","cancelled"].includes(p.status)),standalonePackages:packages.filter(p=>!owned.has(p.id)&&!["completed","cancelled"].includes(p.status)),features:(doc.features??[]).filter(f=>!["released","cancelled"].includes(f.status)),ideas:(doc.ideas??[]).filter(i=>!["adopted","rejected"].includes(i.status)),findings:doc.findings??[],restrictions:(doc.restrictions??[]).filter(r=>["active","planned"].includes(r.status))};
}

