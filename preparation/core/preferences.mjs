const defaults={quality:"high",adaptive:true,effects:{}};
export function normalizePreferences(raw){const r=raw&&typeof raw==="object"?raw:{};return {quality:["low","medium","high","ultra"].includes(r.quality)?r.quality:defaults.quality,adaptive:typeof r.adaptive==="boolean"?r.adaptive:true,effects:Object.fromEntries(Object.entries(r.effects??{}).filter(([k,v])=>typeof v==="boolean"))};}
export function preferenceStore(storage,key="observatory.preferences.v1"){return {load(){try{return normalizePreferences(JSON.parse(storage.getItem(key)??"null"));}catch{return normalizePreferences(null);}},save(value){try{storage.setItem(key,JSON.stringify(normalizePreferences(value)));return true;}catch{return false;}}};}

