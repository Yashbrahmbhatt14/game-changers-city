'use strict';
// Phones: the same places with far less to draw. The laptop picture (High) is untouched.
(()=>{
const key=m=>{try{return m.material.customProgramCacheKey()}catch(e){return''}},inst=lanG.children.filter(m=>m.isInstancedMesh),palm=inst.find(m=>key(m).startsWith('palm'));
// a lighter coconut palm with the same height, bend and crown, so the leaves and trunk shade and sway as before
const lite=(()=>{const L=[],H=11,n=4;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,c=new THREE.CylinderGeometry(.24-b*.08,.26-a*.08,H/n,5,1,true).toNonIndexed();c.translate(Math.sin((a+b)/2*1.6)*1.1,(a+b)/2*H,0);L.push(c)}
  for(let f=0;f<9;f++){const a=f/9*TAU+(f%2)*.12,len=4.7+(f%3)*.4,q=new THREE.PlaneGeometry(len,1.5,4,2).toNonIndexed(),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)+len/2,y=p.getY(i),t=x/len;p.setXYZ(i,x,-t*t*2.6+Math.abs(y)*.25,y*(1-t*.75))}q.rotateY(a);q.translate(Math.sin(1.6)*1.1,H,0);L.push(q)}
  const g=merge(L);g.computeVertexNormals();return g})();
const full=palm&&palm.geometry,all=palm&&palm.count,cast=inst.filter(m=>m.castShadow);
function tune(){const hi=Q.lv>1;cast.forEach(m=>m.castShadow=hi);if(palm){palm.geometry=hi?full:lite;palm.count=Q.lv?all:Math.round(all*.5)}}
const size0=size;size=function(){size0();tune()};
// phones with little memory begin on the light picture; the player can still raise it in the pause menu
if(TOUCH&&sv.q<0&&navigator.deviceMemory&&navigator.deviceMemory<=3)Q.lv=0;
size();
// if the phone takes the graphics memory away, come back on the light picture at the same part
$('#c').addEventListener('webglcontextlost',e=>{e.preventDefault();G.manual=1;window.HEAL&&HEAL('graphics memory ran out',1)});
})();
