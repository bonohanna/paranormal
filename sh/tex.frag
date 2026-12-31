in vec2 vUv; out vec4 o; uniform int uLayer;
float ph(vec2 i,float P){return h21(mod(i,P)+float(uLayer)*7.3);}
float pn(vec2 p,float P){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(ph(i,P),ph(i+vec2(1,0),P),f.x),mix(ph(i+vec2(0,1),P),ph(i+vec2(1,1),P),f.x),f.y);}
float pf(vec2 p,float P,int n){float a=.5,r=0.;for(int i=0;i<n;i++){r+=a*pn(p,P);p=p*2.+.37*0.;P*=2.;a*=.5;}return r;}
vec2 vor(vec2 p,float P){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 q=h22(mod(i+g,P)+float(uLayer)*3.1);float d=length(g+q-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b-a);}
float H(vec2 u){
 if(uLayer==0){float r=0.,a=.5,P=4.;vec2 p=u*4.;for(int i=0;i<6;i++){float n=1.-abs(pn(p,P)*2.-1.);r+=a*n*n;p*=2.;P*=2.;a*=.52;}vec2 v=vor(u*5.+.35*pf(u*8.,8.,3),5.);return r*.8+.35*smoothstep(0.,.12,v.y)+.12*pf(u*32.,32.,3);}
 if(uLayer==1){float n=pf(u*8.,8.,5);vec2 v=vor(u*22.,22.);return n*.7+.08*smoothstep(.05,.4,v.x)+.18*pf(u*64.,64.,2)-.05*smoothstep(.55,.8,pf(u*6.,6.,3));}
 if(uLayer==2){float w=pf(vec2(u.x*3.,u.y*1.),3.,3);float g=pf(vec2(u.x*48.+w*0.,u.y*3.),48.,3);float r=abs(sin((u.x*10.+w*1.6)*6.2832));return g*.55+.35*r+.15*pf(vec2(u.x*128.,u.y*8.),128.,2);}
 if(uLayer==3){vec2 q=u*40.;float a=sin(q.x*6.2832)*.5+.5,b=sin(q.y*6.2832)*.5+.5;float c=mod(floor(q.x)+floor(q.y),2.);return .35*mix(a,b,c)+.65*pf(u*6.,6.,5);}
 if(uLayer==4){vec2 v=vor(u*46.,46.);return .55*pf(u*6.,6.,5)+.3*smoothstep(0.,.35,v.y);}
 if(uLayer==5){vec2 v=vor(u*9.,9.);return .6*pf(u*8.,8.,5)+.25*smoothstep(0.,.05,v.y)-.3*smoothstep(.6,.7,pf(u*24.,24.,2));}
 if(uLayer==6){return .5*pf(vec2(u.x*6.,u.y*6.),6.,5)+.2*pf(vec2(u.x*128.,u.y*4.),128.,2);}
 if(uLayer==7){vec2 v=vor(u*13.,13.),w=vor(u*34.,34.);return .55*pf(u*6.,6.,6)+.35*smoothstep(.45,.1,v.x)*step(.45,ph(floor(u*13.),13.))+.18*smoothstep(.45,.1,w.x);}
 if(uLayer==8){float s=pf(vec2(u.x*90.,u.y*9.),90.,3);return .6*s+.4*pf(u*10.,10.,5);}
 if(uLayer==9){float w=pf(u*5.,5.,3);return .7*pf(vec2(u.x*70.,u.y*6.),70.,3)+.4*w;}
 return .8*pf(u*7.,7.,6)+.1*pf(u*90.,90.,1);
}
void main(){float e=1./512.;float a=H(vUv),b=H(vUv+vec2(e,0)),c=H(vUv+vec2(0,e));
 vec2 n=clamp((vec2(a-b,a-c))*4.5,-1.,1.);o=vec4(n*.5+.5,clamp(a,0.,1.),1.);}
