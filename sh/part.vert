uniform mat4 uVP; uniform vec3 uP,uB,uR,uU; uniform float uT,uS,uV; uniform int uKind; out vec2 vU; out float vA; out float vI;
void main(){int id=gl_VertexID/6,k=gl_VertexID%6;vec2 q=vec2[6](vec2(-1,-1),vec2(1,-1),vec2(1,1),vec2(-1,-1),vec2(1,1),vec2(-1,1))[k];float f=float(id);vec3 r=h13(f+1.7),r2=h13(f*3.1+9.);
 vec3 p;float s=uS*(.5+r2.x);float a=1.;vI=r2.y;float life;
 if(uKind==0){p=uP+(fract(r+vec3(.013,.008,.011)*uV*uT*(r2-.5)*2.)-.5)*uB+.15*vec3(sin(uT*.3+f),sin(uT*.23+f*2.),cos(uT*.27+f));a=.35+.65*sin(uT*.7+f*4.);a*=a;}
 else if(uKind==1){life=fract(r.x+uT*(.18+.22*r.y)*uV);p=uP+vec3((r2.x-.5)*uB.x,life*uB.y,(r2.z-.5)*uB.z)+vec3(sin(uT*2.+f)*.12,0,cos(uT*1.7+f*1.3)*.12)*life*2.;a=(1.-life)*smoothstep(0.,.08,life)*(.6+.4*sin(uT*20.+f*7.));s*=1.-.6*life;}
 else if(uKind==2){life=fract(r.x+uT*(.05+.05*r.y)*uV);p=uP+vec3((r2.x-.5)*uB.x*(1.+life),life*uB.y,(r2.z-.5)*uB.z*(1.+life))+vec3(sin(life*5.+f),0,cos(life*4.+f))*.2;a=sin(life*3.1416);s*=1.+2.2*life;}
 else if(uKind==3){life=fract(r.x+uT*(.45+.3*r.y)*uV);p=uP+vec3((r2.x-.5)*uB.x,uB.y*(1.-life*life),(r2.z-.5)*uB.z);a=.9;q.x*=.16;}
 else if(uKind==4){life=fract(r.x+uT*(.35+.35*r.y)*uV);p=uP+vec3((r2.x-.5)*uB.x,uB.y*(1.-life*life),(r2.z-.5)*uB.z);a=1.;float c=cos(uT*6.*r.z+f),d=sin(uT*6.*r.z+f);q=mat2(c,d,-d,c)*q;}
 else if(uKind==5){life=fract(r.x+uT*.12*uV);p=uP+(r-.5)*uB+vec3(0,-life*uB.y*.6,0)+.3*vec3(sin(uT*.8+f),0,cos(uT*.7+f));a=.8;}
 else{float an=r.x*6.283+uT*(.25+.3*r.y)*uV;float rd=(.35+.65*r.z);p=uP+vec3(sin(an)*uB.x*.5*rd,(r2.y-.5)*uB.y+.2*sin(uT+f),cos(an)*uB.z*.5*rd);a=.5+.5*sin(uT*1.3+f);}
 if(uKind==2)a*=smoothstep(0.,1.,(p.y+uU.y*q.y*s)/(s*.9));
 vU=q;vA=a;gl_Position=uVP*vec4(p+(uR*q.x+uU*q.y)*s,1.);}
