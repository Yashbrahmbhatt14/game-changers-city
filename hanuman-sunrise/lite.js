'use strict';
const $=s=>document.querySelector(s),TOUCH=matchMedia('(pointer:coarse)').matches,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const cv=$('#c'),ctx=cv.getContext('2d');
const start=$('#start'), menu=$('main'), hud=$('section'), tip=$('#tip');
const keys={},isles=[],gates=[],bestKey='tgc-sunrise-best';
let H,state='menu',x=0,y=12,z=0,elapsed=0,points=0,count=0,t=0,last=0,notice=0;
function best(){try{return +localStorage.getItem(bestKey)||0}catch{return 0}}

for(let i=0;i<18;i++)gates.push({position:{x:Math.sin(i*.82)*19,y:12+Math.sin(i*.65)*6,z:-55-i*57}});
function fly(){
 x=z=elapsed=points=count=0;y=12;state='play';menu.hidden=true;hud.hidden=false;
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
 if(elapsed>notice)tip.textContent='';
 for(const g of gates){
  const p=g.position;
  if(prev>=p.z&&z<p.z&&Math.hypot(x-p.x,y-p.y)<4.3){
   points+=100;count++;message('+100   ✦',.65);
  }
 }
 $('#score').textContent=points;$('#rings').textContent=count+' / 18';$('progress').value=-z;
 if(z< -1080)finish()
}
const [coast,city,hero]=['coast','island','figure'].map(n=>{const a=new Image();a.src=n+'.webp';return a});
function fit(){cv.width=innerWidth;cv.height=innerHeight}
addEventListener('resize',fit);fit();
function drawLite(ms){
 const dt=clamp((ms-last)/1000,0,.05);last=ms;
 if(state==='play')move(dt);
 const w=cv.width,h=cv.height,land=w>h,playing=state==='play'||state==='pause';
 const scale=Math.max(w/coast.width,h/coast.height)*1.13;
 const W=coast.width*scale,Y=coast.height*scale;
 const left=(w-W)/2-x*w*.001,top=(h-Y)/2+(y-12)*h*.002;
 ctx.drawImage(coast,left,top,W,Y);ctx.globalAlpha=clamp((-z-820)/240,0,1);ctx.drawImage(city,left,top,W,Y);ctx.globalAlpha=1;
 const unit=Math.min(w,h),cx=w*.5,cy=h*.56;
 if(playing)for(let i=17;i>=0;i--){
 const p=gates[i].position,d=z-p.z;if(d<0||d>245)continue;
 const k=unit/(d+9),X=cx+(p.x-x)*k,Y=cy+(y-p.y)*k;
 ctx.globalAlpha=clamp(1-d/250,0,1);ctx.beginPath();ctx.arc(X,Y,4.3*k,0,Math.PI*2);ctx.strokeStyle='#713916';ctx.lineWidth=clamp(k*.22,3,11);ctx.stroke();ctx.lineWidth-=1.7;ctx.strokeStyle='#ffea92';ctx.stroke()
 }
 ctx.globalAlpha=1;ctx.save();ctx.translate(playing?cx:land?w*.75:cx,playing?cy+h*.085:land?h*.46:h*.23);
 ctx.rotate(((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0))*.24);
 const a=unit*(playing?.54:.85);ctx.drawImage(hero,-a*.5,-a*.76,a,a);ctx.restore();
 requestAnimationFrame(drawLite)
}
Promise.all([coast,city,hero].map(a=>a.decode())).then(()=>{
 $('footer').textContent='Lite mode · WebGL unavailable';start.textContent='Begin journey →';start.disabled=false;requestAnimationFrame(drawLite)
}).catch(()=>{$('footer').textContent='Images could not load. Please refresh.'})
