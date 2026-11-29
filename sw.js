// Hors ligne : l'appli est gardée dans la tablette dès la première ouverture.
// Changer VERSION à chaque mise à jour de l'appli.
const VERSION='7';
const CACHE='ambiance-volley-'+VERSION;
const FILES=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','sons/sifflet.wav'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ambiance-volley-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET' || url.origin!==location.origin) return;
  if(url.pathname.includes('/sons/')){          // sons du dossier sons/ (si présent) : gardés entiers
    e.respondWith(caches.open(CACHE).then(async c=>{
      const hit=await c.match(url.href); if(hit) return hit;
      const r=await fetch(url.href); if(r.ok && r.status===200) c.put(url.href,r.clone()); return r;
    }));
    return;
  }
  // appli : réponse immédiate depuis la tablette, mise à jour en arrière-plan quand il y a du réseau
  e.respondWith(caches.open(CACHE).then(async c=>{
    const key=e.request.mode==='navigate'?'./':e.request;
    const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{ if(r.ok) c.put(key,r.clone()); return r; }).catch(()=>null);
    if(hit){ e.waitUntil(net); return hit; }
    return (await net) || new Response('Hors ligne',{status:503});
  }));
});
