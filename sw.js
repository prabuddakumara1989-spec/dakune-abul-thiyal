const CACHE='dakune-abul-thiyal-v39-login-round-logo';
const ASSETS=['.','index.html','manifest.webmanifest','login.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
async function decodeImage(path,type){const r=await fetch(path+'.b64');const t=await r.text();const bin=atob(t.replace(/\s/g,''));const bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new Response(bytes,{headers:{'Content-Type':type}});}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(u.pathname.endsWith('/icons/icon-192.png')){e.respondWith(decodeImage('icons/icon-192.png','image/png'));return;}
 if(u.pathname.endsWith('/icons/icon-512.png')){e.respondWith(decodeImage('icons/icon-512.png','image/png'));return;}
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));});
