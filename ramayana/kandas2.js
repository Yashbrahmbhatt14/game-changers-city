'use strict';
// Three more parts: Shurpanakha and the army of Khara, the holy man at the door (the Lakshmana Rekha), and Kumbhakarna
// ---------------------------------------------------------------- people
const shurP=()=>{const q=prop('shur',()=>{const m=sculpt(MD.sitab.v,{key:'shu',rm:{0:[.55,0],1:[.42,0],2:[.60,0],3:[.28,1]},rim:1.8,bs:7,bk:.08,c:'diffuseColor.rgb*=vec3(.62,.40,.47);',e:'totalEmissiveRadiance+=vec3(.6,.06,.03)*pow(clamp(1.-abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),1.8);'}).mesh,g=new THREE.Group();g.add(m);scene.add(g);groups.shur=g;
  // a still figure that we move by hand: it leans into a lunge and sways as it walks
  return{g,pos:g.position,get yaw(){return g.rotation.y},set yaw(v){g.rotation.y=v},gait:0,rate:7,ph:0,lean:0,setPose(n){this.lean=n==='kA'?.28:n==='fall'?-.35:0},tick(dt){this.ph+=dt*this.rate*this.gait;g.children[0].position.y=Math.abs(Math.sin(this.ph))*.06*this.gait;g.children[0].rotation.z=Math.sin(this.ph)*.05*this.gait;g.children[0].rotation.x=mix(g.children[0].rotation.x,this.lean,1-Math.exp(-dt*8))}}});q.g.visible=true;return q};
const kumP=()=>person('kum','guard',{rim:1.4,c:'diffuseColor.rgb*=vec3(.52,.50,.66);',e:'totalEmissiveRadiance+=vec3(.42,.08,.03)*pow(clamp(1.-abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),1.6);'});
let ARMY=null;const armyPool=()=>{if(!ARMY)ARMY=Array.from({length:14},()=>{const p=makePerson(MD.guard.v,{key:'ga',pose:'stand',hold:1,rim:1.6,e:'totalEmissiveRadiance+=vec3(.30,.05,.02)*pow(clamp(1.-abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),1.8);'});PEO.push(p);
  const sp=new THREE.Mesh(merge([new THREE.CylinderGeometry(.025,.025,2.4,6),(()=>{const c=new THREE.ConeGeometry(.07,.32,6);c.translate(0,1.34,0);return c})()]),std({color:0x4a3a2c,roughness:.5,metalness:.5},{key:'sp'}));sp.rotation.x=1.45;sp.castShadow=true;p.B.handR.add(sp);p.g.visible=false;return p});ARMY.forEach(p=>{p.g.visible=false;p.g.rotation.set(0,0,0)});return ARMY};
