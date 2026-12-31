export const profiles=Object.freeze({
 low:Object.freeze({fps:30,textureSize:512,renderScale:.65}),
 medium:Object.freeze({fps:45,textureSize:1024,renderScale:.85}),
 high:Object.freeze({fps:60,textureSize:2048,renderScale:1}),
 ultra:Object.freeze({fps:60,textureSize:4096,renderScale:1.25})
});
const levels=["low","medium","high","ultra"];
export function createQualityManager(preference="high",adaptive=true){
 if(!levels.includes(preference))throw new Error("Unknown profile");
 let preferred=preference,effective=preference,slow=0,fast=0;
 const reset=()=>{slow=0;fast=0;};
 return {
  get state(){return {preferred,effective,adaptive,profile:profiles[effective]};},
  setPreference(value){if(!levels.includes(value))throw new Error("Unknown profile");preferred=effective=value;reset();},
  setAdaptive(value){adaptive=Boolean(value);if(!adaptive)effective=preferred;reset();},
  sample(fps,seconds,{visible=true,transitioning=false}={}){
   if(!adaptive||!visible||transitioning||!Number.isFinite(fps)||!Number.isFinite(seconds)||seconds<=0){reset();return effective;}
   const target=profiles[effective].fps;
   slow=fps<target*.8?slow+seconds:0;
   fast=fps>=target*.95?fast+seconds:0;
   const i=levels.indexOf(effective);
   if(slow>=5&&i>0){effective=levels[i-1];reset();}
   else if(fast>=30&&i<levels.indexOf(preferred)){effective=levels[i+1];reset();}
   return effective;
  }
 };
}
