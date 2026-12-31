in vec3 vW; in vec2 vL; out vec4 o; uniform sampler2D uRefl; uniform vec2 uRes; uniform vec3 uEye,uCol,uNrm; uniform float uT,uRip; uniform int uKind;
uniform int uNL; uniform vec4 uLp[8],uLc[8];
float wv(vec2 p){float t=uT*.55;return .5*sin(p.x*1.7+t*1.3+sin(p.y*1.1+t))+.35*sin(p.y*2.9-t*1.7+p.x*.8)+vn(p*3.+t)*.8+vn(p*8.-t*1.4)*.4;}
void main(){
 vec3 t1=abs(uNrm.y)>.5?vec3(1,0,0):vec3(0,1,0);vec3 t2=cross(uNrm,t1);vec2 p=vec2(dot(vW,t1),dot(vW,t2));
 if(uKind==1){vec2 q=p*.55;float n=fb(q*2.+vec2(uT*.09,uT*.05))+.55*fb(q*6.-uT*.13);float cr=smoothstep(.62,.95,n);vec3 c=mix(vec3(.10,.02,.008),vec3(4.2,.75,.06),cr);c=mix(c,vec3(9.,4.2,.8),smoothstep(.9,1.15,n));o=vec4(c,1.);return;}
 float e=.04;float a=wv(p),b=wv(p+vec2(e,0)),c=wv(p+vec2(0,e));vec2 g=vec2(b-a,c-a)/e*uRip;
 vec3 N=normalize(uNrm-t1*g.x-t2*g.y);vec3 V=normalize(uEye-vW);float nv=max(dot(N,V),0.);
 vec2 uv=gl_FragCoord.xy/uRes+g*.06/(1.+.12*length(uEye-vW));vec3 r=texture(uRefl,clamp(uv,.002,.998)).rgb;
 float f=uKind==2?.82:mix(.10,1.,pow(1.-nv,3.));vec3 col=mix(uCol,r,f);
 if(uKind==2)col=r*vec3(.82,.92,1.)+uCol*.25+.06*vec3(.6,.8,1.)*smoothstep(.55,.9,vn(p*4.+uT));
 for(int i=0;i<uNL;i++){vec3 l=uLp[i].xyz-vW;float d2=dot(l,l);l=normalize(l);vec3 H=normalize(l+V);float s=pow(max(dot(N,H),0.),240.);col+=uLc[i].rgb*s*2.5/(1.+d2*.12);}
 float ed=1.;o=vec4(col,ed);}
