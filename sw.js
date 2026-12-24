// BEYOND THE HOLD service worker
const CACHE='crux-v7.9.1';
const CORE=['./','./index.html','./style.css?v=7.9.1','./game.js?v=7.9.1','./i18n.js?v=7.9.1','./manifest.json','./hero.webp','./shop.webp','./guide.webp','./holds.webp','./body.js?v=7.9.1','./env.js?v=7.9.1','./f-cx.woff2','./f-di-latin.woff2','./f-dn-latin.woff2','./f-b-latin.woff2','./icon38-192.png','./icon38-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  // 같은 출처: 네트워크 우선, 실패 시 캐시
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
 }else if(/jsdelivr|fonts\.g(oogleapis|static)/.test(u.host)){
  // CDN·글꼴: 캐시 우선
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res})));
 }
});
