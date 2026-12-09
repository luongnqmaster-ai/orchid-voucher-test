self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Orchid',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Orchid',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png'}))});