// a ground army that runs at a point; Rama shoots with the free-aiming bow
// o: R, X, Z (home), Hf, goal V3, waves [[count,gap]], bosses [{name,sc,hp,spd}], tip
function*armyFight(o){G.gy=o.Hf;const R=o.R,X=o.X,Z=o.Z,Hf=o.Hf,goal=o.goal,P=armyPool(),RG_=RNG();RG_.L.forEach(r=>r.hide());const E=[],SP=[],fly=[];let ch=0,who=null;
  const bar=()=>who?segs(who.name,who.hp0,Math.ceil(who.hp)):segs(o.label,G.n0,G.left);
  const put=(e,v)=>{v.set(e.x,Hf(e.x,e.z)+1.05*e.sc,e.z);return v};
  const mk=(a,boss)=>{const p=P.find(q=>!q.g.visible);if(!p)return null;p.g.visible=true;p.g.rotation.set(0,0,0);p.setPose('stand',30);const sc=boss?boss.sc:rr(1,1.1);p.g.scale.setScalar(sc);const r=boss?40:rr(50,58);
    const e={p,x:goal.x+Math.sin(a)*r,z:goal.z+Math.cos(a)*r,a,sc,boss,hp:boss?Math.ceil(boss.hp*DF(.7,1,1.3)):1,spd:(boss?boss.spd:rr(3.4,4.4))*DF(.8,1,1.22),w:rnd()*9,r:.62*sc,th:boss?3:9,st:0,
      urg(){return 1-Math.hypot(this.x-goal.x,this.z-goal.z)/60},at(dt,v){const d=Math.hypot(goal.x-this.x,goal.z-this.z)||1,s=this.st>0?0:this.spd*dt;v.set(this.x+(goal.x-this.x)/d*s,0,this.z+(goal.z-this.z)/d*s);v.y=Hf(v.x,v.z)+1.05*this.sc;return v},
      hit(pw,d,c){this.hp-=pw>.85?2:1;ch=Math.min(1,ch+(boss?.05:.1)*DF(1.4,1,.8));burst(c,14,cSpk,{v:10,s:.6,k:2,r:.3});A.play('s_boom',.3,1.5);if(this.hp<=0)kill(this,d);else{this.st=.45;p.setPose('fall',18);if(who===this)bar()}}};
    E.push(e);A.play('s_roar',boss?.5:.1,boss?.8:1.5);return e};
  const kill=(e,d)=>{const i=E.indexOf(e);if(i<0)return;E.splice(i,1);if(!e.boss&&G.left>0){G.left--;bar()}d=d.clone();d.y=Math.max(d.y,.25);let t=0;e.p.setPose('fall',14);fly.push(dt=>{t+=dt;e.p.pos.addScaledVector(d,dt*(14-t*12));e.p.g.rotation.x=Math.max(-1.5,e.p.g.rotation.x-dt*4);if(t>1.3){smoke(e.p.pos,8,1.6);e.p.g.visible=false;e.p.g.rotation.x=0;return 1}})};
  // what the captains throw: a spear that lands in a red circle. Shoot it down or step away
  const throwAt=e=>{const a=put(e,V3()),b=V3(R.pos.x+rr(-.5,.5),0,R.pos.z+rr(-.5,.5));b.y=Hf(b.x,b.z)+.3;const T=1.7*DF(1.3,1,.8),ring=RG_.L.find(r=>!r.m.visible),f={r:.7,t:0,T,a,b,ring,p:a.clone(),urg:()=>.9,at(dt,v){const k=clamp((f.t+dt)/T);v.lerpVectors(a,b,k);v.y+=Math.sin(k*Math.PI)*6;return v},hit(){f.r=0;ch=Math.min(1,ch+.06);burst(f.p,12,cSpk,{v:8,s:.6,k:2});A.play('s_boom',.3,1.8);ring&&ring.hide()}};ring&&ring.show(b.x,b.y-.3,b.z,2.2,0);SP.push(f);e.p.setPose('aim0',10);e.tp=.6;A.play('s_whoosh',.45,.8)};
  const live=()=>E.concat(SP.filter(f=>f.r>0));
  const bow=archer({R,home:[X,Z],rMin:o.rMin||2,rMax:o.rMax||12,ground:Hf,foes:live});AIM.yaw=o.yaw||0;AIM.pit=.12;
  const volley=()=>{ch=0;const L_=live().slice().sort((p,q)=>q.urg()-p.urg()).slice(0,8);A.play('s_conch',.6);A.play('s_whoosh',.9,.8);G.shake=.6;const h=_hd.clone();(L_.length?L_:[null]).forEach((f,i)=>{for(let j=0;j<(f&&f.boss?3:1);j++){const a=h.clone(),b=f?f.at(.5,V3()):cp.clone().addScaledVector(AIM.D,60);ARW.add({a,b,T:.5+i*.05+j*.1,s:1.5,h:3+i,c:[5,3.4,1.2],ps:1.6,hit(){if(f&&(f.r>0)&&(E.includes(f)||SP.includes(f)))f.hit(1,_t2.copy(b).sub(a).normalize().clone(),b)}})}})};
  G.each=dt=>{o.amb&&o.amb(dt);for(let i=fly.length-1;i>=0;i--)if(fly[i](dt))fly.splice(i,1);
    for(const e of[...E]){const p=e.p;e.st-=dt;e.tp=(e.tp||0)-dt;const dx=goal.x-e.x,dz=goal.z-e.z,d=Math.hypot(dx,dz)||1;let mv=0;
      if(e.st<=0){const stop=e.boss?9:2.2;if(d>stop){const wv=Math.sin(G.t*1.3+e.w)*.5;const s=e.spd*dt;e.x+=(dx/d+(-dz/d)*wv*.35)*s;e.z+=(dz/d+(dx/d)*wv*.35)*s;mv=1}if(p.want==='fall'&&e.st<=0)p.setPose('stand',8)}
      if(e.boss&&G.ctl&&(e.th-=dt)<0&&SP.length<3){e.th=rr(2.6,3.6)*DF(1.3,1,.75);throwAt(e)}
      if(e.boss&&d<=9.5&&G.ctl&&(e.cd=(e.cd||4)-dt)<0){e.cd=6;G.str-=16;G.shake=1;A.play('s_boom',.7,.8);smoke(goal,14,3)}
      if(!e.boss&&d<=2.4){E.splice(E.indexOf(e),1);p.g.visible=false;if(G.left>0){G.left--;bar()}G.str-=9;G.shake=.7;A.play('s_boom',.5,.9);smoke(V3(e.x,Hf(e.x,e.z),e.z),10,2);continue}
      p.gait=mix(p.gait,mv?.9:0,.15);p.rate=10;p.yaw=Math.atan2(dx,dz);p.pos.set(e.x,Hf(e.x,e.z),e.z)}
    for(let i=SP.length-1;i>=0;i--){const f=SP[i];f.t+=dt;if(f.r>0){f.at(0,f.p);PT_.add(f.p.x,f.p.y,f.p.z,rr(-.3,.3),rr(-.2,.4),rr(-.3,.3),rr(.15,.3),.35,cSpk,2,.9);f.ring&&f.ring.show(f.b.x,f.b.y-.3,f.b.z,2.2,f.t/f.T)}if(f.t>=f.T||f.r<=0){if(f.r>0){burst(f.p,12,cDust,{v:6,s:.8,a:.5});A.play('s_boom',.3,1.2);if(Math.hypot(R.pos.x-f.b.x,R.pos.z-f.b.z)<2.2&&G.ctl){G.str-=10;G.shake=1;AIM.pull=0;if(navigator.vibrate)try{navigator.vibrate(40)}catch(e){}}}f.ring&&f.ring.hide();SP.splice(i,1)}}};
  G.idle=dt=>{bow.tick(dt);if(G.ctl&&IN.boostP&&ch>=1)volley();G.btns={a:'draw',b:ch>=1?'bAstra':null,g:ch>=1}};
  G.stl=o.stl||'str';G.str=100;G.ctl=1;cut(bow.cam);G.camK=16;UI.show('#hud',1);UI.show('#btn',1);UI.show('#aim',1);UI.show('#foe',1);
  const down=function*(){if(G.str>0)return;UI.hint('rest2');G.ctl=0;yield*fadeTo(1,.6);E.filter(e=>!e.boss).forEach(e=>{e.p.g.visible=false;E.splice(E.indexOf(e),1);if(G.left>0)G.left--});SP.forEach(f=>f.ring&&f.ring.hide());SP.length=0;E.forEach(e=>{const a=Math.atan2(e.x-goal.x,e.z-goal.z);e.x=goal.x+Math.sin(a)*40;e.z=goal.z+Math.cos(a)*40});G.str=100;ch=1;yield*wait(.8);bar();yield*fadeTo(0,.6);UI.hint(null);G.ctl=1};
  UI.hint(TOUCH?'hA2':'hA2k');G.sub=(function*(){yield*wait(5);UI.hint(TOUCH?'hA3':'hA3k','move');yield*wait(5);UI.hint(null)})();
  let tip=0;for(const[n,gap]of o.waves){G.n0=G.left=n;bar();let k=0,w=.4;while(k<n||E.length||fly.length){const dt=yield;w-=dt;if(k<n&&w<=0&&E.length<DF(5,7,9)){w=gap*rr(.7,1.2);if(mk(rnd()*TAU))k++}if(ch>=1&&!tip){tip=1;G.sub=null;UI.hint('hA5','boost');G.sub=(function*(){const c0=G.t;while(ch>=1&&G.t-c0<8)yield;UI.hint(null)})()}yield*down()}yield*wait(.5)}
  for(const b of o.bosses||[]){G.sub=null;UI.hint(null);if(b.say){G.ctl=0;yield*say(b.say);G.ctl=1}const e=mk(rnd()*TAU,b);if(!e)continue;e.name=b.name;e.hp0=e.hp;who=e;bar();UI.hint('hKh','boost');G.sub=(function*(){yield*wait(5);UI.hint(null)})();
    // two guards run with each captain
    for(let i=0;i<DF(1,2,4);i++)mk(e.a+rr(-.6,.6));G.left=0;while(E.includes(e)||fly.length){yield;yield*down()}who=null;while(E.length){const dt=yield;yield*down()}yield*wait(.4)}
  bow.stop();G.idle=null;G.each=o.amb||null;RG_.L.forEach(r=>r.hide());SP.length=0;UI.show('#foe',0);UI.hint(null);UI.show('#hud',0);UI.show('#btn',0);G.ctl=0;G.sub=null}
