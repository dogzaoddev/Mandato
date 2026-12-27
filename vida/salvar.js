// Partidas: navegador primeiro, sempre. Com login, também no Supabase, separadas por perfil.
const SB={url:'https://vysshgsagnsdruidqnsq.supabase.co',chave:'sb_publishable_87PFryoNJNTUfOeH2RDBrA_PSpq7Gk8'}
const lerJSON=(k,p)=>{try{return JSON.parse(localStorage.getItem(k))??p}catch{return p}}
const porJSON=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}
const base64=async blob=>new Promise((ok,nao)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=nao;r.readAsDataURL(blob)})
const compactar=async t=>base64(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).blob())
const abrirPacote=async b=>new Response(new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text()

const Conta=(()=>{
 let sessao=lerJSON('mandato.conta',null),renovando=null,perfis=[],nuvem=new Map(),estado='',fila=null,ocupada=false,ultimo=0
 // slot -> {perfil, rev, salvo, sujo}: de quem é a partida e o que o servidor já tem.
 let donos=lerJSON('mandato.donos',{})
 const gravarDonos=()=>porJSON('mandato.donos',donos),gravar=()=>porJSON('mandato.conta',sessao)
 const disponivel=!IA.noClaude
 const guardarSessao=(d,usuario)=>{sessao={...sessao,usuario:usuario||sessao?.usuario,id:d.user?.id||sessao?.id,acesso:d.access_token,renovar:d.refresh_token,vence:Date.now()+(d.expires_in-60)*1000};gravar()}
 const pedir=async(caminho,{metodo='GET',corpo,cab={},limite=20000}={})=>{
  let r
  try{r=await fetch(SB.url+caminho,{method:metodo,headers:{apikey:SB.chave,...(corpo?{'Content-Type':'application/json'}:{}),...cab},body:corpo?JSON.stringify(corpo):undefined,signal:AbortSignal.timeout(limite)})}catch{throw {code:'rede'}}
  const t=await r.text();let d=null
  try{d=t?JSON.parse(t):null}catch{}
  if(!r.ok)throw {code:r.status,erro:d?.erro||d?.error_code||d?.message||d?.code||''}
  return d
 }
 async function renovar(){
  if(renovando)return renovando
  const fazer=async()=>{
   // Outra aba pode ter renovado antes desta.
   const agora=lerJSON('mandato.conta',null)
   if(agora&&agora.renovar!==sessao?.renovar){sessao=agora;if(sessao.vence>Date.now())return}
   try{guardarSessao(await pedir('/auth/v1/token?grant_type=refresh_token',{metodo:'POST',corpo:{refresh_token:sessao.renovar}}))}
   catch(e){if(e.code===400||e.code===401||e.code===403){const u=sessao?.usuario;sessao=null;gravar();estado='Entre de novo para continuar salvando na conta';throw {code:'sessao',usuario:u}}throw e}
  }
  renovando=(navigator.locks?navigator.locks.request('mandato.sessao',fazer):fazer()).finally(()=>renovando=null)
  return renovando
 }
 async function api(caminho,op={}){
  if(!sessao)throw {code:'sessao'}
  if(sessao.vence<Date.now())await renovar()
  const ir=()=>pedir(caminho,{...op,cab:{...op.cab,Authorization:'Bearer '+sessao.acesso}})
  try{return await ir()}catch(e){if(e.code!==401)throw e;await renovar();return ir()}
 }
 const resumir=a=>({name:a.name,rotulo:a.rotulo,m:a.m,a:a.a,reg:a.reg,mandato:a.mandato,titulo:a.titulo,dif:a.dif,saved:a.saved,obj:a.obj?{id:a.obj.id,nome:String(a.obj.nome||'').slice(0,60),acabou:a.obj.acabou}:null,expansion:{rules:{form:a.expansion?.rules?.form||0}}})
 const meu=k=>donos[k]?.perfil===sessao?.perfil?.id&&!!sessao?.perfil
 async function enviar(k,forcar=false){
  const texto=localStorage.getItem(k),d=donos[k]
  if(!meu(k)||!texto||ocupada||d.conflito&&!forcar)return
  ocupada=true;ultimo=Date.now()
  try{
   const o=JSON.parse(texto),rev=await api('/rest/v1/rpc/salvar_partida',{metodo:'POST',limite:40000,corpo:{p_perfil:d.perfil,p_chave:k,p_rev:d.rev||0,p_salvo:o.saved||Date.now(),p_resumo:resumir(o),p_pacote:await compactar(texto)}})
   if(rev<0){d.conflito=true;estado='Duas versões da mesma partida';toast('Esta partida avançou em outro aparelho. Veja em Conta.')}
   else{d.rev=rev;d.salvo=o.saved;d.sujo=(lerJSON(k,{}).saved||0)!==o.saved;delete d.conflito;estado='Salva na conta às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});nuvem.set(k,{chave:k,rev,salvo:o.saved,resumo:resumir(o)})}
  }catch(e){estado=e.code==='sessao'?'Entre de novo para salvar na conta':/limite_partidas/.test(e.erro)?'A conta já tem 12 partidas neste perfil':'Sem conexão com a conta. A partida segue salva neste aparelho'}
  gravarDonos();ocupada=false
 }
 async function baixar(k){
  const r=await api('/rest/v1/partidas?select=rev,salvo,pacote&perfil=eq.'+sessao.perfil.id+'&chave=eq.'+encodeURIComponent(k),{limite:40000})
  if(!r?.length)throw {code:'sumiu'}
  const o=partidaValida(JSON.parse(await abrirPacote(r[0].pacote)))
  localStorage.setItem(k,JSON.stringify(o));donos[k]={perfil:sessao.perfil.id,rev:r[0].rev,salvo:r[0].salvo,sujo:false};gravarDonos();return o
 }
 return {disponivel,
  get usuario(){return sessao?.usuario},get perfil(){return sessao?.perfil||null},get perfis(){return perfis},get estado(){return estado},
  dono:k=>donos[k],meu,visivel:k=>!donos[k]||meu(k),
  soltas:()=>Object.keys(localStorage).filter(k=>k.startsWith(prefix)&&!donos[k]),
  adotar(k){if(sessao?.perfil&&!donos[k]){donos[k]={perfil:sessao.perfil.id,rev:0,sujo:true};gravarDonos()}},
  async entrar(usuario,senha){guardarSessao(await pedir('/auth/v1/token?grant_type=password',{metodo:'POST',corpo:{email:usuario+'@jogador.mandato.invalid',password:senha}}),usuario);await this.carregarPerfis();await this.sincronizarChave().catch(()=>{})},
  criar:(usuario,senha)=>pedir('/functions/v1/conta',{metodo:'POST',corpo:{acao:'criar',usuario,senha}}),
  recuperar:(usuario,codigo,senha)=>pedir('/functions/v1/conta',{metodo:'POST',corpo:{acao:'recuperar',usuario,codigo,senha}}),
  // A chave do Gemini acompanha o login. A da conta vale mais, a não ser que uma nova tenha sido posta aqui.
  async guardarChave(){
   if(!sessao||!IA.cfg.chave||IA.noClaude)return false
   const chave=IA.cfg.chave,id=sessao.id
   await api('/rest/v1/chaves_ia?on_conflict=dono',{metodo:'POST',corpo:{chave,modelo:IA.cfg.modelo||null,reservas:IA.reservas(),atualizado:new Date().toISOString()},cab:{Prefer:'resolution=merge-duplicates,return=minimal'}})
   if(IA.cfg.chave===chave&&sessao?.id===id){IA.cfg.dono=id;IA.gravar();IA.mudou()}
   return true
  },
  apagarChave:()=>api('/rest/v1/chaves_ia?dono=eq.'+sessao.id,{metodo:'DELETE'}),
  async sincronizarChave(entrando=true){
   if(!sessao||IA.noClaude)return
   const id=sessao.id
   if(IA.cfg.dono&&IA.cfg.dono!==id)IA.esquecer()
   // Trocada neste aparelho enquanto estava sem internet: a nova sobe.
   if(!entrando&&IA.cfg.chave&&!IA.cfg.dono)return this.guardarChave()
   const r=await api('/rest/v1/chaves_ia?select=chave,modelo,reservas')
   if(sessao?.id!==id)return
   if(r?.[0]){IA.receber(r[0].chave,r[0].modelo,id);if(Object.keys(r[0].reservas||{}).length)IA.receberReservas(r[0].reservas);else if(Object.keys(IA.reservas()).length)await this.guardarChave()}
   else if(IA.cfg.dono===id)IA.esquecer()
   else await this.guardarChave()
  },
  async carregarPerfis(){perfis=await api('/rest/v1/perfis?select=id,nome,cor&order=criado')||[];if(sessao.perfil){sessao.perfil=perfis.find(p=>p.id===sessao.perfil.id)||null;gravar()}return perfis},
  async criarPerfil(nome,cor){const r=await api('/rest/v1/perfis',{metodo:'POST',corpo:{nome,cor},cab:{Prefer:'return=representation'}});perfis.push(r[0]);return r[0]},
  async apagarPerfil(id){
   await api('/rest/v1/perfis?id=eq.'+id,{metodo:'DELETE'})
   for(const [k,d] of Object.entries(donos))if(d.perfil===id){localStorage.removeItem(k);delete donos[k]}
   gravarDonos();if(sessao.perfil?.id===id){sessao.perfil=null;gravar()}await this.carregarPerfis()
  },
  escolher(p){sessao.perfil=p;nuvem.clear();gravar()},
  async lista(){
   const r=await api('/rest/v1/partidas?select=chave,rev,salvo,resumo&perfil=eq.'+sessao.perfil.id)||[]
   nuvem=new Map(r.map(x=>[x.chave,x]));return nuvem
  },
  remotas:()=>nuvem,
  marcar(k){
   const d=donos[k];if(!meu(k))return
   if(!d.sujo){d.sujo=true;gravarDonos()}
   if(!fila)fila=setTimeout(()=>{fila=null;enviar(k)},Math.max(2500,25000-(Date.now()-ultimo)))
  },
  enviar,baixar,
  // Antes de abrir: usa a versão mais nova e nunca apaga a outra sem perguntar.
  async conferir(k){
   const d=donos[k],r=nuvem.get(k)
   if(!r)return 'ok'
   if(!localStorage.getItem(k)){await baixar(k);return 'ok'}
   if(!meu(k)||r.rev<=(d.rev||0))return 'ok'
   if(d.sujo){d.conflito=true;gravarDonos();return 'conflito'}
   await baixar(k);return 'ok'
  },
  async usarDaqui(k){const r=(await this.lista()).get(k);donos[k].rev=r?.rev||0;delete donos[k].conflito;gravarDonos();await enviar(k,true)},
  usarDaConta:k=>baixar(k),
  async apagar(k){
   const era=meu(k)||nuvem.has(k)
   if(era)await api('/rest/v1/partidas?perfil=eq.'+sessao.perfil.id+'&chave=eq.'+encodeURIComponent(k),{metodo:'DELETE'})
   nuvem.delete(k);delete donos[k];gravarDonos()
  },
  async sair(){
   for(const k of Object.keys(donos))if(meu(k)&&donos[k].sujo)await enviar(k)
   try{await api('/auth/v1/logout?scope=local',{metodo:'POST'})}catch{}
   if(IA.cfg.dono)IA.esquecer()
   sessao=null;perfis=[];nuvem.clear();estado='';gravar()
  },
  async excluir(){
   await this.carregarPerfis()
   await api('/functions/v1/conta',{metodo:'POST',corpo:{acao:'excluir'}})
   for(const [k,d] of Object.entries(donos))if(perfis.some(p=>p.id===d.perfil))delete donos[k]
   gravarDonos();delete IA.cfg.dono;IA.gravar();sessao=null;perfis=[];nuvem.clear();gravar()
  },
  pendente:()=>Object.keys(donos).filter(k=>meu(k)&&donos[k].sujo)}
})()
let avisoEspaco=false
function guardar(k,obj){
 try{localStorage.setItem(k,JSON.stringify(obj));avisoEspaco=false}
 catch{if(!avisoEspaco){avisoEspaco=true;toast('Sem espaço para salvar. Baixe uma cópia em Configurações.')}}
 Conta.marcar(k)
}
// Um arquivo pode vir de qualquer lugar: confere o formato e tira marcação dos textos.
function partidaValida(o){
 if(!o||typeof o.name!=='string'||!Number.isInteger(o.m)||!Array.isArray(o.laws)||!Array.isArray(o.a)||o.a.length!==7||!Array.isArray(o.budget)||!Array.isArray(o.countries))throw Error('formato')
 const lavar=v=>typeof v==='string'?v.replace(/[<>]/g,''):Array.isArray(v)?v.map(lavar):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>k!=='__proto__').map(([k,x])=>[k.replace(/[<>"']/g,''),lavar(x)])):v
 return lavar(o)
}
const CORES62=['#e8b04b','#5fc9a4','#7eb2f0','#e78a7c','#b99bea','#e59ac3','#8fd07a','#f08a4b','#4bc7d8','#c9c06a','#a8b3bd','#d86a9a']
const bola62=(nome,cor)=>'<i class="bola62" style="background:'+CORES62[cor%12]+'">'+escapeText((nome||'?')[0].toUpperCase())+'</i>'
function barraConta(){
 if(!Conta.disponivel)return ''
 if(!Conta.usuario)return btn('Entrar ou criar conta','telaEntrar()','wide conta62')
 const p=Conta.perfil
 return '<button class="wide conta62" onclick="'+(p?'telaConta()':'telaPerfis()')+'">'+bola62(p?.nome||Conta.usuario,p?.cor||0)+'<span><strong>'+escapeText(p?.nome||'Escolha um perfil')+'</strong><small>@'+escapeText(Conta.usuario)+'</small></span></button>'
}
const errosConta={usuario:'Use de 3 a 24 letras sem acento, números, ponto, hífen ou sublinhado.',senha:'A senha precisa ter de 8 a 72 caracteres.',existe:'Esse usuário já existe. Tente entrar ou escolha outro nome.',limite:'Muitas tentativas. Espere um pouco.',codigo:'Usuário ou código não conferem.',rede:'Sem conexão. Verifique a internet.'}
function telaEntrar(modo='entrar',msg=''){
 const criar=modo==='criar',rec=modo==='recuperar'
 show(criar?'Criar conta':rec?'Recuperar conta':'Entrar','<form id="entrar62"><label for="usuario62">Usuário</label><input id="usuario62" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" required>'+(rec?'<label for="codigo62">Código de recuperação</label><input id="codigo62" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" required>':'')+'<label for="senha62">'+(rec?'Nova senha':'Senha')+'</label><input id="senha62" type="password" autocomplete="'+(criar||rec?'new-password':'current-password')+'" minlength="8" maxlength="72" required>'+(criar?'<small>Pelo menos 8 caracteres. Não pedimos e-mail.</small>':'')+'<p id="erro62" role="status">'+escapeText(msg)+'</p><button class="gold wide">'+(criar?'Criar conta':rec?'Trocar a senha':'Entrar')+'</button></form>'+(criar?btn('Já tenho conta','telaEntrar()','link wide'):btn('Criar uma conta nova','telaEntrar(\'criar\')','wide')+(rec?btn('Voltar','telaEntrar()','link wide'):btn('Esqueci a senha','telaEntrar(\'recuperar\')','link wide')))+'<p>Com a conta, as partidas ficam salvas na internet e abrem em qualquer aparelho. Dá para ter até 6 perfis no mesmo login.</p>')
 $('#entrar62').onsubmit=async e=>{
  e.preventDefault()
  const u=$('#usuario62').value.trim().toLowerCase(),senha=$('#senha62').value,erro=$('#erro62'),b=e.target.querySelector('button')
  if(!/^[a-z0-9_.-]{3,24}$/.test(u))return erro.textContent=errosConta.usuario
  if(senha.length<8)return erro.textContent=errosConta.senha
  b.disabled=true;erro.textContent=criar?'Criando a conta…':'Entrando…'
  try{
   let codigo
   if(criar)codigo=(await Conta.criar(u,senha)).codigo
   if(rec)codigo=(await Conta.recuperar(u,$('#codigo62').value,senha)).codigo
   try{await Conta.entrar(u,senha)}catch(x){if(!codigo)throw x}
   if(codigo)return telaCodigo(codigo)
   telaPerfis()
  }catch(x){if(erro.isConnected)erro.textContent=errosConta[x.erro]||errosConta[x.code]||(x.code===400||x.code===401?'Usuário ou senha incorretos.':x.code===429?errosConta.limite:'O servidor de contas não respondeu. Tente de novo em instantes.')}
  finally{b.disabled=false}
 }
}
function telaCodigo(c){
 show('Guarde este código','<p>Se você esquecer a senha, <b>só este código</b> recupera a conta. Ele aparece uma única vez.</p><p class="codigo62">'+escapeText(c)+'</p><button class="wide" id="copiar62">Copiar código</button>'+btn('Já guardei','Conta.usuario?telaPerfis():telaEntrar()','gold wide'))
 $('#copiar62').onclick=async()=>{try{await navigator.clipboard.writeText(c);toast('Código copiado.')}catch{toast('Anote o código à mão.')}}
}
async function telaPerfis(){
 show('Quem vai jogar?','<div class="espera61"><i></i><p>Buscando perfis…</p></div>')
 const marca=modal.querySelector('.espera61')
 try{await Conta.carregarPerfis()}catch(e){if(marca.isConnected)e.code==='sessao'?telaEntrar('entrar','A sessão terminou. Entre de novo.'):marca.outerHTML='<p>Não consegui buscar os perfis.</p>'+btn('Tentar de novo','telaPerfis()','gold wide');return}
 if(!marca.isConnected||!modal.open)return
 show('Quem vai jogar?','<div class="perfis62">'+Conta.perfis.map((p,n)=>'<button onclick="usarPerfil('+n+')">'+bola62(p.nome,p.cor)+'<strong>'+escapeText(p.nome)+'</strong></button>').join('')+'</div>'+(Conta.perfis.length<6?'<form id="perfil62"><label for="nomePerfil62">'+(Conta.perfis.length?'Novo perfil':'Crie o primeiro perfil')+'</label><input id="nomePerfil62" maxlength="24" placeholder="Nome do perfil" required><button class="gold wide">Criar perfil</button></form>':'<p>Você já tem 6 perfis.</p>')+btn('Sair da conta','sairConta()','link wide'))
 const f=$('#perfil62')
 if(f)f.onsubmit=async e=>{
  e.preventDefault()
  const nome=$('#nomePerfil62').value.replace(/[<>]/g,'').trim(),b=f.querySelector('button')
  if(!nome)return
  b.disabled=true
  try{await Conta.criarPerfil(nome,Conta.perfis.length*5%12);usarPerfil(Conta.perfis.length-1)}catch{b.disabled=false;toast('Não consegui criar o perfil.')}
 }
}
function usarPerfil(n){
 const p=Conta.perfis[n],jogando=!document.body.classList.contains('opening')
 if(jogando){persist();if(!Conta.dono(slot)||Conta.dono(slot).perfil!==p.id){if(Conta.dono(slot)){Conta.escolher(p);modal.close();return home()}}}
 Conta.escolher(p)
 const soltas=Conta.soltas()
 if(soltas.length)return show('Partidas deste aparelho','<p>Encontrei '+soltas.length+(soltas.length>1?' partidas que ainda não estão':' partida que ainda não está')+' em nenhuma conta. Quer guardar no perfil <b>'+escapeText(p.nome)+'</b>?</p>'+btn('Guardar no perfil','levarSoltas()','gold wide')+btn('Agora não','modal.close();atualizarPartidas()','wide'))
 modal.close();atualizarPartidas()
}
async function levarSoltas(){
 const ks=Conta.soltas();ks.forEach(k=>Conta.adotar(k))
 modal.close();atualizarPartidas();toast('Guardando na conta…')
 for(const k of ks)await Conta.enviar(k)
 toast(Conta.estado);if(document.body.classList.contains('opening'))home()
}
function telaConta(){
 const p=Conta.perfil,k=slot&&!document.body.classList.contains('opening')?slot:null,d=k&&Conta.dono(k)
 if(!Conta.usuario)return telaEntrar()
 if(!p)return telaPerfis()
 show('Conta','<div class="conta62 linha62">'+bola62(p.nome,p.cor)+'<span><strong>'+escapeText(p.nome)+'</strong><small>@'+escapeText(Conta.usuario)+'</small></span></div>'+(Conta.estado?'<p role="status">'+escapeText(Conta.estado)+'</p>':'')+
 (d?.conflito?conflitoHTML(k):k&&!d?btn('Guardar esta partida na conta','Conta.adotar(slot);Conta.enviar(slot).then(telaConta)','gold wide'):k?btn('Salvar na conta agora','persist();Conta.enviar(slot).then(telaConta)','gold wide'):'')+
 btn('Trocar de perfil','telaPerfis()','wide')+btn('Sair da conta','sairConta()','wide')+'<h3>Apagar</h3>'+btn('Apagar este perfil','confirmarApagar(\'perfil\')','danger')+btn('Excluir a conta','confirmarApagar(\'conta\')','danger'))
}
const conflitoHTML=k=>'<article><b>Duas versões desta partida</b><p>Ela avançou em outro aparelho e também aqui. A que você não escolher deixa de existir na conta.</p>'+btn('Ficar com a deste aparelho','resolverConflito(\''+k+'\',true)','wide')+btn('Ficar com a da conta','resolverConflito(\''+k+'\',false)','wide')+btn('Ficar com as duas','duplicarConflito(\''+k+'\')','gold wide')+'</article>'
async function resolverConflito(k,daqui){
 try{if(daqui){await Conta.usarDaqui(k);toast(Conta.estado);telaConta()}else{await Conta.usarDaConta(k);modal.close();exit52(false);loadSlot(k)}}catch{toast('Não consegui falar com a conta.')}
}
async function duplicarConflito(k){
 const a=lerJSON(k,null)
 if(!a||!gravarCopia(a,(a.rotulo||a.name)+' (daqui)'))return
 resolverConflito(k,false)
}
function confirmarApagar(q){
 const perfil=q==='perfil'
 show(perfil?'Apagar o perfil?':'Excluir a conta?','<p>'+(perfil?'Todas as partidas de <b>'+escapeText(Conta.perfil.nome)+'</b>, na conta e neste aparelho, serão apagadas.':'Todos os perfis e partidas salvos na conta serão apagados. As cópias deste aparelho ficam.')+' Não dá para desfazer.</p><label for="certeza62">Para confirmar, escreva '+escapeText(perfil?Conta.perfil.nome:Conta.usuario)+'</label><input id="certeza62" autocomplete="off" autocapitalize="none">'+actions(btn('Cancelar','telaConta()'),'<button class="danger" id="apagar62">Apagar</button>'))
 $('#apagar62').onclick=async()=>{
  if($('#certeza62').value.trim()!==(perfil?Conta.perfil.nome:Conta.usuario))return toast('O nome não confere.')
  try{perfil?await Conta.apagarPerfil(Conta.perfil.id):await Conta.excluir();modal.close();home();toast(perfil?'Perfil apagado.':'Conta excluída.')}catch{toast('Não consegui apagar agora.')}
 }
}
async function sairConta(){
 if(!document.body.classList.contains('opening'))persist()
 toast('Salvando e saindo…');await Conta.sair();modal.open&&modal.close();home()
}
// Atualiza a lista da tela inicial com o que está na conta.
async function mostrarNuvem(){
 if(!Conta.perfil)return
 try{await Conta.lista()}catch(e){if(e.code==='sessao'&&document.body.classList.contains('opening'))telaEntrar('entrar','A sessão terminou. Entre de novo.');return}
 const el=$('#lista62');if(el)el.innerHTML=cartoes()||'<p>Este perfil ainda não tem partidas.</p>'
}
async function apagarNuvem(k){try{await Conta.apagar(k)}catch{toast('Apaguei aqui, mas a conta não respondeu.')}}
function telaSalvar(){
 if(!document.body.classList.contains('opening'))persist()
 show('Cópia de segurança','<p>A partida é salva neste navegador a cada decisão.'+(Conta.perfil?' Também vai para a tua conta em segundos.':Conta.disponivel?' Com uma conta, ela também fica salva na internet.':'')+'</p>'+(Conta.disponivel?btn(Conta.usuario?'Conta e perfil':'Entrar ou criar conta','telaConta()','gold wide'):'')+btn('Baixar esta partida em arquivo','baixarPartida()','wide')+btn('Restaurar de um arquivo','restaurarArquivo()','wide'))
}
async function baixarPartida(){
 const nome='mandato-'+normalize(s.name).replace(/[^a-z0-9]+/g,'-')+'-'+s.m+'.json',data=new Blob([JSON.stringify(s)],{type:'application/json'})
 try{
  if(IA.noClaude){const d=await window.claude.use('downloads');if(!d)return toast('Este link não permite baixar arquivos aqui.');await d.save({filename:nome,data})}
  else{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
  toast('Cópia pronta.')
 }catch{toast('O arquivo não foi salvo.')}
}
function restaurarArquivo(){
 const i=document.createElement('input');i.type='file';i.accept='.json,application/json'
 i.onchange=async()=>{
  try{const o=partidaValida(JSON.parse(await i.files[0].text())),k=prefix+Date.now();localStorage.setItem(k,JSON.stringify(o));Conta.adotar(k);modal.open&&modal.close();exit52(false);loadSlot(k);toast('Partida restaurada.')}
  catch{toast('Esse arquivo não é uma partida do Mandato.')}
 }
 i.click()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&slot&&!document.body.classList.contains('opening'))Conta.enviar(slot)})
addEventListener('online',()=>{for(const k of Conta.pendente())Conta.marcar(k)})
