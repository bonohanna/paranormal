in vec2 vU; out vec4 o; uniform float uT,uSd; uniform vec3 uCol;
void main(){vec2 u=vU;float t=uT*1.5+uSd*9.;float x=(u.x-.5)*2.;x+=(fb(vec2(u.x*3.+uSd*7.,u.y*2.6-t*1.4))-.47)*1.15*u.y;
 float w=mix(.78,.06,pow(u.y,.85));float b=1.-smoothstep(w*.25,w,abs(x));float n=fb(vec2(u.x*5.+uSd,u.y*4.-t*2.4));
 float f=b*smoothstep(0.,.10,u.y)*(1.-smoothstep(.45,1.,u.y+.35*(1.-n)));f*=.55+.9*n;f=clamp(f*1.6,0.,1.);
 vec3 c=mix(vec3(1.4,.16,.02),vec3(3.6,1.25,.16),smoothstep(.15,.6,f));c=mix(c,vec3(6.5,4.4,1.7),smoothstep(.6,1.,f));c*=uCol;o=vec4(c*f,f*.35);}
