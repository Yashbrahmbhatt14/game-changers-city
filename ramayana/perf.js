'use strict';
// The same picture with far less work: only what the camera can see is drawn, small far figures use fewer triangles,
// thin ornaments are joined together, and everything a part needs is made ready behind the black before it opens.
R.info.autoReset=true;
// what lies nearest is painted first, so the sky, the sea and the ground skip every hidden pixel
sky.renderOrder=9;sea.renderOrder=8;
// ---------------------------------------------------------------- repeated things: trees, grass, bushes, rocks, houses
const CULL={L:new Map(),seen:new WeakMap(),no:new WeakSet(),n:0,cam:new THREE.PerspectiveCamera(),fr:new THREE.Frustum(),m:new THREE.Matrix4(),pos:V3(1e9,0,0),dir:V3(),foc:V3(1e9,0,0),fov:0,on:1,
  add(m){const n=m.count,a=m.instanceMatrix.array,g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();m.updateWorldMatrix(true,false);const s=new Float32Array(n*4),bs=g.boundingSphere,M=new THREE.Matrix4(),W=new THREE.Matrix4(),c=V3();for(let i=0;i<n;i++){M.fromArray(a,i*16);W.multiplyMatrices(m.matrixWorld,M);c.copy(bs.center).applyMatrix4(W);s[i*4]=c.x;s[i*4+1]=c.y;s[i*4+2]=c.z;s[i*4+3]=bs.radius*W.getMaxScaleOnAxis()+.6}
    const e=m.matrixWorld.elements;this.L.set(m,{n,cur:n,s,a:a.slice(0,n*16),c:m.instanceColor?m.instanceColor.array.slice(0,n*3):null,ver:m.instanceMatrix.version,w:[e[12],e[13],e[14]],h:-1,ix:new Uint16Array(n),d:new Float32Array(n)})},
  back(m,r){m.instanceMatrix.array.set(r.a);if(r.c)m.instanceColor.array.set(r.c);m.count=r.n;m.instanceMatrix.updateRange.count=-1;m.instanceMatrix.needsUpdate=true;if(r.c){m.instanceColor.updateRange.count=-1;m.instanceColor.needsUpdate=true}},
  all(){for(const[m,r]of this.L)this.back(m,r);this.L.clear();this.pos.x=1e9},
  shown(m){for(let o=m;o;o=o.parent)if(!o.visible)return false;return true},
  // things that keep still are taken in after two looks; anything that moves by itself is left alone
  scan(){const f=o=>{if(!o.visible)return;if(o.isInstancedMesh&&!o.userData.vn){o.userData.vn=1;if(/^vn/.test(o.material.customProgramCacheKey())&&o.geometry.index){VAN.push(o);o.userData.ix=o.geometry.index;if(Q.lv<2)o.geometry.setIndex(lowIndex_(o,.024))}}if(o.isInstancedMesh&&o.count>11&&o.count<65000&&!this.L.has(o)&&!this.no.has(o)){const v=o.instanceMatrix.version,s=this.seen.get(o);if(s&&s[0]===v&&s[1]===o.count){let ok=1;for(const k in o.geometry.attributes)if(o.geometry.attributes[k].isInstancedBufferAttribute)ok=0;ok?this.add(o):this.no.add(o);this.pos.x=1e9}else{if(s&&++s[2]>6)this.no.add(o);this.seen.set(o,[v,o.count,s?s[2]:0])}}for(const c of o.children)f(c)};f(scene)},
  tick(){if(!this.on)return;if(this.n++%12===0)this.scan();const c=cam;c.updateMatrixWorld();c.getWorldDirection(_v);const F=(typeof G!=='undefined'&&(G.focus||H&&H.pos))||c.position,D=G.shp||20,sh=R.shadowMap.enabled;if(this.pos.distanceToSquared(c.position)<9&&this.dir.dot(_v)>.9962&&Math.abs(c.fov-this.fov)<3&&this.foc.distanceToSquared(F)<9&&this.D===D&&this.asp===c.aspect&&!this.dirty())return;
    this.pos.copy(c.position);this.dir.copy(_v);this.fov=c.fov;this.foc.copy(F);this.D=D;this.asp=c.aspect;const q=this.cam;q.fov=Math.min(150,c.fov+16);q.aspect=c.aspect*1.12;q.near=.1;q.far=c.far;q.updateProjectionMatrix();q.matrixWorld.copy(c.matrixWorld);this.m.copy(c.matrixWorld).invert();this.m.premultiply(q.projectionMatrix);this.fr.setFromProjectionMatrix(this.m);const P=this.fr.planes,S=U.uSun.value,X=c.position;
    for(const[m,r]of this.L){if(!this.shown(m)){r.old=1;continue}r.old=0;const e=m.matrixWorld.elements;if(m.instanceMatrix.version!==r.ver||m.count!==r.cur){this.L.delete(m);this.no.add(m);continue}if(e[12]!==r.w[0]||e[13]!==r.w[1]||e[14]!==r.w[2]){this.back(m,r);this.L.delete(m);this.add(m);continue}
      let k=0,h=0;const s=r.s,cs=sh&&m.castShadow,big=r.n>1500;for(let i=0;i<r.n;i++){const x=s[i*4],y=s[i*4+1],z=s[i*4+2],R_=s[i*4+3]+3;let ok=1;for(let j=0;j<6;j++){const p=P[j];if(p.normal.x*x+p.normal.y*y+p.normal.z*z+p.constant<-R_){ok=0;break}}
        if(!ok&&cs){const a=x-F.x,b=y-F.y,d=z-F.z,t=a*S.x+b*S.y+d*S.z;if(t>-(D*1.6+R_)&&t<D*7+R_){const u=a-S.x*t,v=b-S.y*t,w=d-S.z*t,l=D*1.45+R_;ok=u*u+v*v+w*w<l*l}}if(ok){r.ix[k++]=i;h=(h*31+i+1)|0}}
      if(h===r.h&&k===r.cur)continue;r.h=h;if(!big){const d=r.d;for(let j=0;j<k;j++){const i=r.ix[j]*4;d[r.ix[j]]=(s[i]-X.x)**2+(s[i+1]-X.y)**2+(s[i+2]-X.z)**2}r.ix.subarray(0,k).sort((a,b)=>d[a]-d[b])}
      const A=m.instanceMatrix.array,C=r.c&&m.instanceColor.array;for(let j=0;j<k;j++){const i=r.ix[j],o=i*16,t=j*16;for(let y=0;y<16;y++)A[t+y]=r.a[o+y];if(C){C[j*3]=r.c[i*3];C[j*3+1]=r.c[i*3+1];C[j*3+2]=r.c[i*3+2]}}
      m.count=r.cur=k;if(k){m.instanceMatrix.updateRange.count=k*16;m.instanceMatrix.needsUpdate=true;if(C){m.instanceColor.updateRange.count=k*3;m.instanceColor.needsUpdate=true}}r.ver=m.instanceMatrix.version}},
  dirty(){for(const[m,r]of this.L)if(r.old&&this.shown(m))return true;return false}};
{const s=size;size=function(){CULL.all();s()}}
// ---------------------------------------------------------------- people: a lighter mesh when they are small on the screen, nothing when they are behind the camera
const LODC=new WeakMap();function lowIndex(g,cell){const p=g.attributes.position,a=p.array,n=g.attributes.normal.array;let e=LODC.get(p);if(!e)LODC.set(p,e={});const src=g.index;if(e[cell])return e[cell];const M=new Map(),K=new Uint32Array(p.count),kd=g.attributes.kind&&g.attributes.kind.array;for(let i=0;i<p.count;i++){const x=Math.floor(a[i*3]/cell)+2000,y=Math.floor(a[i*3+1]/cell)+2000,z=Math.floor(a[i*3+2]/cell)+2000,o=(n[i*3]>0?1:0)+(n[i*3+1]>0?2:0)+(n[i*3+2]>0?4:0)+(kd?kd[i]*8:0),k=((x*4096+y)*4096+z)*64+o;let v=M.get(k);if(v===undefined)M.set(k,v=i);K[i]=v}
  const I=src.array,L=[];for(let i=0;i<I.length;i+=3){const u=K[I[i]],v=K[I[i+1]],w=K[I[i+2]];if(u!==v&&v!==w&&u!==w)L.push(u,v,w)}return e[cell]=new THREE.BufferAttribute(p.count>65535?new Uint32Array(L):new Uint16Array(L),1)}
