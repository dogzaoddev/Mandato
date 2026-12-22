// Telefone da partida. As mensagens ficam no save local.
const phoneContacts=()=>[-1,-5,-2,-3,-4,-6,-7,-8,-40,-41,-42,...people48.map((_,j)=>contact48(j)),...firms44.map((_,i)=>firmID44(i)),...voices53.map((_,k)=>contact53(k)),...neighbors.map((_,i)=>i)]
let phoneGroup=0,phoneQuery=''
function phoneState(){
 const e=expansion()
 if(!e.badges){
  e.badges={}
  if(e.unread){
   const ids=Object.keys(e.threads).filter(i=>!e.threads[i].at(-1)?.mine)
   for(let n=0;n<e.unread;n++){
    const i=ids[n%ids.length]??-1
    e.badges[i]=(e.badges[i]||0)+1
   }
  }
 }
 return e
}
function incoming38(i,t){
 if(muted49(i))return
 const e=phoneState()
 note37(i,t);e.badges[i]=(e.badges[i]||0)+1;e.unread++
}
const phoneTime=()=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})
const waLogo='<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true"><path d="M8 33a18 18 0 1 1 7 7L5 43Z" stroke="white" stroke-width="3.5" fill="none"/><path fill="white" d="M16 13q-6 5 1 14t15 8q5-2 4-6l-7-3-3 3q-5-2-8-8l3-3-3-6Z"/></svg>'
function phoneFrame(content,mode){
 delete modal.dataset.conversation
 modal.innerHTML='<div class="handset '+mode+'"><div class="status38">'+phoneTime()+'<i></i><span>▴ 5G ▰</span></div>'+content+'<div class="dock38"><button aria-label="Tela inicial do celular" onclick="phoneHome()"><i></i></button></div></div><button class="exit38" aria-label="Fechar celular" onclick="modal.close();exit52()">×</button>'
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function phoneHome(){
 if(device52)exit52()
 phoneGroup=0;phoneQuery=''
 phoneFrame(launcher51(),'wall38');modal.querySelector('.exit38').focus({preventScroll:true})
}
function avatar38(i){
 const letters=who37(i).split(' ').slice(0,2).map(n=>n[0]).join('').toUpperCase()
 return '<span class="face38" style="background:'+['#246e64','#50649a','#964858','#95602e','#6e537e'][Math.abs(i)%5]+'">'+letters+'</span>'
}
function phoneList(){
 if((phoneGroup===0||phoneGroup===6)&&intro48())persist()
 phoneFrame('<div class="waBar">'+btn('‹','phoneHome()')+'WhatsApp</div><input id="find38" placeholder="Pesquisar conversas" aria-label="Pesquisar conversas" oninput="phoneQuery=this.value;phoneRows()"><div class="filters38"></div><div id="rows38"></div>','waList')
 $('#find38').value=phoneQuery;phoneRows()
}
function phoneRows(){
 const e=phoneState()
 $('.filters38').innerHTML=['Todas','Não lidas','Governo','Exterior','Empresas','Grupos','Bastidores','Influenciadores'].map((n,j)=>btn(n,'phoneGroup='+j+';phoneRows()',j===phoneGroup?'sel38':'')).join('')
 const last=i=>e.threads[i]?.at(-1)
 const order=i=>(e.badges[i]?1e9:0)+(last(i)?.seq||0)
 $('#rows38').innerHTML=phoneContacts().filter(i=>[true,e.badges[i],i<0&&i>=-5,i>=0,business48(i),group46(i)||i===-41||i===-42,private48(i)||i===-40,creator53(i)][phoneGroup]&&normalize(who37(i)).includes(normalize(phoneQuery))).sort((a,b)=>order(b)-order(a)).map(i=>{
 const m=last(i)
 return btn(avatar38(i)+'<div><strong>'+who37(i)+'</strong><span>'+escapeText(m?.t||(i<0?brief37(i):'Toque para conversar'))+'</span></div><small>'+(m?.time||'')+(e.badges[i]?'<b>'+e.badges[i]+'</b>':'')+'</small>','chat37('+i+')','contact38')
 }).join('')||'<div class="empty38">Nenhuma conversa encontrada.</div>'
}
function chat37(i){
 if(creator53(i)&&tab===8&&filter===7)render()
 if(private48(i))intro48()
 $('#alert44')?.remove()
 if(business48(i)&&!expansion().threads[i]&&site44(firmIndex44(i)).stage==='open')present44(firmIndex44(i))
 const e=phoneState()
 if(!e.threads[i]&&private48(i)&&i!==-34)note37(i,'Oi, presidente. Em que posso ajudar?')
 if(!e.threads[i]||i<0&&i>-10&&e.threads[i].at(-1)?.date!==date(s.m))note37(i,brief37(i))
 e.unread=Math.max(0,e.unread-(e.badges[i]||0));delete e.badges[i];persist()
 const badge=$('.cell40 em')
 if(badge){if(e.unread)badge.textContent=e.unread;else badge.remove()}
 if(tab===2||tab===1||tab===4||tab===27&&!filter)render()
 const choices=i>=0?['Visita reservada','Pacto científico secreto · 3 bi','Cobrar concessões']:[['Receber ministro'],['Autorizar exercício · 2 bi'],['Aprovar incentivo · 2 bi'],['Solicitar mediação']][-i-1]||[]
 const status=muted49(i)?'Contato bloqueado':creator53(i)?shows53[-60-i]:special49(i)?role49(i)[1]:private48(i)?people48[index48(i)][1]:group46(i)?'Grupo presidencial':i>=0?affinity37(i)+' · Confiança '+clamp(s.countries[i][1]+bond37(i)*4)+'%':business48(i)?'Projeto empresarial fictício':'Linha direta · Governo'
 const history=e.threads[i].map((m,k,q)=>(m.date!==q[k-1]?.date?'<div class="day38">'+m.date+'</div>':'')+'<div class="bubble38 '+(m.mine?'mine38':'')+'">'+escapeText(m.t)+'<small>'+(m.time||'')+(m.source54?' · '+m.source54:'')+(m.reason55?' · '+escapeText(m.reason55):'')+(m.mine?' ✓✓':'')+'</small></div>').join('')
 const decisions=muted49(i)?btn('Desbloquear','block49('+i+')'):creator53(i)?tools53(-60-i):chatTools49(i)+(special49(i)?'':private48(i)?info48(i)+controls48(i):(i===-1?btn("Conselho","panel46()"):"")+(group46(i)?groupButtons46(i):i===-5?meetingButtons46()+btn('Conselho','panel46()')+btn('Instituições','trust44()')+btn('Ideias de lei','modal.close();go(9)')+btn('Empresas','modal.close();go(29)'):business48(i)?companyButtons44(firmIndex44(i)):e.last[i]===s.m?'Próxima decisão em '+date(s.m+1):i===-4&&!done(6)?'Implante a ABIN para solicitar mediação.':'Decisão mensal'+(i>=0?' · Pacto exige 60% de confiança':'')+'<div>'+(i>=0&&!blocked(i)&&!(council44().pitches[i]>s.m)?btn('Negociar investimento','offerTrade44('+i+')'):'')+choices.concat('Recusar').map((t,k)=>btn(t,'answer37('+i+','+(k===choices.length?3:k)+')')).join('')+'</div>'))
 phoneFrame('<div class="waBar">'+btn('‹','phoneList()')+avatar38(i)+'<div><strong>'+who37(i)+'</strong><small>'+status+(reason55(i)?' · Local':'')+'</small></div><button class="more49" aria-label="Opções da conversa" onclick="options49('+i+')">⋮</button></div><div id="history38">'+history+(business48(i)?proposal44(firmIndex44(i)):'')+'</div><div class="choices38">'+decisions+'</div><form class="write38" onsubmit="event.preventDefault();send38('+i+')"><input id="msg38" aria-label="Mensagem" maxlength="320" placeholder="Mensagem" autocomplete="off" required><button aria-label="Enviar mensagem">➤</button></form>','waChat')
 const el=$('#history38');el.dataset.contact=i
 if(pending54.has(e.threads[i])){
  el.insertAdjacentHTML('beforeend','<div class="bubble38">Digitando…</div>')
  $('#msg38').disabled=true
 }
 el.scrollTop=el.scrollHeight
 el.classList.add('chat49')
 if(muted49(i))$('#msg38').disabled=true
 if(creator53(i))el.classList.add('creatorChat53')
 if(private48(i))el.classList.add('private48')
}
function send38(i){
 const text=$('#msg38').value.trim()
 if(!text||muted49(i)||pending54.has(expansion().threads[i]))return
 if(creator53(i))return message53(-60-i,text)
 if(private48(i))return reply48(i,null,text)
 const t=normalize(text)
 let reply=brief37(i)
 if(i>=0){
  const score=clamp(s.countries[i][1]+bond37(i)*4)
  reply=enemy(i)?'Pedimos que as tratativas de paz sejam feitas pelo canal diplomático.':blocked(i)?'O embargo precisa ser resolvido antes de retomarmos as negociações.':/pacto|ciencia|pesquisa|tecnologia/.test(t)?'Nossa confiança está em '+score+'%. '+(score>=60?'Podemos avançar. Envie a proposta pela decisão mensal.':'Antes do pacto, precisamos de 60%. Sugiro uma visita.'):/militar|alianca|base/.test(t)?(allied(i)?'Já somos aliados.':'Podemos discutir defesa na área Relações.'):'Nossa relação com '+country37()+' está em '+s.countries[i][1]+'% de apoio. '+(bond37(i)<0?'Ainda há divergências entre nós.':'Em que podemos cooperar?')
 }else if(i===-4&&!done(6))reply='Aguardando implantação da ABIN.'
 if(group46(i))reply=/nuclear|crise|obra|apoio|emprego/.test(t)?mayaReply44(t):groupBrief46(i)
 else if(i===maya44)reply=mayaReply44(t)
 else if(business48(i))reply=firmReply44(firmIndex44(i),t)
 else if(i>=0&&!blocked(i)&&/negocia|comerc|invest|proposta/.test(t))reply=council44().pitches[i]>s.m?'Acordo vigente até '+date(council44().pitches[i])+'.':'Posso avaliar de 2 a 6 bilhões. Toque em Negociar investimento para formalizar.'
 else if(i===-1&&/lei|ideia|apoio|institui/.test(t))reply=mayaReply44(t)
 else if(i===-2&&/tropa|prontidao|defesa/.test(t))reply=branches.map((n,j)=>n+' · '+s.dev.readiness[j]+'% de prontidão').join(' / ')
 else if(i===-3)reply=mayaReply44('emprego')
 if(/^(oi|ola|bom dia|boa tarde|boa noite)\b/.test(t))reply='Olá, presidente! '+reply
 if(/^(obrigad|valeu)/.test(t))reply='À disposição, presidente.'
 if(i===-41||/sigilo|confidencial|reservad|segredo/.test(t))strategy46().secret={m:s.m,text:'Mensagem reservada para '+who37(i)+' — '+text.slice(0,130)}
 const lines=local55(i,text,conversation49(i,t,reply))
 note37(i,text,true)
 if(enabled54()&&navigator.onLine&&!special49(i)&&!group46(i))return reply54(i,lines)
 lines.forEach(line=>{note37(i,line);Object.assign(expansion().threads[i].at(-1),{source54:"Local",reason55:reason55(i)})})
 chat37(i);animate49(lines.length)
}

function enabled54(){
 return !!account40()&&localStorage.getItem('mandato.gemini.'+account40())==='on'
}
function login57(){
 const field=$('#secret57')
 login40()
 $('#auth42').keyField=field
 $('#auth42').dataset.gemini='1'
}
function refresh57(){
 if(!document.body.classList.contains('opening'))render()
}
async function settings54(previous){
 show('Gemini no WhatsApp','<p id="ai54">Consultando servidor…</p><form id="key56" autocomplete="off"><label for="secret57">Chave do Gemini</label><input id="secret57" type="password" autocomplete="off" placeholder="Cole sua chave aqui" required maxlength="512" autocapitalize="none" spellcheck="false" style="font-size:16px"><div id="action57"></div></form><p id="result56" role="status"></p><p>A chave fica na memória do servidor até ser removida ou o servidor reiniciar. O teste envia uma mensagem curta ao Google.</p><p>Ao ativar, o Google recebe até 8 mensagens, nome do contato, indicadores, leis recentes e dados de negociação. Evite dados pessoais. Pode haver cobrança pela API.</p>')
 const el=$('#ai54'),form=$('#key56'),action=$('#action57')
 form.onsubmit=e=>e.preventDefault()
 if(previous)$('#secret57').value=previous.value
 const login=()=>{action.innerHTML=btn('Entrar na Conta Mandato','login57()','gold wide');action.firstChild.type='button'}
 if(!isSecureContext){form.hidden=true;el.textContent='Abra o jogo por HTTPS para configurar a chave.';return}
 if(!account40()){el.textContent='Entre na conta para testar sua chave.';login();return}
 let result
 try{result=await request40('aiStatus')}catch(e){
  if(!el.isConnected)return
  if(e===401){el.textContent='Sessão expirada. Entre novamente.';login();return}
  el.textContent=e==='access'?'Acesso ao servidor expirado.':'Servidor indisponível ou desatualizado.'
  action.innerHTML='<button type="button" class="wide" onclick="settings54()">Tentar novamente</button><a href="./atualizar.html?gemini">Renovar acesso</a>'
  return
 }
 if(!el.isConnected||!modal.open)return
 el.textContent=result.personal?'Chave pessoal validada.':result.configured?'Chave detectada no servidor.':'Configure sua chave pessoal.'
 if(result.personal)form.innerHTML='<button type="button" onclick="key56(null)" class="wide">Remover chave pessoal</button>'
 else{
  form.querySelector('input').disabled=false
  action.innerHTML='<button class="gold wide">Testar e ativar Gemini</button>'
  form.onsubmit=e=>{e.preventDefault();const input=form.querySelector('input'),key=input.value.trim();key56(key)}
 }
 if(result.configured||enabled54())form.insertAdjacentHTML('afterend',btn(enabled54()?'Desativar neste aparelho':'Ativar neste aparelho','toggle54()','wide'))
}
async function key56(key){
 const el=$('#result56'),user=account40()
 if(!el||!user)return
 const button=modal.querySelector('#key56 button,button[onclick="key56(null)"]')
 button.disabled=true
 el.textContent='Aguarde…'
 try{
  await request40('aiKey',{key})
  if(account40()!==user)return
  localStorage.setItem('mandato.gemini.'+user,key?'on':'off')
  if(el.isConnected){refresh57();settings54()}
 }catch(e){
  button.disabled=false
  el.textContent=({400:'Confira o formato da chave.',401:'Entre novamente na conta.',422:'O Google recusou a chave. Confira as restrições da API.',429:'Limite atingido. Tente mais tarde.'})[e]||'Falha ao consultar o Gemini. Tente novamente.'
 }

}
function toggle54(){
 localStorage.setItem('mandato.gemini.'+account40(),enabled54()?'off':'on')
 modal.close();refresh57()
}
const pending54=new WeakSet()
async function reply54(i,lines){
 const game=s,saveKey=slot,user=account40(),thread=expansion().threads[i],last=thread.at(-1)
 pending54.add(thread)
 chat37(i)
 let reply,reason='serviço indisponível'
 try{reply=(await request40('aiChat',{context:context55(i,thread)})).answer}
 catch(e){reason=({401:'entre novamente',429:'limite atingido',503:'chave ausente ou serviço indisponível',502:'falha do Gemini',access:'acesso expirado'})[e]||reason}
 pending54.delete(thread)
 if(s!==game||slot!==saveKey||thread.at(-1)!==last||muted49(i))return
 const here=modal.open&&$('#history38')?.dataset.contact===String(i)
 if(!enabled54()||account40()!==user)reply=null
 for(const line of reply?[reply]:lines){
  if(here)note37(i,line)
  else incoming38(i,line)
  thread.at(-1).source54=reply?'Gemini':'Local'
  if(!reply)thread.at(-1).reason55=reason
 }
 persist()
 if(here)chat37(i)
 else if(modal.open&&$('#rows38'))phoneRows()
}

function context55(i,thread){
 const data={contato:who37(i),data:date(s.m),aprovacao:approval(),tesouroBi:treasury()}
 if(i>=0){
  const c=strategy46().countries[i]
  Object.assign(data,{papel:'Chefe de governo de '+cn(i)+'. Defenda os interesses do seu país. '+['Priorize cooperação','Proteja a autonomia nacional','Negocie de forma pragmática','Priorize segurança'][c.profile],apoio:s.countries[i][1],tensao:tension(i),alianca:allied(i),embargo:blocked(i),guerra:enemy(i),confianca:clamp(s.countries[i][1]+bond37(i)*4),pactoCientifico:'Exige 60 de confiança e 3 bi',investimentosBi:[2,4,6]})
 }else if(business48(i)){
  const j=firmIndex44(i)
  data.papel='Representante da empresa. Compare incentivos e faça contrapropostas concretas.'
  data.situacao=site44(j).stage
  data.opcoes=[0,1,2].map(n=>{const d=terms44(j,n);return {custoBi:d.cost,vagas:d.jobs,meses:d.months}})
 }else{
  data.papel=['Casa Civil, avalie viabilidade no Congresso','Alto Comando, relate prontidão e limitações','Conselho empresarial, avalie empregos e custos','ABIN, separe fatos de hipóteses','Maya, assessora próxima e franca. Explique consequências e sugira um próximo passo específico quando solicitado.'][-i-1]
  Object.assign(data,{congresso:s.a[4],instituicoes:s.a[6],seguranca:s.security,patrulhas:state49().patrols.length,leis:s.laws.slice(-2).map(l=>[l.title.slice(0,80),l.status,l.body.slice(0,130)]),prioridades:risks49().slice(0,2).map(r=>[r.title.slice(0,100),r.action.slice(0,120)])})
 }
 data.mensagens=thread.slice(-8).map(m=>[m.mine?'Presidência':'Contato',m.t.slice(0,320)])
 while(JSON.stringify(data).length>4900&&data.mensagens.length>1)data.mensagens.shift()
 return JSON.stringify(data)
}
function reason55(i){
 if(private48(i)||special49(i)||group46(i)||creator53(i))return 'canal do jogo'
 if(!account40())return 'entre na conta'
 if(!enabled54())return 'Gemini desligado'
 if(!navigator.onLine)return 'sem internet'
 return ''
}
function local55(i,text,lines){
 const t=normalize(text)
 if(i===-5&&/instituic|democracia/.test(t))return ['As instituições estão em '+s.a[6]+'%. Para recuperar confiança, abra Governo → Gabinete → Instituições e confira as medidas disponíveis. Evite impor leis enquanto o índice estiver baixo.']
 if(i===-5&&/nao entendi/.test(normalize(lines[0]))){
  const r=risks49()[0]
  return ['Ainda não consigo avaliar “'+text.slice(0,72)+'” no modo local. A prioridade do gabinete é esta — '+r.title,r.action]
 }
 return lines
}
