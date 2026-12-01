const V='frcards-v4',D='frcards-data',SHELL=['./','index.html','style.css','app.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))));
  self.skipWaiting();
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==D).map(x=>caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  const u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  if(/\/decks\/examples\.json$/i.test(u.pathname)){
    e.respondWith(
      fetch(r,{cache:'no-cache'}).then(res=>{
        if(res.ok){const cp=res.clone();caches.open(D).then(c=>c.put(r,cp))}
        return res;
      }).catch(()=>caches.open(D).then(c=>c.match(r,{ignoreSearch:true})))
    );
    return;
  }
  e.respondWith(
    fetch(r,{cache:'no-cache'}).then(res=>{
      if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}
      return res;
    }).catch(()=>caches.match(r,{ignoreSearch:true}))
  );
});
