const CACHE='amaderjhalokati-v80';
const CORE=['./','./index.html','./manifest.json','./logo.svg','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await Promise.all(CORE.map(async u=>{try{const r=await fetch(u,{cache:'no-store'});if(r.ok)await c.put(u,r);}catch(_){}}));await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('/index.html')){
    e.respondWith((async()=>{try{const r=await fetch(req,{cache:'no-store'});const c=await caches.open(CACHE);c.put('./index.html',r.clone());return r;}catch(_){return (await caches.match('./index.html'))||Response.error();}})());
    return;
  }
  e.respondWith((async()=>{const hit=await caches.match(req);if(hit)return hit;try{const r=await fetch(req);if(r.ok&&url.origin===location.origin){const c=await caches.open(CACHE);c.put(req,r.clone());}return r;}catch(_){return hit||Response.error();}})());
});
