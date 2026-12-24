// Ponte com a inteligência artificial. O resto do jogo só conhece IA.json(), IA.viva() e IA.rotulo().
// No link do Claude usa a IA da conta de quem joga. Hospedado fora dele, usa a chave do Gemini.
const IA=(()=>{
 const CFG='mandato.ia',cfg=(()=>{try{return JSON.parse(localStorage.getItem(CFG))||{}}catch{return {}}})()
 const noClaude=typeof window.claude?.use==='function'
 const PADRAO='gemini-3.5-flash-lite'
 let sample=null,estado=noClaude?'conectando':cfg.chave?'pronta':'sem-chave',pausaAte=0,falhas=0,hoje=0
 const gravar=()=>{try{localStorage.setItem(CFG,JSON.stringify(cfg))}catch{}}
 const mudou=()=>document.dispatchEvent(new CustomEvent('ia'))
 if(noClaude)window.claude.use('sample').then(x=>{sample=x;estado=x?'pronta':'ausente';mudou()}).catch(()=>{estado='ausente';mudou()})
 const pausada=()=>Date.now()<pausaAte
 const viva=()=>!cfg.desligada&&estado==='pronta'&&!pausada()
 const rotulo=()=>cfg.desligada?'Desligada':estado==='pronta'?(pausada()?'Pausada por instantes':noClaude?'Ativa · Claude':'Ativa · Gemini'):({conectando:'Conectando…','sem-chave':'Falta a chave do Gemini',ausente:'Indisponível nesta tela',negada:noClaude?'Sem permissão':'Chave recusada pelo Google'})[estado]
 // Aceita JSON puro ou cercado de texto.
 function extrair(t){
  const a=t.indexOf('{'),b=t.lastIndexOf('}')
  if(a<0||b<=a)throw {code:'formato'}
  try{return JSON.parse(t.slice(a,b+1))}catch{throw {code:'formato'}}
 }
 async function claude(pedido,signal){
  const r=await sample(pedido,{signal,cache:false,modelTier:'default'})
  if(r.truncated)throw {code:'formato'}
  return r.text
 }
 async function gemini(pedido,signal,chave=cfg.chave,aoVivo,saida=8192){
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(cfg.modelo||PADRAO)+(aoVivo?':streamGenerateContent?alt=sse':':generateContent'),{
   method:'POST',signal,referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json','x-goog-api-key':chave},
   body:JSON.stringify({contents:[{role:'user',parts:[{text:pedido}]}],generationConfig:{responseMimeType:'application/json',maxOutputTokens:saida,temperature:1}})})
  if(!r.ok){
   const t=await r.text().catch(()=>'')
   // Um pedido torto também devolve 400: só culpa a chave quando o Google diz que é ela.
   const chaveRuim=[401,403].includes(r.status)||r.status===400&&/api[ _]?key/i.test(t)
   throw {code:r.status===429?'rate_limited':chaveRuim?'not_granted':r.status===404?'modelo':'servico',espera:+(t.match(/"retryDelay"\s*:\s*"(\d+)/)?.[1]||0),passa:r.status>=500}
  }
  const partes=d=>(d?.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('')
  if(!aoVivo||!r.body)return partes(await r.json())
  const leitor=r.body.getReader(),dec=new TextDecoder();let resto='',texto='',bruto=''
  const linha=l=>{if(!l.startsWith('data:'))return;try{texto+=partes(JSON.parse(l.slice(5)))}catch{}}
  for(;;){
   const {done,value}=await leitor.read()
   const t=done?dec.decode():dec.decode(value,{stream:true});bruto+=t;resto+=t
   const ls=resto.split(/\r?\n/);resto=done?'':ls.pop();ls.forEach(linha)
   if(texto)try{aoVivo(texto)}catch{}
   if(done)break
  }
  // Alguns intermediários devolvem a resposta inteira de uma vez.
  if(!texto)try{texto=partes([].concat(JSON.parse(bruto))[0])}catch{}
  return texto
 }
 // Falha passageira do Google ou da rede: tenta de novo uma vez antes de desistir.
 async function insistir(pedido,signal,aoVivo,saida){
  try{return await gemini(pedido,signal,cfg.chave,aoVivo,saida)}
  catch(e){
   if(signal.aborted||e?.code&&!e.passa)throw e
   await new Promise(r=>setTimeout(r,1500))
   if(signal.aborted)throw e
   return gemini(pedido,signal,cfg.chave,aoVivo,saida)
  }
 }
 // Com chave salva, a IA nunca fica desligada por engano: ela volta a tentar sozinha.
 let volta=null
 function reanimar(){
  if(noClaude||!cfg.chave||estado!=='negada')return
  estado='pronta';falhas=0;mudou()
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)reanimar()})
 addEventListener('online',()=>{if(falhas||pausada()){pausaAte=0;falhas=0}reanimar();mudou()})
 async function json(pedido,limite=30000,aoVivo,saida,traducao){
  if(!viva())throw {code:'desligada'}
  pedido=tratar(pedido)+tratoIA()+(s?.vida?tratoFora()+tratoPotencia()+tratoPosse():'')+LINGUA83
  const c=new AbortController()
  let relogio
  const tempo=new Promise((_,nao)=>relogio=setTimeout(()=>{nao({code:'demora'});c.abort()},limite))
  try{
   const texto=await Promise.race([noClaude?claude(pedido,c.signal):insistir(pedido,c.signal,aoVivo&&(t=>{if(!c.signal.aborted&&!(t.match(/"(?:[^"\\]|\\.)*"?/g)||[]).some(estrangeiro83))aoVivo(t)}),saida),tempo])
   const r=extrair(texto)
   falhas=0;hoje++
   if(!traducao){const l=textos83(r);if(l.length)await traduzir83(l).catch(()=>{})}
   return r
  }catch(e){
   const code=e?.code||'servico'
   if(code==='not_granted'){estado='negada';if(!noClaude){clearTimeout(volta);volta=setTimeout(reanimar,180000)}}
   else if(code==='rate_limited'){const m=Math.min(15,2**falhas++)*60000;pausaAte=Date.now()+(e.espera?Math.min(m,(e.espera+2)*1000):m)}
   // Uma resposta torta ou lenta isolada não derruba a IA. Três seguidas pedem uma pausa.
   else if(++falhas>=3){pausaAte=Date.now()+60000;falhas=0}
   mudou()
   if(pausada())setTimeout(mudou,pausaAte-Date.now()+50)
   throw {code}
  }finally{clearTimeout(relogio)}
 }
 return {noClaude,cfg,json,viva,rotulo,gravar,mudou,PADRAO,
  usos:()=>hoje,
  estado:()=>estado,
  ligar(sim){cfg.desligada=!sim;pausaAte=0;falhas=0;if(estado==='negada')estado='pronta';gravar();mudou()},
  async conectarGemini(chave,modelo){
   const antes=cfg.modelo
   cfg.modelo=modelo||undefined
   try{await gemini('Responda apenas {"ok":true}',AbortSignal.timeout(20000),chave)}catch(e){cfg.modelo=antes;throw e?.code?e:{code:'servico'}}
   cfg.chave=chave;estado='pronta';cfg.desligada=false;pausaAte=0;falhas=0;delete cfg.dono;gravar();mudou()
  },
  // Chave que veio da conta. Já foi testada quando entrou lá.
  receber(chave,modelo,dono){
   if(cfg.chave!==chave){pausaAte=0;falhas=0;estado='pronta'}
   cfg.chave=chave;cfg.modelo=modelo||undefined;cfg.dono=dono;gravar();mudou()
  },
  esquecer(){delete cfg.chave;delete cfg.dono;estado='sem-chave';gravar();mudou()}}
})()
// Texto criado pela IA nunca vira marcação da página.
const limpo=(t,n=280)=>String(t??'').replace(/[<>`]/g,'').replace(/"/g,'”').replace(/&/g,'e').replace(/\s+/g,' ').trim().slice(0,n)
const entre=(n,a,b)=>Math.max(a,Math.min(b,Number.isFinite(+n)?Math.round(+n):0))
const seloIA=()=>'<button class="selo60 '+(IA.viva()?'on60':'')+'" onclick="telaIA()"><i></i>IA '+escapeText(IA.rotulo())+'</button>'
document.addEventListener('ia',()=>document.querySelectorAll('.selo60').forEach(el=>el.outerHTML=seloIA()))

function telaIA(aviso=''){
 const on=!IA.cfg.desligada,e=IA.estado()
 show('Inteligência artificial','<p class="estado60"><b>'+escapeText(IA.rotulo())+'</b></p>'+(aviso?'<p role="status">'+escapeText(aviso)+'</p>':'')+
 '<p>A IA lê o que acontece no teu governo e decide como o povo, a imprensa, os ministros e os outros países reagem. Ela escreve as conversas e o Pulso, e as reações mudam apoio e tensão na partida.</p>'+
 (IA.noClaude?'<p>Neste link, ela usa os limites da tua conta do Claude. Na primeira vez, aparece um pedido de permissão. Se o limite acabar, a partida continua no modo reserva, com falas simples do próprio jogo.</p>'+(e==='negada'?btn('Pedir permissão de novo','IA.ligar(true);telaIA()','gold wide'):'')
 :cartaoChave()+'<form id="gem60"><label for="chave60">Chave do Gemini</label><input id="chave60" type="password" autocomplete="off" spellcheck="false" autocapitalize="none" placeholder="'+(IA.cfg.chave?'Chave salva. Cole outra para trocar':'Cole a chave do Google AI Studio')+'"><label for="modelo60">Modelo</label><input id="modelo60" value="'+escapeText(IA.cfg.modelo||IA.PADRAO).replaceAll('"','')+'" autocapitalize="none" spellcheck="false"><button class="gold wide">Testar e ligar</button></form>'+(IA.cfg.chave?btn('Remover a chave','removerChave()','danger')+'</details>':'')+'<p><small>Cotas e cobrança seguem a tua conta do Google. Se a cota acabar, a partida continua no modo reserva e a IA volta sozinha.</small></p>')+
 btn(on?'Desligar a IA':'Ligar a IA','IA.ligar('+!on+');telaIA()','wide')+
 '<h3>Mensagens no WhatsApp</h3><p>Quanto os contatos puxam assunto sozinhos. Quem ficou sem resposta não insiste.</p>'+actions(...RITMO67.map(([n],k)=>btn(((IA.cfg.zap??0)===k?'✓ ':'')+n,'IA.cfg.zap='+k+';IA.gravar();telaIA()')))+
 '<h3>Ritmo do mundo</h3><p>Sem nenhuma decisão tua, de quanto em quanto tempo a IA movimenta o mundo.</p>'+actions(...[['Calmo',300],['Normal',150],['Agitado',80]].map(([n,t])=>btn(((IA.cfg.ritmo||150)===t?'✓ ':'')+n,'IA.cfg.ritmo='+t+';IA.gravar();telaIA()')))+
 '<h3>Surpresas com relógio</h3><p>Acontecimentos que pedem resposta em dois minutos, do país e da tua vida.</p>'+actions(...RITMO96.map(([n],k)=>btn(((IA.cfg.surp??2)===k?'✓ ':'')+n,'IA.cfg.surp='+k+';IA.gravar();if(s?.vida?.surp)s.vida.surp.prox=Date.now()+60000;telaIA()')))+
 '<small>'+IA.usos()+' respostas da IA desde que o jogo foi aberto.</small>')
 const f=$('#gem60')
 if(f)f.onsubmit=async ev=>{
  ev.preventDefault()
  const chave=$('#chave60').value.trim()||IA.cfg.chave,b=f.querySelector('button')
  if(!chave)return $('#chave60').focus()
  b.disabled=true;b.textContent='Testando…'
  try{await IA.conectarGemini(chave,$('#modelo60').value.trim());const naConta=await Conta.guardarChave().catch(()=>false);if(f.isConnected)telaIA(naConta?'Gemini conectado e chave guardada na tua conta.':'Gemini conectado. O mundo já está vivo.')}
  catch(e){if(f.isConnected)telaIA(({not_granted:'O Google recusou a chave. Confira se ela está ativa e sem restrições de site.',rate_limited:'A cota da chave acabou por agora.',modelo:'Esse modelo não existe ou não está liberado para a tua chave.'})[e.code]||'Não consegui falar com o Google. Tente de novo.')}
 }
}

// Lê o que já chegou de uma resposta em JSON ainda pela metade.
const solto64=x=>{x=x.replace(/\\(u[0-9a-fA-F]{0,3})?$/,'');try{return JSON.parse('"'+x+'"')}catch{return ''}}
const campoAoVivo=(t,campo)=>{const m=t.match(new RegExp('"'+campo+'"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*\\\\?)'));return m?limpo(solto64(m[1]),900):''}
function falasAoVivo(t){
 const falas=[];let voz=''
 for(const [,k,v] of t.matchAll(/"(voz|texto)"\s*:\s*"((?:[^"\\]|\\.)*\\?)/g)){const x=limpo(solto64(v),480);if(k==='voz')voz=x;else{if(x)falas.push({voz,t:x});voz=''}}
 return falas.slice(0,4)
}

// Com chave salva, o formulário fica recolhido: não há nada para preencher.
function cartaoChave(){
 if(!IA.cfg.chave)return ''
 const na=!!IA.cfg.dono
 return '<div class="chave66"><b>✓ Chave salva '+(na?'na tua conta':'neste aparelho')+'</b><p>'+(na?'Entrou na conta, a IA liga sozinha. Não precisa colar de novo em nenhum aparelho.':Conta.usuario?'Ainda não consegui guardar na conta. Tento de novo sozinho.':'Entre na tua conta para ela funcionar em qualquer aparelho.')+'</p>'+(na?'':Conta.usuario?btn('Guardar na conta agora','enviarChave()','wide'):btn('Entrar ou criar conta','telaEntrar()','wide'))+'</div><details class="trocar66"><summary>Trocar chave ou modelo</summary>'
}
async function enviarChave(){const ok=await Conta.guardarChave().catch(()=>false);telaIA(ok?'Chave guardada na tua conta.':'A conta não respondeu. Tente daqui a pouco.')}
async function removerChave(){
 if(IA.cfg.dono)try{await Conta.apagarChave()}catch{return telaIA('A conta não respondeu, então a chave não foi removida.')}
 IA.esquecer();telaIA()
}
