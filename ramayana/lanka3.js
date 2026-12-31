'use strict';
// Golden Lanka, stage two: the coast. Surf and shallow water that follow the island's real shoreline,
// rocks out at sea, waterfalls with mist, and coconut palms and flowering gardens in the city and along the shore.
(()=>{
const S=2600,N=192;
// ---- 1. bake the island's height around Lanka into a small texture the ocean can read
{const d=new Uint8Array(N*N*4);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)/N*S-S/2,z=(j+.5)/N*S-S/2,h=clamp((lanH(x,z)+40)/100,0,1);const k=(j*N+i)*4;d[k]=d[k+1]=d[k+2]=h*255;d[k+3]=255}
  const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;
  const m=sea.material;m.uniforms.uLk={value:t};
  m.fragmentShader=m.fragmentShader.replace('uniform vec3 uDeep,uScat;','uniform vec3 uDeep,uScat;uniform sampler2D uLk;').replace(' c=mix(c,(uHor*.45+uSunC*.30+.02)*(.75+.4*ft),clamp(fo,0.,1.)*.92);',
  // shallow water turns turquoise over sand and rock; surf lines roll in toward the beach, and the shore itself is white
  ` {vec2 lq=(vP.xz-vec2(0.,${LZ}.))/${S}.+.5;if(lq.x>0.&&lq.x<1.&&lq.y>0.&&lq.y<1.){float h=texture2D(uLk,lq).r*100.-40.;float sh=smoothstep(-24.,-1.,h);vec3 tq=vec3(.05,.40,.40)*(.35+.75*max(uSun.y,0.))+uSunC*.05;c=mix(c,mix(c,tq,.6),sh*(1.-F*.55));
   float band=smoothstep(-8.,-1.4,h)*smoothstep(1.4,-.5,h);float roll=.5+.5*sin(h*1.25+uT*1.7+ft*4.);fo+=band*smoothstep(.45,.92,roll*.75+ft*.55)*.95+smoothstep(-1.8,.3,h)*(.45+.4*ft);}}
 c=mix(c,(uHor*.45+uSunC*.30+.02)*(.75+.4*ft),clamp(fo,0.,1.)*.92);`);m.needsUpdate=true}
