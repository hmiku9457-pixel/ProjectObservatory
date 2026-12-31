export const visualVersion=1;
export const planetClasses=["terrestrial","gas giant","ice planet","rocky","volcanic","ice giant"];
export function hashSeed(id){
 let h=2166136261;
 for(const c of String(id)){h=Math.imul(h^c.codePointAt(0),16777619);}
 return h>>>0;
}
export function planetAppearance(id){
 let s=hashSeed(visualVersion+":"+id);
 const random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
 return {class:planetClasses[Math.floor(random()*6)],rotationSeconds:45+135*random(),orbitSeconds:240+480*random(),ring:random()<0.2,textureSeed:Math.floor(random()*4294967296)};
}
export function assignSlots(ids,previous={}){
 const result=Object.create(null),used=new Set();
 for(const id of [...new Set(ids)].sort()){
  const slot=Object.hasOwn(previous,id)?previous[id]:undefined;
  if(Number.isSafeInteger(slot)&&slot>=0&&!used.has(slot)){result[id]=slot;used.add(slot);}
 }
 for(const id of [...new Set(ids)].sort()){
  if(Object.hasOwn(result,id))continue;
  let slot=0;while(used.has(slot))slot++;
  result[id]=slot;used.add(slot);
 }
 return result;
}

