"use strict";
const VERSION="20261226-2";
const PREFIX="myhub-shell-";
const CACHE=PREFIX+VERSION;
const scope=new URL(self.registration.scope);
const shell=new URL("index.html",scope).href;
const core=["index.html","app.js?v="+VERSION,"styles.css?v="+VERSION,"manifest.webmanifest","icon.svg"];
const appIcons=["app-icons/tools-252e330f.png","app-icons/ip-ae38b15b.png","app-icons/plex-a3f63bd5.png","app-icons/analytics-871c837c.png","app-icons/games-eaca9850.png","app-icons/family-32f541b5.png","app-icons/travel-2b064afa.png","app-icons/aldo-c8c7e89d.svg","app-icons/money-55dbcf91.png","app-icons/music-06716761.png","app-icons/ireland-3ca011ec.png","app-icons/balance-369f1685.png","app-icons/flags-ac85bf72.png","app-icons/moviehub-f3de9ca6.png","app-icons/colors-56180200.png","app-icons/marvelatlas-6a28e9b8.png","app-icons/recipes-c9e0eb37.png","app-icons/pokeatlas-510c7b7e.png","app-icons/wonderquest-536e6c21.png","app-icons/cosmiatria-90da1495.png","app-icons/animals-2c68cba8.png"];
const iconPaths=new Set(appIcons);
const names=new Set(["index.html","app.js","styles.css","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","apple-touch-icon.png"]);
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const entries=await Promise.all(core.map(async file=>{
  const key=new URL(file,scope);
  const url=new URL(key);
  if(file==="index.html")url.searchParams.set("__myhub_shell",VERSION);
  const response=await fetch(url.href,{cache:"no-store"});
  if(!response.ok)throw Error("MyHub shell unavailable");
  if(file==="index.html"&&!(await response.clone().text()).includes("app.js?v="+VERSION))throw Error("MyHub deployment not ready");
  return [key.href,response];
 }));
 await Promise.all(entries.map(([key,response])=>cache.put(key,response)));
 // Original icons are optional assets: a single failed request must not block the shell.
 await Promise.allSettled(appIcons.map(async file=>{
  const url=new URL(file,scope).href;
  const response=await fetch(url,{cache:"no-store"});
  if(response.ok)await cache.put(url,response);
 }));
 await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const path=url.pathname.slice(scope.pathname.length);
 if(url.searchParams.has("__myhub_check")){e.respondWith(fetch(req,{cache:"no-store"}));return;}
 const navigation=req.mode==="navigate"&&(path===""||path==="index.html");
 const originalIcon=iconPaths.has(path);
 if(!navigation&&!names.has(path)&&!originalIcon)return;
 e.respondWith((async()=>{
  const key=navigation?shell:req.url;
  let cache;
  try{cache=await caches.open(CACHE)}catch{}
  // Content-addressed icons are immutable; serve them from local cache first.
  if(originalIcon&&cache){const saved=await cache.match(key);if(saved)return saved;}
  try{
   const response=await fetch(req,{cache:"no-store"});
   if(response.ok){if(cache)try{await cache.put(key,response.clone())}catch{}return response;}
   if(response.status<500)return response;
   const cached=await cache?.match(key);return cached||response;
  }catch{
   const cached=await cache?.match(key);
   return cached||Response.error();
  }
 })());
});