// ---- 2. the coast: walk round the island and find the shoreline
const coast=[];for(let k=0;k<180;k++){const a=k/180*TAU;let d=330;while(d<2000&&lanH(Math.sin(a)*d,Math.cos(a)*d)>0)d+=5;coast.push([a,d])}
// rocks and sea stacks just off the shore, bigger the further out they stand
{const L=[];for(let k=0;k<90;k++){const[a,d]=coast[Math.floor(rnd()*coast.length)],r=d+rr(6,110),x=Math.sin(a)*r+rr(-12,12),z=Math.cos(a)*r+rr(-12,12);if(Math.hypot(x-(window.LANKA_HARBOUR?LANKA_HARBOUR.x:9e9),z+LZ-(window.LANKA_HARBOUR?LANKA_HARBOUR.z:9e9))<140)continue;const s=rr(3,8)+(r-d)*.07;L.push([x,rr(-3,-.5),z,s]);if(rnd()<.25)L.push([x+rr(-6,6),-1,z+rr(-6,6),s*.45])}rocks(lanG,L,0x5a5248)}
// ---- 3. waterfalls where the mountain falls steeply
const WF=[];{const cand=[];for(let k=0;k<2600;k++){const a=rnd()*TAU,r=rr(420,1100),x=Math.sin(a)*r,z=Math.cos(a)*r,h=lanH(x,z);if(h<60||h>330)continue;const e=3,gx=(lanH(x+e,z)-lanH(x-e,z))/(2*e),gz=(lanH(x,z+e)-lanH(x,z-e))/(2*e),g=Math.hypot(gx,gz);if(g<.9)continue;cand.push([x,z,g*h])}cand.sort((p,q)=>q[2]-p[2]);for(const c of cand){if(WF.length>=4)break;if(WF.some(w=>Math.hypot(w[0][0]-c[0],w[0][2]-c[1])<380))continue;
    // follow the slope downhill from the lip of the fall
    const P=[];let x=c[0],z=c[1];for(let i=0;i<90;i++){const h=lanH(x,z);P.push([x,h+2.8,z]);if(h<4)break;const e=2,gx=(lanH(x+e,z)-lanH(x-e,z))/(2*e),gz=(lanH(x,z+e)-lanH(x,z-e))/(2*e),g=Math.hypot(gx,gz)||1;x-=gx/g*4;z-=gz/g*4}if(P.length>12)WF.push(P)}}
{const mW=sm3('varying vec2 vU;varying vec3 vP;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  `varying vec2 vU;varying vec3 vP;void main(){float edge=smoothstep(0.,.18,vU.x)*smoothstep(1.,.82,vU.x);float s1=texture2D(uN,vec2(vU.x*3.,vU.y*2.5-uT*.9)).a,s2=texture2D(uN,vec2(vU.x*7.+.3,vU.y*6.-uT*1.6)).b;float a=edge*(.45+.55*smoothstep(.25,.75,s1*.7+s2*.6));vec3 c=mix(uHor*.55+uSunC*.18,vec3(1.),.35+.4*s2);c*=.75+.5*max(uSun.y,0.);gl_FragColor=vec4(haze(c*1.15,vP),min(1.,a*1.15));}`,{p:{transparent:true,depthWrite:false,side:THREE.DoubleSide}});
  const M_=[];for(const P of WF){const pts=P.map(p=>V3(p[0],p[1],p[2])),cv=new THREE.CatmullRomCurve3(pts),n=pts.length*2,pos=[],uv=[],ix=[];const w=rr(13,20);for(let i=0;i<=n;i++){const t=i/n,p=cv.getPointAt(t),tg=cv.getTangentAt(t),sd=V3(tg.z,0,-tg.x).normalize();for(const s of[0,1]){pos.push(p.x+sd.x*(s-.5)*w*(1+t*.6),p.y,p.z+sd.z*(s-.5)*w*(1+t*.6));uv.push(s,t*pts.length*.12)}if(i<n){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);const m=new THREE.Mesh(g,mW);m.frustumCulled=false;m.renderOrder=2;lanG.add(m);
    const b=pts[pts.length-1];M_.push([b.x,b.y+rr(2,8),b.z+LZ,rr(30,55),rr(.25,.45)],[b.x+rr(-15,15),b.y+rr(6,16),b.z+LZ+rr(-15,15),rr(40,70),rr(.15,.3)])}
  if(M_.length){const g0=new THREE.Group();scene.add(g0);mist(g0,M_)}window.LANKA_FALLS=WF.length;window.LANKA_WF=WF.map(P=>[P[0],P[P.length-1]])}
// ---- 4. coconut palms: a curved, ringed trunk and drooping fronds, swaying each in its own time
const palmG=(()=>{const L=[];const n=9,H=11;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,c=new THREE.CylinderGeometry(.24-t1*.08,.26-t0*.08,H/n,8,1).toNonIndexed();c.translate(Math.sin((t0+t1)/2*1.6)*1.1,(t0+t1)/2*H,0);L.push(c)}
  for(let f=0;f<11;f++){const a=f/11*TAU+rr(-.1,.1),len=rr(4.4,5.6),q=new THREE.PlaneGeometry(len,1.5,10,2).toNonIndexed(),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)+len/2,y=p.getY(i),t=x/len;p.setXYZ(i,x,-t*t*2.6+Math.abs(y)*.25,y*(1-t*.75)*(.85+.3*Math.sin(x*9)))}q.rotateY(a);q.translate(Math.sin(1.6)*1.1,H,0);L.push(q)}
  for(let i=0;i<5;i++){const s=new THREE.SphereGeometry(.28,8,6).toNonIndexed();const a=i/5*TAU;s.translate(Math.sin(1.6)*1.1+Math.cos(a)*.35,H-.45,Math.sin(a)*.35);L.push(s)}const g=merge(L);g.computeVertexNormals();return g})();
