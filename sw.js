const CACHE='english-adventure-v2.7.0-20261205';
const PREFIX='english-adventure-';
const ASSETS=['./','./index.html','./style.css','./app.js','./vocabulary.json','./content/worlds.json','./content/expeditions.json','./content/grammar.json','./content/grammar-exercises.json','./content/context-exercises.json','./content/modules.json','./manifest.webmanifest','./version.json','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
 event.respondWith(fetch(event.request).then(response=>{
  if(response.ok){const copy=response.clone();event.waitUntil?.(caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{}))}
  return response;
 }).catch(async()=>{
  const saved=await caches.match(event.request);
  if(saved)return saved;
  if(event.request.mode==='navigate'){const page=await caches.match('./index.html');if(page)return page}
  return new Response('Brak pliku w trybie offline',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
 }));
});
