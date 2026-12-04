/* Service worker del Sussurro di Pale: tiene il gioco in memoria per giocare senza rete.
   Versione be8a113c2a4e: a ogni build cambia, il browser scarica la nuova al primo avvio con la rete
   e la usa dall'avvio dopo. I salvataggi stanno nel localStorage e non vengono toccati. */
const CACHE='sussurro-be8a113c2a4e',FILE=["./", "./index.html", "./manifest.webmanifest", "./icona-192.png", "./icona-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))});
