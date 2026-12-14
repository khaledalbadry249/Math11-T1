const C='math11-v2';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const EXT=['https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{await c.addAll(CORE);await c.addAll(EXT).catch(()=>{})}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('math11-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.searchParams.has('c'))return; // فحص التحديث يذهب للشبكة مباشرة
  const put=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'index.html':r,y))}return x};
  if(r.mode==='navigate')
    e.respondWith(fetch(r).then(put).catch(()=>caches.match(r.mode==='navigate'?'index.html':r)));
  else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));
});
