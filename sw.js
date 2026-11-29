// Fonctionne sans Internet une fois la page ouverte une première fois.
const CACHE='ambiance-volley-v1';
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.svg']).catch(()=>{}))); self.skipWaiting(); });
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET' || url.origin!==location.origin) return;
  if(url.pathname.includes('/sons/')){          // sons : cache d'abord (fichier entier)
    e.respondWith(caches.open(CACHE).then(async c=>{
      const hit=await c.match(url.href); if(hit) return hit;
      const r=await fetch(url.href); if(r.ok && r.status===200) c.put(url.href,r.clone()); return r;
    }));
    return;
  }
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const cp=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,cp)); } return r; })
    .catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
