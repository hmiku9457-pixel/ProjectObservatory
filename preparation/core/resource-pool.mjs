export function createResourcePool(){const entries=new Map();return {acquire(key,create){let e=entries.get(key);if(!e){e={resource:create(),refs:0};entries.set(key,e);}e.refs++;let released=false;return {resource:e.resource,release(){if(released)return;released=true;if(--e.refs===0){entries.delete(key);e.resource.dispose?.();}}};},get size(){return entries.size;}};}

