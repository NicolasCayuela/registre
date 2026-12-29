/* remplace l'ancien g.js : efface les copies gardées sur l'appareil, puis se retire */
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of['p','i'])await caches.delete(n+registration.scope);await registration.unregister()})()));
