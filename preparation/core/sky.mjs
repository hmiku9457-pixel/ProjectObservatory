// Deterministic uniform spherical distribution, independent of renderer.
export function generateStars(count=2000,seed=1){if(!Number.isInteger(count)||count<0||count>100000)throw new RangeError("Invalid star count");let s=seed>>>0;const rand=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};return Array.from({length:count},()=>{const y=rand()*2-1,a=rand()*Math.PI*2,r=Math.sqrt(1-y*y);return {position:[r*Math.cos(a),y,r*Math.sin(a)],brightness:.12+.88*Math.pow(rand(),3),size:.5+rand()*1.5,temperature:rand(),phase:rand()*Math.PI*2};});}

