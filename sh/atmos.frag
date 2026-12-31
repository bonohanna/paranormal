in vec2 vUv; out vec4 o; uniform highp sampler2D uDep; uniform sampler2DShadow uSh; uniform mat4 uIVP,uSM; uniform vec3 uEye; uniform vec2 uNF,uPx; uniform float uT,uScat,uDens; uniform int uNL,uKey; uniform vec4 uLp[8],uLc[8],uLd[8]; uniform vec2 uProj;
float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
void main(){float d=texture(uDep,vUv).r;vec4 w=uIVP*vec4(vUv*2.-1.,d*2.-1.,1.);vec3 P=w.xyz/w.w;vec3 rd=P-uEye;float D=min(length(rd),26.);rd=normalize(rd);
 float z=lin(d);float ao=0.;float jit=h21(gl_FragCoord.xy);
 if(d<1.){float ro=.42;for(int i=0;i<10;i++){float a=(float(i)+jit)*2.399;float r=sqrt((float(i)+.5)/10.);vec2 of=vec2(cos(a),sin(a))*r*ro*uProj/z;of=clamp(of,-.12,.12);float zz=lin(texture(uDep,vUv+of*.5).r);float dz=z-zz;ao+=smoothstep(.02,.10,dz)*(1.-smoothstep(.35,.9,dz));}ao=1.-ao/10.*.95;}else ao=1.;
 vec3 c=vec3(0.);
 for(int i=0;i<uNL;i++){vec3 q=uEye-uLp[i].xyz;
  if(uLd[i].w>-1.5||i==uKey){const int N=14;float st=D/float(N);float t=st*jit;vec3 s=vec3(0.);for(int k=0;k<N;k++){vec3 x=uEye+rd*t;vec3 l=uLp[i].xyz-x;float d2=dot(l,l);float a=1./(1.+d2*.55);if(uLd[i].w>-1.5){float cc=dot(normalize(-l),uLd[i].xyz);a*=smoothstep(uLd[i].w,mix(uLd[i].w,1.,.35),cc);}
    if(i==uKey&&a>.001){vec4 q4=uSM*vec4(x,1.);if(q4.w>0.){vec3 sc=q4.xyz/q4.w*.5+.5;if(sc.x>0.&&sc.y>0.&&sc.x<1.&&sc.y<1.)a*=texture(uSh,vec3(sc.xy,min(sc.z-.0005,1.)));}}
    a*=.6+.8*vn(x.xz*.9+x.y*.7+uT*.15);s+=vec3(a);t+=st;}c+=uLc[i].rgb*s*st*(uLp[i].w>300.?.10:1.);}
  else{float b=dot(rd,q);float cc=dot(q,q);float s=1./sqrt(max(cc-b*b,.0025)+1.5);float l=s*(atan((D+b)*s)-atan(b*s));c+=uLc[i].rgb*l*1.2;}
 }
 o=vec4(c*uScat,ao);}