const FIG={t:0,sp:new THREE.Sphere(),fr:new THREE.Frustum(),m:new THREE.Matrix4(),tick(){const c=cam;this.m.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.m);const F=G.focus||H.pos,S=U.uSun.value,D=G.shp||20;const one=(S_,g,k)=>{const m=S_.mesh;if(!m.isSkinnedMesh)return;const e=g.position,d=Math.hypot(c.position.x-e.x,c.position.y-e.y-k,c.position.z-e.z)/k*Math.tan(c.fov*Math.PI/360)/.45,q=m.geometry;
      if(!m.userData.ix)m.userData.ix=q.index;const far=d>[6,8.5,14][Q.lv],vf=d>[13,18,30][Q.lv],w=vf?lowIndex_(m,.03):far?lowIndex_(m,.016):Q.lv<2&&d>2.6?lowIndex_(m,Q.lv?.010:.015):m.userData.ix;if(q.index!==w)q.setIndex(w);
      this.sp.center.set(e.x,e.y+k*.9,e.z);this.sp.radius=k*2.6;let on=this.fr.intersectsSphere(this.sp);if(!on&&R.shadowMap.enabled){const a=e.x-F.x,b=e.y-F.y,z=e.z-F.z,t=a*S.x+b*S.y+z*S.z;if(t>-D*1.6-k*3&&t<D*7){const l=D*1.45+k*3;on=a*a+b*b+z*z-t*t<l*l}}m.layers.mask=on?1:0;if(S_.fur)S_.fur.layers.mask=m.layers.mask};
    for(const p of PEO)if(p.S&&p.g.visible)one(p.S,p.g,p.g.scale.y);if(H&&H.g.visible)one(H.S,H.g,H.size*1.0)}};
