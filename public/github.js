// O repositório público fornece somente arquivos estáticos. As contas usam a origem do app.
async function github45(current,status){
 if(!navigator.serviceWorker?.controller||!window.caches)throw Error('cache')
 const get=async url=>{
  const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(20000)})
  if(!r.ok)throw Error('github')
  return r
 }
 status.textContent='Consultando a versão publicada no GitHub…'
 const repo=await (await get('https://api.github.com/repos/dogzaoddev/Mandato')).json()
 if(repo.id!==1506350574)throw Error('github')
 const ref=await (await get('https://api.github.com/repos/dogzaoddev/Mandato/commits/main')).json()
 if(!/^[a-f0-9]{40}$/.test(ref.sha))throw Error('github')
 const base='https://raw.githubusercontent.com/dogzaoddev/Mandato/'+ref.sha+'/public/'
 const html=await (await get(base+'index.html')).text()
 const target=html.match(/welcome\.js\?v=(\d+)"/)?.[1]
 if(!target||+target<+current)throw Error('github')
 if(+target===+current)return target
 const types={js:'text/javascript',css:'text/css',jpg:'image/jpeg',png:'image/png',webmanifest:'application/manifest+json'}
 const files=[...new Set([...html.matchAll(/(?:src|href)="([\w.-]+)\?v=(\d+)"/g)].map(m=>{
  if(m[2]!==target)throw Error('github')
  return m[1]
 }).concat(['manifest.webmanifest','192.png','512.png','mask.png','terrain.jpg','briefing.png']))]
 const cache=await caches.open('mandato-gh-'+target)
 const total=files.length
 let done=0
 async function worker(){
  while(files.length){
   const name=files.pop(),type=types[name.split('.').pop()]
   if(!type)throw Error('github')
   const data=await (await get(base+name)).arrayBuffer()
   if(!data.byteLength)throw Error('github')
   await cache.put('./'+name,new Response(data,{headers:{'Content-Type':type}}))
   status.textContent='GitHub · Instalando v'+target+' · '+(++done)+' de '+total
  }
 }
 await Promise.all(Array.from({length:4},worker))
 // index.html é o marcador de conclusão e só é gravado depois do pacote completo.
 await cache.put('./index.html',new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8'}}))
 return target
}
