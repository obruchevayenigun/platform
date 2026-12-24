// Keeps the program files on the device so that it opens without a connection. Records and drawings are kept by the program itself.
const C='platform-b16f83ae3a',F=['./','app.js?v=adcec77324','karot.js','giris.jpg']
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('platform-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
let slow=0
// the newest file from the site; after 4 s without an answer (weak signal) or without a connection the stored one, and then for 30 s the stored files at once, so that page and program are of one version
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin||/[?]surum/.test(e.request.url))return
  const key=e.request.mode==='navigate'?'./':e.request,old=()=>caches.open(C).then(c=>c.match(key)),net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(a=>a.put(key,c)))}return r})
  e.respondWith(Promise.race([net,new Promise(ok=>setTimeout(()=>old().then(r=>{if(r){slow=Date.now()+3e4;ok(r)}}),Date.now()<slow?0:4000))]).catch(()=>old().then(r=>r||Response.error())))})