const lowIndex_=(m,cell)=>{const g=m.geometry,k=g.index;g.index=m.userData.ix;const r=lowIndex(g,cell);g.index=k;return r};
// fur strands sit on a surface that needs far fewer points than the skin below it
function furLite(f){if(f.lite===undefined){const g=f.q,o=g.index;f.full=o;f.lite=lowIndex({attributes:{position:{array:g.attributes.position.array,count:g.attributes.position.count},normal:g.attributes.normal},index:o},.011)}const w=Q.lv>1?f.full:f.lite;if(f.q.index!==w)f.q.setIndex(w)}
// ---------------------------------------------------------------- many little solid pieces on one bone become one piece
function fuse(root,skip){const by=new Map(),out=[];root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),go=o=>{for(const c of o.children){if(c.isBone||c===skip||!c.visible)continue;if(c.isMesh&&!c.isSkinnedMesh&&!c.isInstancedMesh&&!c.children.length&&/^(jg|jb|jp|jm)/.test(c.material.customProgramCacheKey())){const k=c.material.customProgramCacheKey()+c.castShadow;if(!by.has(k))by.set(k,[]);by.get(k).push(c)}else go(c)}};go(root);
  for(const L of by.values()){if(L.length<2)continue;const G_=L.map(m=>{const g=m.geometry.clone();g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));if(m.matrixWorld.determinant()<0&&g.index){const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+1];a[i+1]=t}}return g}),f=new THREE.Mesh(merge(G_),L[0].material);f.castShadow=L[0].castShadow;f.receiveShadow=L[0].receiveShadow;for(const m of L)m.parent.remove(m);out.push(f)}for(const f of out)root.add(f)}
{const d=dress;dress=function(p,who){if(p.dressed)return;const y=p.g.visible;p.g.visible=true;d(p,who);const C=p.crown;if(C)C.visible=true;p.B&&Object.values(p.B).forEach(b=>fuse(b,C));if(C){fuse(C);C.visible=false}p.g.visible=y}}
// ---------------------------------------------------------------- nothing is built in the middle of play
// every program and mesh a part will use is prepared while the screen is still black
const WARM={part:-1,k:0,seen:new WeakSet(),mats:new WeakMap(),*run(){const L=[],P=[],M=[];document.body.classList.add('wm');yield;
  // a few programs in each frame, so the phone never stands still
  scene.traverse(o=>{if(!o.material||o.material.isMaterial!==true)return;const t=(o.isSkinnedMesh?2:0)+(o.isInstancedMesh?1:0)+(o.receiveShadow?4:0),s=this.mats.get(o.material);if(s===undefined||!(s&1<<t)){this.mats.set(o.material,(s||0)|1<<t);M.push(o)}});
  const own=scene.traverse;for(let i=0;i<M.length;i+=6){const c=M.slice(i,i+6);scene.traverse=f=>c.forEach(f);try{R.compile(scene,cam)}finally{scene.traverse=own;delete scene.traverse}yield}
  const T=PEO.filter(p=>p.S).map(p=>p.S.mesh);H&&T.push(H.S.mesh);for(const m of T){if(!m.isSkinnedMesh)continue;if(!m.userData.ix)m.userData.ix=m.geometry.index;const p=m.geometry.attributes.position,e=LODC.get(p);if(!e||!e[.016]){lowIndex_(m,.016);yield;lowIndex_(m,.03);yield}}
  for(const p of PEO)if(!p.g.visible&&!this.seen.has(p.g)&&p.S){L.push(p.g);this.seen.add(p.g)}
  if(L.length){for(const g of L){P.push(g.position.clone());g.visible=true;g.position.copy(cam.position);cam.getWorldDirection(_v);g.position.addScaledVector(_v,6);g.traverse(o=>{o.layers.mask=1})}R.setRenderTarget(RT);R.render(scene,cam);R.setRenderTarget(null);L.forEach((g,i)=>{g.visible=false;g.position.copy(P[i])})}
  CULL.pos.x=1e9;document.body.classList.remove('wm')}};
{const f=fadeTo;fadeTo=function*(a,s,c){if(a===0&&fade.w>.98&&(WARM.part!==sv.part||WARM.k!==PEO.length)){WARM.part=sv.part;WARM.k=PEO.length;yield*WARM.run()}yield*f(a,s,c)}}
// the great vanara army: every figure is small, so on phones each uses a lighter mesh
{const s=size;size=function(){s();VAN.forEach(m=>{const g=m.geometry;if(!m.userData.ix)m.userData.ix=g.index;g.setIndex(Q.lv>1?m.userData.ix:lowIndex_(m,.024))})}}const VAN=[];
{const d=draw;let k=0,cn=-1;const sh=R.shadowMap;sh.autoUpdate=false;draw=function(){for(const f of FURS)furLite(f);FIG.tick();CULL.tick();
  // on the medium picture the shadow is refreshed on every second frame
  k++;if(sh.enabled&&(Q.lv>1||k&1||!sunL.shadow.map||CUTN!==cn)){sh.needsUpdate=true}cn=CUTN;d()}}
// ground is painted after what stands on it
{const t=terrain;terrain=function(...a){const m=t(...a);m.renderOrder=Math.max(m.renderOrder,6);return m}}for(const m of[MAH,MAI,LANT])m.renderOrder=6;
