// Mạng trước, lỗi mạng thì lấy bản đã lưu (luôn có bản mới nhất khi online)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith('http'))return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('cg-v2').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
