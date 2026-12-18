// Appli Angélique 1 : réseau d'abord, copie locale si hors ligne. Changer le numéro à chaque publication.
const V='angelique1-v7';
const F=['./','index.html','manifest.webmanifest','icone-doree-180.png','icone-doree-192.png','icone-doree-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('angelique1-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put(e.request,c)))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():self.clients.openWindow('./#infos')))});
// Réception d'une alerte : on l'affiche et on la garde pour l'accueil (consultable hors ligne)
self.addEventListener('push',e=>{let a={};try{a=e.data.json()}catch{}
  a={id:a.id||Date.now(),t:a.t||'Information',o:a.o||'Toute la résidence',m:a.m||'Ouvrez l’appli pour en savoir plus.',d:a.d||Date.now(),i:a.i?1:0};
  const garder=(async()=>{try{const c=await caches.open('ang1infos'),x=await c.match('liste'),l=x?await x.json():[];
    await c.put('liste',new Response(JSON.stringify([a,...l.filter(y=>y.id!==a.id)].slice(0,20))));
    for(const w of await self.clients.matchAll({type:'window'}))w.postMessage('alerte')}catch{}})();
  e.waitUntil(Promise.all([garder,self.registration.showNotification(a.t+' · '+a.o,{body:a.m,icon:'icone-doree-192.png',tag:String(a.id)})]));
});
