// PublicSuggestions.org offline cache. Bump VERSION when files change.
const VERSION='ps-v1';
const FILES=["./", "index.html", "manifest.webmanifest", "assets/airstrip.webp", "assets/boudha.webp", "assets/city-poster.jpg", "assets/city.mp4", "assets/fields.webp", "assets/heritage.webp", "assets/hero-poster.jpg", "assets/hero.mp4", "assets/hills.webp", "assets/icon-192.png", "assets/icon-512.png", "assets/machapuchare.webp", "assets/terraces.webp", "assets/village.webp", "fonts/anek-devanagari-devanagari-600-normal.woff2", "fonts/anek-devanagari-devanagari-800-normal.woff2", "fonts/anek-devanagari-latin-600-normal.woff2", "fonts/anek-devanagari-latin-800-normal.woff2", "fonts/hind-devanagari-400-normal.woff2", "fonts/hind-devanagari-600-normal.woff2", "fonts/hind-latin-400-normal.woff2", "fonts/hind-latin-600-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  // Video range requests: serve the whole cached file
  e.respondWith(caches.match(r.url.split('#')[0],{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok&&new URL(r.url).origin===location.origin){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}
    return res}).catch(()=>caches.match('index.html'))));
});
