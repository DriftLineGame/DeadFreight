/* Keeps a copy so the rules still open with no signal. Always tries the newest version first. */
var C='dead-freight';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','qa.js','img/r.woff2','img/b.woff2','img/i.woff2','img/title.webp','img/scode.png'])}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\.mp4$/.test(u.pathname))return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put(e.request,k)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
