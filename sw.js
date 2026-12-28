const C='pedidos-v3';
// guarda só os arquivos do aplicativo, nunca as respostas do banco
const ok=u=>{const x=new URL(u);return x.origin===location.origin||['cdnjs.cloudflare.com','cdn.jsdelivr.net'].includes(x.hostname)};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!ok(q.url))return;e.respondWith(fetch(q,new URL(q.url).origin===location.origin?{cache:'no-cache'}:undefined).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(()=>caches.match(q)))});
