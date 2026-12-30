/* The build injects hashed assets into this list. Only cache this app's own static files. */
const CACHE = 'momentus-shell-a9cbeeb6a4d1';
const SHELL = ["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./assets/index-BVXlb5fI.css","./assets/index-DllLseol.js"];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('momentus-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', event=>{
 const url=new URL(event.request.url), scope=new URL(self.registration.scope);
 if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).catch(()=>caches.match(new URL('./',scope).href).then(r=>r||Response.error())));return;}
 if(SHELL.some(path=>new URL(path,scope).href===url.href))event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request).then(r=>r||fetch(event.request))));
});
