uniform mat4 uVP,uM; out vec3 vW; out vec2 vL; void main(){vec2 p=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;vL=p;vec4 w=uM*vec4(p.x,0.,p.y,1.);vW=w.xyz;gl_Position=uVP*w;}
