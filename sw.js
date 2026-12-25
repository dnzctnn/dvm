const C='dv2',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(
      keys.filter(k=>k!==C).map(k=>caches.delete(k))
    )).then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',e=>{
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r.ok&&e.request.url.startsWith(location.origin)){
        const x=r.clone();
        caches.open(C).then(c=>c.put(e.request,x));
      }
      return r;
    }).catch(()=>caches.match(e.request))
  );
});
