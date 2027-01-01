// simpan halaman agar tetap terbuka saat offline
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r).then(res=>{const c=res.clone();if(res.ok)caches.open('absen-v1').then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)));
});
