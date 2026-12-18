"use strict";
const VERSION="20261218-1";
const PREFIX="myhub-shell-";
const CACHE=PREFIX+VERSION;
const scope=new URL(self.registration.scope);
const shell=new URL("index.html",scope).href;
const core=["index.html","app.js?v="+VERSION,"styles.css?v="+VERSION,"manifest.webmanifest","icon.svg"];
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
 if(!navigation&&!names.has(path))return;
 e.respondWith((async()=>{
  const key=navigation?shell:req.url;
  let cache;
  try{cache=await caches.open(CACHE)}catch{}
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
