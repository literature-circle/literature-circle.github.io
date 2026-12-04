/* build 1af5e0c7 */
var V='1af5e0c7',C='lc-'+V;
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==='navigate'||(r.headers.get('accept')||'').indexOf('text/html')>-1){
 e.respondWith(new Promise(function(res){var done=false,t=setTimeout(function(){caches.match(r,{cacheName:C}).then(function(m){if(m&&!done){done=true;res(m)}})},4000);
  fetch(r,{cache:'no-cache'}).then(function(n){clearTimeout(t);if(done)return;done=true;var c=n.clone();caches.open(C).then(function(x){x.put(r,c)});res(n)}).catch(function(){clearTimeout(t);if(done)return;caches.match(r,{cacheName:C}).then(function(m){done=true;res(m||Response.error())})})}));return}
if(u.searchParams.get('v')===V){e.respondWith(caches.open(C).then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(n){if(n.ok)c.put(r,n.clone());return n})})}))}
});
