const C='amaderjhalokati-v54';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(['index.html','manifest.json','logo.svg'].map(u=>fetch(u,{cache:'no-store'}).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='AJ_SW_VERSION'&&e.source)e.source.postMessage({type:'AJ_SW_VERSION',version:'v54'})});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
  const isNav=e.request.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('/index.html');
  if(isNav){
    e.respondWith(fetch(e.request.url,{cache:'no-store',credentials:'same-origin'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put('index.html',copy))}return r}).catch(()=>caches.match('index.html',{ignoreSearch:true})));
    return;
  }
  if(url.pathname.endsWith('/sw.js')){e.respondWith(fetch(e.request.url,{cache:'no-store'}));return}
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
