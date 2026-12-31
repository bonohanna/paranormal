in vec2 vUv; out vec4 o; uniform sampler2D uC,uA,uB1,uB2; uniform highp sampler2D uDep; uniform mat4 uIVP; uniform vec3 uEye,uFogC,uGrade; uniform float uT,uDens,uFade,uHurt,uSkyK,uWarp,uExp; uniform vec2 uPx; uniform vec4 uMoon;
vec3 sky(vec3 d){
 if(uSkyK<.5)return uFogC;
 if(uSkyK<1.5){vec3 c=mix(vec3(.022,.03,.055),vec3(.004,.007,.02),smoothstep(0.,.6,d.y));vec2 q=d.xz/(abs(d.y)+.25)*42.;float s=h21(floor(q));vec2 f=fract(q)-.5;c+=step(.965,s)*smoothstep(.16,.0,length(f))*(.5+.5*sin(uT*2.+s*90.))*vec3(.9,.95,1.2);
  float cl=fb(d.xz/(abs(d.y)+.2)*1.4+uT*.012);c=mix(c,vec3(.035,.042,.06),smoothstep(.45,.8,cl)*.8);float m=dot(d,normalize(uMoon.xyz));c+=uMoon.w*(smoothstep(.9986,.9990,m)*vec3(2.6,2.4,2.0)*(.75+.35*fb(d.xy*60.))+pow(max(m,0.),220.)*.35*vec3(.7,.8,1.)+pow(max(m,0.),18.)*.05);return c;}
 if(uSkyK<2.5){vec3 c=mix(vec3(.75,.80,.82),vec3(.16,.36,.72),pow(max(d.y,0.),.55));float cl=fb(d.xz/(max(d.y,0.)+.18)*1.1+uT*.01);c=mix(c,vec3(1.05,1.0,.95),smoothstep(.48,.78,cl)*.8);float m=max(dot(d,normalize(uMoon.xyz)),0.);c+=vec3(1.4,1.1,.7)*(pow(m,600.)*4.+pow(m,12.)*.25);return c;}
 vec3 c=mix(vec3(.30,.05,.025),vec3(.03,.006,.006),smoothstep(-.05,.6,d.y));c+=vec3(.3,.05,.02)*fb(d.xz/(abs(d.y)+.2)*1.6+uT*.03)*smoothstep(.6,.0,d.y);return c;}
vec3 fx(vec2 u){vec3 a=texture(uC,u).rgb;vec3 b=texture(uC,u+uPx*vec2(1.,.4)).rgb,c=texture(uC,u+uPx*vec2(-.4,1.)).rgb,d=texture(uC,u-uPx*vec2(1.,.4)).rgb,e=texture(uC,u-uPx*vec2(-.4,1.)).rgb;vec3 L=vec3(.3,.6,.1);
 float la=dot(a,L),lb=dot(b,L),lc=dot(c,L),ld=dot(d,L),le=dot(e,L);float mx=max(la,max(max(lb,lc),max(ld,le))),mn=min(la,min(min(lb,lc),min(ld,le)));float k=smoothstep(.12,.45,(mx-mn)/(mx+.03));return mix(a,(min(a,vec3(4.))*.6+min(b,vec3(4.))+min(c,vec3(4.))+min(d,vec3(4.))+min(e,vec3(4.)))/4.6,k*.75);}
void main(){vec2 u=vUv;if(uWarp>0.)u+=uWarp*.012*vec2(sin(u.y*26.+uT*3.),cos(u.x*22.+uT*2.6));
 float d=texture(uDep,u).r;vec4 w=uIVP*vec4(u*2.-1.,d*2.-1.,1.);vec3 P=w.xyz/w.w;vec3 rd=P-uEye;float D=length(rd);rd/=D;
 vec4 at=vec4(0.);vec2 ap=uPx*2.;for(int y=0;y<2;y++)for(int x=0;x<2;x++)at+=texture(uA,u+(vec2(x,y)-.5)*ap*1.6);at*=.25;
 vec3 c;float f;if(d>=1.){c=sky(rd)+texture(uC,u).rgb;f=uSkyK<.5?1.:exp(-uDens*3.);}else{c=fx(u)*mix(1.,at.a,.85);f=exp(-D*uDens);}
 c=c*f+uFogC*(1.-f)+at.rgb;
 c+=texture(uB1,u).rgb*.16+texture(uB2,u).rgb*.20;
 c*=uExp;c*=uGrade;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
 c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.12);c=mix(c,c*c*(3.-2.*c),.42);
 vec2 v=(vUv-vec2(.5,.62))*vec2(.95,.85);float vg=1.-dot(v,v)*1.15;c*=clamp(vg,0.,1.);
 c=mix(c,vec3(.45,.02,.01)*(.4+l),uHurt*smoothstep(.1,.75,length(v)));
 c+=(h21(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018;o=vec4(c*uFade,1.);}
