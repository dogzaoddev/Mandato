// A conta é opcional. Nenhum save local é enviado sem vínculo explícito.
const account40=()=>localStorage.getItem('mandato.user')
const link40=(k,user=account40())=>'mandato.sync.'+user+'.'+k
const meta40=k=>JSON.parse(localStorage.getItem(link40(k))||'null')
let pending40=new Map(),running40=new Map(),remote40=[]
async function request40(op,data={}){
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),25000)
 try{
  const headers={'Content-Type':'application/json'}
  if(!['login','register'].includes(op))headers['X-Mandato']=localStorage.getItem('mandato.token')||''
  const res=await fetch('/api/save',{method:'POST',cache:'no-store',credentials:'same-origin',redirect:'manual',headers,body:JSON.stringify({op,...data}),signal:controller.signal})
  if(res.type==='opaqueredirect'||res.status===403||res.status===401&&(op==='register'||!res.headers.get('content-type')?.includes('application/json')))throw 'access'
  if(!res.ok)throw res.status
  if(!res.headers.get('content-type')?.includes('application/json'))throw 'access'
  const result=await res.json()
  if(['login','register'].includes(op)&&!result.token)throw 'access'
  return result
 }finally{clearTimeout(timeout)}
}
function syncLabel40(){
 const meta=meta40(slot)
 return !account40()?'Conta e sincronização':!meta?'Vincular partida':meta.conflict?'Revisar versões':meta.error|| (meta.dirty?'Sincronizando…':'Partida sincronizada')
}
function paintSync40(){document.querySelectorAll('.sync40').forEach(el=>el.textContent='☁  '+syncLabel40())}
function queue40(k){
 const m=meta40(k)
 if(!account40()||!m)return
 m.dirty=true
 localStorage.setItem(link40(k),JSON.stringify(m))
 if(m.conflict||m.pause||m.retryAt>Date.now())return
 clearTimeout(pending40.get(k))
 pending40.set(k,setTimeout(()=>push40(k),350))
 paintSync40()
}
// Uma gravação por vínculo, inclusive com duas abas abertas.
function push40(k){
 const key=link40(k)
 if(running40.has(key))return running40.get(key)
 const write=()=>key===link40(k)?send47(k,key):undefined
 const job=(navigator.locks?navigator.locks.request(key,write):Promise.resolve().then(write))
  .finally(()=>running40.delete(key))
 running40.set(key,job)
 return job
}
async function send47(k,key){
 const m=meta40(k),raw=localStorage.getItem(k)
 if(!raw||!account40()||!m?.dirty||m.conflict)return
 clearTimeout(pending40.get(k))
 pending40.delete(k)
 delete m.pause
 delete m.retryAt
 try{
  // Se o servidor gravou antes de uma interrupção, reconheça o recibo
  // anterior sem descartar alterações locais feitas durante a queda.
  if(m.receipt){
   const remote=await request40('get',{id:m.id})
   if(remote.rev!==m.rev){
    if(remote.rev!==m.rev+1||remote.save?.receipt47!==m.receipt)throw 409
    m.rev=remote.rev
    if(remote.save.saved===JSON.parse(raw).saved){
     const saved={...remote.save}
     delete saved.receipt47
     if(JSON.stringify(saved)===raw)m.dirty=false
    }
   }
  }
  if(key!==link40(k)||meta40(k)?.id!==m.id)return
  if(m.dirty){
   m.receipt=crypto.randomUUID()
   localStorage.setItem(key,JSON.stringify(m))
   const result=await request40('put',{id:m.id,rev:m.rev,save:{...JSON.parse(raw),receipt47:m.receipt}})
   m.rev=result.rev
  }
  delete m.receipt
  m.confirmed=Date.now()
  m.failures=0;m.dirty=localStorage.getItem(k)!==raw;m.error=''
 }catch(code){
  m.conflict=code===409
  m.pause=code===401||code===413||code===400||code==='access'
  m.error=code==='access'?'Renovar acesso':code===401?'Entre novamente':code===413?'Limite da conta':code===400?'Partida recusada':'Pendente · tentar novamente'
  if(!m.pause&&!m.conflict){
   m.failures=(m.failures||0)+1
   const delay=Math.min(120000,5000*2**Math.min(5,m.failures-1))
   m.retryAt=Date.now()+delay
   setTimeout(()=>{if(key===link40(k)&&meta40(k)?.retryAt===m.retryAt&&navigator.onLine&&!document.hidden)push40(k)},delay)
  }
 }
 const current=JSON.parse(localStorage.getItem(key)||'null')
 if(current?.id!==m.id||current.rev>m.rev)return
 localStorage.setItem(key,JSON.stringify(m))
 if(m.dirty&&!m.error&&key===link40(k))queue40(k)
 paintSync40()
}
function login40(message='',create=false){
 const keyField=$('#auth42')?.keyField
 const back57=$('#auth42')?.dataset.gemini
 const old=$('#user40')?.value||(!create&&account40())||''
 const primary=create?'Criar conta':'Entrar'
 const secondary=create?'Já tenho conta · Entrar':'Criar conta'
 show(create?'Criar conta · v58':'Entrar · v58','<p>Use o mesmo usuário e senha nos dois aparelhos.</p><form id="auth42"><label for="user40">Nome de usuário</label><input autocomplete="username" autocapitalize="none" spellcheck="false" id="user40" placeholder="Ex. presidente_01"><small>3 a 32 caracteres. Use letras sem acento, números, ponto, hífen ou sublinhado.</small><label for="pw40">Senha</label><input type="password" id="pw40" autocomplete="'+(create?'new-password':'current-password')+'" placeholder="10 a 128 caracteres"><small>Guarde a senha. Não há recuperação por e-mail.</small><p id="err40" role="status" style="color:var(--gold)">'+message+'</p><div class="actions"><button type="submit" class="gold wide">'+primary+'</button></div></form>'+btn(secondary,'login40(undefined,'+(!create)+')','link wide'))
 if(back57){$('#auth42').dataset.gemini='1';$('#auth42').keyField=keyField}
 $('#user40').value=old
 $('#auth42').onsubmit=e=>{e.preventDefault();auth40(create)}
}
async function auth40(create){
 const user=$('#user40').value.trim().toLowerCase(),password=$('#pw40').value
 const status=$('#err40')
 if(status.dataset.wait)return
 if(!/^[a-z0-9_.-]{3,32}$/.test(user))return status.textContent='Escolha um usuário de 3 a 32 caracteres, sem espaços, acentos ou @. Exemplo — presidente_01.'
 if(password.length<10||password.length>128)return status.textContent='A senha precisa ter de 10 a 128 caracteres.'
 if(!navigator.onLine)return status.textContent='Você está offline. Conecte-se à internet para acessar a conta.'
 status.dataset.wait='1'
 const buttons=modal.querySelectorAll('button:not(.plain)')
 buttons.forEach(b=>b.disabled=true)
 status.textContent=create?'Criando sua conta…':'Entrando…'
 try{
  const r=await request40(create?'register':'login',{user,password})
  if(!status.isConnected||!modal.open)return
  try{
   localStorage.setItem('mandato.token',r.token)
   localStorage.setItem('mandato.user',user)
  }catch{return status.textContent='A conta existe, mas não foi possível salvar a sessão. Libere espaço e use Entrar.'}
  paintSync40()
  if(status.closest("form")?.dataset.gemini)return settings54(status.closest("form").keyField)
  await retry45(true)
  if(status.isConnected)cloud40()
 }catch(code){
  if(code==='access'){
   status.textContent='Acesso ao servidor expirou ou foi bloqueado. Reabra o Mandato no navegador com sua sessão do ChatGPT.'
   if(!$('#access42'))status.insertAdjacentHTML('afterend','<a id="access42" href="./atualizar.html?'+(create?'cadastro':'entrar')+'">Renovar acesso ao aplicativo</a>')
   return
  }
  status.textContent=({400:'Revise o usuário e a senha.',409:'Usuário já cadastrado. Se a conta é sua, toque em Entrar.',401:'Usuário ou senha incorretos.',429:'Muitas tentativas. Aguarde um minuto.',access:'Acesso ao servidor expirou. Abra o link de atualização pelo navegador com sua conta do ChatGPT.',404:'O endereço atual não oferece sincronização. Abra o link de atualização do Mandato.',501:'Esta instalação está sem o servidor de contas. Abra o link de atualização do Mandato.'})[code]||'Não foi possível confirmar a conexão. Reabra o jogo pelo link de atualização e tente Entrar antes de repetir o cadastro.'
 }finally{
  delete status.dataset.wait
  buttons.forEach(b=>b.disabled=false)
 }
}
function logout40(){
 request40('logout').catch(()=>{})
 localStorage.removeItem('mandato.user');localStorage.removeItem('mandato.token')
 modal.close();paintSync40()
}
async function cloud40(){
 if(!account40())return login40()
 const active=!document.body.classList.contains('opening')
 const user=account40()
 show('Conta · '+escapeText(account40()),(active?btn('☁ '+syncLabel40(),'bind40()','gold wide sync40'):'')+'<p>Para trocar de aparelho, feche o jogo no primeiro depois de sincronizar. No outro, abra a partida abaixo.</p><div id="cloud40">Consultando…</div>'+btn('Sair da conta','logout40()','link'))
 const pane=$('#cloud40')
 try{
  await retry45(true)
  if(!pane.isConnected||user!==account40())return
  const {items}=await request40('list')
  if(!pane.isConnected||user!==account40())return
  remote40=items
  const linked=Object.keys(localStorage).filter(k=>k.startsWith(prefix)&&meta40(k))
  const pending=linked.filter(k=>meta40(k).dirty)
  const status=pending.length?pending.length+' partida(s) pendente(s).':linked.length?'Envios locais em dia.':'Conectado ao servidor.'
  pane.innerHTML='<p role="status">'+status+'</p>'+pending.map(k=>btn(escapeText(JSON.parse(localStorage.getItem(k)).name)+' · '+(meta40(k).conflict?'Revisar versões':meta40(k).error||'Enviar agora'),'pending47('+linked.indexOf(k)+')','card')).join('')+
   (items.map((o,j)=>btn(escapeText(o.name)+' · '+date(o.m)+' · revisão '+o.rev+' · Abrir','pull40('+j+')','card')).join('')||'<p>Abra uma partida local e toque em Vincular partida em Celular → Configurações.</p>')
  window.pending47=j=>meta40(linked[j])?.conflict?conflict40(linked[j]):push40(linked[j]).then(cloud40)
 }catch(code){
  if(!pane.isConnected||user!==account40())return
  if(code===401)return login40('Sessão do jogo expirada. Entre novamente para enviar o progresso local.')
  if(code==='access'&&active){
   const button=modal.querySelector('button.sync40')
   button.textContent='☁ Renovar acesso'
   button.onclick=()=>renew47()
  }
  pane.innerHTML=recovery45(code,'cloud40()')
 }
}
async function bind40(){
 let m=meta40(slot)
 if(m?.error==='Renovar acesso')return renew47()
 if(m?.error==='Entre novamente')return login40('Entre novamente para sincronizar esta partida.')
 if(m?.conflict)return conflict40(slot)
 if(!m)localStorage.setItem(link40(slot),JSON.stringify({rev:0,id:crypto.randomUUID()}))
 persist();await push40(slot);cloud40()
}
function conflict40(k){
 show('Duas versões','<p>O progresso deste aparelho divergiu do servidor. Você pode manter os dois como partidas separadas. A cópia local ficará desvinculada.</p>'+btn('Manter as duas','split40()','gold')+btn('Voltar','modal.close()','link'))
 window.split40=()=>{
  const m=meta40(k);localStorage.removeItem(link40(k))
  download40(m.id)
 }
}
async function download40(id,k){
 try{
  const r=await request40('get',{id})
  if(!r.save)throw 404
  delete r.save.receipt47
  if(k&&meta40(k)?.dirty&&meta40(k).rev!==r.rev)return conflict40(k)
  if(k&&meta40(k)?.dirty){modal.close();return loadSlot(k)}
  k=k||prefix+crypto.randomUUID()
  localStorage.setItem(k,JSON.stringify(r.save))
  localStorage.setItem(link40(k),JSON.stringify({id,rev:r.rev}))
  modal.close();loadSlot(k)
 }catch{show('Não foi possível carregar','<p>Verifique sua conexão e o espaço no navegador. A versão local foi preservada.</p>')}
}
function pull40(j){
 const id=remote40[j].id,k=Object.keys(localStorage).find(k=>k.startsWith(prefix)&&meta40(k)?.id===id)
 return download40(id,k)
}
async function resume40(k){
 const m=meta40(k)
 if(!m||!account40()||!navigator.onLine)return loadSlot(k)
 try{
  if(m.dirty&&!m.conflict){
   await push40(k)
   if(meta40(k)?.conflict)return conflict40(k)
   return loadSlot(k)
  }
  const r=await request40('list'),remote=r.items.find(it=>it.id===m.id)
  if(remote&&remote.rev!==m.rev)return m.dirty?conflict40(k):download40(m.id,k)
 }catch{}
 loadSlot(k)
}
function recovery45(code,retry){
 const message=!navigator.onLine?'Sem conexão com o servidor de atualização e sincronização. Reconecte o aparelho.':
 code==='access'?'A hospedagem pede acesso pelo ChatGPT. Toque em Renovar acesso e use o mesmo perfil do Chrome do aplicativo. Se aparecer 401, abra o link do jogo pela conversa no ChatGPT. Ao voltar, o envio será conferido.':
 code==='cache'?'Não foi possível instalar o pacote offline. Verifique o espaço disponível.':
 'O servidor não respondeu. Se o jogo estiver suspenso, reabra o link do Mandato pelo ChatGPT.'
 return '<p>'+message+' Seus dados locais foram mantidos.</p>'+btn('Tentar novamente',retry,'gold wide')+
 (navigator.onLine?'<p><a class="worldLink" href="./atualizar.html?renovar" onclick="event.preventDefault();renew47()">Renovar acesso ao jogo ↗</a></p>':'')
}
async function retry45(force=false){
 const jobs=[]
 if(!account40()||!navigator.onLine||document.hidden)return
 for(const k of Object.keys(localStorage)){
  if(!k.startsWith('mandato.slot.'))continue
  const m=meta40(k)
  if(m?.dirty&&!m.conflict&&(!m.pause||force&&['Renovar acesso','Entre novamente'].includes(m.error))&&(force||!(m.retryAt>Date.now())))jobs.push(push40(k))
 }
 await Promise.all(jobs)
}
function renew47(){
 if(!navigator.onLine)return toast('Conecte o aparelho à internet para renovar o acesso.')
 if(!document.body.classList.contains('opening')){
  try{persist()}catch{return toast('Libere espaço antes de continuar.')}
 }
 // Navegação direta fora do cache. O Android pode bloquear uma nova aba no PWA.
 const url=new URL('./atualizar.html?renovar',location.href)
 location.assign(url.href)
}
let lastProbe47=0
function reconnect47(){
 if(document.hidden||!navigator.onLine||!account40())return
 if(modal.open&&$('#cloud40 a[href*="renovar"]'))return cloud40()
 retry45(true)
}
addEventListener('online',reconnect47)
addEventListener('focus',reconnect47)
addEventListener('storage',event=>{
 if(event.key?.startsWith('mandato.sync.'))paintSync40()
 if(event.key==='mandato.token'&&event.newValue)reconnect47()
})
// A sessão da hospedagem pode voltar sem disparar o evento online.
setInterval(async()=>{
 if(document.hidden||!navigator.onLine||!account40()||Date.now()-lastProbe47<60000)return
 const paused=Object.keys(localStorage).some(k=>k.startsWith(prefix)&&meta40(k)?.error==='Renovar acesso')
 if(!paused)return
 lastProbe47=Date.now()
 try{await request40('list');reconnect47()}catch{}
},15000)
addEventListener('pageshow',()=>retry45(true))
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden)return reconnect47()
 if(typeof slot!=='undefined'&&slot&&meta40(slot)?.dirty&&!meta40(slot)?.pause)push40(slot)
})
