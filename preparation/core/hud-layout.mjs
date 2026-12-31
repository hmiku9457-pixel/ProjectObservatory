// Screen-space placement candidate; coordinates in CSS pixels.
export function overlap(a,b){return Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h));}
export function placeHud(items,viewport,obstacles=[],previous={}){
 const placed=[],unplaced=[];
 const ordered=[...items].sort((a,b)=>(b.priority??0)-(a.priority??0)||String(a.id).localeCompare(String(b.id)));
 for(const item of ordered){
  const {w,h,anchor}=item,gap=16;
  if(w>viewport.w||h>viewport.h){unplaced.push(item.id);continue;}
  const candidates=[];
  for(const distance of [gap,48,96,160])for(const dx of [-1,0,1])for(const dy of [-1,0,1]){
   if(!dx&&!dy)continue;
   const x=anchor.x+(dx<0?-w-distance:dx>0?distance:-w/2);
   const y=anchor.y+(dy<0?-h-distance:dy>0?distance:-h/2);
   candidates.push({x:Math.max(viewport.x,Math.min(viewport.x+viewport.w-w,x)),y:Math.max(viewport.y,Math.min(viewport.y+viewport.h-h,y)),w,h});
  }
  const old=Object.hasOwn(previous,item.id)?previous[item.id]:null;
  if(old)candidates.push({x:Math.max(viewport.x,Math.min(viewport.x+viewport.w-w,old.x)),y:Math.max(viewport.y,Math.min(viewport.y+viewport.h-h,old.y)),w,h});
  const score=r=>{const collision=[...obstacles,...placed].reduce((s,o)=>s+overlap(r,o),0);const distance=Math.hypot(r.x+w/2-anchor.x,r.y+h/2-anchor.y);const movement=old?Math.hypot(r.x-old.x,r.y-old.y):0;return collision*10000+distance+movement*.35;};
  candidates.sort((a,b)=>score(a)-score(b));
  const best=candidates[0];
  if([...obstacles,...placed].some(o=>overlap(best,o)>0)){unplaced.push(item.id);continue;}
  placed.push({...best,id:item.id,anchor});
 }
 return {placed,unplaced,requiresFallback:unplaced.length>0};
}
