// Renderer-independent lifecycle candidate. Effects own their resources.
export function createAnimationController(){
 const effects=new Map(), active=new Set(), preferences=new Map();
 let reduced=false,quality="high",disposed=false;
 function reconcile(id){
  const e=effects.get(id);
  const enabled=(preferences.get(id)??e.defaultEnabled??true)&&!(reduced&&e.motion!==false)&&(!e.qualities||e.qualities.includes(quality));
  if(enabled&&!active.has(id)){e.start?.();active.add(id);}
  if(!enabled&&active.has(id)){active.delete(id);e.stop?.();}
 }
 function ensure(){if(disposed)throw new Error("Controller disposed");}
 return {
  register(effect){ensure();if(!effect.id||effects.has(effect.id))throw new Error("Duplicate or missing effect ID");effects.set(effect.id,effect);reconcile(effect.id);},
  setEnabled(id,value){ensure();preferences.set(id,Boolean(value));if(effects.has(id))reconcile(id);},
  setReducedMotion(value){ensure();reduced=Boolean(value);for(const id of effects.keys())reconcile(id);},
  setQuality(value){ensure();if(!["low","medium","high","ultra"].includes(value))throw new Error("Unknown quality");quality=value;for(const id of effects.keys())reconcile(id);},
  update(deltaSeconds){ensure();if(!Number.isFinite(deltaSeconds)||deltaSeconds<0)throw new RangeError("Invalid delta");for(const id of active)effects.get(id).update?.(Math.min(deltaSeconds,0.1));},
  unregister(id){ensure();const e=effects.get(id);if(!e)return;if(active.delete(id))e.stop?.();effects.delete(id);e.dispose?.();},
  isActive(id){return active.has(id);},
  dispose(){if(disposed)return;for(const id of [...effects.keys()])this.unregister(id);disposed=true;}
 };
}
