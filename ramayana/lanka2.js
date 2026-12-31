'use strict';
// Golden Lanka, stage one: Ravana's palace as the hero of the skyline, banners and lamps, reflecting pools, and a working harbour.
// The palace stands where the old one stood, on the same footprint, so every route and collision in the Lanka parts still holds.
(()=>{
const C=V3(0,212,40),G_=[],S_=[],B_=[],K_=[],P_=[];
const box=(L,w,h,d,x,y,z,ry)=>{const b=new THREE.BoxGeometry(w,h,d).toNonIndexed();if(ry)b.rotateY(ry);b.translate(x,y,z);L.push(b);return b};
const lat=(L,pts,n,x,y,z,s=1)=>{const g=lathe(pts,n).toNonIndexed();g.scale(s,s,s);g.translate(x,y,z);L.push(g);return g};
const cyl=(L,r1,r2,h,n,x,y,z)=>{const g=new THREE.CylinderGeometry(r1,r2,h,n).toNonIndexed();g.translate(x,y+h/2,z);L.push(g);return g};
// a ribbed amalaka and a kalasha finial
const finial=(L,x,y,z,s)=>{lat(L,[[0,0],[1.0,.1],[1.25,.45],[1.0,.8],[.35,.95],[.45,1.1],[.6,1.5],[.4,1.9],[.18,2.05],[.22,2.4],[0,3.2]],18,x,y,z,s);const p=L[L.length-1].attributes.position;for(let i=0;i<p.count;i++){const yy=p.getY(i);if(yy<y+s*.9){const a=Math.atan2(p.getZ(i)-z,p.getX(i)-x),k=1+.08*Math.cos(a*16);p.setX(i,x+(p.getX(i)-x)*k);p.setZ(i,z+(p.getZ(i)-z)*k)}}};
const kiosk=(L,x,y,z,s)=>{cyl(L,.9*s,.9*s,1.4*s,10,x,y,z);lat(L,[[1.05,0],[1.1,.25],[.95,.75],[.55,1.15],[.12,1.4],[.18,1.5],[0,2.1]],12,x,y+1.4*s,z,s)};
// ---- three stepped plinths with gold cornices
let y=C.y;for(const[w,d,h]of[[118,94,6],[92,74,6],[66,52,7]]){box(S_,w,h,d,C.x,y+h/2,C.z);box(G_,w+1.6,.9,d+1.6,C.x,y+h+.1,C.z);box(G_,w+.8,.5,d+.8,C.x,y+.25,C.z);y+=h}const top=y;// 231
// ---- the grand staircase on the front, with gold balustrades and lamp posts
{const run=34,rise=top-C.y,n=38,z0=C.z+47+13;for(let i=0;i<n;i++){const t=i/n,yy=C.y+rise*t,zz=z0-run*t;box(S_,20,rise/n*(i+1),run/n+.02,C.x,C.y+rise/n*(i+1)/2,zz-run/n/2)}
  for(const s of[-1,1]){for(let i=0;i<=n;i+=2){const t=i/n,yy=C.y+rise*t,zz=z0-run*t;box(G_,.5,1.4,.5,C.x+s*10.4,yy+.7,zz);if(i%6===0){cyl(G_,.18,.18,4,8,C.x+s*10.4,yy+1.4,zz);K_.push([C.x+s*10.4,yy+5.6,zz])}}
    const L2=Math.hypot(run,rise),rail=new THREE.BoxGeometry(.6,.35,L2).toNonIndexed();rail.rotateX(Math.atan2(rise,run));rail.translate(C.x+s*10.4,C.y+rise/2+1.5,z0-run/2);G_.push(rail)}}
// ---- guardian pillars at the foot of the stairs, crowned with a lion-shaped capital
for(const s of[-1,1]){const x=C.x+s*14,z=C.z+62;box(S_,4,2,4,x,C.y+1,z);cyl(S_,1.2,1.4,15,12,x,C.y+2,z);lat(G_,[[1.6,0],[1.9,.5],[1.4,1.1],[1.7,1.6],[0,1.8]],14,x,C.y+17,z);const h=new THREE.SphereGeometry(1.5,14,10).toNonIndexed();h.scale(1,1.1,1.4);h.translate(x,C.y+20.4,z+.4);G_.push(h);const m=new THREE.SphereGeometry(.9,10,8).toNonIndexed();m.translate(x,C.y+20.6,z+1.9);G_.push(m)}
// ---- a pillared mandapa ring round the top terrace
{const W=64,D=50,hh=9;for(const[ax,len,o]of[[0,W,D/2],[0,W,-D/2],[1,D,W/2],[1,D,-W/2]]){const n=Math.round(len/5.5);for(let i=0;i<=n;i++){const t=i/n-.5,x=ax?C.x+o:C.x+t*len,z=ax?C.z+t*len:C.z+o;if(!ax&&o>0&&Math.abs(t*len)<11)continue;cyl(S_,.62,.7,hh,10,x,top,z);lat(G_,[[.95,0],[.75,.4],[1.05,.8],[0,.9]],10,x,top+hh,z)}box(G_,ax?3:len+3,1.2,ax?len+3:3,ax?C.x+o:C.x,top+hh+1.4,ax?C.z:C.z+o)}}
// ---- the central vimana: a carved base, then ten receding golden tiers with kiosks at every corner
{let w=40,yy=top;box(S_,w,30,w,C.x,yy+15,C.z);box(G_,w+2,1.2,w+2,C.x,yy+30.4,C.z);yy+=31;for(let i=0;i<10;i++){const h=13-i*.5;w*=.91;box(B_,w,h,w,C.x,yy+h/2,C.z);box(G_,w+1.8,1,w+1.8,C.x,yy+h+.3,C.z);for(const[sx,sz]of[[1,1],[1,-1],[-1,1],[-1,-1]])kiosk(G_,C.x+sx*w*.5,yy+h+.8,C.z+sz*w*.5,1.6-i*.08);if(i%2===0)for(const s of[-1,1])kiosk(G_,C.x+s*w*.25,yy+h+.8,C.z+w*.5,1.2-i*.05);yy+=h+.8}
  finial(G_,C.x,yy,C.z,8);P_.top=yy+26;
  // the TGC emblem: a golden sun-lotus wheel over the throne hall doors
  const ez=C.z+20.4,ey=top+19;const disc=new THREE.CylinderGeometry(6,6,.6,36).toNonIndexed();disc.rotateX(Math.PI/2);disc.translate(C.x,ey,ez);G_.push(disc);for(let i=0;i<16;i++){const a=i/16*TAU,r=new THREE.ConeGeometry(.7,3.2,4).toNonIndexed();r.rotateZ(-a);r.translate(C.x+Math.sin(a)*7.6,ey+Math.cos(a)*7.6,ez);G_.push(r)}for(let i=0;i<8;i++){const a=i/8*TAU,p=new THREE.SphereGeometry(1.4,10,8).toNonIndexed();p.scale(1,2.1,.4);p.rotateZ(-a);p.translate(C.x+Math.sin(a)*3.2,ey+Math.cos(a)*3.2,ez+.5);G_.push(p)}
  // the doors of the throne hall
  box(S_,14,16,.8,C.x,top+8,C.z+20.2)}
// ---- secondary towers on the middle terrace, and domed pavilions on the lowest
for(const[sx,sz]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const x=C.x+sx*40,z=C.z+sz*29;const g=shikhara.clone().toNonIndexed();g.scale(6.2,6.6,6.2);g.translate(x,C.y+12,z);B_.push(g);finial(G_,x,C.y+12+7.5*6.6-1,z,1.6)}
for(const s of[-1,1]){const x=C.x+s*50,z=C.z+38;cyl(S_,6,6.4,9,16,x,C.y+6,z);lat(G_,[[6.6,0],[6.8,1.4],[5.8,4.6],[3.6,7.4],[.8,9.2],[1.2,9.8],[0,13]],20,x,C.y+15,z);for(let i=0;i<8;i++){const a=i/8*TAU;cyl(S_,.45,.5,8,8,x+Math.cos(a)*7.2,C.y+6,z+Math.sin(a)*7.2)}}
// ---- bridges from the vimana to the rear towers
for(const s of[-1,1]){const a=V3(C.x+s*20,top+24,C.z-6),b=V3(C.x+s*40,C.y+12+26,C.z-29),d=b.clone().sub(a),L=d.length(),g=new THREE.BoxGeometry(3.2,.8,L).toNonIndexed(),q=new THREE.Quaternion().setFromUnitVectors(V3(0,0,1),d.clone().normalize());g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);G_.push(g);for(const o of[-1.5,1.5]){const r=new THREE.BoxGeometry(.25,1.1,L).toNonIndexed();r.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q));r.translate((a.x+b.x)/2+s*0+o*Math.cos(Math.atan2(d.x,d.z)),(a.y+b.y)/2+.9,(a.z+b.z)/2-o*Math.sin(Math.atan2(d.x,d.z)));G_.push(r)}}
// ---- reflecting pools either side of the stairs
const pools=[];for(const s of[-1,1]){const x=C.x+s*34,z=C.z+66;box(S_,28,1,16,x,C.y+.2,z);pools.push([x,z])}
// meshes: gold, carved sandstone, golden tiers (gold with windows), water
const mk=(L,mat)=>{const m=new THREE.Mesh(merge(L),mat);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;lanG.add(m);return m};
mk(G_,mGold);mk(S_,mSand);mk(B_,mGold);
const mWater=std({color:0x0e2a36,roughness:.04,metalness:.9,envMapIntensity:1.6},{key:'lw',c:'{float n=texture2D(uN,vWP.xz*.08+uT*.01).a;diffuseColor.rgb*=.8+.4*n;}'});
for(const[x,z]of pools){const w=new THREE.Mesh(new THREE.PlaneGeometry(26,14),mWater);w.rotation.x=-Math.PI/2;w.position.set(x,C.y+.75,z);lanG.add(w)}
// ---- banners: deep red with a gold border, moving in the wind (each one by its own phase)
{const L=[];const add=(x,yy,z,ry,h=9)=>{const p=new THREE.PlaneGeometry(2.4,h,1,10).toNonIndexed();p.translate(0,-h/2,0);const u=p.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,u.getY(i));p.rotateY(ry);p.translate(x,yy,z);L.push(p);const pole=new THREE.CylinderGeometry(.12,.12,h+3,6).toNonIndexed();pole.translate(x+Math.cos(ry)*-1.3,yy-h/2+1,z+Math.sin(ry)*1.3);P_.push(pole)};
  for(const s of[-1,1])for(let i=0;i<4;i++)add(C.x+s*12.2,C.y+8+i*4.6,C.z+58-i*8.6,0);for(const[sx,sz]of[[1,1],[1,-1],[-1,1],[-1,-1]]){add(C.x+sx*58,C.y+16,C.z+sz*46,0,11);add(C.x+sx*32,top+14,C.z+sz*25,0,8)}
  const g=merge(L),ph=new Float32Array(g.attributes.position.count);for(let i=0;i<ph.length;i++)ph[i]=Math.floor(i/66)*1.7;g.setAttribute('ph',new THREE.BufferAttribute(ph,1));
  const mB=std({color:0x8a1410,roughness:.78,side:THREE.DoubleSide},{key:'lb',vh:'attribute float ph;varying vec2 vB;',h:'varying vec2 vB;',v:'vB=uv;{float k=1.-uv.y;transformed.z+=sin(uT*2.6+ph+position.y*.55)*.75*k+sin(uT*4.1+ph*1.3)*.25*k;transformed.x+=sin(uT*1.7+ph)*.25*k;}',c:'{float b=step(.88,vB.x)+step(vB.x,.12)+step(vB.y,.06);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.65,.22),clamp(b,0.,1.));}'});
  const bm=new THREE.Mesh(g,mB);bm.frustumCulled=false;bm.castShadow=true;lanG.add(bm);mk(P_,mGold)}
