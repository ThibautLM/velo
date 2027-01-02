// Notifications seulement : aucune page n'est mise en cache ici
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(String(d.title||'Rest or Train'),{body:String(d.body||'Ouvre l\'appli pour voir ta journée.'),icon:'icon-3.png',tag:String(d.tag||'jour'),data:{bilan:/^\w{1,30}$/.test(d.bilan||'')?d.bilan:null}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();const b=e.notification.data&&e.notification.data.bilan;
  e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(!l.length)return self.clients.openWindow(b?'./#bilan='+b:'./');
    if(b)l[0].postMessage({bilan:b});return l[0].focus()})());
});
