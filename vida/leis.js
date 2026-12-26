// A IA lê a ideia, escreve a lei e calcula o impacto. Sem IA, valem as regras por palavra-chave.
const CHAVES_V=['tesouro_bi','trabalhadores','empresarios','estudantes','forcas_seguranca','congresso','exterior','instituicoes','pib']
function vetorIA(e={}){
 return CHAVES_V.map((k,i)=>i===8?Math.max(-.8,Math.min(.8,Math.round((+e[k]||0)*10)/10)):i===0?entre(e[k],-25,20):entre(e[k],i===7?-20:-15,12))
}
const LIMITE_LEI=20000
// Separa um texto em capítulos, artigos, parágrafos e incisos sem jogar nada fora.
function partesDaLei(texto){
 const linhas=String(texto).replace(/\r\n?/g,'\n').replace(/[<>`]/g,'').replace(/([.;:])[^\S\n]+(?=(?:Art\.\s*\d|§\s*\d|Parágrafo único))/g,'$1\n').split('\n').map(l=>l.replace(/\s+/g,' ').trim()).filter(Boolean)
 const ART=/^art(?:igo)?\.?\s*\d+(?:-[A-Z]\b)?(?:\s?[º°]|o(?=[\s.])|\.)?\.?\s*[-–—:]?\s*/i,PAR=/^(?:§\s*\d+(?:\s?[º°]|o(?=[\s.]))?|par[áa]grafo\s+(?:[úu]nico|\d+[º°]?))\.?\s*[-–—:]?\s*/i,INC=/^[IVXLC]+\s*[-–—)]\s*/,CAP=/^(?:cap[íi]tulo|t[íi]tulo|se[çc][ãa]o)\s+(?:[IVXLC]+|\d+|[úu]nic[oa])\b/i
 const marcado=linhas.some(l=>ART.test(l)),partes=[],antes=[]
 let duracao=0
 for(const l of linhas){
  const fim=partes.at(-1)
  if(marcado){
   if(CAP.test(l))partes.push({kind:'cap',text:l})
   else if(ART.test(l))partes.push({kind:'art',text:l.replace(ART,'')})
   else if(partes.some(p=>p.kind==='art')&&PAR.test(l))partes.push({kind:'par',text:l.replace(PAR,'')})
   else if(partes.some(p=>p.kind==='art')&&INC.test(l))partes.push({kind:'item',text:l.replace(INC,'')})
   else if(!fim)antes.push(l)
   else fim.text+=(fim.kind==='cap'?' – ':fim.text?'\n':'')+l
  }else{
   const lista=/^(?:[-•*–]|\d+\s*[.)]|[a-z]\))\s+/i.test(l),t=l.replace(/^(?:[-•*–]|\d+\s*[.)]|[a-z]\))\s+/i,'')
   partes.push({kind:lista&&(fim?.kind==='item'||/:$/.test(fim?.text||''))?'item':'art',text:t})
  }
 }
 // A vigência comum é escrita pelo próprio jogo. Qualquer outra regra de vigência fica como está.
 const VIG=/^(?:est[ae]) (?:lei|decreto|medida)(?: \S+)? entra em vigor na data de sua publica[çc][ãa]o(?:,? e (?:vigorar[áa]|vale|ter[áa] validade) por (\d+) (m[êe]s|meses|anos?))?[.]?$/i
 const ok=partes.filter(p=>{
  const v=p.kind==='art'&&p.text.match(VIG)
  if(v&&v[1])duracao=v[1]*(/^ano/i.test(v[2])?12:1)
  return p.text&&!v
 })
 const ementa=antes.filter(l=>!/^(?:o congresso nacional|a presid[êe]ncia|o presidente da rep[úu]blica|fa[çc]o saber)\b.*(?:decreta|lei)\s*:?$/i.test(l)).join(' ')
 return {partes:ok,ementa,duracao,marcado}
}
const corpoDaLei=p=>{const r=labels39(p);return p.map((x,i)=>(r[i]?r[i]+' ':'')+x.text).join('\n\n')}
// O texto do jogador vira lei palavra por palavra. Só a numeração é do jogo.
function leiLiteral(texto){
 const l=partesDaLei(texto),d=draft(texto)
 if(!l.partes.some(p=>p.kind==='art'))return {...d,pedido:texto}
 return {id:d.id,reverse:d.reverse,duration:l.duracao||0,partes:l.partes,ementa:l.ementa||'Dispõe sobre medidas na área de '+themes[d.id][0].toLocaleLowerCase('pt-BR')+'.',body:corpoDaLei(l.partes),pedido:texto,literal:true}
}
const textoLongo=t=>t.length>220||/\n/.test(t)
const semIA=t=>textoLongo(t)?leiLiteral(t):{...draft(t),pedido:t}
function pedidoLei(base,escrever=true){
 return `Você é a equipe jurídica, econômica e política de um governo em um jogo. ${REGRAS}
${base}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
${escrever?`Escreva a lei fiel ao que o presidente pediu, sem suavizar nem inventar objetivo novo.
NADA PODE FICAR DE FORA: primeiro liste em "pontos" cada medida, número, valor, prazo, lugar, exceção e punição do pedido. Depois escreva quantos artigos forem necessários, de 2 até 60, para que todos os pontos apareçam por inteiro. Não resuma, não junte medidas diferentes e mantenha os números exatos. Quando ajudar, use dentro do artigo linhas novas começando com "§ 1º", "Parágrafo único." ou "I –".
`:'Avalie exatamente este texto, inteiro, do primeiro ao último artigo. Não reescreva a lei.\n'}Estime o impacto com realismo: toda medida relevante agrada a uns e desagrada a outros. Leis simbólicas mexem pouco. Leis radicais mexem muito. Leve em conta o conjunto das medidas, o tipo de mandato, o caixa e o momento.
Responda só com JSON:
{${escrever?'"pontos":["cada ponto do pedido, curto"],':''}"titulo":"2 a 5 palavras","ementa":"1 frase começando com verbo na 3ª pessoa",${escrever?'"artigos":["texto completo de cada artigo, sem o número e sem a cláusula de vigência"],':''}"duracao_meses":0,"tema":"${themes.map(t=>t[0]).join('|')}",
"efeitos":{"tesouro_bi":-5,"trabalhadores":0,"empresarios":0,"estudantes":0,"forcas_seguranca":0,"congresso":0,"exterior":0,"instituicoes":0,"pib":0.0},
"ganham":["até 3 grupos, com o motivo"],"perdem":["até 3 grupos, com o motivo"],
"paises":[{"pais":"código de 3 letras","apoio":0,"motivo":"1 frase"}],
"stf_contesta":false,"parecer":"o que a Maya diria ao presidente, em 1 ou 2 frases francas",
"camara":[{"nome":"deputado inventado","partido":"${parties.join('|')}","voto":"sim|não","fala":"1 frase"}]}
Grupos de -15 a 12, tesouro de -25 a 20, pib de -0.8 a 0.8, apoio de países de -8 a 8 e só para até 4 países com motivo real. duracao_meses é 0 se for permanente. "camara" com 3 destes deputados, no jeito de cada um: ${DEP110.map((_,k)=>k).sort(()=>Math.random()-.5).slice(0,5).map(k=>DEP110[k][0]+' ('+PARTIDO110[DEP110[k][1]]+', '+DEP110[k][4]+')').join('; ')}.`
}
function lerLei(r,escrever=true){
 const artigos=(escrever&&Array.isArray(r.artigos)?r.artigos:[]).map(a=>String(a??'').trim()).filter(Boolean).slice(0,80)
 const partes=partesDaLei(artigos.map((a,i)=>/^(?:cap[íi]tulo|t[íi]tulo|se[çc][ãa]o)\s/i.test(a)?a:'Art. '+(i+1)+'º '+a.replace(/^art(?:igo)?\.?\s*\d+(?:\s?[º°]|o(?=\s)|\.)?\s*[-–:]?\s*/i,'')).join('\n')).partes
 if(escrever&&!partes.length||!r.efeitos)throw {code:'formato'}
 const frases=(x,n)=>(Array.isArray(x)?x:[]).map(t=>limpo(t,240)).filter(Boolean).slice(0,n)
 return {partes,titulo:limpo(r.titulo,60)||'Medida do governo',ementa:limpo(r.ementa,900)||limpo(partes[0]?.text,300)||'Dispõe sobre medidas do governo.',duracao:entre(r.duracao_meses,0,240),tema:Math.max(0,themes.findIndex(t=>normalize(t[0])===normalize(String(r.tema||'')))),v:vetorIA(r.efeitos),ganham:frases(r.ganham,3),perdem:frases(r.perdem,3),stf:r.stf_contesta===true,parecer:limpo(r.parecer,500),
  paises:(Array.isArray(r.paises)?r.paises:[]).map(p=>({i:paisDe(p?.pais),n:entre(p?.apoio,-8,8),motivo:limpo(p?.motivo,200)})).filter(p=>p.i>=0&&p.n).slice(0,4),
  camara:(Array.isArray(r.camara)?r.camara:[]).map(d=>({nome:limpo(d?.nome,32),partido:limpo(d?.partido,24),sim:/^s/i.test(d?.voto||''),fala:limpo(d?.fala,240)})).filter(d=>d.nome&&d.fala).slice(0,3)}
}
// Rascunho guardado enquanto se escreve: fechar a janela não perde o texto.
const RASCUNHO='mandato.rascunho'
const lerRascunho=()=>{const r=lerJSON(RASCUNHO,null);return r&&r.k===slot?r.t||'':''}
const largarRascunho=()=>porJSON(RASCUNHO,null)
function ajustar67(el){if(!el||!el.offsetParent)return;el.style.height='auto';el.style.height=Math.min(innerHeight*.6,el.scrollHeight+4)+'px'}
function createLaw(ideia=''){
 const t=ideia||lerRascunho()
 show('Criar lei','<label for="idea">Sua ideia ou o texto da lei</label><textarea id="idea" rows="5" maxlength="'+LIMITE_LEI+'" oninput="medirIdeia()" placeholder="Quero ampliar o ensino integral nas escolas públicas.">'+escapeText(t)+'</textarea><p id="conta67" role="status"></p>'+btn('✦ Gerar minuta','review()','gold wide')+btn('Usar o meu texto como está','review(true)','wide')+'<p><b>Gerar minuta</b>: a IA escreve a lei a partir da tua ideia, com todos os pontos. <b>Usar como está</b>: cada palavra tua vira a lei, separada em artigos.</p>')
 medirIdeia()
}
function medirIdeia(){
 const el=$('#idea'),t=el.value,n=t.length
 ajustar67(el);porJSON(RASCUNHO,t.trim()?{k:slot,t}:null)
 const p=t.trim()?partesDaLei(t):null,a=p?.marcado?p.partes.filter(x=>x.kind==='art').length:0
 $('#conta67').textContent=n>=LIMITE_LEI?'Chegou ao limite de '+LIMITE_LEI.toLocaleString('pt-BR')+' caracteres. O que passar disso não entra.':n?n.toLocaleString('pt-BR')+' de '+LIMITE_LEI.toLocaleString('pt-BR')+' caracteres'+(a?' · '+a+(a>1?' artigos reconhecidos':' artigo reconhecido'):''):'Pode ser uma frase ou uma lei inteira. Colar também funciona.'
}
function review(literal=false){
 const t=$('#idea').value.trim()
 if(!t)return $('#idea').focus()
 literal?adotarTexto(t):escreverLei(t)
}
const artigosAoVivo=t=>{
 const i=t.indexOf('"artigos"');if(i<0)return []
 const a=[]
 for(const m of t.slice(t.indexOf('[',i)+1||t.length).matchAll(/"((?:[^"\\]|\\.)*\\?)"?|\]/g)){if(m[0]===']')break;const x=solto64(m[1]);if(x)a.push(x)}
 return a
}
function esperaLei(texto,frase,rapido){
 show('Criar lei','<div class="espera61"><i></i><p>'+frase+'</p><small id="tempo67"></small></div><div id="vivo67" class="law39 pre" hidden></div>'+btn(rapido,'openReview(semIA(this.dataset.t))','link wide')+'<details><summary>Teu texto</summary><p class="pre">'+escapeText(texto)+'</p></details>')
 modal.querySelector('.link.wide').dataset.t=texto
 const t0=Date.now(),q=$('#tempo67'),r=setInterval(()=>{if(!q.isConnected)return clearInterval(r);const n=Math.round((Date.now()-t0)/1000);q.textContent=n+' s'+(n>=16&&$('#vivo67')?.hidden?' · demorou, passando para outra IA':'')},1000)
 return modal.querySelector('.espera61')
}
async function escreverLei(texto){
 if(!IA.viva()){openReview(semIA(texto));if(textoLongo(texto))toast('Sem IA agora. Mantive o teu texto inteiro.');return}
 const jogo=s,longo=texto.length>1500,b=esperaLei(texto,'A equipe está escrevendo a lei com tudo o que você pediu e calculando quem ganha e quem perde…','Não esperar, usar o meu texto')
 const daqui=()=>s===jogo&&b.isConnected&&modal.open;let feito=[]
 try{
  const ia=lerLei(await IA.json(pedidoLei('PEDIDO DO PRESIDENTE: '+JSON.stringify(texto)),longo?200000:110000,t=>{
   const a=daqui()&&artigosAoVivo(t),v=$('#vivo67')
   if(a?.length>1&&a.length>=feito.length)feito=t.includes('"efeitos"')?a:a.slice(0,-1)
   if(a?.length&&v){v.hidden=false;v.textContent=a.map((x,i)=>'Art. '+ordinal39(i+1)+' '+x).join('\n\n');b.querySelector('p').textContent=t.includes('"efeitos"')?'Lei escrita. Calculando o impacto…':'Escrevendo o artigo '+a.length+'…'}
  },longo?32768:undefined,false,'lei'))
  if(!daqui())return
  const {partes,...resto}=ia
  openReview({id:ia.tema,reverse:false,duration:ia.duracao,partes,ementa:ia.ementa,body:corpoDaLei(partes),ideaTitle:ia.titulo,ia:resto,pedido:texto})
 }catch{if(daqui()){
  // Se a IA parou no meio do cálculo, os artigos já escritos continuam valendo.
  if(feito.length>1){openReview({...leiLiteral(feito.map((x,i)=>'Art. '+(i+1)+'º '+x.replace(/^art(?:igo)?\.?\s*\d+\s?[º°.]?\s*[-–:]?\s*/i,'')).join('\n')),pedido:texto,literal:false});toast('A lei foi escrita, mas o cálculo falhou. Escolha a área de impacto.');return}
  openReview(semIA(texto));toast(textoLongo(texto)?'A IA não respondeu. Mantive o teu texto inteiro.':'A IA não respondeu. Usei o modo rápido.')}}
}
// Mantém o texto do jogador e pede à IA só o impacto.
async function adotarTexto(texto){
 const lei=leiLiteral(texto)
 if(!IA.viva()||!lei.partes)return openReview(lei)
 const jogo=s,b=esperaLei(texto,'Teu texto está mantido palavra por palavra. Calculando quem ganha e quem perde…','Não esperar o cálculo')
 modal.querySelector('.link.wide').setAttribute('onclick','openReview(leiLiteral(this.dataset.t))')
 try{
  const {partes,...ia}=lerLei(await IA.json(pedidoLei('TEXTO DA LEI, escrito pelo presidente: '+JSON.stringify(lei.body),false),90000,null,undefined,false,'lei'),false)
  if(s===jogo&&b.isConnected&&modal.open)openReview({...lei,id:ia.tema,reverse:false,duration:lei.duration||ia.duracao,ementa:partesDaLei(texto).ementa||ia.ementa,ideaTitle:ia.titulo,ia})
 }catch{if(s===jogo&&b.isConnected&&modal.open){openReview(lei);toast('A IA não respondeu. Escolha a área de impacto.')}}
}
function mostrarPedido67(d){
 if(!d.pedido)return
 const n=(d.partes||[1]).filter(p=>p===1||p.kind==='art').length
 $('#parts39').insertAdjacentHTML('beforebegin','<details class="pedido67"><summary>'+(d.literal?'Teu texto, sem cortes':'Conferir com o teu pedido')+' · '+n+(n>1?' artigos':' artigo')+'</summary><p class="pre">'+escapeText(d.pedido)+'</p>'+(d.literal?'':btn('Trocar pelo meu texto como está','adotarTexto(proposal.pedido)','link'))+btn('Voltar e editar','createLaw(proposal.pedido)','link')+'</details>')
}
const textoMudou=()=>refresh39().provisions!==proposal.original39
function estimarIA(){
 const ia=proposal.ia,l=(t,c,x)=>x.length?'<div class="'+c+'"><b>'+t+'</b>'+x.map(y=>'<span>'+escapeText(y)+'</span>').join('')+'</div>':''
 Object.assign(proposal,{v:ia.v,reverse:false,required:charter().house===2?65:50+Math.max(0,-ia.v[5])})
 $('#impact').textContent=(summary(ia.v)||'Sem efeito direto nos indicadores')+(charter().house===1?'':previsao110({...proposal,ideaTitle:ia.titulo}))
 $('#parecer61').innerHTML='<div class="parecer61">'+(ia.parecer?'<p><b>Maya</b> '+escapeText(ia.parecer)+'</p>':'')+l('Quem ganha','ganha61',ia.ganham)+l('Quem perde','perde61',ia.perdem)+l('Lá fora','fora61',ia.paises.map(p=>cn(p.i)+' '+signed(p.n)+(p.motivo?': '+p.motivo:'')))+(ia.camara.length?'<div><b>Na Câmara</b>'+ia.camara.map(d=>'<span><u>'+(d.sim?'A favor':'Contra')+'</u> '+escapeText(d.nome)+' ('+escapeText(d.partido)+'): '+escapeText(d.fala)+'</span>').join('')+'</div>':'')+'</div>'
}
async function recalcularLei(){
 const info=refresh39(),p=proposal,jogo=s,botoes=[...modal.querySelectorAll('.actions button')]
 if(!IA.viva()){
  // Sem IA não há como medir o texto novo: volta para as regras do jogo.
  const d=draft(info.provisions);delete p.ia;p.original39=info.provisions
  modal.querySelector('.some61')?.classList.remove('some61');$('#theme').value=d.id;$('#parecer61').innerHTML='';estimate()
  return toast('Texto alterado sem IA. Confira a área de impacto e envie de novo.')
 }
 botoes.forEach(b=>b.disabled=true);$('#impact').textContent='O texto mudou. Recalculando o impacto…'
 try{
  const {partes,...ia}=lerLei(await IA.json(pedidoLei('TEXTO DA LEI, editado pelo presidente: '+JSON.stringify(info.ementa+' '+info.provisions),false),90000,null,undefined,false,'lei'),false)
  if(s!==jogo||proposal!==p||!$('#impact'))return
  p.ia=ia;p.id=ia.tema;p.original39=info.provisions;estimarIA();toast('Impacto atualizado. Confira e confirme.')
 }catch{if(proposal===p&&$('#impact')){estimarIA();toast('Não consegui recalcular agora. Tente de novo.')}}
 finally{botoes.forEach(b=>b.disabled=false)}
}
function efeitoExterior(l,sinal){
 for(const p of l.ia.paises){
  s.countries[p.i][1]=clamp(s.countries[p.i][1]+p.n*sinal);s.safety.tension[p.i]=clamp(tension(p.i)-Math.round(p.n*sinal/2))
  if(sinal>0)remember37(p.i,Math.sign(p.n),l.title+(p.motivo?': '+p.motivo:''))
 }
}
