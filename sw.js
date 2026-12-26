// My Shop · Seuls les fichiers publics de cette installation sont conservés.
const scope = self.registration.scope
const prefix = 'my-shop:' + scope + ':'
const cacheName = prefix + 'pilotage-01'
const assets = ['index.html','config.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon.png'].map(path=>new URL(path,scope).href)
self.addEventListener('install', event => event.waitUntil((async()=>{
 const cache = await caches.open(cacheName)
 await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate', event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 const legacy='tp-gestion-v15.1'
 if(await caches.has(legacy)){
  const cache=await caches.open(legacy)
  for(const r of await cache.keys())if(r.url.startsWith(scope))await cache.delete(r)
 }
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=event.request.url===scope?assets[0]:event.request.url
 if(!assets.includes(url))return
 event.respondWith(caches.open(cacheName).then(cache=>cache.match(url)).then(hit=>hit||fetch(event.request)))
})
