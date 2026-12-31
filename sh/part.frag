in vec2 vU; in float vA,vI; out vec4 o; uniform vec4 uCol; uniform int uKind; uniform float uLit;
void main(){float d=length(vU);if(uKind==4){if(max(abs(vU.x),abs(vU.y))>.75)discard;o=vec4(uCol.rgb*(.4+.7*vI),1.);return;}
 float a=smoothstep(1.,0.,d);a*=uKind==2?a:a*a;a*=vA*uCol.a;o=vec4(uCol.rgb*a,uKind==2?a*uLit:0.);}
