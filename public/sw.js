self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  // The origin is shared with other tools, so stay inside this app's scope.
  const destination=new URL(self.registration.scope);
  if(event.notification.data?.targetId)destination.hash=event.notification.data.targetId;
  else if(event.notification.data?.eventId)destination.hash=`spawn-${event.notification.data.eventId}`;
  event.waitUntil((async()=>{
    const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const tab=clients.find(client=>client.url.startsWith(self.registration.scope));
    if(tab){await tab.navigate(destination.href);return tab.focus()}
    return self.clients.openWindow(destination.href);
  })());
});
