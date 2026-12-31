'use strict';
const start=$('#start'), menu=$('main'), hud=$('section'), tip=$('#tip');
const T=THREE,keys={},isles=[],gates=[],bestKey='tgc-sunrise-best';
let H,state='menu',x=0,y=12,z=0,elapsed=0,points=0,count=0,t=0,last=0,notice=0;
function best(){try{return +localStorage.getItem(bestKey)||0}catch{return 0}}
function island(cx,cz,r,h){
 const bank=new T.Group();bank.position.set(cx,0,cz);scene.add(bank);isles.push({bank,r});
 const height=(a,b)=>{
  const n=fb(a*.065+cx,b*.065+cz,4),d=Math.hypot(a,b)/r+(n-.5)*.52;
  return h*(.68+.55*(ridge(a*.036,b*.036,4)-.32)-.28*d)*sm(1.06,.62,d)-3.3};
 bank.add(terrain(height,r*1.28,60,(c,a,q,b,ny)=>{
 c.copy(cA).lerp(cB,fb(a*.16,b*.16,3)).lerp(cG,sm(.47,.8,ny)).lerp(cS,sm(2,0,q)*.6)
 },{pw:1,rs:4}));
 const p=[],l=[];
 for(let i=0;i<43;i++){let a=rr(0,TAU),d=r*rr(.14,.84),u=d*Math.cos(a),v=d*Math.sin(a),q=height(u,v);if(q>3)p.push([u,q,v,rr(.35,.88)])}
 for(let i=0;i<25;i++){let a=rr(0,TAU),d=r*rr(.75,1.04);l.push([d*Math.cos(a),0,d*Math.sin(a),rr(.65,3)])}
 forest(bank,p);rocks(bank,l);
 bank.traverse(m=>{m.castShadow=false});
}
for(let i=0;i<12;i++)island((i%2?1:-1)*(i%3===1?114:86),-95-i*79,22+i%4*4,27+(i*17)%48);
// The stepped sea gate and twin watchtowers face the last hoop.
const bastions=[],ramparts=[];
for(let i=-9;i<=9;i++){
 const x=i*33;
 if(Math.abs(i)>1)ramparts.push([x,32,551,3.5,0,2.4]);
 if(Math.abs(i)%3===2)bastions.push([x,33,551,10,0,1.4])
}
place(wall,ramparts);place(shikhara,bastions);place(gate,[[0,31,556,16,0,1.2]]);
for(let i=0;i<22;i++){
 const o=new T.Mesh(new T.BoxGeometry(97,13,18),mGold);
 o.position.set(0,31+8*i,550-i*10);lanG.add(o)
}
lanG.position.z=-1214;lanG.scale.set(.145,.136,.145);lanG.traverse(m=>m.castShadow=false);
U.uGold.value.set(0,-1220,1,1);U.uSea.value=.58;
const hoop=new T.RingGeometry(3.48,5.38,112);
for(let i=0;i<18;i++){
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{time:U.uT,power:{value:1}},
 vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 p;uniform float time,power;
 void main(){float r=length(p),a=atan(p.y,p.x),d=abs(r-4.3);
 float ray=pow(max(0.,cos(a*12.+time*.55)),9.);
 float pattern=abs(r-4.6-.11*sin(24.*a+time));
 float edge=1.-smoothstep(.07,.135,d);
 float filigree=1.-smoothstep(.015,.055,pattern);
 float corona=exp(-d*4.)+ray*exp(-d*2.);
 float op=clamp(edge+.7*filigree+.56*corona,0.,1.);
 float outline=1.-smoothstep(.15,.24,d);vec3 hot=mix(vec3(1.,.24,.008),vec3(4.,2.35,.46),edge+ray*.24)*power;gl_FragColor=vec4(mix(hot,vec3(.16,.043,.003),outline*(1.-edge)),max(op,outline)*min(1.,power*1.5));}`});
 const g=new T.Mesh(hoop,m);g.position.set(Math.sin(i*.82)*19,12+Math.sin(i*.65)*6,-55-i*57);scene.add(g);gates.push(g)
}
function fly(){
 x=z=elapsed=points=count=0;y=12;state='play';menu.hidden=true;hud.hidden=false;
 H.yaw=Math.PI;H.pitch=1.34;H.roll=0;H.setPose('fly',8);H.vel.set(0,0,-23);
 for(let i=0;i<24;i++)H.tick(.025,t);
 message(TOUCH?'Steer left or right  ·  Climb or dive':'WASD or arrows to fly   •   Shift to boost',3);
}
function message(s,d){tip.textContent=s;notice=elapsed+d}
function resetKeys(){for(const k in keys)keys[k]=false}
function pause(){
 if(state==='play')state='pause';else if(state==='pause')state='play';else return;
 resetKeys();$('#pause').textContent=state==='pause'?'▶':'Ⅱ';$('#pause').ariaLabel=state==='pause'?'Resume':'Pause';message(state==='pause'?'Paused · press ▶ to resume':'',0)
}
function finish(){
 state='end';points+=Math.max(0,Math.round(1200-elapsed*10));
 try{localStorage.setItem(bestKey,Math.max(points,best()))}catch{}
 hud.hidden=true;menu.hidden=false;$('h1').textContent='LANKA';$('h2').textContent='The search for Sita begins';
 $('p').textContent=points+' points   ·   '+count+' / 18 rings   ·   '+elapsed.toFixed(1)+'s';start.textContent='Fly again   →';$('footer').textContent='Personal best  ·  '+best();resetKeys()
}
start.onclick=fly;$('#pause').onclick=pause;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k.startsWith('arrow'))e.preventDefault();if(k==='escape'&&!e.repeat)pause();keys[k]=true});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
addEventListener('blur',()=>{resetKeys();if(state==='play')pause()});
document.querySelectorAll('[data-k]').forEach(b=>{
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[b.dataset.k]=true};
 b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>keys[b.dataset.k]=false
});
function move(dt){
 const speed=keys.shift?37:23,vx=((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0))*19,vy=((keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0))*15;
 elapsed+=dt;x=clamp(x+vx*dt,-48,48);y=clamp(y+vy*dt,4,32);const prev=z;z-=speed*dt;
 H.vel.set(vx,vy,-speed);H.roll=mix(H.roll,vx*.022,1-Math.exp(-dt*6));H.pitch=mix(H.pitch,1.34-vy*.014,1-Math.exp(-dt*7));H.yaw=Math.PI-vx*.013;
 H.setPose(keys.shift?'boost':'fly',5);boostBlur=keys.shift?.28:0;
 if(elapsed>notice)tip.textContent='';
 for(const g of gates){
  const p=g.position;
  if(prev>=p.z&&z<p.z&&Math.hypot(x-p.x,y-p.y)<4.3){
   points+=100;count++;message('+100   ✦',.65);
   for(let i=0;i<48;i++){const a=rr(0,TAU);PT_.add(x+Math.cos(a)*2,y+Math.sin(a)*2,z-4,rr(-4,4),rr(-4,4),rr(-13,0),rr(.09,.24),.66,cSpk,2,1)}
  }
 }
 $('#score').textContent=points;$('#rings').textContent=count+' / 18';$('progress').value=-z;
 if(z< -1080)finish()
}
const fill=new T.DirectionalLight(0xffd1a1,1.05);scene.add(fill,fill.target);
function render(dt){
 const portrait=cam.aspect<=1;
 t+=dt;U.uT.value=t;
 if(state==="play")move(dt);
 const title=state==="menu",end=state==="end";
 const rising=sm(0,1080,-z);
 TOD.set(.042+.043*rising);U.uSun.value.set(portrait?-.125:-.205,.154,-1).normalize();U.uHaze.value=.00075;
 if(end){
 H.pos.set(-12,20,-1102);H.vel.set(0,0,0);H.yaw=Math.PI+.4;H.pitch=.13;H.roll=0;H.setPose('hover');
 cam.fov=portrait?57:44;cam.position.set(-15,21,-1096);cam.lookAt(portrait?-7.2:-13.3,portrait?16:20.4,-1113)
 }else if(title){
 H.setPose('hover',4);H.pitch=.09;H.roll=0;H.yaw=-.31+.05*Math.sin(t*.5);H.vel.set(0,0,0);H.wind.set(4,1,-10);H.pos.set(0,15+.055*Math.sin(2*t),-230);
 cam.fov=portrait?50:38;cam.position.set(0,15.34,portrait?-224.45:-227.35);cam.lookAt(portrait?0:-.43*cam.aspect,portrait?14.21:15.39,-230)
 }else{
 H.wind.set(1,0,5);H.pos.set(x,y+.07*Math.sin(3*t),z);
 cam.fov=portrait?69:55;const dist=portrait?6.7:5.75;
 cam.position.set(x,y+1.62,z+dist);cam.lookAt(x,y+.24+1.5*sm(1028,1080,-z),z-9);
 }
 cam.updateProjectionMatrix();H.tick(dt,t);PT_.tick(dt);
 gates.forEach((g,i)=>{const d=z-g.position.z;g.visible=!end&&!title&&d>0&&d<390;g.material.uniforms.power.value=sm(395,85,d)*(d<=57?1.25:.56)});
 let j=0;for(const {bank,r} of isles){
 const p=bank.position;bank.visible=p.z<cam.position.z+50&&p.z>cam.position.z-420;
 if(bank.visible&&Math.abs(p.z-cam.position.z)<150&&j<4)U.uFo.value[j++].set(p.x,p.z,r*.94,1.7)
 }
 while(j<4)U.uFo.value[j++].w=0;
 lanG.visible=z< -490&&!title;
 sky.position.copy(cam.position);sea.position.set(cam.position.x,0,cam.position.z);
 U.uSh.value.set(x,z,1.7,.65);
 sunL.color.copy(U.uSunC.value);sunL.target.position.copy(H.pos);sunL.position.copy(H.pos).addScaledVector(U.uSun.value,20);
 fill.target.position.copy(H.pos);fill.position.copy(H.pos).add(V3(4,5,6));fill.intensity=title?1.58:1.05;
 hemi.color.setRGB(.63,.69,.86);hemi.groundColor.setRGB(.28,.19,.14);hemi.intensity=.88;
 draw()
}
 addEventListener('resize',()=>Q.redraw=true);
let samples=0,span=0;
function frame(ms){
 const raw=(ms-last)/1000;last=ms;
 if(state==='pause'&&Q.redraw){render(.001);Q.redraw=false}if(state!=='pause'){
 if(raw>0&&!document.hidden){span+=Math.min(raw,.2);samples++}
 if(samples>=36){
 if(span>1.32&&(Q.lv||Q.sc>.7)){if(Q.lv>0)Q.lv--;else Q.sc=.68;size()}
 samples=span=0
 }
 render(clamp(raw,.001,.05))
 }
 requestAnimationFrame(frame)
}
async function boot(){
 const r=await fetch('hanuman.json');if(!r.ok)throw Error('Missing character data');
 H=makeHero(await r.json());PT_.init();size();
 Object.assign(sunL.shadow.camera,{near:.3,far:45,left:-3,right:3,top:3,bottom:-3});sunL.shadow.camera.updateProjectionMatrix();sunL.shadow.mapSize.set(1024,1024);sunL.shadow.bias=-.00045;sunL.shadow.normalBias=.003;
 TOD.set(.03);env();H.setPose('hover');for(let i=0;i<40;i++)H.tick(.025,i*.025);
 render(.016);start.textContent='Begin journey   →';start.disabled=false;
 $('footer').textContent=best()?'Personal best  ·  '+best():TOUCH?'Touch controls  ·  Hold Boost for speed':'WASD or arrows to fly   ·   Shift to boost';
 requestAnimationFrame(frame)
}
boot().catch(e=>{console.error(e);$('footer').textContent=e.message+' · Reload over HTTP or HTTPS'})
