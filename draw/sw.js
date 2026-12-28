const C='draw-1',F=['./','bg.jpg','soft.jpg','qr.png','hit.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('draw-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;const font=/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname);if(!font&&u.origin!==location.origin)return;
 const put=r=>{if(r&&r.ok){const k=r.clone();caches.open(C).then(c=>c.put(font?e.request:u.origin+u.pathname,k))}return r};
 e.respondWith(font||/\.(jpg|png|mp3)$/.test(u.pathname)?caches.match(font?e.request:u.origin+u.pathname).then(r=>r||fetch(e.request).then(put)):fetch(e.request).then(put).catch(()=>caches.match(u.origin+u.pathname)))});