const mPalm=std({vertexColors:false,color:0x6a7a34,roughness:.8,side:THREE.DoubleSide},{key:'palm',v:'{float k=smoothstep(6.,11.5,position.y)+smoothstep(10.5,13.,position.y);\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.21+instanceMatrix[3].z*.17;\n#else\nfloat ph=0.;\n#endif\ntransformed.x+=sin(uT*1.3+ph)*.25*k;transformed.z+=cos(uT*1.1+ph*1.3)*.2*k;transformed.y+=sin(uT*2.2+ph+position.x)*.08*smoothstep(10.5,13.,position.y);}',c:'{float tr=1.-smoothstep(10.2,10.9,vOP.y);vec3 bark=vec3(.36,.27,.18)*(.75+.35*step(.5,fract(vOP.y*2.2)));diffuseColor.rgb=mix(diffuseColor.rgb*(.75+.5*texture2D(uN,vOP.xz*1.7).a),bark,tr);}'});
const P=[],inCity=(x,z)=>CITY.some(b=>Math.abs(x-b.x)<b.hx+3&&Math.abs(z+LZ-b.z)<b.hz+3);
// along the ceremonial avenue and round the plaza
for(let z=105;z<305;z+=14)for(const s of[-1,1])P.push([s*17,212,z,rr(.9,1.15)]);for(const s of[-1,1])for(let i=0;i<4;i++)P.push([s*(22+i*8),212,122,rr(.9,1.1)],[s*52,212,74+i*12,rr(.9,1.1)]);
// in the gaps between houses
for(let k=0;k<1400&&P.length<150;k++){const a=rnd()*TAU,r=Math.sqrt(rnd())*290,x=Math.cos(a)*r/.8,z=Math.sin(a)*r;if(Math.abs(x)<24&&z>40)continue;if(inCity(x,z))continue;P.push([x,212,z,rr(.8,1.2)])}
// along the shore and the beaches
for(const[a,d]of coast){for(let j=0;j<2;j++){const r=d-rr(8,60),x=Math.sin(a)*r+rr(-8,8),z=Math.cos(a)*r+rr(-8,8),h=lanH(x,z);if(h<1.5||h>26)continue;const e=4;if(Math.abs(lanH(x+e,z)-h)+Math.abs(lanH(x,z+e)-h)>7)continue;P.push([x,h-.2,z,rr(.85,1.25)])}}
{const m=new THREE.InstancedMesh(palmG,mPalm,P.length),c=new THREE.Color();P.forEach(([x,y,z,s],i)=>{_m.compose(_p.set(x,y,z),_q.setFromEuler(_e.set(rr(-.06,.06),rnd()*TAU,rr(-.06,.06))),_v.set(s,s*rr(.85,1.2),s));m.setMatrixAt(i,_m);m.setColorAt(i,c.setRGB(rr(.8,1.1),rr(.85,1.1),rr(.75,1)))});m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;lanG.add(m);window.LANKA_PALMS=P.length}
// ---- 5. flowering gardens round the reflecting pools and along the stairs
{const L=[];for(const s of[-1,1])for(let i=0;i<26;i++){const a=i/26*TAU,x=s*34+Math.cos(a)*rr(15,17.5),z=106+Math.sin(a)*rr(8.5,10);L.push([x,212.2,z,rr(1.4,2.2)])}for(const s of[-1,1])for(let i=0;i<12;i++)L.push([s*rr(12,14),212.2,rr(100,112)+i*0,rr(1.2,1.8)]);
  const m=new THREE.InstancedMesh(BUSH,mBloom,L.length),c=new THREE.Color();L.forEach(([x,y,z,s],i)=>{_m.compose(_p.set(x,y,z),_q.setFromEuler(_e.set(0,rnd()*TAU,0)),_v.set(s,s,s));m.setMatrixAt(i,_m);m.setColorAt(i,c.setRGB(rr(.9,1.2),rr(.5,.9),rr(.4,.8)))});m.castShadow=true;m.frustumCulled=false;lanG.add(m)}
})();
