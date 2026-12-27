// Ponte com a inteligência artificial. O resto do jogo só conhece IA.json(), IA.viva() e IA.rotulo().
// No link do Claude usa a IA da conta de quem joga. Hospedado fora dele, usa a chave do Gemini.
const IA=(()=>{
 const CFG='mandato.ia',cfg=(()=>{try{return JSON.parse(localStorage.getItem(CFG))||{}}catch{return {}}})()
 const noClaude=typeof window.claude?.use==='function'
 const PADRAO='gemini-3.5-flash-lite'
 let sample=null,estado=noClaude?'conectando':cfg.chave||Object.keys(cfg.reservas||{}).length?'pronta':'sem-chave',ultima='',pausaAte=0,falhas=0,hoje=0
 const gravar=()=>{try{localStorage.setItem(CFG,JSON.stringify(cfg))}catch{}}
 const mudou=()=>document.dispatchEvent(new CustomEvent('ia'))
 if(noClaude)window.claude.use('sample').then(x=>{sample=x;estado=x?'pronta':'ausente';mudou()}).catch(()=>{estado='ausente';mudou()})
 const pausada=()=>Date.now()<pausaAte
 const viva=()=>!cfg.desligada&&estado==='pronta'&&!pausada()
 const rotulo=()=>cfg.desligada?'Desligada':estado==='pronta'?(pausada()?'Pausada por instantes':noClaude?'Ativa · Claude':'Ativa · '+(ultima||(cfg.chave?'Gemini':'reserva'))):({conectando:'Conectando…','sem-chave':'Falta a chave do Gemini',ausente:'Indisponível nesta tela',negada:noClaude?'Sem permissão':'Chave recusada pelo Google'})[estado]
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
 // Três papéis, uma chave só. Cada modelo tem a própria cota, e quem cansa passa a vez para o próximo.
 const PAPEIS={conversa:['gemma-4-31b-it','gemma-4-26b-a4b-it','@','gemini-3.1-flash-lite'],mundo:['@','gemini-3.1-flash-lite','gemma-4-31b-it','gemma-4-26b-a4b-it'],roteiro:['gemini-3.8-flash','gemini-3.6-flash','gemini-3.1-flash-lite','@','gemma-4-31b-it'],lei:['@','gemini-3.6-flash','gemini-3.8-flash','gemini-3.1-flash-lite','gemma-4-31b-it']}
 // Quanto esperar pela primeira palavra e quanto silêncio aceitar no meio antes de passar a vez.
 const PRESSA={conversa:12000,lei:15000},SILENCIO=15000
 const reservas=()=>cfg.reservas||{}
 // Primeiro os modelos do Gemini. No fim da fila ficam as reservas, de outras empresas, com cota própria.
 const fila=papel=>[...new Set([...(cfg.chave?(PAPEIS[papel]||PAPEIS.mundo).map(m=>m==='@'?cfg.modelo||PADRAO:m):[]),...Object.entries(reservas()).flatMap(([p,r])=>(r.modelos||[]).map(m=>p+':'+m))])]
 const empresa=m=>FORA132[m.split(':')[0]]&&m.includes(':')?m.split(':')[0]:'gemini'
 const nomeDe=m=>FORA132[empresa(m)]?.nome||'Gemini'
 const descanso={},mortos=new Set(),simples=new Set(),usados={}
 const disponivel=m=>!mortos.has(m)&&Date.now()>=(descanso[m]||0)
 async function gemini(corpo,signal,chave=cfg.chave,aoVivo,saida=8192,modelo=cfg.modelo||PADRAO){
  const leve=simples.has(modelo),ajuste={maxOutputTokens:saida,temperature:1}
  if(corpo.json&&!leve)ajuste.responseMimeType='application/json'
  if(/^gemma-4/.test(modelo)&&!leve)ajuste.thinkingConfig={thinkingLevel:'minimal'}
  else if(/^gemini-3\.[68]-flash$/.test(modelo)&&!leve)ajuste.thinkingConfig={thinkingLevel:'low'}
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(modelo)+(aoVivo?':streamGenerateContent?alt=sse':':generateContent'),{
   method:'POST',signal,referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json','x-goog-api-key':chave},
   body:JSON.stringify({...(corpo.sistema?{systemInstruction:{parts:[{text:corpo.sistema}]}}:{}),contents:corpo.turnos.map(t=>({role:t.eu?'user':'model',parts:[{text:t.t}]})),generationConfig:ajuste})})
  if(!r.ok){
   const t=await r.text().catch(()=>'')
   // Um pedido torto também devolve 400: só culpa a chave quando o Google diz que é ela.
   const chaveRuim=[401,403].includes(r.status)||r.status===400&&/api[ _]?key/i.test(t)
   // Modelo que não aceita algum ajuste: repete o pedido sem enfeite.
   if(r.status===400&&!chaveRuim&&!leve&&(ajuste.responseMimeType||ajuste.thinkingConfig)){simples.add(modelo);return gemini(corpo,signal,chave,aoVivo,saida,modelo)}
   throw {code:r.status===429?'rate_limited':chaveRuim?'not_granted':r.status===404?'modelo':'servico',espera:+(t.match(/"retryDelay"\s*:\s*"(\d+)/)?.[1]||0),dia:/per ?day/i.test(t),passa:r.status>=500}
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
 // Groq e OpenRouter falam a mesma língua: a da OpenAI.
 async function outra(p,corpo,signal,chave,aoVivo,saida,modelo){
  const F=FORA132[p],id=p+':'+modelo,leve=simples.has(id),b={model:modelo,temperature:.9,messages:[...(corpo.sistema?[{role:'system',content:corpo.sistema}]:[]),...corpo.turnos.map(t=>({role:t.eu?'user':'assistant',content:t.t}))],...(aoVivo?{stream:true}:{}),...(p==='groq'?{max_completion_tokens:Math.min(saida,2200)}:{max_tokens:Math.min(saida,6000)})}
  if(!leve){if(corpo.json)b.response_format={type:'json_object'};if(p==='groq'&&/gpt-oss/.test(modelo))b.reasoning_effort='low'}
  const r=await fetch(F.url+'/chat/completions',{method:'POST',signal,referrerPolicy:p==='openrouter'?'origin':'no-referrer',headers:{'Content-Type':'application/json',Authorization:'Bearer '+chave},body:JSON.stringify(b)})
  const erroDe=(st,t,h)=>{const dia=/per ?day|\bRPD\b|\bTPD\b|daily/i.test(t);return {code:st===429?'rate_limited':[401,403].includes(st)?'not_granted':st===404?'modelo':st===413?'grande':st===402?'rate_limited':'servico',espera:Math.min(43200,+h||0),dia:dia||st===402,passa:st>=500,todos:p==='openrouter'&&(dia||st===402)}}
  if(!r.ok){
   const t=await r.text().catch(()=>'');if(r.status===400&&!leve){simples.add(id);return outra(p,corpo,signal,chave,aoVivo,saida,modelo)}
   throw erroDe(r.status,t,r.headers.get('retry-after'))
  }
  const semPensar=t=>t.replace(/<think>[\s\S]*?(<\/think>|$)/g,'').trimStart()
  if(!aoVivo||!r.body)return semPensar((await r.json())?.choices?.[0]?.message?.content||'')
  const leitor=r.body.getReader(),dec=new TextDecoder();let resto='',texto='',bruto='',ruim=null
  const linha=l=>{if(!l.startsWith('data:')||l.includes('[DONE]'))return;try{const d=JSON.parse(l.slice(5));if(d.error)ruim=erroDe(+d.error.code||500,d.error.message||'',0);texto+=d.choices?.[0]?.delta?.content||''}catch{}}
  for(;;){
   const {done,value}=await leitor.read(),t=done?dec.decode():dec.decode(value,{stream:true});bruto+=t;resto+=t
   const ls=resto.split(/\r?\n/);resto=done?'':ls.pop();ls.forEach(linha)
   const x=semPensar(texto);if(x)try{aoVivo(x)}catch{}
   if(done)break
  }
  if(!texto&&ruim)throw ruim
  if(!texto)try{texto=JSON.parse(bruto).choices[0].message.content||''}catch{}
  return semPensar(texto)
 }
 const chamar=(m,corpo,signal,aoVivo,saida)=>{const p=empresa(m);return p==='gemini'?gemini(corpo,signal,cfg.chave,aoVivo,saida,m):outra(p,corpo,signal,reservas()[p].chave,aoVivo,saida,m.slice(p.length+1))}
 // Anota o erro e decide quanto tempo o modelo fica de fora.
 function cansou(m,e,todos,ultimo,lento){
  const erro=typeof e?.code==='string'?e:{code:'servico'},p=empresa(m)
  if(erro.code==='not_granted')for(const x of todos){if(empresa(x)===p)descanso[x]=Date.now()+600000}
  else if(erro.code==='rate_limited')for(const x of erro.todos?todos.filter(x=>empresa(x)===p):[m])descanso[x]=Date.now()+(erro.dia?Math.max(erro.espera,2400):Math.max(erro.espera+2,30))*1000
  else if(erro.code==='modelo')mortos.add(m)
  else if(lento||erro.passa&&!ultimo)descanso[m]=Date.now()+20000
  return erro
 }
 // Conversa é corrida: quem não começa a falar em 3 segundos ganha companhia, e vale a primeira voz que sair.
 // Depois de um travamento, por um tempo a companhia entra quase junto.
 const PASSO=3000;let lentoEm=0
 const passo=()=>Date.now()-lentoEm<120000?700:PASSO
 function correr(corpo,papel,signal,aoVivo,saida){
  const todos=fila(papel),L=todos.filter(disponivel);if(!L.length)return null
  // A segunda a entrar é de outra empresa, se houver: se uma caiu, a outra não caiu junto.
  const k=L.findIndex(m=>empresa(m)!==empresa(L[0]));if(k>1)L.splice(1,0,L.splice(k,1)[0])
  return new Promise((sim,nao)=>{
   const vivos=new Map();let prox=0,dono=null,fim=false,relogio=0,erro={code:'servico'}
   const acaba=(f,x)=>{if(fim)return;fim=true;clearTimeout(relogio);signal.removeEventListener('abort',cai);for(const c of vivos.values())c.abort();f(x)}
   const cai=()=>acaba(nao,{code:'demora'});signal.addEventListener('abort',cai)
   const larga=()=>{
    clearTimeout(relogio);if(fim||dono)return
    while(prox<L.length&&!disponivel(L[prox]))prox++
    if(prox>=L.length){if(!vivos.size)acaba(nao,erro);return}
    const m=L[prox++],c=new AbortController();vivos.set(m,c);relogio=setTimeout(larga,passo())
    const voz=t=>{
     if(fim||dono&&dono!==m)return
     if(!dono){dono=m;clearTimeout(relogio);for(const [x,o] of vivos)if(x!==m){o.abort();if(L.indexOf(x)<L.indexOf(m)){descanso[x]=Date.now()+90000;lentoEm=Date.now()}}}
     aoVivo?.(t)}
    chamar(m,corpo,c.signal,voz,saida).then(r=>{
     if(fim||dono&&dono!==m)return;if(!String(r||'').trim())throw {code:'formato'}
     if(!dono)voz(r);usados[m]=(usados[m]||0)+1;if(ultima!==nomeDe(m)){ultima=nomeDe(m);setTimeout(mudou)}acaba(sim,r)
    }).catch(e=>{vivos.delete(m);if(fim||c.signal.aborted)return;erro=cansou(m,e,todos,!todos.some(x=>x!==m&&disponivel(x)),false);if(dono===m)dono=null;larga()})
   }
   larga()
  })
 }
 // Tenta os modelos do papel em ordem. Cota no fim, queda ou demora: passa para o seguinte.
 async function pedir(corpo,papel,signal,aoVivo,saida,volta=0){
  if(papel==='conversa'&&!volta){const r=correr(corpo,papel,signal,aoVivo,saida);if(r)return r.catch(e=>{if(signal.aborted||!fila(papel).some(disponivel))throw e;return pedir(corpo,papel,signal,aoVivo,saida,1)})}
  const todos=fila(papel),livres=todos.filter(disponivel);let erro={code:'servico'},rede=false
  let semRede=''
  for(const [k,m] of livres.entries()){
   if(semRede===empresa(m)||!disponivel(m))continue
   const c=new AbortController(),corta=()=>c.abort(),ultimo=k===livres.length-1;let lento=false
   signal.addEventListener('abort',corta)
   const cansar=()=>{lento=true;c.abort()};let t=!PRESSA[papel]?0:ultimo?papel==='lei'?setTimeout(cansar,35000):0:setTimeout(cansar,PRESSA[papel])
   const ouvir=x=>{clearTimeout(t);if(papel==='lei')t=setTimeout(cansar,SILENCIO);aoVivo?.(x)}
   try{
    const r=await chamar(m,corpo,c.signal,PRESSA[papel]||aoVivo?ouvir:undefined,saida)
    if(!String(r||'').trim())throw {code:'formato'}
    usados[m]=(usados[m]||0)+1;if(ultima!==nomeDe(m)){ultima=nomeDe(m);setTimeout(mudou)}return r
   }catch(e){
    if(signal.aborted)throw e
    // Chave recusada em uma empresa não derruba as outras.
    if(e?.code==='not_granted'){const p=empresa(m);if(!livres.some(x=>empresa(x)!==p))throw e;for(const x of todos)if(empresa(x)===p)descanso[x]=Date.now()+600000;erro=e;continue}
    erro=e?.code?e:{code:'servico'};rede=!e?.code&&!lento
    if(erro.code==='rate_limited')for(const x of erro.todos?todos.filter(x=>empresa(x)===empresa(m)):[m])descanso[x]=Date.now()+(erro.dia?Math.max(erro.espera,2400):Math.max(erro.espera+2,30))*1000
    else if(erro.code==='modelo')mortos.add(m)
    else if(lento||erro.passa&&!ultimo)descanso[m]=Date.now()+60000
    if(rede)semRede=empresa(m)
   }finally{clearTimeout(t);signal.removeEventListener('abort',corta)}
  }
  // Falha passageira do Google ou da rede: tenta de novo uma vez antes de desistir.
  if(!volta&&livres.length&&(rede||erro.passa)){await new Promise(r=>setTimeout(r,1500));if(!signal.aborted)return pedir(corpo,papel,signal,aoVivo,saida,1)}
  const vivos=todos.filter(m=>!mortos.has(m))
  if(vivos.length&&!vivos.some(disponivel))throw {code:'rate_limited',espera:Math.ceil((Math.min(...vivos.map(m=>descanso[m]))-Date.now())/1000)}
  throw erro
 }
 // Com chave salva, a IA nunca fica desligada por engano: ela volta a tentar sozinha.
 let volta=null
 function reanimar(){
  if(noClaude||!cfg.chave||estado!=='negada')return
  estado='pronta';falhas=0;mudou()
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)reanimar()})
 addEventListener('online',()=>{if(falhas||pausada()){pausaAte=0;falhas=0}reanimar();mudou()})
 const regras=()=>tratoIA()+(s?.vida?tratoFora()+tratoPotencia()+tratoPosse()+tratoEquipe104():'')+LINGUA83
 const alguma=()=>Object.keys(PAPEIS).some(p=>fila(p).some(disponivel))
 async function rodar(corpo,papel,limite,aoVivo,saida,ler){
  if(!viva())throw {code:'desligada'}
  const c=new AbortController()
  let relogio
  const tempo=new Promise((_,nao)=>relogio=setTimeout(()=>{nao({code:'demora'});c.abort()},limite))
  try{
   const texto=await Promise.race([noClaude?claude([corpo.sistema,...corpo.turnos.map(t=>corpo.json?t.t:(t.eu?'ELE: ':'VOCÊ: ')+t.t)].filter(Boolean).join('\n\n'),c.signal):pedir(corpo,papel,c.signal,aoVivo&&(t=>{if(!c.signal.aborted&&!(corpo.json?t.match(/"(?:[^"\\]|\\.)*"?/g)||[]:[t]).some(estrangeiro83))aoVivo(t)}),saida),tempo])
   const r=ler(texto)
   falhas=0;hoje++
   return r
  }catch(e){
   const code=e?.code||'servico'
   if(code==='not_granted'){estado='negada';if(!noClaude){clearTimeout(volta);volta=setTimeout(reanimar,180000)}}
   // Só para tudo quando nenhuma função tem modelo livre. Antes, uma função cansada calava as outras.
   else if(code==='rate_limited'&&!noClaude&&alguma()){}
   else if(code==='rate_limited'){const m=Math.min(15,2**falhas++)*60000;pausaAte=Date.now()+(e.espera?Math.min(m,(e.espera+2)*1000):m)}
   // Uma resposta torta ou lenta isolada não derruba a IA. Três seguidas pedem uma pausa.
   else if(++falhas>=4){pausaAte=Date.now()+20000;falhas=0}
   mudou()
   if(pausada())setTimeout(mudou,pausaAte-Date.now()+50)
   throw {code}
  }finally{clearTimeout(relogio)}
 }
 async function json(pedido,limite=30000,aoVivo,saida,traducao,papel='mundo'){
  const r=await rodar({json:true,turnos:[{eu:true,t:tratar(pedido)+regras()}]},papel,limite,aoVivo,saida,extrair)
  if(!traducao){const l=textos83(r);if(l.length)await traduzir83(l).catch(()=>{})}
  return r
 }
 // Papo de verdade: a pessoa é a instrução, e a conversa vai em turnos.
 const conversa=({sistema,turnos,aoVivo,limite=60000,governo=false})=>rodar({sistema:tratar(sistema)+(governo?regras():tratoIA()+LINGUA83+tratoEquipe104()),turnos},'conversa',limite,aoVivo,1200,t=>{t=String(t||'').trim();if(!t)throw {code:'formato'};return t})
 return {noClaude,cfg,json,conversa,ler:extrair,viva,tem:()=>!cfg.desligada&&(noClaude?estado!=='ausente':!!cfg.chave||Object.keys(reservas()).length>0),
  equipe:()=>['conversa','mundo','roteiro'].map(p=>{const l=fila(p),m=l.find(disponivel);return {papel:p,modelo:m||l[0],reserva:!!m&&m!==l[0],parado:!m,volta:m?0:Math.min(...l.filter(x=>!mortos.has(x)).map(x=>descanso[x]||0)),feitas:l.slice(0,p==='mundo'?1:2).reduce((n,x)=>n+(usados[x]||0),0)}}),
  rotulo,gravar,mudou,PADRAO,
  usos:()=>hoje,
  estado:()=>estado,
  ligar(sim){cfg.desligada=!sim;pausaAte=0;falhas=0;if(estado==='negada')estado='pronta';gravar();mudou()},
  async conectarGemini(chave,modelo){
   const antes=cfg.modelo
   cfg.modelo=modelo||undefined
   try{await gemini({json:true,turnos:[{eu:true,t:'Responda apenas {"ok":true}'}]},AbortSignal.timeout(20000),chave)}catch(e){cfg.modelo=antes;throw e?.code?e:{code:'servico'}}
   cfg.chave=chave;estado='pronta';cfg.desligada=false;pausaAte=0;falhas=0;mortos.clear();for(const m in descanso)delete descanso[m];delete cfg.dono;gravar();mudou()
  },
  // Chave que veio da conta. Já foi testada quando entrou lá.
  // Guarda uma chave de outra empresa, para assumir quando o Gemini cansa.
  async conectarReserva(chave){
   const p=Object.keys(FORA132).find(p=>FORA132[p].chave.test(chave));if(!p)throw {code:'desconhecida'}
   let l;try{const r=await fetch(FORA132[p].url+'/models',{headers:p==='groq'?{Authorization:'Bearer '+chave}:{},signal:AbortSignal.timeout(20000)});if([401,403].includes(r.status))throw {code:'not_granted'};l=(await r.json()).data||[]}catch(e){throw e?.code&&typeof e.code==='string'?e:{code:'servico'}}
   const modelos=FORA132[p].escolher(l);if(!modelos.length)throw {code:'modelo'}
   let erro=null;for(const m of modelos.slice(0,3)){for(const k of [p+':'+m]){mortos.delete(k);delete descanso[k]}try{await outra(p,{turnos:[{eu:true,t:'Responda só: ok'}]},AbortSignal.timeout(25000),chave,undefined,400,m);erro=null;break}catch(e){erro=typeof e?.code==='string'?e:{code:'servico'};if(erro.code==='not_granted')break}}
   if(erro&&erro.code!=='rate_limited')throw erro
   ;(cfg.reservas??={})[p]={chave,modelos};estado='pronta';cfg.desligada=false;pausaAte=0;falhas=0;gravar();mudou();return FORA132[p].nome
  },
  largarReserva(p){if(cfg.reservas)delete cfg.reservas[p];if(!cfg.chave&&!Object.keys(reservas()).length)estado='sem-chave';ultima='';gravar();mudou()},
  reservas,empresa,receberReservas(r){cfg.reservas=Object.fromEntries(Object.entries(r||{}).filter(([p,x])=>FORA132[p]&&typeof x?.chave==='string'&&Array.isArray(x.modelos)).map(([p,x])=>[p,{chave:x.chave,modelos:x.modelos.map(String).slice(0,6)}]));if(Object.keys(cfg.reservas).length&&estado==='sem-chave')estado='pronta';gravar();mudou()},
  receber(chave,modelo,dono){
   if(cfg.chave!==chave){pausaAte=0;falhas=0;estado='pronta'}
   cfg.chave=chave;cfg.modelo=modelo||undefined;cfg.dono=dono;gravar();mudou()
  },
  esquecer(soGemini=false){delete cfg.chave;delete cfg.dono;if(!soGemini)delete cfg.reservas;ultima='';estado=Object.keys(reservas()).length?'pronta':'sem-chave';gravar();mudou()}}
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
 :cartaoChave()+'<form id="gem60"><label for="chave60">Chave do Gemini</label><input id="chave60" type="password" autocomplete="off" spellcheck="false" autocapitalize="none" placeholder="'+(IA.cfg.chave?'Chave salva. Cole outra para trocar':'Cole a chave do Google AI Studio')+'"><label for="modelo60">Modelo que move o mundo</label><input id="modelo60" value="'+escapeText(IA.cfg.modelo||IA.PADRAO).replaceAll('"','')+'" autocapitalize="none" spellcheck="false"><button class="gold wide">Testar e ligar</button></form>'+(IA.cfg.chave?btn('Remover a chave','removerChave()','danger')+'</details>':'')+'<p><small>Cotas e cobrança seguem a tua conta do Google. Se a cota de todas acabar, as pessoas avisam que estão ocupadas e respondem quando a IA voltar.</small></p>'+cartaoReserva132())+
 (IA.noClaude||!IA.tem()?'':'<h3>A equipe de IA</h3><div class="equipe99">'+IA.equipe().map(e=>'<div><i class="'+(e.parado?'off99':e.reserva?'meio99':'')+'"></i><span><strong>'+{conversa:'Atriz · conversas',mundo:'Diretora · o mundo e as leis',roteiro:'Roteirista · personagens'}[e.papel]+'</strong><small>'+escapeText(e.modelo)+(e.parado?' · volta às '+hora132(e.volta):e.reserva?' · reserva em ação':'')+'</small></span></div>').join('')+'</div><p><small>Se a cota grátis de um modelo acaba, o próximo assume sozinho. As reservas entram por último.</small></p>')+
 btn(on?'Desligar a IA':'Ligar a IA','IA.ligar('+!on+');telaIA()','wide')+
 '<h3>Mensagens no WhatsApp</h3><p>Quanto os contatos puxam assunto sozinhos. Quem fez um pedido e ficou sem resposta cobra uma ou duas vezes, depois desiste.</p>'+actions(...RITMO67.map(([n],k)=>btn(((IA.cfg.zap??0)===k?'✓ ':'')+n,'IA.cfg.zap='+k+';IA.gravar();telaIA()')))+
 '<h3>Tempo de resposta</h3><p>No WhatsApp e no direct. Dá para mandar várias mensagens seguidas, e a resposta vem para todas juntas.</p>'+actions(...ESPERA122.map(([n],k)=>btn((modo122()===k?'✓ ':'')+n,'IA.cfg.espera='+k+';IA.gravar();telaIA()')))+'<p><small>'+ESPERA122[modo122()][1]+'</small></p>'+
 '<h3>Avisos na tela</h3><p>Os avisos que aparecem sozinhos. O que não aparece fica em “Ver avisos”.</p>'+actions(...NIVEIS115.map(([n],k)=>btn(((IA.cfg.avisos??1)===k?'✓ ':'')+n,'IA.cfg.avisos='+k+';IA.gravar();telaIA()')))+(typeof s!=='undefined'&&s?.vida?btn('Ver avisos recentes','telaAvisos115()','link wide'):'')+'<h3>Ritmo do mundo</h3><p>Sem nenhuma decisão tua, de quanto em quanto tempo a IA movimenta o mundo.</p>'+actions(...[['Calmo',300],['Normal',150],['Agitado',80]].map(([n,t])=>btn(((IA.cfg.ritmo||150)===t?'✓ ':'')+n,'IA.cfg.ritmo='+t+';IA.gravar();telaIA()')))+
 '<h3>Urgentes</h3><p>Fatos graves da partida que pedem tua decisão em poucos minutos. No máximo um por mês de jogo.</p>'+actions(...RITMO96.map(([n],k)=>btn(((IA.cfg.surp??2)===k?'✓ ':'')+n,'IA.cfg.surp='+k+';IA.gravar();if(s?.vida?.surp)s.vida.surp.prox=Date.now()+60000;telaIA()')))+
 '<small>'+IA.usos()+' respostas da IA desde que o jogo foi aberto.</small>')
 ligarReserva132()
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
 IA.esquecer(true);telaIA()
}
