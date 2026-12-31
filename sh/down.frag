in vec2 vUv; out vec4 o; uniform sampler2D uS; uniform vec2 uD; uniform float uTh;
void main(){vec3 c=vec3(0.);if(uTh>0.){for(int y=0;y<2;y++)for(int x=0;x<2;x++)c+=min(texture(uS,vUv+(vec2(x,y)-.5)*uD*2.).rgb,vec3(12.));c*=.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(uTh,uTh*2.5,l);}
 else{float w[5]=float[5](.227,.1945,.1216,.054,.0162);c=texture(uS,vUv).rgb*w[0];for(int i=1;i<5;i++){c+=texture(uS,vUv+uD*float(i)*1.3).rgb*w[i];c+=texture(uS,vUv-uD*float(i)*1.3).rgb*w[i];}}
 o=vec4(c,1.);}
