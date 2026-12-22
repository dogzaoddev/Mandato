const version='mandato-56';
// Celular presidencial e aplicativos.
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','index.html','style.css','engine.js','geo.js','pulse.js','atlas.js','assessor.js','agencies.js','americas.js','development.js','security.js','conversation.js','world.js','live-map.js','republic.js','campaign.js','orbital.js','troops.js','service.js','planet.js','expansion.js','phone.js','legislation.js','design.css','github.js','update.js','sync.js','backstage.js','art.js','terrain.jpg','briefing.png','rhythm.js','council.js','legend.js','strategy.js','dialogue49.js','command49.js','world49.js','office49.js','apps51.js','creators53.js','device52.js','app.js','clock.js','welcome.js','192.png','512.png','mask.png','manifest.webmanifest'].map(name=>new Request(name,{cache:'reload'})))).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mandato-')&&k!==version&&(!k.startsWith('mandato-gh-')||+k.slice(11)<=56)).map(k=>caches.delete(k)))).then(()=>clients.claim()));
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||url.origin!==self.location.origin||url.pathname.endsWith('/atualizar.html'))return
 e.respondWith((async()=>{
  const name=url.pathname.split('/').pop()||'index.html'
  if(!url.pathname.includes('/api/')){
   const releases=(await caches.keys()).filter(k=>/^mandato-gh-\d+$/.test(k)&&+k.slice(11)>56).sort((a,b)=>+b.slice(11)- +a.slice(11))
   for(const release of releases){
    if(e.request.mode!=='navigate'&&url.searchParams.has('v')&&url.searchParams.get('v')!==release.slice(11))continue
    const bundle=await caches.open(release)
    if(!await bundle.match('./index.html'))continue
    const hit=await bundle.match('./'+name)
    if(hit)return hit
   }
  }
  const cache=await caches.open(version)
  // Nunca misture o HTML de uma versão nova com scripts de uma versão anterior.
  if(url.searchParams.has('v')&&url.searchParams.get('v')!=='56'&&e.request.mode!=='navigate')return fetch(e.request)
  const local=await cache.match(e.request,{ignoreSearch:true})
  if(e.request.mode==='navigate'){
   try{
    const res=await fetch(e.request,{cache:'no-store'})
    if(res.ok&&!res.redirected)return res
   }catch{}
  }
  return local||fetch(e.request)
 })())
}
