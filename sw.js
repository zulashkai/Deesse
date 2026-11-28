/* Tiny Wins service worker: always try the network first, so a new index.html shows up right away.
   Old saved copies from earlier versions are deleted when this version activates. */
const CACHE='tinywins-pink-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy)).catch(()=>{});return res
  }).catch(()=>caches.match(r)))});
