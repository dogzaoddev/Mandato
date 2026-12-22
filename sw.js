// Abre o jogo sem internet. Rede primeiro, com limite de 3 segundos, para nunca prender a tela de abertura.
const CACHE='mandato-vivo-1'
self.oninstall=()=>self.skipWaiting()
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mandato-vivo-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith((async()=>{
  const c=await caches.open(CACHE),rede=fetch(e.request).then(r=>{if(r.ok){const copia=r.clone();c.put(e.request,copia).catch(()=>{})};return r})
  const local=await c.match(e.request,{ignoreSearch:true})
  if(!local)return rede
  return Promise.race([rede.catch(()=>local),new Promise(ok=>setTimeout(ok,3000,local))])
 })())
}
