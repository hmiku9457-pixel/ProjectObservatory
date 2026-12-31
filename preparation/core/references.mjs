// Semantic checks after structural schema validation.
export function validateReferences(doc){
 const errors=[], warnings=[], index=new Map(), parents=new Map();
 const collections=["environments","developmentPlans","developmentPackages","features","ideas","findings","decisions","dates","preparations","restrictions"];
 const add=(kind,o)=>{if(index.has(o.id))errors.push("Duplicate ID: "+o.id);else index.set(o.id,{kind,o});};
 for(const k of collections)for(const o of doc[k]??[])add(k,o);
 for(const k of ["websites","databases","workflows"])for(const o of doc.monitoring?.[k]??[])add(k,o);
 const check=(o,field,kinds,values=o[field]??[])=>{for(const id of values){const target=index.get(id);if(!target||!kinds.includes(target.kind))errors.push(o.id+"."+field+": invalid reference "+id);}};
 const parent=(o,field)=>{check(o,field,["developmentPackages"]);for(const id of o[field]??[]){if(parents.has(id))errors.push("Multiple parents: "+id);else parents.set(id,o.id);}};
 const prepIds=new Set();
 for(const {kind,o} of index.values()){
  for(const [field,kinds] of Object.entries({featureIds:["features"],findingIds:["findings"],ideaIds:["ideas"],dateIds:["dates"],environmentIds:["environments"],blockerIds:["findings","decisions"],preparationIds:["preparations"]}))check(o,field,kinds);
  if(o.environmentId!==undefined)check(o,"environmentId",["environments"],[o.environmentId]);
  if(kind==="developmentPlans")parent(o,"packageIds");
  if(kind==="developmentPackages")parent(o,"childPackageIds");
  if(kind==="dates")for(const id of o.preparationIds??[])prepIds.add(id);
  if(["developmentPlans","developmentPackages","features"].includes(kind)&&o.status==="blocked"&&!(o.blockerIds??[]).some(id=>["findings","decisions"].includes(index.get(id)?.kind)))warnings.push("Blocked without valid blocker: "+o.id);
  if(o.status==="completed"&&["developmentPlans","developmentPackages"].includes(kind))for(const id of o.packageIds??o.childPackageIds??[]){const child=index.get(id)?.o;if(child&&!["completed","cancelled"].includes(child.status))errors.push("Completed parent has unfinished child: "+o.id);}
 }
 for(const o of doc.preparations??[])if(!prepIds.has(o.id))errors.push("Unlinked preparation: "+o.id);
 for(const id of parents.keys()){const seen=new Set();let current=id;while(parents.has(current)){if(seen.has(current)){errors.push("Package cycle: "+id);break;}seen.add(current);current=parents.get(current);}}
 if((doc.restrictions??[]).some(r=>r.type==="codeFreeze"&&r.status==="active")&&(doc.developmentPackages??[]).some(p=>p.status==="implementing"))warnings.push("Active code freeze with implementation");
 return {valid:errors.length===0,errors:[...new Set(errors)],warnings};
}
