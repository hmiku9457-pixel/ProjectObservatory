// Subtle background-only nebula candidate, requires vertex direction varying.
varying vec3 vDirection;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 p=normalize(vDirection)*3.0+vec3(uTime*.001,0,0);float d=n(p)*.6+n(p*3.0)*.3+n(p*9.0)*.1;gl_FragColor=vec4(uColor,smoothstep(.48,.85,d)*uOpacity);}
