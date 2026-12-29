// Game Changers City: play offline. The page always comes from the network first, so updates arrive at once.
const V='tgc-26335e6fc0';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['/','/js/three.min.js','/js/GLTFLoader.js','/js/SkeletonUtils.js','/icon-192.png','/manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tgc-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/ramayana'))return;
  if(r.mode==='navigate'||u.pathname==='/'||u.pathname.endsWith('.html')){e.respondWith(fetch(r).then(x=>{if(x.ok&&u.pathname==='/'){const c=x.clone();caches.open(V).then(q=>q.put('/',c))}return x}).catch(()=>caches.match('/')));return}
  if(!/^\/(audio|fonts|js|models)\//.test(u.pathname)&&!/^\/(icon|apple)/.test(u.pathname))return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.status===200){const c=x.clone();caches.open(V).then(q=>q.put(u.pathname,c))}return x})))});
self.addEventListener('message',e=>{if(!e.data||e.data.t!=='save')return;const say=m=>e.source&&e.source.postMessage(m);
  e.waitUntil((async()=>{const L=await(await fetch('/files.json',{cache:'no-cache'})).json(),c=await caches.open(V);let n=0,bad=0;const q=L.slice(),work=async()=>{while(q.length){const f='/'+q.shift();try{if(!await c.match(f)){const x=await fetch(f);if(x.status===200)await c.put(f,x);else bad++}}catch(_){bad++}n++;if(n%4===0||n===L.length)say({t:'save',n,of:L.length,bad})}};await Promise.all([work(),work(),work(),work()])})())});
