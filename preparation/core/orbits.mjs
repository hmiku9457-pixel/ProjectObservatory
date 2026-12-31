export function orbitPosition({radius,period,phase=0,tilt=0},seconds){if(!(period>0)||!(radius>=0))throw new RangeError("Invalid orbit");const a=phase+seconds/period*Math.PI*2;return [radius*Math.cos(a),radius*Math.sin(a)*Math.sin(tilt),radius*Math.sin(a)*Math.cos(tilt)];}
export function smoothstep(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);}
export function interpolateVector(a,b,t){const s=smoothstep(t);return a.map((v,i)=>v+(b[i]-v)*s);}

