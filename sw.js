const C="academie-v1",F=["./", "index.html", "manifest.webmanifest", "icon-192.png", "audio/dialogues.js", "font/nunito-latin-ext-wght-normal.woff2", "font/nunito-latin-wght-normal.woff2", "img/biblio.jpg", "img/cafe.jpg", "img/classe.jpg", "img/hopital.jpg", "img/marche.jpg", "img/metro.jpg", "img/music.jpg", "img/picnic.jpg", "img/plage.jpg", "img/shop.jpg", "img/ski.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
/* önce internet, yoksa kayıtlı kopya: güncellemeler hemen görünür */
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
