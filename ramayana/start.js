'use strict';
// How a journey begins: first whose path, then every part of it in order, each with its picture and what you do there.
const PATHS={r:{f:13,i:'r',t:'pR',d:'pRd'},h:{f:0,i:0,t:'pH',d:'pHd'}},pathL=k=>ORDER.slice(ORDER.indexOf(PATHS[k].f));
cardEl=(old=>(i,big,n)=>{const b=old(i,big);b.querySelectorAll('.tg.best').forEach(e=>e.remove());if(n){const s=document.createElement('i');s.className='no';s.textContent=n;b.append(s)}return b})(cardEl);
let pickK=null;
grid=function(){const p=$('#parts');if(!p)return;p.innerHTML='';const k=pickK;
  const row=document.createElement('div');row.className='paths'+(k?' set':'');for(const q in PATHS){const P=PATHS[q],b=document.createElement('button');b.className='pth'+(k===q?' on':'');const im=document.createElement('img');im.src=PIC(P.i);im.alt='';const s=document.createElement('span');const t=document.createElement('b');t.textContent=L(S[P.t]);const d=document.createElement('small');d.textContent=L(S[P.d]);const c=document.createElement('em');c.textContent=pathL(q).length+' '+L(S.nPt);s.append(t,d,c);b.append(im,s);if(q==='r'&&!sv.any){const e=document.createElement('i');e.className='tg best';e.textContent=L(S.rec);b.append(e)}b.setAttribute('aria-pressed',k===q);b.onclick=()=>{pickK=sv.path=q;save();grid();const h=$('#jT');h&&h.scrollIntoView({behavior:'smooth',block:'start'})};row.append(b)}p.append(row);
  $('#pwT').textContent=L(k?S.parts:S.pathQ);$('#pwN').textContent=L(S.pathN);const bar=$('#pwB');bar.classList.toggle('on',!!k);if(!k)return;
  const list=pathL(k),done=i=>sv.dn&&sv.dn[i],h=document.createElement('h2');h.id='jT';h.textContent=L(S.listT);p.append(h);
  let box=null,kn=null;list.forEach((i,n)=>{const kd=S.kan.slice().reverse().find(q=>ORDER.indexOf(q[2])<=ORDER.indexOf(i));if(kd!==kn){kn=kd;const e=document.createElement('h3');e.textContent=L(kd);p.append(e);box=document.createElement('div');box.className='gr';p.append(box)}const b=cardEl(i,0,n+1);b.onclick=()=>begin(i);box.append(b)});
  // where to go now: the part you stopped at, or the first of this path that is not done
  const at=sv.any&&list.includes(sv.part)&&(sv.part!==PATHS[k].f)?sv.part:list.find(i=>!done(i)),s=at===undefined?list[0]:at,fr=s===list[0];$('#pwG').textContent=L(fr?S.goW:S.goC)+' · '+(list.indexOf(s)+1)+'. '+L(S.p[s]);$('#pwG').onclick=()=>begin(s)};
function pick(k){pickK=k||null;grid();UI.show('#pwrap',1);$('#pwrap').scrollTop=0;$('#fs').style.visibility='hidden'}
nextCard=(old=>function*(i){const l=pathL(sv.path&&pathL(sv.path).includes(i)?sv.path:'r');const e=$('#next .series');const it=old(i);const r=it.next();e.textContent=L(S.pt)+' '+(l.indexOf(i)+1)+' / '+l.length;if(!r.done){let v=yield r.value;while(1){const q=it.next(v);if(q.done)break;v=yield q.value}}})(nextCard);
