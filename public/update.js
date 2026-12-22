// Consulta o instalador fora do cache. Só recarrega após a ativação do novo pacote.
const updateButton42=()=>btn('↻ Atualizar aplicativo','updateApp42()','wide update42')
async function updateApp42(){
 const playing=!document.body.classList.contains('opening')
 const buttons=document.querySelectorAll('.update42')
 buttons.forEach(b=>b.disabled=true)
 show('Atualizar aplicativo','<p id="up42" role="status">Consultando a versão disponível…</p>')
 const status=$('#up42')
 try{
  if(!navigator.onLine)throw Error('offline')
  const current=document.querySelector('script[src^="welcome.js"]').src.split('?v=')[1]
  let target,fromGit=false,serverError
  try{
  const res=await fetch('./atualizar.html?check='+Date.now(),{cache:'no-store',redirect:'manual',signal:AbortSignal.timeout(20000)})
  if(res.type==='opaqueredirect'||[401,403].includes(res.status))throw Error('access')
  if(!res.ok)throw Error('offline')
  const installer=await res.text()
  target=installer.match(/href="\.\/\?v=(\d+)"/)?.[1]
  if(!target)throw Error('access')
  }catch(err){serverError=err}
  if(!target||+target<=+current){
   try{
    target=await github45(current,status)
    fromGit=true
   }catch{
    if(serverError)throw serverError
    if(+target<+current)throw Error('github')
   }
  }
  if(!status.isConnected||!modal.open)return
  if(playing){
   try{persist()}catch{status.textContent='Não foi possível salvar a partida. Atualização interrompida.';return}
  }
  status.textContent='Instalando a versão '+target+' e verificando o pacote offline…'
  if(!fromGit&&'serviceWorker' in navigator){
   const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
   await reg.update()
   const deadline=Date.now()+90000
   while((reg.installing||reg.waiting||reg.active?.state!=='activated')&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,150))
   if(reg.active?.state!=='activated'||reg.installing||reg.waiting)throw Error('cache')
   const keys=await caches.keys()
   const key=keys.find(k=>k==='mandato-'+target)
   if(!key||!await (await caches.open(key)).match('./index.html'))throw Error('cache')
  }
  if(!status.isConnected||!modal.open)return
  if(current===target){
   status.textContent='Seu aplicativo já está atualizado · v'+target+(fromGit?' · GitHub':' · servidor do jogo')
   if(serverError)status.insertAdjacentHTML('afterend',recovery45(serverError.message,'updateApp42()'))
   modal.insertAdjacentHTML('beforeend',btn('Continuar','modal.close()','gold wide'))
   return
  }
  if(playing){
   persist()
   if(!serverError&&meta40(slot)?.dirty)await push40(slot)
  }
  sessionStorage.setItem('mandato.update',JSON.stringify({slot:playing?slot:null,version:target}))
  location.replace('./?v='+target)
 }catch(err){
  if(status.isConnected)status.outerHTML=recovery45(err.message,'updateApp42()')
 }finally{buttons.forEach(b=>b.disabled=false)}
}
function afterUpdate42(){
 const saved=sessionStorage.getItem('mandato.update')
 if(saved){
  sessionStorage.removeItem('mandato.update')
  const info=JSON.parse(saved)
  if(info.slot?.startsWith(prefix)&&localStorage.getItem(info.slot))resume40(info.slot)
  toast('Aplicativo atualizado · v'+info.version)
 }
 const route=location.hash
 if(route==='#gemini'){history.replaceState(null,'',location.pathname+location.search);return settings54()}
 if(route==='#cadastro'||route==='#entrar'){
  history.replaceState(null,'',location.pathname+location.search)
  if(account40())cloud40()
  else login40('',route==='#cadastro')
 }
}
