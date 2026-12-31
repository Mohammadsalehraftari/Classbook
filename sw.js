/* Offline support. Online visits always get the newest files; the saved copy is used when offline or very slow. */
const CACHE='classbook-v8';
const FILES=['./','index.html','fa.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('classbook-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* Tapping a reminder opens the app */
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(all=>{
    const open=all.find(c=>c.url.startsWith(self.registration.scope));
    return open?open.focus():self.clients.openWindow('./');
  }));
});
self.addEventListener('fetch',e=>{
  const req=e.request, url=new URL(req.url);
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(req.method!=='GET'||(url.origin!==self.location.origin&&!font))return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const saved=await cache.match(req,{ignoreSearch:!font});
    if(font&&saved)return saved;
    const fresh=fetch(req).then(res=>{if(res.ok||res.type==='opaque')cache.put(req,res.clone());return res});
    if(!saved)return fresh;
    const slow=new Promise(done=>setTimeout(()=>done(saved),4000));
    return Promise.race([fresh.catch(()=>saved),slow]);
  })());
});
