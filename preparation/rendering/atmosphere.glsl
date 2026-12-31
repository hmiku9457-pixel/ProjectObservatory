// Fragment shader candidate for an independently rendered atmospheric shell.
// Normal and view direction must be normalized in the same coordinate space.
uniform vec3 uColor;
uniform float uStrength;
uniform float uPower;
varying vec3 vNormal;
varying vec3 vViewDirection;
void main(){float rim=pow(1.0-clamp(abs(dot(normalize(vNormal),normalize(vViewDirection))),0.0,1.0),max(uPower,.01));gl_FragColor=vec4(uColor,clamp(rim*uStrength,0.0,1.0));}

