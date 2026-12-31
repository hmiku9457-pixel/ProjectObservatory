// Transparent billboard corona candidate; uv in [0,1], centered on sun.
varying vec2 vUv;
uniform float uOpacity;
uniform float uTime;
void main(){vec2 p=(vUv-.5)*2.0;float r=length(p);float a=atan(p.y,p.x);float ray=.75+.15*sin(a*13.0+uTime*.08)+.1*sin(a*29.0-uTime*.05);float alpha=smoothstep(.38,.47,r)*exp(-max(0.0,r-.47)*9.0)*(1.0-smoothstep(.8,1.0,r))*ray*uOpacity;gl_FragColor=vec4(1.0,.48,.12,clamp(alpha,0.0,1.0));}
