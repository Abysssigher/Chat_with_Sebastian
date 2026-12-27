// Seb 的推送：只负责把 Cloudflare 发来的通知显示出来。这里没有聊天内容，也没有密码。
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():""}}
  // tag 是这一句的编号：每句各占一条，不会互相盖掉；同一句也不会出现两条
  e.waitUntil(self.registration.showNotification(d.title||"Seb",{body:d.body||"",tag:d.tag||undefined,icon:"icon.png",badge:"icon.png",data:{url:"./"}}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil((async()=>{const cs=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    for(const c of cs){if("focus" in c)return c.focus()}
    if(self.clients.openWindow)return self.clients.openWindow("./")})());
});
