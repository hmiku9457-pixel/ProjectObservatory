// Three.js ShaderMaterial vertex candidate.
varying vec3 vSphereNormal;
varying vec3 vNormal;
varying vec3 vViewDirection;
void main(){vSphereNormal=normalize(position);vec4 mv=modelViewMatrix*vec4(position,1.0);vNormal=normalize(normalMatrix*normal);vViewDirection=-mv.xyz;gl_Position=projectionMatrix*mv;}