// ================================================================ Aranya: Shurpanakha, and the army of Khara
function*pShur(){savePart(19);yield*need('rama','lakshmana','sitab','guard','ravana');clearCh();const g=zone('panch',pvZ),Hf=g.userData.H,X=PV.x,Z=PV.z;quietH(X,8,Z);G.ctl=0;TOD.set(.62);G.todT=.70;A.music('m_dawn');BOW=BOW||bowM();
  const R=setP(ramaP(),X-.5,Hf(X-.5,Z+2),Z+2,.3,'stand'),K_=setP(lakP(),X-3.0,Hf(X-3,Z+.4),Z+.4,.8,'stand'),s=sitaS(1);s.visible=true;s.position.set(X+1.0,Hf(X+1,Z+1.6),Z+1.6);s.rotation.y=.2;
  const Sh=shurP();const s0=V3(X+9,0,Z+16);Sh.pos.set(s0.x,Hf(s0.x,s0.z),s0.z);Sh.yaw=Math.atan2(R.pos.x-s0.x,R.pos.z-s0.z);Sh.setPose('stand',30);Sh.gait=0;
  const amb=dt=>{Sh.tick(dt);if(rnd()<.12)petals(V3(X,Hf(X,Z),Z),1,16,rnd()<.5?C_or:cPet)};G.each=amb;G.focus=R.pos;G.shp=18;
  cut(fix([X+13,Hf(X,Z)+3.2,Z+19],[X+2,Hf(X,Z)+1.3,Z+3],[-.3,0,-.15]));G.fov=44;yield*fadeTo(0,1.6);yield*say('w1');
  // she walks up to Rama
  {let t=0;const a=Sh.pos.clone(),b=V3(R.pos.x+1.8,0,R.pos.z+2.2);while(t<2.4){t+=yield;const k=sm(0,2.4,t);Sh.pos.lerpVectors(a,b,k);Sh.pos.y=Hf(Sh.pos.x,Sh.pos.z);Sh.gait=k<1?.45:0;Sh.rate=7}Sh.gait=0}
  cut(fix([R.pos.x+3.6,R.pos.y+1.7,R.pos.z+3.8],[R.pos.x+.9,R.pos.y+1.5,R.pos.z+1.1],[-.06,0,.02]));G.fov=36;yield*say('w2');
  cut(fix([R.pos.x-1.6,R.pos.y+1.7,R.pos.z+3.4],[R.pos.x+.2,R.pos.y+1.55,R.pos.z+.2],[.05,0,0]));yield*say('w3');
  Sh.yaw=Math.atan2(K_.pos.x-Sh.pos.x,K_.pos.z-Sh.pos.z);cut(fix([K_.pos.x+2.8,K_.pos.y+1.7,K_.pos.z+3.0],[K_.pos.x+.3,K_.pos.y+1.5,K_.pos.z+.2],[-.05,0,0]));yield*say('w4');
  // she turns on Sita
  Sh.yaw=Math.atan2(s.position.x-Sh.pos.x,s.position.z-Sh.pos.z);Sh.setPose('kA',10);A.play('s_roar',.55,1.7);G.shake=.4;cut(fix([X+4.2,Hf(X,Z)+1.9,Z+6.4],[X+1.2,Hf(X,Z)+1.3,Z+1.8],[-.08,0,-.05]));yield*say('w5');
  {let t=0;const a=Sh.pos.clone(),b=V3(s.position.x+.9,0,s.position.z+1.2),k0=K_.pos.clone(),k1=V3(s.position.x+.2,0,s.position.z+2.0);K_.setPose('sw0',14);while(t<.55){t+=yield;const k=sm(0,.55,t);Sh.pos.lerpVectors(a,b,k*.6);Sh.pos.y=Hf(Sh.pos.x,Sh.pos.z);K_.pos.lerpVectors(k0,k1,k);K_.pos.y=Hf(K_.pos.x,K_.pos.z);K_.yaw=Math.atan2(Sh.pos.x-K_.pos.x,Sh.pos.z-K_.pos.z);K_.gait=.8}K_.gait=0}
  K_.setPose('sw1',30);A.play('s_whoosh',.9,1.6);yield*fadeTo(.85,.08,[1,.92,.85]);burst(V3(Sh.pos.x,Sh.pos.y+1.65,Sh.pos.z),28,cFl,{v:6,s:.5,k:2,r:.15});A.play('s_roar',.8,1.9);G.shake=1.2;yield*fadeTo(0,.5,[1,.92,.85]);Sh.setPose('fall',14);
  cut(fix([Sh.pos.x+3.4,Sh.pos.y+1.6,Sh.pos.z+2.4],[Sh.pos.x,Sh.pos.y+1.3,Sh.pos.z],[.1,0,.05]));yield*say('w6');Sh.setPose('stand',10);
  // she runs, crying for her brothers
  {Sh.yaw=Math.atan2(Sh.pos.x-X,Sh.pos.z-Z)+.3;yield*say('w7');let t=0;while(t<1.6){const dt=yield;t+=dt;Sh.pos.x+=Math.sin(Sh.yaw)*7*dt;Sh.pos.z+=Math.cos(Sh.yaw)*7*dt;Sh.pos.y=Hf(Sh.pos.x,Sh.pos.z);Sh.gait=1;Sh.rate=10}Sh.g.visible=false;K_.setPose('stand',8)}
  yield*fadeTo(1,.8);TOD.set(.70);G.todT=.78;A.music('m_dark');
  // the army comes. Lakshmana takes Sita to the cave, and Rama stands alone
  s.visible=false;K_.g.visible=false;R.pos.set(X-1,Hf(X-1,Z+4),Z+4);R.yaw=0;cut(fix([X-6,Hf(X,Z)+4.5,Z+16],[X,Hf(X,Z)+1.6,Z+2],[.25,.05,-.2]));G.fov=48;yield*fadeTo(0,1.2);yield*say('w8');cut(fix([R.pos.x+1.2,R.pos.y+1.65,R.pos.z-2.6],[R.pos.x,R.pos.y+1.55,R.pos.z],[0,0,0]));G.fov=38;A.play('s_conch',.6);yield*say('w9');
  yield*armyFight({R,X,Z:Z+4,Hf,goal:V3(X,Hf(X,Z+3),Z+3),label:'kh',waves:DF([[10,1.3],[14,1.0]],[[12,1.0],[18,.75]],[[16,.8],[24,.55]]),bosses:[{name:'dus',sc:1.5,hp:6,spd:2.2,say:'w10'},{name:'kha',sc:1.75,hp:9,spd:2.0,say:'w11'}],rMax:13,amb});
  R.setPose('stand',6);cut(fix([R.pos.x+3,R.pos.y+1.4,R.pos.z+3.4],[R.pos.x,R.pos.y+1.4,R.pos.z],[-.1,0,0]));G.fov=40;A.play('s_conch',.7);yield*say('w12');
  // in Lanka, Ravana hears of it
  yield*fadeTo(1,.9);yield*need('ravana');const V=ravanaP();V.g.scale.setScalar(1.25);V.setPose('proud',30);V.pos.set(X+400,Hf(X,Z)-4,Z+400);V.yaw=Math.PI*.8;G.focus=V.pos;fillL.position.set(V.pos.x+2,V.pos.y+3,V.pos.z+3);fillL.intensity=2.4;fillL.distance=20;fillL.color.set(0xff8a40);for(let i=0;i<3;i++)FIRE.add(V.pos.x+rr(-3,3),V.pos.y,V.pos.z+rr(-3,3),.9);
  cut(fix([V.pos.x+2.2,V.pos.y+2.4,V.pos.z-3.4],[V.pos.x,V.pos.y+2.2,V.pos.z],[-.05,0,.04]));G.fov=34;yield*fadeTo(0,1);yield*say('w13');yield*say('w14');yield*fadeTo(1,1);G.each=null}
