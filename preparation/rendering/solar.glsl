// Fragment shader candidate. Inputs: unit sphere normal in object space.
uniform float uTime;
uniform float uActivity;
varying vec3 vSphereNormal;
float hash3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 p=normalize(vSphereNormal);float t=uTime*0.035*uActivity;float n=noise3(p*12.0+vec3(t,0,0))*.65+noise3(p*48.0-vec3(0,t,0))*.35;vec3 color=mix(vec3(.8,.12,.015),vec3(2.4,1.35,.35),smoothstep(.15,.85,n));gl_FragColor=vec4(color,1.0);}

