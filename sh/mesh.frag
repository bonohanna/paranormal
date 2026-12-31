in vec3 vW,vN,vO,vNo; in vec4 vC; flat in int vM; in float vCl; out vec4 o;
uniform sampler2DArray uTex; uniform sampler2DShadow uSh; uniform mat4 uSM; uniform mat4 uM;
uniform vec3 uEye,uAmbT,uAmbB,uRim; uniform int uNL; uniform vec4 uLp[8],uLc[8],uLd[8]; uniform float uT,uFlash;
uniform vec4 uTint; uniform int uMat; uniform float uSkin,uWet; uniform int uKey;
const float LY[16]=float[16](0.,1.,2.,3.,4.,5.,6.,7.,8.,9.,10.,0.,0.,6.,4.,10.);
const float SC[16]=float[16](.42,.75,.9,3.2,4.,3.,1.6,.55,1.2,3.4,1.4,.5,1.,2.,2.2,.8);
const float NS[16]=float[16](1.5,1.05,.9,.45,.14,.8,.35,1.5,1.2,1.1,.5,1.,0.,.25,.35,.25);
const float RG[16]=float[16](.86,.82,.7,.95,.55,.6,.42,.95,.95,.9,.85,1.,1.,.3,.16,.18);
const float SP[16]=float[16](.35,.35,.35,.1,.4,.4,1.,.15,.12,.15,.2,0.,0.,1.,1.,.9);
float shadow(vec3 w,float nl){vec4 q=uSM*vec4(w,1.);if(q.w<=0.)return 1.;vec3 c=q.xyz/q.w*.5+.5;if(c.x<0.||c.y<0.||c.x>1.||c.y>1.||c.z>1.)return 1.;c.z-=.00025+.0006*(1.-nl);
 float s=0.;float e=1./1024.;s+=texture(uSh,c+vec3(-e,-e*.4,0));s+=texture(uSh,c+vec3(e*.4,-e,0));s+=texture(uSh,c+vec3(e,e*.4,0));s+=texture(uSh,c+vec3(-e*.4,e,0));return s*.25;}
void main(){
 if(vCl<0.)discard;
 int m=uMat>=0?uMat:vM;vec3 base=pow(vC.rgb,vec3(2.2));base=mix(base,pow(uTint.rgb,vec3(2.2))*(.45+1.1*dot(vC.rgb,vec3(.33))),uTint.a);
 vec3 N=normalize(vN);vec3 V=normalize(uEye-vW);
 if(m==12){o=vec4(base*(3.2+.5*sin(uT*9.+vW.x*3.)),1.);return;}
 if(m==11){vec2 q=vO.xz*1.3+vO.yy*.7;float n=fb(q*2.+uT*.12)+.5*fb(q*5.-uT*.2);float g=smoothstep(.55,.95,n);o=vec4(mix(vec3(.05,.012,.006),mix(vec3(3.2,.55,.05),vec3(6.,2.6,.5),smoothstep(.8,1.05,n)),g),1.);return;}
 vec3 No=normalize(vNo);vec3 bw=pow(abs(No),vec3(4.));bw/=bw.x+bw.y+bw.z;float L=LY[m],s=SC[m];
 vec3 tx=texture(uTex,vec3(vO.zy*s,L)).xyz,ty=texture(uTex,vec3(vO.xz*s,L)).xyz,tz=texture(uTex,vec3(vO.xy*s,L)).xyz;
 vec2 nx=tx.xy*2.-1.,ny=ty.xy*2.-1.,nz=tz.xy*2.-1.;
 vec3 d=vec3(0.,nx.y,nx.x)*bw.x+vec3(ny.x,0.,ny.y)*bw.y+vec3(nz.x,nz.y,0.)*bw.z;
 float h=dot(vec3(tx.z,ty.z,tz.z),bw);
 N=normalize(N+(uSkin>.5?d:normalize(mat3(uM)*vec3(1.))*0.+mat3(uM)*d/max(length(uM[0].xyz),.001))*NS[m]);
 float mac=fb(vO.xz*.35+vO.y*.31+3.);
 float met=(m==6||m==13)?1.:0.;
 base*=mix(m==4||m==5?.82:.45,m==4||m==5?1.16:1.55,h)*(m<=1||m==7?mix(.72,1.25,mac):1.);
 float rg=RG[m],sp=SP[m];
 float wet=uWet*smoothstep(.45,.7,mac+.25*N.y)*float(m==0||m==1||m==7);rg=mix(rg,.18,wet);sp=mix(sp,.9,wet);base*=1.-.35*wet;
 float ao=vC.a*mix(.6,1.,smoothstep(.1,.55,h));
 vec3 F0=mix(vec3(.04),base,met);float nv=max(dot(N,V),.02);
 vec3 col=mix(uAmbB,uAmbT,N.y*.5+.5)*base*ao*(1.-met*.4);
 float a2=rg*rg*rg*rg+.002;
 for(int i=0;i<uNL;i++){vec3 l=uLp[i].xyz-vW;float d2=dot(l,l);float D=sqrt(d2);l/=max(D,.001);float rr=uLp[i].w;float q=d2/(rr*rr);if(q>1.)continue;float att=(1.-q*q);att*=att/(1.+d2*.55);
  if(uLd[i].w>-1.5){float c=dot(-l,uLd[i].xyz);att*=smoothstep(uLd[i].w,mix(uLd[i].w,1.,.35),c);}
  if(att<.0008)continue;
  float nl=dot(N,l);float w=(m==4||m==3||m==9)?.28:.04;float df=max((nl+w)/(1.+w),0.);
  if(i==uKey&&df>0.)df*=shadow(vW+normalize(vN)*.012,max(nl,0.));
  if(df<=0.)continue;
  vec3 H=normalize(l+V);float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);float dn=nh*nh*(a2-1.)+1.;float ggx=a2/(3.1416*dn*dn);float k=(rg+1.);k=k*k/8.;float g=1./((nv*(1.-k)+k)*(max(nl,.02)*(1.-k)+k)*4.);
  vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  vec3 sss=(m==4)?vec3(1.15,.95,.9):vec3(1.);
  col+=uLc[i].rgb*att*(base*(1.-met)*df*sss+F*min(ggx*g,6.)*sp*max(nl,0.)*step(.0,nl));
 }
 col+=uRim*uSkin*pow(1.-nv,3.)*(.35+.65*max(N.y,0.))*ao;
 if(met>.5)col+=F0*mix(uAmbB,uAmbT,reflect(-V,N).y*.5+.5)*1.4*ao;
 if(m==15||m==14)col+=mix(uAmbB,uAmbT,reflect(-V,N).y*.5+.5)*pow(1.-nv,4.)*.8;
 o=vec4(col+uFlash*base,1.);}
