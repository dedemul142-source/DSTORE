/* DSTORE service worker: selalu ambil versi terbaru dari jaringan; cache hanya cadangan saat offline. */
const V='dstore-1796775501';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil((async function(){var ks=await caches.keys();await Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}));await self.clients.claim()})())});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-store'}).then(function(res){if(res&&res.ok){var c=res.clone();caches.open(V).then(function(ca){ca.put(r,c)}).catch(function(){})}return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('./index.html')})}))});