// ---- oil lamps along the stairs and terraces: they glow by night
{const L=[];for(const[x,yy,z]of K_){const f=new THREE.SphereGeometry(.55,10,8).toNonIndexed();f.translate(x,yy,z);L.push(f)}for(const s of[-1,1])for(let i=0;i<10;i++){const f=new THREE.SphereGeometry(.5,8,6).toNonIndexed();f.translate(C.x+s*(i*6-27)*.0+C.x+(i-4.5)*6.2,top+.8,C.z+s*26.5);L.push(f)}
  const m=new THREE.Mesh(merge(L),std({color:0x402010,emissive:0xff8a30,emissiveIntensity:1},{key:'ll',e:'totalEmissiveRadiance=vec3(1.,.55,.2)*(.35+3.2*uStar)*(.85+.15*sin(uT*9.+vWP.x));'}));m.frustumCulled=false;lanG.add(m)}
// ---------------------------------------------------------------- the harbour: piers, warehouses and moored ships where the island meets the sea
{let a0=0,best=1e9,coast=null;for(let k=0;k<64;k++){const a=k/64*TAU;let d=380;while(d<2200&&lanH(Math.sin(a)*d,Math.cos(a)*d)>2)d+=6;const slope=lanH(Math.sin(a)*(d-70),Math.cos(a)*(d-70));const sc=d+Math.abs(Math.sin(a/2))*300-(Math.cos(a)>.3?300:0)+slope*14;if(d<2200&&slope<40&&sc<best){best=sc;a0=a;coast=d}}
  if(coast){const ux=Math.sin(a0),uz=Math.cos(a0),vx=uz,vz=-ux,cx=ux*coast,cz=uz*coast;const W_=[],S2=[],T=[];
    // three long piers on posts, a boardwalk along the shore
    for(let p=-1;p<=1;p++){const bx=cx+vx*p*46,bz=cz+vz*p*46;for(let i=0;i<14;i++){const x=bx+ux*(i*5-8),z=bz+uz*(i*5-8);box(W_,7,.6,5.2,x,1.6,z,Math.atan2(ux,uz));if(i%2===0)for(const s of[-1,1])cyl(W_,.35,.35,6,6,x+vx*s*3.3,-3.4,z+vz*s*3.3)}}
    for(let i=-12;i<=12;i++){const x=cx-ux*10+vx*i*6,z=cz-uz*10+vz*i*6;const h=Math.max(1.6,lanH(x,z)+.6);box(W_,6.2,.6,6,x,h,z,Math.atan2(vx,vz))}
    // warehouses of stone and terracotta behind the boardwalk
    for(let i=-4;i<=4;i++){if(i===0)continue;const x=cx-ux*26+vx*i*17,z=cz-uz*26+vz*i*17,h=Math.max(1,lanH(x,z));box(S2,13,8,10,x,h+4,z,Math.atan2(ux,uz));const r=new THREE.CylinderGeometry(.01,9.6,5,4,1).toNonIndexed();r.rotateY(Math.PI/4+Math.atan2(ux,uz));r.scale(1,1,.78);r.translate(x,h+10.5,z);T.push(r)}
    mk(W_,std({color:0x5a3c24,roughness:.88},{key:'hw',c:'diffuseColor.rgb*=.6+.6*texture2D(uN,vOP.xz*.9+vOP.y).a;'}));mk(S2,mSand);mk(T,std({color:0xa4492a,roughness:.75},{key:'ht',c:'{float r=fract(vOP.y*3.2);diffuseColor.rgb*=.75+.35*smoothstep(.0,.15,r);}'}));
    // ships: a carved hull, a mast, a square sail and a rope
    const hullG=(()=>{const g=new THREE.SphereGeometry(1,20,10,0,TAU,Math.PI/2,Math.PI/2).toNonIndexed();g.scale(3.2,2.2,13);const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i);p.setY(i,p.getY(i)+Math.pow(Math.abs(z)/13,2.2)*2.6)}g.computeVertexNormals();return g})();
    const SH=[],SL=[],MS=[];for(let i=0;i<7;i++){const side=i%2?1:-1,row=Math.floor(i/2),x=cx+ux*(30+row*20)+vx*(side*24+(row%2)*8),z=cz+uz*(30+row*20)+vz*(side*24+(row%2)*8),r=Math.atan2(ux,uz)+rr(-.15,.15);const h=hullG.clone();h.rotateY(r);h.translate(x,.6,z);SH.push(h);const deck=new THREE.BoxGeometry(5.6,.4,22).toNonIndexed();deck.rotateY(r);deck.translate(x,1.8,z);SH.push(deck);
      const m=new THREE.CylinderGeometry(.22,.3,15,8).toNonIndexed();m.translate(x,9,z);MS.push(m);const sl=new THREE.PlaneGeometry(9,7,6,4).toNonIndexed();const q=sl.attributes.position;for(let k=0;k<q.count;k++)q.setZ(k,(1-Math.pow(q.getX(k)/4.5,2))*.9);sl.rotateY(r+Math.PI/2);sl.translate(x,11,z);SL.push(sl)}
    mk(SH,std({color:0x6a4426,roughness:.82},{key:'hs',c:'{float s=fract(vOP.y*2.2);diffuseColor.rgb*=.7+.4*smoothstep(.0,.2,s);}'}));mk(MS,std({color:0x4a3220,roughness:.9},{key:'hm'}));
    const sm_=new THREE.Mesh(merge(SL),std({color:0xe9d6b0,roughness:.9,side:THREE.DoubleSide},{key:'hl',v:'transformed.z+=sin(uT*1.6+position.x*.3)*.12;',c:'{float b=step(.45,fract(vOP.y*.3));diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.18,.12),b*.6);}'}));sm_.frustumCulled=false;sm_.castShadow=true;lanG.add(sm_);
    window.LANKA_HARBOUR={x:cx,z:cz+LZ,a:a0}}}
})();
