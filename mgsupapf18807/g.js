/* garde sur l'appareil les fichiers déjà reçus, toujours chiffrés ; la clé du lien n'arrive jamais ici */
const P='p'+registration.scope,I='i'+registration.scope,MAX={[P]:220,[I]:300};
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
const pose=async(n,u,r)=>{try{const c=await caches.open(n);await c.put(u,r);const k=await c.keys();for(let i=0;i<k.length-MAX[n];i++)await c.delete(k[i])}catch(e){}};
addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  u.hash='';const a=u.href;
  if(/\/[0-9a-f]{20}\.bin$/.test(u.pathname)){ /* le nom suit le contenu : une copie gardée est toujours juste */
    const n=a.startsWith(registration.scope)?P:I;
    e.respondWith((async()=>{const g=await caches.match(a,{cacheName:n}).catch(()=>{});if(g)return g;const r=await fetch(a);if(r.ok)e.waitUntil(pose(n,a,r.clone()));return r})())
  }else if(a===registration.scope){ /* la page : la version en ligne d'abord, la copie si le réseau traîne ou manque */
    const net=fetch(a,{cache:'no-cache'}).then(r=>{if(r.ok)e.waitUntil(pose(P,a,r.clone()));return r});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith((async()=>{const g=await caches.match(a,{cacheName:P}).catch(()=>{});if(!g)return net;
      return Promise.race([net.catch(()=>g),new Promise(r=>setTimeout(()=>r(g),1500))])})())
  }
});
