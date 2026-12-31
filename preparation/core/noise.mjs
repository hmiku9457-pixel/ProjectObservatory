// Deterministic 3D value noise; sample on a sphere to avoid longitude seams.
function hash(x,y,z,seed){let n=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1274126177)^seed;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
const smooth=t=>t*t*(3-2*t);
const mix=(a,b,t)=>a+(b-a)*t;
export function noise3(x,y,z,seed=0){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),u=smooth(x-i),v=smooth(y-j),w=smooth(z-k);const plane=d=>mix(mix(hash(i,j,k+d,seed),hash(i+1,j,k+d,seed),u),mix(hash(i,j+1,k+d,seed),hash(i+1,j+1,k+d,seed),u),v);return mix(plane(0),plane(1),w);}
export function fbm(x,y,z,seed=0,octaves=5){let sum=0,weight=0,a=1;for(let i=0;i<octaves;i++){sum+=a*noise3(x,y,z,seed+i*1013);weight+=a;x*=2;y*=2;z*=2;a*=.5;}return sum/weight;}
export function spherePoint(u,v){const lon=u*Math.PI*2,lat=(.5-v)*Math.PI,c=Math.cos(lat);return [c*Math.cos(lon),Math.sin(lat),c*Math.sin(lon)];}
