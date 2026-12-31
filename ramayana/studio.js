// TGC Character Studio 02 (made for TGC with ChatGPT). Used here for Sita's royal look in the return to Ayodhya.
// TGC • new parametric character studies. Y up, positive Z forward, metres.
function tgcStudio(id){
const T=THREE, group=new T.Group(),sita=id===3,h=id===0,r=id===1,pi=Math.PI,tau=2*pi,{cos,sin,abs,exp,sqrt}=Math;
let skin=[0xbb734a,0x527e99,0xb96846,0xc7825b][id],hair=h?0x47241d:0x201920,gold=0xebac4c,bronze=0x99521d,red=0x9f2521,cream=0xffe8b3,ink=0x21131a,cloth=[0xb92717,0xf19d29,0x1a7062][id],silk=[0xed551d,0x9f2524,0xe78c21][id],gem=[0x098277,0x286668,0x921712][id];
const vec=(...p)=>new T.Vector3(...p),mats=new Map(),boneNames=['hips','spine','chest','neck','head','armL','foreL','handL','thighL','shinL','footL','armR','foreR','handR','thighR','shinR','footR'];
let part=0;const chunks=[];
function mesh(g,c){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),metalness:c==gold||c==bronze?.56:.01,roughness:c==gold?.34:c==gem?.18:.68,side:T.DoubleSide}));
 let m=new T.Mesh(g,mats.get(c));m.name=boneNames[part];group.add(m);chunks.push(m);return m
}
function ell(c,x,y,z,a,b,d,rot=0,n=14){
 let g=new T.SphereGeometry(1,n,Math.ceil(n*.75));g.scale(a,b,d);g.rotateZ(rot);g.translate(x,y,z);return mesh(g,c)
}
function path(c,p,w,n=6,k=0){
 let curve=new T.CatmullRomCurve3(p.map(a=>vec(...a)));return mesh(new T.TubeGeometry(curve,k||Math.max(5,p.length*2),w,n,false),c)
}
function grid(c,u,v,fn,wrap=true){
 let g=new T.BufferGeometry(),pos=[],ix=[],stride=u+(wrap?0:1);
 for(let j=0;j<=v;j++)for(let i=0;i<stride;i++){
 pos.push(...fn(i/u,j/v));if(i<u&&j<v){let a=j*stride+i,b=j*stride+(i+1)%stride;ix.push(a,b,a+stride,b,b+stride,a+stride)}
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();return mesh(g,c)
}
function loft(c,rows,fn=null,n=40,sub=3){
 const points=rows.map(([y,a,b,z=0,x=0])=>[x,y,z,a,b]);
 return grid(c,n,(rows.length-1)*sub,(u,t)=>{
 let i=Math.min(rows.length-2,Math.floor(t*(rows.length-1))),f=t*(rows.length-1)-i;
 let [x,y,z,a,b]=points[i].map((q,k)=>{let d=points[i+1][k],l=points[Math.max(i-1,0)][k],m=points[Math.min(i+2,points.length-1)][k];return q+.5*f*(d-l+f*(2*l-5*q+4*d-m+f*(3*q-3*d+m-l)))});
 let w=u*tau,X=x+a*sin(w),Z=z+b*cos(w);return fn?fn(X,y,Z,w,t):[X,y,Z]})
}
function ring(c,x,y,z,a,b,w=.003){path(c,Array.from({length:33},(_,i)=>[x+a*sin(i*pi/16),y,z+b*cos(i*pi/16)]),w,6,36)}
function bead(c,p,s,n){for(let i=0;i<n;i++)ell(c,...p(i/n),s,s,s,0,7)}
const G=(a,b)=>exp(-a*a-b*b),size=h?1.15:r?1:.93;
if(!sita){
// Chest, ribcage, clavicles and back are one continuous surface.
part=2;
loft(skin,[[.94,.13,.105],[1.07,.135,.097],[1.16,.125,.093],[1.25,.139,.105],[1.35,.169,.111],[1.437,.2,.12],[1.511,.225,.112],[1.56,.214,.092],[1.59,.146,.079],[1.63,.073,.067],[1.695,.06,.059],[1.75,.058,.056]],(x,y,z,a)=>{
 let X=abs(x),p=cos(a),b=0;
 if(p>0){b=.04*G((X-.098)/.089,(y-1.455)/.066)-.012*G(x/.011,(y-1.45)/.13)+.014*G((X-.074)/.099,(y-1.537+X*.16)/.014);
 for(let i=0;i<4;i++)b+=(h?.02:.013)*G((X-.044)/.042,(y-1.355+i*.068-X*.1)/.033);
 b+=.014*G((X-.108)/.022,(y-1.27-X*.4)/.12)-.012*G(x/.01,(y-1.161)/.012)
 }else b=-.031*G((X-.112)/.083,(y-1.455)/.12)+.016*G(x/.017,(y-1.4)/.2);
 return [x*size,y,(z+b*abs(p))*size]
},84,9);
for(let s of [-1,1]){
 part=s>0?5:11;
 const a=h?.278:r?.245:.228,b=a+.084,d=b+.054,w=h?1.18:r?1:.94;
 const seg=(rows,c=skin)=>loft(c,rows.map(([y,k,x,z])=>[y,k*w,k*w*1.09,z,s*x]),null,26,3);
 seg([[1.25,.047,b,.005],[1.32,.056,b,-.015],[1.405,.074,a+.049,-.01],[1.47,.067,a+.031,-.02],[1.53,.084,a,-.013],[1.577,.078,a-.02,-.008],[1.612,.046,a-.035,0],[1.62,.003,a-.045,0]]);
 for(let [y,k,c] of [[1.426,.077,gold],[1.444,.075,bronze],[1.459,.074,gold]])ring(c,s*(a+.04),y,-.013,k*w,k*w*1.12,.006);
 ell(gold,s*(a+.044),1.444,.073*w,.024,.033,.012,0);ell(gem,s*(a+.044),1.444,.083*w,.013,.018,.007);
 part++;seg([[1.027,.034,d,.102],[1.09,.038,d,.075],[1.2,.057,b+.027,.032],[1.267,.065,b+.01,.001],[1.32,.048,b,-.014],[1.34,.02,b,-.014]]);
 for(let j=0;j<5;j++)ring(j%2?bronze:gold,s*d,1.057+j*.012,.095-j*.005,(.039+j*.002)*w,(.042+j*.002)*w,.007);
 part++;ell(skin,s*d,1.006,.119,.044*w,.062,.041*w,s*.1);
 for(let j=0;j<4;j++)path(skin,[[s*(d-.027+j*.018),.99,.126],[s*(d-.026+j*.018),.949,.153],[s*(d-.025+j*.018),.941,.18],[s*(d-.026+j*.018),.962,.193]],.011*w,8);
 path(skin,[[s*(d-.033),1.026,.127],[s*(d-.045),.995,.175],[s*(d-.01),.987,.198]],.016,9);
 part=s>0?8:14;
 let leg=s*(h?.19:.14);
 loft(cloth,[[.346,.04,.045,0,leg],[.4,.065,.065,0,leg],[.49,.086,.074,0,leg],[.62,.1,.093,0,leg*.95],[.81,.119,.125,0,leg*.85],[.96,.115,.114,0,leg*.64],[1.039,.084,.085,0,leg*.55]],(x,y,z,a,t)=>[x+.009*sin(12*a+5*t)*sin(a),y,z+.012*sin(11*a+4*t)*cos(a)],40,5);
 part++;loft(skin,[[.058,.039,.044,0,leg],[.135,.034,.039,-.009,leg],[.24,.045,.056,-.016,leg],[.36,.065,.071,-.013,leg],[.44,.048,.05,0,leg]],null,22);
 for(let j=0;j<3;j++){ring(gold,leg,.377+j*.013,0,.059+j*.006,.066+j*.003,.007);ring(gold,leg,.12+j*.012,-.009,.04,.044,.005)}
 part++;ell(skin,leg,.051,.04,.053,.051,.111);for(let j=0;j<5;j++)ell(skin,leg+s*(j*.021-.04),.028,.148-j*.006,.014,.019,.035-j*.003);
}
part=0;
loft(cloth,[[.73,.22,.148],[.86,.225,.156],[.97,.197,.145],[1.06,.153,.117],[1.088,.137,.104]],(x,y,z,a,t)=>[x+.008*sin(18*a+t*4)*sin(a),y+.105*abs(sin(a))*(1-t),z+.009*sin(18*a+t*4)*cos(a)]);
for(let s of [-1,1])for(let j=0;j<6;j++){
 const p=[[0,.81+j*.022,.158],[s*.115,.855+j*.018,.142],[s*.193,.914+j*.013,.085],[s*.196,.949+j*.012,-.016],[s*.15,.914+j*.013,-.121],[0,.84+j*.018,-.165]];
 path(j===0?gold:silk,p,j===0?.008:.014,8)
}
grid(silk,28,25,(u,t)=>[(u-.5)*(.165-.085*t)+.04*sin(t*4),.404+.61*t+.05*abs(u-.5),.15+.014*cos(38*u)+.029*sin(t*3)],false);
for(let s of [-1,1])path(gold,Array.from({length:15},(_,i)=>{let t=i/14;return[s*(.082-.042*t)+.04*sin(t*4),.429+.61*t,.164+.029*sin(t*3)]}),.005);
for(let j=0;j<5;j++)ring(j%2?bronze:gold,0,1.014+j*.014,0,.184-.006*j,.164-.005*j,.009);
bead(gold,u=>[.178*sin(tau*u),1.045,.159*cos(tau*u)],.012,32);ell(gold,0,1.043,.171,.052,.047,.014);ell(gem,0,1.043,.187,.03,.029,.009);
part=2;
// Fit the malas to the actual chest surface.
function surface(x,y,sign){
 let ray=new T.Raycaster(vec(x,y,sign),vec(0,0,-sign));
 let torso=chunks[0].geometry,attr=torso.attributes.position;
 let row=0;
 while(row<99&&attr.getY((row+1)*84)<y)row++;
 torso.setDrawRange(row*84*6,84*6);
 let hit=ray.intersectObject(chunks[0])[0];
 torso.setDrawRange(0,Infinity);
 return hit ? hit.point.z : 0;
}
for(let j=0;j<3;j++){
 let pts=[];
 for(let i=0;i<64;i++){
 let a=tau*i/64, f=cos(a), x=(.102+.018*j)*size*sin(a),y=1.615-(.162+.06*j)*Math.max(0,f)**1.65-.061*Math.max(0,-f);
 let side=f>0?1:-1,z=surface(x,y,side)+side*.007;
 pts.push([x,y,z]);
 }
 let curve=new T.CatmullRomCurve3(pts.map(v=>vec(...v)),true);
 mesh(new T.TubeGeometry(curve,120,.002,5,true),j===1?hair:gold);
 bead(j===1?hair:gold,u=>curve.getPointAt(u).toArray(),j===1?.009:.006,j===1?55:60);
}
let med=surface(0,1.335,1)+.018;
ell(gold,0,1.335,med,.033,.045,.009);ell(gem,0,1.335,med+.011,.018,.027,.006);
let sash=u=>[size*(.163-.28*u),1.59-.535*u,size*(.079+.105*sin(pi*u)**.8+.03*u)];
for(let j=0;j<3;j++)path(cream,Array.from({length:19},(_,i)=>{let [x,y,z]=sash(i/18);return[x+.004*j,y,z+.009]}),.0023);
part=2;
// Layered shoulder drape
for(let i=0;i<11;i++){
 let d=i*.008;
 const side=r?-1:1;
 path(i===0||i===10?gold:silk,[[side*(.15+d),1.53,-.103],[side*(.163+d),1.60,-.066],[side*(.16+d),1.612,.016],[side*(.166+d),1.564,.092],[side*(.161+d*.69),1.48,.151],[side*(.18+d*.7),1.401,.125],[side*(.203+d*.71),1.305,.035],[side*(.215+d),1.227,-.123],[side*(.22+d),1.041,-.191],[side*(.29+d),.825,-.246],[side*(.31+d),.667+d,-.201]],.006,6,36)
}
if(!h){
 path(0x573020,[[.116,1.027,-.174],[-.196,1.62,-.179]],.066,14);
 for(let i=0;i<7;i++){
 let x=-.184-.009*i,z=-.176+.028*sin(i*2.5);
 path(gold,[[x,1.59,z],[x-.1,1.792+.018*(i%3),z]],.004);
 ell(i%2?cream:silk,x-.094,1.766+.018*(i%3),z,.011,.042,.006,-.46)
 }
}
}
part=4;
const W=sita?.94:h?1.11:r?1.045:.985;
const rows=[[1.675,.013,.012,.069],[1.683,.036,.035,.05],[1.705,sita?.055:r?.069:.062,.069,.024],[1.746,sita?.073:r?.086:.078,.09,.012],[1.792,.093,.105,0],[1.834,.099,.103,0],[1.879,.101,.106,-.004],[1.932,.094,.098,-.008],[1.974,.064,.073,-.012],[1.996,.002,.004,-.013]];
function profile(y){
 let i=0;while(i<rows.length-2&&rows[i+1][0]<y)i++;
 let u=(y-rows[i][0])/(rows[i+1][0]-rows[i][0]);
 return rows[i].map((a,k)=>{let b=rows[i+1][k],l=rows[Math.max(0,i-1)][k],d=rows[Math.min(rows.length-1,i+2)][k];return a+.5*u*(b-l+u*(2*l-5*a+4*b-d+u*(3*a-3*b+d-l)))})
}
function relief(x,y){
 let X=abs(x);
 return .012*G((X-.054)/.029,(y-1.795)/.025)-.009*G((X-.04)/.027,(y-1.835)/.016)+.009*G((X-.04)/.032,(y-1.861)/.015)
 +.019*G(x/.012,(y-1.815)/.044)+(h?.028:sita?.018:.024)*G(x/.016,(y-1.788)/.013)+.012*G((X-.013)/.009,(y-1.784)/.008)
 +.012*G(x/.039,(y-1.747)/.022)+.013*G(x/.032,(y-1.704)/.017)+(h?.073*G((x/.073)**2,(y-1.756)/.05):0)
}
function depth(x,y){let [,a,b,z]=profile(y);return z+sqrt(Math.max(0,1-(x/(W*a))**2))*(b+relief(x,y))}
grid(skin,132,126,(u,t)=>{let y=1.675+.321*t,[,a,b,z]=profile(y),x=W*a*sin(u*tau),p=cos(u*tau);return [x,y,z+p*(b+(p>0?relief(x,y):0))]})
function line(c,fn,w,n=20){path(c,Array.from({length:n+1},(_,i)=>fn(i/n)),w,7,n)}
for(let s of [-1,1]){
 ell(skin,s*.097*W,1.81,0,.02,.037,.02,-s*.26);
 let eye=(u,t)=>{let x=s*(.014+.052*u)*W,y=1.829+(sita?.009:.006)*u+sin(pi*u)**.85*(t*(sita?.019:.016)-.0065);return[x,y,depth(x,y)+.001+.006*sin(pi*u)*(.82+.18*sin(pi*t))]};
 grid(0xffeee2,32,10,eye,false);
 const iris=(rad,z,c)=>grid(c,36,6,(a,b)=>{let u=.464+rad*b*cos(a*tau)/(.052*W),t=.49+rad*b*sin(a*tau)/((sita?.019:.016)*sin(pi*u)**.85);let [x,y,d]=eye(u,Math.min(1,Math.max(0,t)));return[x,y,d+z]},true);
 iris(.010,.00035,ink);iris(.0084,.00056,r?0x34201b:0x603522);iris(.0056,.0008,0x160d10);
 let [x,y,z]=eye(.464-s*.054,.73);ell(0xfffbef,x,y,z+.0011,.00165,.00165,.0012);
 line(ink,u=>eye(u,1),sita?.00175:.0013);line(sita?ink:0x63382e,u=>eye(u,0),.00079);
 line(sita?0x95533b:skin,u=>{let [x,y]=eye(.09+.84*u,1);y+=.005;return[x,y,depth(x,y)+.001]},.00075)
 if(sita)line(ink,u=>{let x=s*(.066+.011*u)*W,y=1.838+.007*u;return[x,y,depth(x,y)+.0015]},.0011)
 grid(hair,28,5,(u,t)=>{let x=s*(.014+.066*u)*W,y=1.855+(r?.005:0)+(.012*sin(pi*u))+(sita?-.002:.003)*u+(t-.5)*(sita?.005:.009)*(1-u**3);return[x,y,depth(x,y)+.002]},false)
 let nx=s*(h?.016:.011),ny=1.781;
 ell(h?0x47221d:0x743f32,nx,ny,depth(nx,ny),h?.007:.0038,h?.003:.0017,.002,s*.24)
}
function lip(u,t){
 let a=2*u-1,x=a*(h?.037:sita?.031:.033),y=1.747+(sita?.006:r?.004:.001)*a*a+t*(1-a*a)*(t>0?.005+.003*sin(abs(a)*4):.0075);
 return[x,y,depth(x,y)+.001+.003*(1-a*a)*cos(t*1.55)]
}
for(let s of [-1,1])grid(sita?(s>0?0x922536:0xcb4751):(s>0?0x773935:0xa85a50),40,8,(u,t)=>lip(u,t*s),false)
line(0x542127,u=>{let [x,y,z]=lip(u,0);return[x,y,z+.0004]},.00075)
if(!sita){
line(cream,u=>{let x=.014*(2*u-1),y=1.871+.035*(2*u-1)**2;return[x,y,depth(x,y)+.002]},.0021)
line(red,u=>{let y=1.879+.029*u;return[0,y,depth(0,y)+.002]},.003)
for(let s of [-1,1]){
 ell(gold,s*.108*W,1.763,.012,.009,.024,.011);ell(gem,s*.108*W,1.741,.012,.008,.012,.009);
}
for(let j=0;j<37;j++){
 let a=tau*j/37,A=cos(a),B=sin(a),down=h?.176:r?.36:.12;
 path(j%4?hair:h?0x5a3021:0x312328,[[0,1.987,-.027],[B*.075,1.97,A*.077-.015],[B*.102*W,1.922,A*.098-.01],[B*.107*W,1.9-down*Math.max(0,.76-A)*.38,A*.092-.012],[B*.102*W+.006*sin(j*4),1.888-(down+.04*sin(j*3))*Math.max(0,.85-A)*.53,A*.086-.024]],.016,7)
}
if(h){
 for(let s of [-1,1])for(let i=0;i<15;i++){
 let f=i/14;
 path(i%3?hair:0x603421,[[s*(.081-.019*f),1.84-.05*f,.064+.023*f],[s*(.095-.029*f),1.786-.055*f,.077+.019*f],[s*(.088-.043*f),1.725-.038*f,.075+.03*f],[s*(.071-.045*f),1.693-.022*f,.067+.028*f]],.008,7);
 }
 for(let s of [-1,1])for(let i=0;i<9;i++)path(i%2?hair:0x623221,[[s*(.082+.003*i),1.858,.043],[s*(.099+.002*i),1.793,.05-.007*i],[s*(.076+.004*i),1.73,.058-.008*i],[s*(.058+.004*i),1.7,.06-.005*i]],.009);
 loft(gold,[[1.912,.116,.112],[1.95,.113,.109],[1.99,.084,.085],[2.059,.053,.053],[2.081,.022,.022],[2.119,.001,.001]],(x,y,z,a)=>[x*(1+.04*cos(18*a)),y,z*(1+.04*cos(18*a))],72);
 for(let [y,w] of [[1.914,.117],[1.944,.117],[1.961,.108],[1.99,.086],[2.054,.058],[2.078,.035]])ring(gold,0,y,0,w,w,.006);
 bead(bronze,u=>[.115*sin(tau*u),1.931,.114*cos(tau*u)],.008,28);
 ell(gold,0,1.95,.113,.03,.044,.011);ell(gem,0,1.95,.124,.018,.028,.008);
 part=0;path(hair,[[0,.988,-.143],[.36,.76,-.25],[.53,1.03,-.28],[.52,1.46,-.21],[.64,1.65,-.16],[.76,1.6,-.078],[.735,1.483,.002]],.024,10,64);
 ell(0x6e3822,.736,1.464,.008,.036,.08,.038,-.32);
}else{
 ell(hair,0,2.004,-.045,.079,.07,.073);
 for(let j=0;j<6;j++)ring(j===1?gold:hair,0,1.971+j*.015,-.046,.071,.069,.007);
 for(let j=0;j<3;j++)ring(j===1?silk:gold,0,1.908+j*.008,-.003,.108,.108,.0045);
 ell(gold,0,1.921,.108,.012,.018,.004);
}
if(r){
 for(let s of [-1,1]){
 for(let j=0;j<8;j++)line(j%2?hair:0x322327,u=>[s*(.091+.004*j+.012*sin(11*u+.5*j)),1.855-.305*u,.036-.014*j+.035*sin(7*u)],.009,26);
 for(let j=1;j<5;j++){
 let a=s*j*.269;
 ell(gold,.12*sin(a),1.936-.006*j,.121*cos(a),.014,.049-.005*j,.008,-a*.43);
 ell(gem,.12*sin(a),1.942-.006*j,.129*cos(a),.007,.02-.002*j,.005,-a*.43);
 }
 }
 ell(gold,0,1.949,.122,.024,.062,.01);
 ell(gem,0,1.947,.133,.014,.027,.006)
 for(let j=0;j<3;j++)ring(gold,0,1.912+.009*j,0,.124,.122,.005)
 bead(cream,u=>[.124*sin(tau*u),1.902,.122*cos(tau*u)],.0055,54)
}else if(h){
 for(let j=0;j<14;j++){
 let a=tau*j/14;
 ell(gold,.099*sin(a),1.977,.099*cos(a),.014,.031,.014)
 ell(gem,.111*sin(a),1.971,.111*cos(a),.006,.012,.006)
 }
 for(let s of [-1,1])for(let j=0;j<4;j++){
 let x=s*(.203+.031*j);
 loft(j%2?bronze:gold,[[1.55,.071,.108,0,x],[1.6,.063,.093,0,x],[1.642-.008*j,.003,.008,0,x]],null,28)
 }
}else{
 for(let j=0;j<5;j++)ring(0x8e2720,0,1.98+j*.009,-.046,.082,.081,.005)
 for(let s of [-1,1])line(hair,u=>[s*(.084+.013*sin(4*u)),1.919-.17*u,.053+.014*cos(7*u)],.009)
}
part=7;let xx=h?.416:r?.383:.366;
if(h){
 path(bronze,[[xx,.18,.173],[xx,1.246,.173]],.017,12);
 loft(gold,[[.003,.007,.007],[.04,.056,.056],[.076,.12,.12],[.16,.15,.15],[.246,.121,.121],[.299,.047,.047],[.36,.023,.023]].map(q=>[...q,.173,xx]),(x,y,z,a)=>[xx+(x-xx)*(1+.07*cos(16*a)),y,.173+(z-.173)*(1+.07*cos(16*a))],80);
 for(let [y,k] of [[.065,.113],[.16,.154],[.26,.113],[.314,.043],[.369,.026],[.915,.024],[1.06,.024],[1.226,.029]])ring(gold,xx,y,.173,k,k,.008)
}else{
 let p=[[xx-.046,.063,.17],[xx+.066,.237,.17],[xx+.19,.55,.17],[xx+.074,.84,.17],[xx,.981,.17],[xx+.074,1.12,.17],[xx+.19,1.41,.17],[xx+.066,1.73,.17],[xx-.046,1.91,.17]];
 path(bronze,p,.016,10,64);path(gold,p.map(([x,y,z])=>[x+.012,y,z+.006]),.005,6,64);path(cream,[p[0],p[8]],.0018);
}
}else{
const wine=0x8e1028, ruby=0xc42037,teal=0x095450,pearl=0xffeac5,jade=0x028477;
ell(wine,0,1.862,depth(0,1.862)+.001,.005,.005,.002);
ell(gold,.015,1.786,depth(.015,1.786)+.002,.003,.003,.003);
for(let s of [-1,1]){
 for(let i=0;i<17;i++){
 let t=i/16;
 path(i%4?hair:0x321d21,[[s*.004,1.921+.064*t,.086-.083*t],[s*.046,1.921+.059*t,.087-.075*t],[s*.088,1.898+.047*t,.048-.064*t],[s*.099,1.848+.05*t,.005-.069*t],[s*.078,1.793,-.076],[s*.042,1.732,-.112]],.009,8,20)
 }
 for(let j=0;j<2;j++)line(gold,u=>[s*.101*u,1.893+.036*u-.012*sin(pi*u)+j*.008,.11-.063*u*u],.0018)
 bead(pearl,u=>[s*.101*u,1.888+.036*u-.012*sin(pi*u),.11-.063*u*u],.0031,13)
 let x=s*.105;
 ell(gold,x,1.779,.022,.012,.014,.009);ell(jade,x,1.78,.031,.007,.009,.004)
 loft(gold,[[1.727,.022,.022,.026,x],[1.739,.018,.018,.026,x],[1.749,.008,.008,.026,x],[1.776,.003,.003,.026,x]],null,24)
 bead(pearl,u=>[x+.02*cos(tau*u),1.724,.026+.02*sin(tau*u)],.0046,11)
 ell(jade,x,1.715,.027,.007,.012,.007)
}
grid(hair,90,24,(u,t)=>{
 let a=u*tau,phi=(1.365+.60*(1-cos(a)))*t;
 return [.109*sin(phi)*sin(a),1.881+.12*cos(phi),.108*sin(phi)*cos(a)-.004]
})
ell(hair,0,1.86,-.06,.101,.127,.087);
ell(gold,0,1.901,.111,.014,.021,.005);ell(jade,0,1.901,.116,.009,.015,.003);
ell(pearl,0,1.879,.115,.004,.005,.004)
line(gold,u=>[0,1.912+.094*sin(u*pi/2),.11*cos(u*pi/2)+.004],.003)
for(let j=0;j<13;j++){
 let y=1.771-j*.064;
 ell(hair,.018*sin(j*pi/2),y,-.154,.055-j*.002,.068,.048,.35*cos(pi*j));
 if(j%3===0)ring(gold,.018*sin(j*pi/2),y,-.154,.056-j*.002,.049,.005)
}
loft(skin,[[1.465,.155,.082],[1.552,.124,.066],[1.593,.057,.051],[1.65,.046,.046],[1.748,.052,.046]])
loft(teal,[[.925,.16,.11],[1.12,.124,.089],[1.214,.117,.086],[1.35,.149,.111],[1.428,.175,.13],[1.512,.163,.083],[1.55,.122,.072],[1.566,.091,.062]],null,56)
function pleat(a,t){return (.013+.009*cos(a))*(sin(26*a+3*t)+.4*sin(52*a+6*t))*(1-.8*t)}
function skirt(u,t){let a=tau*u,k=pleat(a,t);return[(.302-.151*t+.041*sin(t*pi*2)*-1+k)*sin(a),.042+t*1.07+.011*cos(14*a)*(1-t),(.264-.149*t+k)*cos(a)]}
grid(wine,168,42,skirt);
function trim(fn,v,width,c,n=108){grid(c,n,4,(u,t)=>{let [x,y,z]=fn(u,v+t*width);return[x*1.012,y,z*1.012]},false)}
for(let t of [.01,.028,.077,.091,.973])trim(skirt,t,t===.028?.034:.006,gold,168)
for(let j=0;j<32;j++){
 let [x,y,z]=skirt(j/32,.128);ell(gold,x*1.014,y,z*1.014,.007,.015,.007,0,7)
}
for(let j=0;j<4;j++)ring(gold,0,1.074+.012*j,0,.168,.132,.006)
ell(gold,0,1.093,.142,.041,.033,.009);ell(jade,0,1.093,.152,.026,.021,.006)
function pallu(u,t){
 let x=-.137+.313*u+(t-.5)*(.183-.068*u);
 return[x,1.117+.46*u-.067*sin(pi*u)+(.5-t)*.066,.112+.043*sin(u*pi)-.059*u**8+.007*cos(t*36+u*3)]
}
grid(ruby,40,40,pallu,false)
for(let t of [.012,.079,.9,.973])line(gold,u=>pallu(u,t),.0045,35)
for(let j=0;j<12;j++)ell(gold,...pallu((j+.5)/12,.49),.006,.012,.007,-.5,8)
for(let j=0;j<3;j++){
 let fn=u=>[(.067+j*.017)*sin(tau*u),1.596-(.066+j*.033)*Math.max(0,cos(tau*u))**1.35,(.088+.023*j)*cos(tau*u)];
 line(gold,fn,.003,56);bead(j===1?pearl:gold,fn,.005,54)
}
ell(gold,0,1.448,.15,.025,.032,.008);ell(jade,0,1.448,.158,.014,.022,.006)
for(let s of [-1,1]){
 let pts=[[s*.126,1.492,0],[s*.177,1.484,0],[s*.209,1.404,.006],[s*.23,1.321,.02],[s*.243,1.217,.037]];
 path(teal,pts.slice(0,4),.056,16,23)
 path(skin,pts.slice(2),.044,18,17);ell(skin,...pts[4],.044,.044,.044)
 for(let j=0;j<3;j++)ring(gold,s*.229,1.325+.011*j,.021,.058,.058,.005)
 let end=s>0?[.064,1.227,.203]:[-.096,1.112,.194];
 let arm=[pts[4],[s*.211,1.18,.094],[s*.152,1.167+.04*s,.147],end];
 path(skin,arm,.033,16,22)
 let curve=new T.CatmullRomCurve3(arm.map(q=>vec(...q)));
 for(let j=0;j<7;j++){let t=.58+j*.054,v=curve.getPoint(t),g=new T.TorusGeometry(.037,.005,6,20);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(vec(0,0,1),curve.getTangent(t))));g.translate(...v.toArray());mesh(g,j%3===1?wine:gold)}
 let [x,y,z]=end;
 ell(skin,x-.031*s,y,z,.061,.032,.031,-s*.14)
 for(let j=0;j<4;j++)path(skin,[[x-.057*s,y+.022-.013*j,z],[x-.085*s,y+.024-.013*j,z+.005],[x-.106*s,y+.019-.012*j,z-.004]],.0075)
 path(skin,[[x,y,z],[x-.04*s,y+.028,z+.015],[x-.067*s,y+.033,z+.017]],.01)
}
path(0x4d7b3b,[[-.073,1.09,.196],[0,1.214,.205],[.051,1.371,.222]],.005)
for(let j=0;j<3;j++)for(let i=0;i<9;i++){
 let a=tau*(i+.5*j)/9;
 grid([0xb82b51,0xf66382,0xffa292][j],8,10,(u,t)=>{let d=.012+(.081-j*.032)*t,w=(u-.5)*.063*sin(pi*t)**.65;return[.051+d*sin(a)+w*cos(a),1.36+t*(.054+j*.026)+.013*sin(pi*t)*cos(u*pi*2),.222+d*cos(a)-w*sin(a)]},false)
}
// veil from the parting over both shoulders to the hem
function veil(u,t){
 let a=(u-.5)*4.25,q=sin(a),c=cos(a),f=t**.62,k=.009*sin(21*a)*f;
 return [q*(.134+.208*f+k),2.024-.125*(1-c)*(1-t)-1.75*t,.022-.151*f-(.195+.1*f+k)*c+.046*Math.max(0,-c)]
}
grid(wine,108,56,veil,false)
for(let s of [0,1])for(let k of [.003,.013,.022])line(gold,t=>veil(s?1-k:k,t),k===.013?.005:.002,58)
line(gold,u=>veil(u,0),.004,108)
line(gold,u=>veil(u,1),.006,108)
}
// batch by material
group.clear();
for(let m of mats.values()){
 let pos=[],norm=[],ix=[];
 for(let o of chunks.filter(o=>o.material===m)){
 const g=o.geometry,off=pos.length/3;
 for(let x of g.attributes.position.array)pos.push(x);
 for(let x of g.attributes.normal.array)norm.push(x);
 for(let x of g.index.array)ix.push(off+x)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.setIndex(ix);group.add(new T.Mesh(g,m))
}
return group
}
