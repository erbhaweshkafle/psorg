// PublicSuggestions.org offline cache. Bump VERSION when files change.
const VERSION='ps-v2';
const FILES=["./", "index.html", "manifest.webmanifest", "assets/airstrip.webp", "assets/boudha.webp", "assets/city-poster.jpg", "assets/city.mp4", "assets/fields.webp", "assets/heritage.webp", "assets/hero-poster.jpg", "assets/hero.mp4", "assets/hills.webp", "assets/icon-192.png", "assets/icon-512.png", "assets/machapuchare.webp", "assets/terraces.webp", "assets/village.webp", "fonts/anek-devanagari-devanagari-600-normal.woff2", "fonts/anek-devanagari-devanagari-800-normal.woff2", "fonts/anek-devanagari-latin-600-normal.woff2", "fonts/anek-devanagari-latin-800-normal.woff2", "fonts/hind-devanagari-400-normal.woff2", "fonts/hind-devanagari-600-normal.woff2", "fonts/hind-latin-400-normal.woff2", "fonts/hind-latin-600-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  // Pages: network first so updates show at once; cached copy when offline
  if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
    return;
  }
  // Images, fonts, video: cache first
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok&&res.status===200){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res})));
});