// ================================================================ Aranya: the holy man at the door
function*pSadhu(){savePart(20);yield*need('rama','lakshmana','sitab','sage','ravana');clearCh();const g=zone('panch',pvZ),Hf=g.userData.H,X=PV.x,Z=PV.z;quietH(X,8,Z);G.ctl=0;TOD.set(.44);G.todT=.52;A.music('m_dark');
  const K_=setP(lakP(),X-1.2,Hf(X-1.2,Z+3.4),Z+3.4,Math.PI,'stand'),s=sitaS(1);s.visible=true;s.position.set(X+1.0,Hf(X+1,Z+1.6),Z+1.6);s.rotation.y=.2;const amb=dt=>{if(rnd()<.08)petals(V3(X,Hf(X,Z),Z),1,16,cLeaf)};G.each=amb;G.focus=K_.pos;G.shp=16;
  cut(fix([X+6,Hf(X,Z)+2.4,Z+9],[X+.4,Hf(X,Z)+1.4,Z+2],[-.2,0,-.1]));G.fov=42;yield*fadeTo(0,1.4);A.play('s_roar',.25,1.25);yield*say('sd1');cut(fix([X+2.8,Hf(X,Z)+1.7,Z+4.6],[X+1,Hf(X,Z)+1.45,Z+1.6],[-.04,0,0]));G.fov=36;yield*say('sd2');
  cut(fix([K_.pos.x-2.2,K_.pos.y+1.7,K_.pos.z-2.4],[K_.pos.x,K_.pos.y+1.5,K_.pos.z],[.04,0,0]));yield*say('sd3');cut(fix([X+2.8,Hf(X,Z)+1.7,Z+4.6],[X+1,Hf(X,Z)+1.45,Z+1.6],[-.04,0,0]));yield*say('sd4');cut(fix([K_.pos.x+2,K_.pos.y+1.7,K_.pos.z+2.6],[K_.pos.x,K_.pos.y+1.5,K_.pos.z],[-.04,0,0]));yield*say('sd5');
  // draw the line: walk round the house through each mark, and the line burns into the earth behind you
  yield*fadeTo(1,.4);const C=V3(X+2.5,0,Z-1.5),RR=7.5,N=16,pts=[];for(let i=0;i<N;i++){const a=i/N*TAU+Math.PI*.5;pts.push(V3(C.x+Math.sin(a)*RR,0,C.z+Math.cos(a)*RR))}pts.forEach(p=>p.y=Hf(p.x,p.z));
  G.idle=walk;G.gy=Hf;G.base=1;G.pace=.9;H.size=1;H.pos.set(pts[0].x,pts[0].y+1.05,pts[0].z);H.yaw=G.cy=Math.atan2(pts[1].x-pts[0].x,pts[1].z-pts[0].z);G.wv=0;G.cir=g.userData.cir;G.box=null;G.lim=[X,Z,60];H.g.visible=false;
  let at=1,lastP=pts[0].clone();const draw=dt=>{amb(dt);K_.pos.set(H.pos.x,H.pos.y-1.05,H.pos.z);K_.yaw=H.yaw;K_.gait=H.gait;K_.rate=H.rate;const q=V3(H.pos.x,Hf(H.pos.x,H.pos.z),H.pos.z);const along=q.distanceTo(lastP);if(at>1&&along>.55&&along<3){FIRE.add(q.x,q.y,q.z,.22);lastP.copy(q)}};G.each=draw;
  cut(walkCam);G.camK=7;G.fov=52;UI.show('#hud',0);UI.show('#btn',1);btnName('bRun');G.ctl=1;yield*fadeTo(0,.5);UI.hint('hLr','move');mark(pts[1].clone().setY(pts[1].y+.5));
  while(at<=N){yield;const p=pts[at%N];if(Math.hypot(H.pos.x-p.x,H.pos.z-p.z)<2.0){if(at===1)lastP.copy(pts[0]);for(let k=0;k<=4;k++){const a=pts[(at-1)%N],b=p,x=mix(a.x,b.x,k/4),z=mix(a.z,b.z,k/4);FIRE.add(x,Hf(x,z),z,.24)}A.play('s_chime',.35,1+at*.03);at++;const nx=pts[at%N];mark(at<=N?nx.clone().setY(nx.y+.5):null)}}
  UI.hint(null);mark(null);G.ctl=0;G.idle=null;H.gait=0;UI.show('#btn',0);A.play('s_conch',.6,1.2);G.each=amb;cut(fix([C.x+11,Hf(C.x,C.z)+5,C.z+13],[C.x,Hf(C.x,C.z)+.5,C.z],[-.3,.05,-.2]));G.fov=44;burst(V3(C.x,Hf(C.x,C.z)+.3,C.z),40,cSpk,{v:5,s:.5,k:2,r:RR});yield*say('sd6');
  // Lakshmana runs into the forest
  {const a=K_.pos.clone(),yw=Math.atan2(-1,-1);K_.yaw=yw;let t=0;while(t<1.4){t+=yield;K_.pos.x=a.x+Math.sin(yw)*t*7;K_.pos.z=a.z+Math.cos(yw)*t*7;K_.pos.y=Hf(K_.pos.x,K_.pos.z);K_.gait=1;K_.rate=10}K_.g.visible=false}
  // the holy man comes out of the trees
  const Sg=sageP();Sg.g.visible=true;const g0=V3(C.x+18,0,C.z+16);Sg.pos.set(g0.x,Hf(g0.x,g0.z),g0.z);Sg.setPose('stand',30);cut(fix([C.x+9,Hf(C.x,C.z)+1.8,C.z+12],[g0.x,Hf(g0.x,g0.z)+1.5,g0.z],[-.08,0,0]));G.fov=38;yield*say('sd7');
  {let t=0;const a=Sg.pos.clone(),b=V3(C.x+Math.sin(.8)*(RR+1.4),0,C.z+Math.cos(.8)*(RR+1.4));while(t<3.2){t+=yield;const k=sm(0,3.2,t);Sg.pos.lerpVectors(a,b,k);Sg.pos.y=Hf(Sg.pos.x,Sg.pos.z);Sg.gait=k<1?.35:0;Sg.rate=6;Sg.yaw=Math.atan2(s.position.x-Sg.pos.x,s.position.z-Sg.pos.z)}Sg.gait=0}
  const fr=(p,d,u,h)=>{const dx=s.position.x-p.x,dz=s.position.z-p.z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l;return fix([p.x+ux*d-uz*1.1,p.y+u,p.z+uz*d+ux*1.1],[p.x,p.y+h,p.z],[0,0,0])};cut(fr(Sg.pos,2.6,1.7,1.55));G.fov=34;yield*say('sd8');cut(fix([s.position.x+2.4,s.position.y+1.7,s.position.z+3.6],[s.position.x,s.position.y+1.4,s.position.z],[-.04,0,0]));yield*say('sd9');
  cut(fr(Sg.pos,2.2,1.6,1.5));yield*say('sd10');cut(fix([C.x+5,Hf(C.x,C.z)+1.2,C.z+8.5],[s.position.x+1.5,s.position.y+.4,s.position.z+3],[-.06,0,0]));
  // she steps over the line
  {let t=0;const a=s.position.clone(),b=V3(Sg.pos.x-Math.sin(.8)*1.6,0,Sg.pos.z-Math.cos(.8)*1.6);while(t<2.2){t+=yield;const k=sm(0,2.2,t);s.position.lerpVectors(a,b,k);s.position.y=Hf(s.position.x,s.position.z);s.rotation.y=.8}}
  yield*say('sd11');
  // the disguise falls away
  A.play('s_boom',.9,.6);A.play('s_roar',.8,.75);G.shake=1.4;smoke(Sg.pos,30,4);burst(V3(Sg.pos.x,Sg.pos.y+1.4,Sg.pos.z),40,cFl,{v:9,s:.8,k:2,r:.6});Sg.g.visible=false;const V=ravanaP();V.g.scale.setScalar(1.3);V.setPose('proud',30);V.pos.copy(Sg.pos);V.yaw=Sg.yaw;FIRE.clear();
  cut(fr(V.pos,4.2,2.0,2.3));G.fov=40;A.music('m_lanka');yield*say('sd12');cut(fix([s.position.x+2.2,s.position.y+1.6,s.position.z+2.2],[s.position.x,s.position.y+1.4,s.position.z],[-.04,0,0]));yield*say('sd13');
  V.setPose('torch',14);G.shake=1;A.play('s_whoosh',.9,.7);yield*fadeTo(1,.7);s.visible=false;V.g.visible=false;yield*say('sd14');G.each=null}
