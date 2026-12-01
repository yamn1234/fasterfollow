// تطبيق لوحة الأتمتة: الصفحة من الشبكة أولاً (نسخة احتياطية لو انقطع النت)، والـAPI دايماً من الشبكة
var C='ffauto-v1',SHELL=['/automation.html','/ffauto-192.png','/automation.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('ffauto-')===0&&k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/api/')===0)return;
if(r.mode==='navigate'||SHELL.indexOf(u.pathname)>=0){e.respondWith(fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(u.pathname==='/automation.html'||r.mode==='navigate'?'/automation.html':r,cp)})}return res}).catch(function(){return caches.match(r.mode==='navigate'?'/automation.html':r)}))}});
