const CACHE="reading-journal-v0.2.11";
const FILES=["./","./index.html","./style.css?v=0.2.11","./app.js?v=0.2.11","./style.css","./app.js","./manifest.webmanifest","./icon.svg"];
const urls=new Set(FILES.map(p=>new URL(p,self.location.href).href));
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(p=>new Request(new URL(p,self.location.href),{cache:"reload"})));await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith("reading-journal-")&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET"||!req.url.startsWith(self.registration.scope))return;if(!urls.has(req.url)&&req.mode!=="navigate")return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const response=await fetch(req,{cache:"no-cache"});if(response.ok&&urls.has(req.url)){try{await c.put(req,response.clone())}catch{}}return response}catch{return await c.match(req)||(req.mode==="navigate"?await c.match("./index.html"):undefined)||Response.error()}})())});
