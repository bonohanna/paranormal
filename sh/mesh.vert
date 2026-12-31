layout(location=0) in vec4 aP; layout(location=1) in vec4 aN; layout(location=2) in vec4 aC;
#ifdef SKIN
layout(location=3) in uvec4 aB; layout(location=4) in vec4 aW; uniform mat4 uB[24];
#endif
uniform mat4 uVP,uM; uniform float uExt,uScl; uniform vec4 uClip;
out vec3 vW,vN,vO,vNo; out vec4 vC; flat out int vM; out float vCl;
void main(){vec3 p=aP.xyz*uExt;vec3 n=aN.xyz;vO=p*uScl;vNo=n;
#ifdef SKIN
 mat4 b=uB[aB.x]*aW.x+uB[aB.y]*aW.y+uB[aB.z]*aW.z+uB[aB.w]*aW.w;p=(b*vec4(p,1.)).xyz;n=mat3(b)*n;
#endif
 vec4 w=uM*vec4(p,1.);vW=w.xyz;vN=mat3(uM)*n;vC=aC;vM=int(aP.w*32767.+.5);vCl=dot(w,uClip);gl_Position=uVP*w;}
