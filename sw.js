// Notifications seulement : aucune page n'est mise en cache ici
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(String(d.title||'Rest or Train'),{body:String(d.body||'Ouvre l\'appli pour voir ta journée.'),icon:'icon-3.png',tag:String(d.tag||'jour')}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true});return l.length?l[0].focus():self.clients.openWindow('./')})());
});