// ================================================================ Yuddha: Kumbhakarna
function*pKumbh(){savePart(21);yield*need('rama','lakshmana','guard','ravana');clearCh();const g=zone('kim',kimZ),Hf=g.userData.H,X=KP.x,Z=KP.z;quietH(X,8,Z);G.gy=Hf;G.ctl=0;TOD.set(.66);G.todT=.72;G.dim=.8;A.music('m_dark');BOW=BOW||bowM();
  const R=setP(ramaP(),X,Hf(X,Z+12),Z+12,Math.PI,'stand'),K_=setP(lakP(),X-3,Hf(X-3,Z+15),Z+15,Math.PI,'stand');const Kb=kumP();Kb.g.visible=true;Kb.g.rotation.set(0,0,0);const KS=6.2;Kb.g.scale.setScalar(KS);
  const k0=V3(X+4,0,Z-34);Kb.pos.set(k0.x,Hf(k0.x,k0.z),k0.z);Kb.yaw=0;Kb.setPose('stand',30);for(let i=0;i<10;i++){const a=i/10*TAU;FIRE.add(X+Math.cos(a)*24,Hf(X+Math.cos(a)*24,Z+Math.sin(a)*24),Z+Math.sin(a)*24,1.3)}
  const amb=dt=>{if(rnd()<.25)PT_.add(X+rr(-30,30),Hf(X,Z)+rr(0,8),Z+rr(-40,20),rr(-.4,.4),rr(.2,1),rr(-.4,.4),rr(.08,.2),rr(2,4),cFl,2,.9)};G.each=amb;G.focus=R.pos;G.shp=40;
  cut(fix([X+14,Hf(X,Z)+4,Z+22],[X,Hf(X,Z)+2,Z],[-.3,0,-.1]));G.fov=46;yield*fadeTo(0,1.4);yield*say('kb1');yield*say('kb2');
  cut(fix([X+5,Hf(X+5,Z+18)+2.2,Z+18],[k0.x,Hf(k0.x,k0.z)+KS*1.4,k0.z],[-.15,.15,-.2]));G.fov=50;A.play('s_roar',1,.45);G.shake=1;yield*say('kb3');Kb.setPose('proud',8);yield*say('kb4');
  cut(fix([R.pos.x+1.6,R.pos.y+1.7,R.pos.z+2.6],[R.pos.x,R.pos.y+1.55,R.pos.z],[0,0,0]));G.fov=38;A.play('s_conch',.6);yield*say('kb5');K_.g.visible=false;
  // the fight: arrows into the giant; step out of the circle where he stamps; shoot down the rocks he throws
  const RG_=RNG();RG_.L.forEach(r=>r.hide());const hp0=Math.ceil(DF(22,32,44));let hp=hp0,ch=0,st=0,stamp=null,rocks=[],rcd=4,scd=3,fell=0,ph=1;const home=V3(X,0,Z+12);
  const boss={r:2.1,urg:()=>.8,at(dt,v){return v.set(Kb.pos.x,Kb.pos.y+KS*1.25,Kb.pos.z)},hit(pw,d,c){if(fell)return;hp-=pw>.85?2:1;ch=Math.min(1,ch+.07*DF(1.4,1,.8));burst(c,16,cSpk,{v:11,s:.8,k:2,r:.5});A.play('s_boom',.45,1.1);st=.35;segs('kum',10,Math.ceil(hp/hp0*10));if(hp<=hp0*.5&&ph===1){ph=2;A.play('s_roar',1,.5);G.shake=1.2;UI.hint('hKb3');G.sub=(function*(){yield*wait(4);UI.hint(null)})()}if(hp<=0)fell=1}};
  const live=()=>[boss].concat(rocks.filter(r=>r.r>0));const bow=archer({R,home:[home.x,home.z],rMin:0,rMax:14,ground:Hf,foes:live});AIM.yaw=Math.PI;AIM.pit=.45;
  const volley=()=>{ch=0;A.play('s_conch',.7);A.play('s_whoosh',.9,.7);G.shake=.6;const h=_hd.clone();for(let i=0;i<5;i++){const a=h.clone(),b=boss.at(0,V3()).add(V3(rr(-1.5,1.5),rr(-2,2),0));ARW.add({a,b,T:.55+i*.07,s:1.6,h:3+i,c:[5,3.4,1.2],ps:1.7,hit(){if(!fell){hp-=2.5;burst(b,20,cSpk,{v:12,s:.8,k:2,r:.6});segs('kum',10,Math.max(0,Math.ceil(hp/hp0*10)));if(hp<=0)fell=1}}})}};
  G.idle=dt=>{bow.tick(dt);if(G.ctl&&IN.boostP&&ch>=1)volley();G.btns={a:'draw',b:ch>=1?'bAstra':null,g:ch>=1}};
  G.each=dt=>{amb(dt);st-=dt;const sp=(ph===2?2.3:1.6)*DF(.75,1,1.25);const dx=R.pos.x-Kb.pos.x,dz=R.pos.z-Kb.pos.z,d=Math.hypot(dx,dz)||1;Kb.yaw=lerpA(Kb.yaw,Math.atan2(dx,dz),1-Math.exp(-dt*1.5));
    if(!stamp&&st<=0&&d>9){Kb.pos.x+=dx/d*sp*dt;Kb.pos.z+=dz/d*sp*dt;Kb.gait=.55;Kb.rate=5;if(Math.floor(G.t*1.6)!==Kb.stp){Kb.stp=Math.floor(G.t*1.6);G.shake=Math.max(G.shake,.25);A.play('s_step',.5,.45)}}else Kb.gait=0;Kb.pos.y=Hf(Kb.pos.x,Kb.pos.z);
    if(G.ctl){scd-=dt;rcd-=dt;
      if(!stamp&&scd<=0&&d<24){const ring=RG_.L.find(r=>!r.m.visible);stamp={t:0,T:1.6*DF(1.3,1,.78),x:R.pos.x,z:R.pos.z,ring};Kb.setPose('kA',8);A.play('s_roar',.6,.6)}
      if(stamp){stamp.t+=dt;stamp.ring&&stamp.ring.show(stamp.x,Hf(stamp.x,stamp.z),stamp.z,4.2,stamp.t/stamp.T);if(stamp.t>=stamp.T){Kb.setPose('kB',20);G.shake=1.6;A.play('s_boom',1,.5);burst(V3(stamp.x,Hf(stamp.x,stamp.z)+.2,stamp.z),40,cDust,{v:14,s:1.6,a:.6,r:2});if(Math.hypot(R.pos.x-stamp.x,R.pos.z-stamp.z)<4.2){G.str-=24;AIM.pull=0;if(navigator.vibrate)try{navigator.vibrate(80)}catch(e){}}stamp.ring&&stamp.ring.hide();stamp=null;scd=(ph===2?3.2:4.6)*DF(1.3,1,.75);setTimeout(()=>Kb.setPose('stand',6),500)}}
      if(rcd<=0&&rocks.length<(ph===2?3:2)){rcd=(ph===2?2.6:3.8)*DF(1.3,1,.75);const a=V3(Kb.pos.x,Kb.pos.y+KS*1.9,Kb.pos.z),b=V3(R.pos.x+rr(-1,1),0,R.pos.z+rr(-1,1));b.y=Hf(b.x,b.z)+.4;const T=2.2*DF(1.3,1,.8),ring=RG_.L.find(r=>!r.m.visible),m=new THREE.Mesh(new THREE.DodecahedronGeometry(1.1,0),std({color:0x6a5e54,roughness:.95},{key:'rk'}));m.castShadow=true;scene.add(m);
        const f={r:1.3,t:0,T,a,b,ring,m,urg:()=>1,at(dt,v){const k=clamp((f.t+dt)/T);v.lerpVectors(a,b,k);v.y+=Math.sin(k*Math.PI)*12;return v},hit(){f.r=0;ch=Math.min(1,ch+.05);burst(m.position,20,cDust,{v:9,s:1,a:.6});A.play('s_boom',.5,1.4);ring&&ring.hide()}};ring&&ring.show(b.x,b.y-.4,b.z,2.6,0);rocks.push(f);A.play('s_whoosh',.6,.6)}}
    for(let i=rocks.length-1;i>=0;i--){const f=rocks[i];f.t+=dt;f.at(0,f.m.position);f.m.rotation.x+=dt*3;f.m.rotation.y+=dt*2;f.ring&&f.r>0&&f.ring.show(f.b.x,f.b.y-.4,f.b.z,2.6,f.t/f.T);if(f.t>=f.T||f.r<=0){if(f.r>0){burst(f.b,24,cDust,{v:10,s:1.2,a:.6});A.play('s_boom',.6,.9);G.shake=.8;if(Math.hypot(R.pos.x-f.b.x,R.pos.z-f.b.z)<2.6&&G.ctl){G.str-=12;AIM.pull=0}}f.ring&&f.ring.hide();scene.remove(f.m);rocks.splice(i,1)}}};
  G.stl='str';G.str=100;G.ctl=1;cut(bow.cam);G.camK=14;UI.show('#hud',1);UI.show('#btn',1);UI.show('#aim',1);UI.show('#foe',1);segs('kum',10,10);UI.hint('hKb1');G.sub=(function*(){yield*wait(5);UI.hint('hKb2');yield*wait(5);UI.hint(null)})();
  while(!fell){yield;if(G.str<=0){UI.hint('rest2');G.ctl=0;yield*fadeTo(1,.6);rocks.forEach(f=>{scene.remove(f.m);f.ring&&f.ring.hide()});rocks=[];if(stamp){stamp.ring&&stamp.ring.hide();stamp=null}const a=Math.atan2(Kb.pos.x-home.x,Kb.pos.z-home.z);Kb.pos.x=home.x+Math.sin(a)*34;Kb.pos.z=home.z+Math.cos(a)*34;G.str=100;ch=1;yield*wait(.8);yield*fadeTo(0,.6);UI.hint(null);G.ctl=1}}
  // the giant falls
  bow.stop();G.idle=null;G.ctl=0;UI.show('#foe',0);UI.show('#hud',0);UI.show('#btn',0);UI.hint(null);G.sub=null;rocks.forEach(f=>{scene.remove(f.m);f.ring&&f.ring.hide()});RG_.L.forEach(r=>r.hide());Kb.setPose('fall',6);A.play('s_roar',1,.4);
  cut(fix([Kb.pos.x+16,Kb.pos.y+5,Kb.pos.z+14],[Kb.pos.x,Kb.pos.y+KS*.9,Kb.pos.z],[-.3,0,0]));G.fov=50;{let t=0;while(t<2.2){const dt=yield;t+=dt;Kb.g.rotation.x=-1.5*sm(.2,2.0,t)}}G.shake=2;A.play('s_boom',1,.35);burst(V3(Kb.pos.x,Kb.pos.y+.5,Kb.pos.z-KS),90,cDust,{v:18,s:2.4,a:.6,r:KS*1.4});smoke(Kb.pos,30,6);yield*wait(1.2);
  G.each=amb;R.setPose('stand',6);cut(fix([R.pos.x-2.4,R.pos.y+1.5,R.pos.z-3],[R.pos.x,R.pos.y+1.5,R.pos.z],[.05,0,0]));G.fov=38;yield*say('kb6');yield*fadeTo(1,.8);Kb.g.visible=false;Kb.g.rotation.x=0;
  yield*need('ravana');const V=ravanaP();V.g.scale.setScalar(1.25);V.setPose('proud',30);V.pos.set(X-4,Hf(X-4,Z-44),Z-44);V.yaw=0;G.focus=V.pos;fillL.position.set(V.pos.x,V.pos.y+3,V.pos.z+3);fillL.intensity=2.4;fillL.distance=20;cut(fix([V.pos.x+2.4,V.pos.y+2.4,V.pos.z+3.6],[V.pos.x,V.pos.y+2.2,V.pos.z],[-.05,0,0]));G.fov=34;yield*fadeTo(0,1);yield*say('kb7');yield*fadeTo(1,1);G.each=null;G.dim=1}
MORE.push(pShur,pSadhu,pKumbh);
