// 孔明の通知（AI村・2026-11-29）
self.addEventListener('push',(e)=>{let d={};try{d=e.data.json()}catch(x){d={title:'孔明',body:e.data?e.data.text():''}}e.waitUntil(self.registration.showNotification(d.title||'孔明',{body:d.body||'',icon:'km_icon_192.png',badge:'km_icon_192.png',data:{url:d.url||'village.html#km'}}))});
self.addEventListener('notificationclick',(e)=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'village.html#km';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then((l)=>{for(const c of l){if('navigate' in c){c.focus();return c.navigate(u)}}return clients.openWindow(u)}))});
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',(e)=>e.waitUntil(self.clients.claim()));
