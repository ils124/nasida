/* 인터넷이 되면 항상 새 파일, 안 되면 저장해 둔 파일로 열기 */
const C='nasida-17',F=['./','events.json','jsQR.js','zxing.js','zxing_reader.wasm','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nasida-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname.endsWith('.ics')||u.pathname.endsWith('version.txt')||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith((e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request,{cache:'no-cache'})).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)))}return r}).catch(()=>caches.match(key)))});
