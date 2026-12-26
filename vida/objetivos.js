// Objetivo da partida: modo livre, metas prontas ou uma história escrita pelo jogador.
const anexados61=()=>Object.values(defense().land).filter(n=>n===100).length
const INDICES61={
 aprovacao:['Aprovação popular',()=>approval(),'%'],congresso:['Apoio no Congresso',()=>s.a[4],'%'],militares:['Apoio das forças de segurança',()=>s.a[3],'%'],instituicoes:['Instituições democráticas',()=>s.a[6],'%'],
 exterior:['Apoio externo',()=>s.a[5],'%'],tesouro:['Tesouro em bilhões',()=>s.cash,''],pib:['Crescimento do PIB',()=>s.gdp,'%'],seguranca:['Segurança pública',()=>s.security,'%'],ciencia:['Ciência',()=>s.science,'%'],
 faccoes:['Influência das facções',()=>publicSafety().gangs,''],aliados:['Aliados militares',()=>neighbors.filter((_,i)=>allied(i)).length,''],anexados:['Países anexados',anexados61,''],empresarios:['Apoio dos empresários',()=>s.a[1],'%'],trabalhadores:['Apoio dos trabalhadores',()=>s.a[0],'%'],
 democracia:['Regime democrático',()=>Number(s.reg===0),''],ditadura:['Poder concentrado',()=>Number(s.reg>=2),''],paz:['Brasil sem guerra',()=>Number(!defense().war),'']}
const SIM61=['democracia','ditadura','paz']
const OBJETIVOS=[
 {id:'livre',nome:'Jogo livre',frase:'Sem meta e sem prazo. Faça crescer, brigue, negocie, invente.',metas:[]},
 {id:'historia',nome:'Minha história',frase:'Você escreve o enredo. A IA monta os capítulos, o começo e as metas em cima dele.',metas:[]},
 {id:'golpe',nome:'Tomei o poder',para:r=>r>=2,frase:'O golpe foi ontem. Metade do país não te aceita e há generais de olho na cadeira.',prazo:24,fim:1,metas:[['ditadura','min',1],['militares','min',65],['aprovacao','min',50]],inicio:{a:{0:-10,3:-14,4:-10,5:-10}},abertura:'Os tanques ainda estão na Esplanada. Nem todo quartel obedece e as ruas não dormem.'},
 {id:'abertura',nome:'Devolver a democracia',para:r=>r>=2,frase:'Você herdou o poder absoluto e quer abrir mão dele sem o país explodir.',prazo:36,metas:[['democracia','min',1],['instituicoes','min',75],['militares','min',45]],abertura:'A gaveta da presidência guarda um plano secreto: eleições. Se os quartéis descobrirem cedo demais, acabou.'},
 {id:'resistir',nome:'Resistir ao golpe',para:r=>r<2,frase:'Os quartéis conspiram. Segure a democracia de pé.',prazo:24,fim:1,metas:[['democracia','min',1],['militares','min',55],['instituicoes','min',75]],inicio:{a:{3:-22,4:-6}},abertura:'Um envelope sem remetente chegou ao Planalto com nomes de generais e uma data em branco.'},
 {id:'economia',nome:'Potência econômica',frase:'Fazer o Brasil crescer forte e com dinheiro em caixa.',prazo:48,metas:[['pib','min',5],['tesouro','min',400],['empresarios','min',60]]},
 {id:'povo',nome:'Amado pelo povo',frase:'Ficar na memória do país como o governo que cuidou da gente.',prazo:36,seguidos:6,metas:[['aprovacao','min',75]]},
 {id:'faccoes',nome:'Acabar com as facções',frase:'Retomar as ruas e os presídios.',prazo:36,metas:[['seguranca','min',80],['faccoes','max',20]]},
 {id:'lider',nome:'Líder mundial',frase:'O mundo liga para Brasília antes de decidir.',prazo:48,metas:[['exterior','min',80],['aliados','min',6],['paz','min',1]]},
 {id:'imperio',nome:'Império brasileiro',frase:'Expandir as fronteiras pela força e aguentar a reação do mundo.',prazo:60,metas:[['anexados','min',2],['militares','min',60]]}
]
const metaTexto=([k,op,n])=>SIM61.includes(k)?INDICES61[k][0]:INDICES61[k][0]+(op==='max'?' em no máximo ':' em ')+String(n).replace('.',',')+(INDICES61[k][2]||'')+(op==='max'?'':' ou mais')
function avancoMeta([k,op,n]){
 const v=INDICES61[k][1]()
 return op==='max'?(v<=n?1:Math.max(0,Math.min(.99,1-(v-n)/Math.max(1,100-n)))):v>=n?1:Math.max(0,Math.min(.99,n?v/n:0))
}
const objetivo=()=>s.obj||null
const metasOk=o=>o.metas.length>0&&o.metas.every(m=>avancoMeta(m)===1)
function avancoGeral(o){
 if(!o.metas.length)return 0
 const m=o.metas.reduce((t,x)=>t+avancoMeta(x),0)/o.metas.length
 return Math.round(100*(o.seguidos?m*.4+.6*Math.min(1,(o.ok||0)/o.seguidos):o.fim?m*.6+.4*Math.min(1,(s.m-o.inicio)/o.prazo):m))
}
function linhaObjetivo(){
 const o=objetivo()
 if(!o||o.id==='livre'||o.acabou)return ''
 if(!o.metas.length)return btn('<b>'+escapeText(o.nome)+'</b> '+escapeText(o.capitulos?.[o.cap||0]?.titulo||''),'telaObjetivo()')
 return btn('<b>'+escapeText(o.nome)+'</b> '+avancoGeral(o)+'%'+(o.prazo?' · '+Math.max(0,o.inicio+o.prazo-s.m)+' meses':''),'telaObjetivo()')
}
function telaObjetivo(){
 const o=objetivo()||{id:'livre',nome:'Jogo livre',frase:'Sem meta e sem prazo.',metas:[]}
 const cap=o.capitulos?.length?'<h3>Capítulos</h3><ol class="caps61">'+o.capitulos.map((c,i)=>'<li class="'+(i<(o.cap||0)?'feito61':i===(o.cap||0)?'atual61c':'')+'"><b>'+escapeText(c.titulo)+'</b>'+(i<=(o.cap||0)?'<span>'+escapeText(c.gancho)+'</span>':'')+'</li>').join('')+'</ol>':''
 show(escapeText(o.nome),'<p>'+escapeText(o.abertura||o.frase||'')+'</p>'+(o.acabou?'<p><b>'+(o.acabou==='vitoria'?'Objetivo cumprido.':'Objetivo encerrado.')+'</b></p>':'')+
 o.metas.map(m=>'<div class="meta61 '+(avancoMeta(m)===1?'ok61':'')+'"><span>'+(avancoMeta(m)===1?'✓ ':'')+metaTexto(m)+'</span><b>'+(SIM61.includes(m[0])?(avancoMeta(m)===1?'Sim':'Não'):'Hoje: '+String(INDICES61[m[0]][1]()).replace('.',',')+INDICES61[m[0]][2])+'</b><progress max="100" value="'+Math.round(avancoMeta(m)*100)+'"></progress></div>').join('')+
 (o.seguidos&&!o.acabou?'<p>Precisa manter por '+o.seguidos+' meses seguidos. Você está no '+(o.ok||0)+'º.</p>':'')+(o.fim&&!o.acabou?'<p>As metas contam no fim do prazo. Até lá, você precisa continuar no cargo.</p>':'')+
 (o.prazo&&!o.acabou?'<p>Prazo até <b>'+date(o.inicio+o.prazo)+'</b>.</p>':'')+cap+
 (o.id!=='livre'&&!o.acabou?btn('Continuar em modo livre','largarObjetivo()','wide'):'')+btn('Encerrar o mandato e ver meu legado','confirmarFim()','link wide'))
}
function largarObjetivo(){s.obj={id:'livre',nome:'Jogo livre',metas:[],inicio:s.m};persist();modal.close();map();toast('Agora é jogo livre.')}
function confirmarFim(){show('Encerrar o mandato?','<p>A história deste governo será contada pela imprensa e pelos livros. Depois dela, você ainda pode continuar jogando esta partida.</p>'+actions(btn('Voltar','telaObjetivo()'),btn('Ver meu legado','telaLegado(\'encerrado\')','gold')))}
// Chamado na virada de cada mês.
function conferirObjetivo(){
 const o=objetivo()
 if(!o||o.id==='livre'||o.acabou||!o.metas.length||s.fora)return
 const ok=metasOk(o),venceu=o.prazo&&s.m>=o.inicio+o.prazo
 o.ok=ok?(o.ok||0)+1:0
 if(ok&&(o.fim?venceu:o.seguidos?o.ok>=o.seguidos:true))return acabar61('vitoria')
 if(venceu)acabar61('derrota','O prazo terminou.')
}
let fim61=null
function acabar61(r,motivo=''){
 const o=objetivo()
 if(!o||o.id==='livre'||o.acabou)return
 o.acabou=r;fato((r==='vitoria'?'Objetivo cumprido: ':'Objetivo perdido: ')+o.nome+'. '+motivo)
 fim61={r,motivo};persist();Som.tocar(r==='vitoria'?'vitoria':'queda');mostrarFim61()
}
// Espera a tela ficar livre para não atropelar outra decisão.
function mostrarFim61(){
 if(!fim61||document.body.classList.contains('opening'))return
 if(modal.open||device52)return setTimeout(mostrarFim61,1500)
 const f=fim61;fim61=null;telaLegado(f.r,f.motivo)
}
const perdeuCargo=(motivo,novo)=>cair62(motivo,novo)
function legadoLocal(r){
 const a=approval(),rec=republic(),leis=s.laws.filter(l=>l.status==='Em vigor').length
 return {titulo:r==='vitoria'?'Missão cumprida':a>=60?'O governo que deixou saudade':a>=40?'Um governo que dividiu o país':'Os anos difíceis',
  texto:s.name+' governou por '+s.m+' meses. Saiu com '+a+'% de aprovação, PIB em '+signed(s.gdp)+'% e R$ '+s.cash+' bi no Tesouro. Deixou '+leis+' leis em vigor e '+rec.projects+' obras nos estados.',
  marcos:vida().fatos.slice(0,5),mundo:'No exterior, o apoio ao Brasil ficou em '+s.a[5]+'%.',frase:a>=60?'Quem viveu, conta com orgulho.':'A história ainda discute o que aconteceu.'}
}
async function telaLegado(r,motivo=''){
 const jogo=s,o=objetivo()
 show('O teu legado','<div class="espera61"><i></i><p>Os historiadores estão escrevendo…</p></div>')
 const marca=modal.querySelector('.espera61')
 let l=null
 if(IA.viva())try{
  const x=await IA.json(`Você é um historiador escrevendo, décadas depois, sobre um governo em um jogo. ${REGRAS}
RESULTADO: ${r==='vitoria'?'cumpriu o objetivo':r==='derrota'?'não cumpriu o objetivo. '+motivo:'o mandato foi encerrado pelo próprio governante'}
OBJETIVO: ${JSON.stringify(o?{nome:o.nome,enredo:o.enredo||'',capitulos:o.capitulos||[]}:'jogo livre')}
FATOS EM ORDEM INVERSA: ${JSON.stringify(vida().fatos.slice(0,45))}
ESTADO FINAL: ${JSON.stringify(retrato())}
Conte a história deste governo pelo que realmente aconteceu, com nomes e viradas, sem bajular e sem lição de moral. Responda só com JSON: {"titulo":"como ficou conhecido","texto":"3 parágrafos curtos","marcos":["4 a 6 momentos decisivos"],"povo":"o que o povo dizia, em 1 frase","mundo":"como os outros países lembram, em 1 ou 2 frases","frase":"frase final de livro de história"}`,60000,t=>{const p=marca.querySelector('p'),x=campoAoVivo(t,'texto');if(p&&x)p.textContent=x})
  if(limpo(x.texto,20))l={titulo:limpo(x.titulo,90),texto:limpar61(x.texto,1800),marcos:(Array.isArray(x.marcos)?x.marcos:[]).map(t=>limpo(t,180)).filter(Boolean).slice(0,6),povo:limpo(x.povo,200),mundo:limpo(x.mundo,320),frase:limpo(x.frase,200)}
 }catch{}
 if(s!==jogo||!marca.isConnected||!modal.open)return
 l=l||legadoLocal(r);s.legado={...l,m:s.m};persist()
 show(escapeText(l.titulo||'O teu legado'),'<div class="legado61 '+(r==='vitoria'?'venceu61':'')+'"><small>'+(r==='vitoria'?'Objetivo cumprido':r==='derrota'?'Objetivo não cumprido':'Fim do mandato')+' · '+escapeText(nomeMandato(s))+'</small><p class="pre">'+escapeText(l.texto)+'</p>'+(l.marcos.length?'<h3>Momentos decisivos</h3><ul>'+l.marcos.map(t=>'<li>'+escapeText(t)+'</li>').join('')+'</ul>':'')+(l.povo?'<h3>O povo</h3><p>'+escapeText(l.povo)+'</p>':'')+'<h3>O mundo</h3><p>'+escapeText(l.mundo)+'</p><blockquote>'+escapeText(l.frase)+'</blockquote></div>'+btn('Continuar jogando livre','s.obj={id:\'livre\',nome:\'Jogo livre\',metas:[],inicio:s.m};persist();modal.close();map()','gold wide')+btn('Começar outro mandato','persist();modal.close();newGame()','wide'))
}
const limpar61=(t,n)=>String(t??'').split(/\n+/).map(p=>limpo(p,n)).filter(Boolean).join('\n\n').slice(0,n)
// A história do jogador vira começo, capítulos e metas.
async function criarEnredo(){
 const o=s.obj,jogo=s
 if(!o||o.id!=='historia'||o.capitulos||!IA.viva())return
 try{
  const r=await IA.json(`Você é o roteirista de um jogo em que o jogador governa um país. ${REGRAS}
A HISTÓRIA QUE O JOGADOR QUER VIVER: ${JSON.stringify(o.enredo)}
TIPO DE GOVERNO: ${nomeMandato(s)}. ESTADO INICIAL: ${JSON.stringify(retrato())}
Respeite o que ele escreveu e complete o que faltar, sem trocar a ideia. Crie um começo já em movimento, 3 a 5 capítulos com conflito crescente e metas que façam sentido com esse enredo.
Indicadores permitidos nas metas: ${Object.keys(INDICES61).join(', ')}. Para democracia, ditadura e paz, use alvo 1. "max" serve para baixar um índice.
Responda só com JSON: {"titulo":"nome curto da história","abertura":"2 parágrafos curtos, em segunda pessoa","capitulos":[{"titulo":"","gancho":"1 frase"}],"metas":[{"indicador":"","operador":"min|max","alvo":0}],"prazo_meses":36,
"comeco":{"trabalhadores":0,"empresarios":0,"estudantes":0,"militares":0,"congresso":0,"exterior":0,"instituicoes":0,"tesouro_bi":0},"paises":[{"pais":"código de 3 letras","apoio":0,"motivo":""}]}
"comeco" traz ajustes de -25 a 20 no estado inicial (tesouro de -100 a 150). 2 a 4 metas. Prazo de 18 a 72, ou 0 se a história não tiver fim. Até 5 países com ajuste de -30 a 25.`,60000,null,undefined,false,'roteiro')
  if(s!==jogo)return
  o.nome=limpo(r.titulo,48)||o.nome;o.abertura=limpar61(r.abertura,900)
  o.capitulos=(Array.isArray(r.capitulos)?r.capitulos:[]).map(c=>({titulo:limpo(c?.titulo,60),gancho:limpo(c?.gancho,200)})).filter(c=>c.titulo).slice(0,5);o.cap=0
  o.metas=(Array.isArray(r.metas)?r.metas:[]).filter(m=>Object.hasOwn(INDICES61,m?.indicador)&&Number.isFinite(+m.alvo)).map(m=>[m.indicador,m.operador==='max'?'max':'min',SIM61.includes(m.indicador)?1:m.indicador==='tesouro'?entre(m.alvo,0,900):m.indicador==='pib'?entre(m.alvo,-2,9):['aliados','anexados'].includes(m.indicador)?entre(m.alvo,1,10):entre(m.alvo,5,92)]).slice(0,4)
  const prazo=entre(r.prazo_meses,0,96);o.prazo=prazo&&prazo<12?12:prazo;o.fim=o.metas.length&&o.metas.every(m=>avancoMeta(m)===1)&&o.prazo?1:0
  const c=r.comeco||{};['trabalhadores','empresarios','estudantes','militares','congresso','exterior','instituicoes'].forEach((k,i)=>s.a[i]=clamp(Math.max(10,s.a[i]+entre(c[k],-25,20))))
  s.cash=Math.max(10,s.cash+entre(c.tesouro_bi,-100,150))
  for(const p of (Array.isArray(r.paises)?r.paises:[]).slice(0,5)){const i=paisDe(p?.pais);if(i>=0){const n=entre(p.apoio,-30,25);s.countries[i][1]=clamp(s.countries[i][1]+n);if(limpo(p.motivo))remember37(i,Math.sign(n),limpo(p.motivo,160))}}
  fato('Começo da história: '+limpo(r.abertura,300));persist()
 }catch{}
}
function resumoObjetivo(){
 const o=objetivo()
 if(!o)return ''
 return '<h3>'+escapeText(o.id==='livre'?'Jogo livre':o.nome)+'</h3><p class="pre">'+escapeText(o.abertura||o.frase||o.enredo||'')+'</p>'+(o.metas.length?'<ul class="lista61">'+o.metas.map(m=>'<li>'+metaTexto(m)+'</li>').join('')+'</ul>'+(o.prazo?'<p>'+(o.fim?'No fim de ':'Em até ')+o.prazo+' meses.</p>':''):'')
}

// ---------- prazos do Gabinete ----------
const SEM_PRAZO61=['Queimadas na Amazônia']
const MESES61={'Defesa Civil':2,Ruas:2,Agenda:2,Congresso:3,Itamaraty:3,Exterior:3,Ministério:3}
const chavePrazo=e=>agendaKey(e[1])
function prazo61(e){
 if(e[0]==='STF'||SEM_PRAZO61.includes(e[1]))return null
 const p=vida().prazos??={};const m=modo62().prazo;return m==null?null:p[chavePrazo(e)]??=s.m+Math.max(1,(MESES61[e[0]]||3)+m)
}
const urgente61=e=>{const p=prazo61(e);return p!=null&&p-s.m<=1}
const textoPrazo=e=>{const p=prazo61(e);return e[0]==='STF'?'Urgente':p==null?'Sem prazo':p<=s.m?'Último mês para responder':'Responder até '+date(p)}
function vencerPrazos(){
 const v=vida();v.prazos??={}
 const venceu=s.inbox.filter(e=>{const p=prazo61(e);return p!=null&&s.m>p})
 for(const e of venceu){
  const [src,titulo,,ef,j]=e
  s.inbox.splice(s.inbox.indexOf(e),1);markDecision(src,titulo,false)
  // Silêncio custa os dois maiores ganhos que a resposta traria, em sentido contrário.
  const perdas=(ef||[]).map((n,i)=>[i,n]).filter(([i,n])=>i>0&&i<8&&n>0).sort((a,b)=>b[1]-a[1]).slice(0,2),x=Array(9).fill(0)
  for(const [i,n] of perdas)x[i]=-Math.min(4,Math.ceil(n/2))
  if(perdas.length===0)x[5]=-1
  apply(x,'Sem resposta · '+titulo)
  semear('Você ignorou o pedido “'+titulo+'”',5,j!=null?cn(j):src)
  if(j!=null){s.countries[j][1]=clamp(s.countries[j][1]-5);s.safety.tension[j]=clamp(tension(j)+5);remember37(j,-1,'Brasília ignorou: '+titulo)}
  s.log.unshift([date(s.m),titulo+' • Sem resposta','O governo deixou o prazo passar. '+summary(x)])
  Diretor.notar('O presidente ignorou e deixou vencer o prazo de “'+titulo+'”'+(j!=null?', pedido por '+cn(j):'')+'. Quem esperava resposta está irritado.',true)
 }
 const vivos=new Set(s.inbox.map(chavePrazo));for(const k of Object.keys(v.prazos))if(!vivos.has(k))delete v.prazos[k]
 if(venceu.length)toast(venceu.length===1?'Prazo vencido · '+venceu[0][1]:venceu.length+' pedidos venceram sem resposta')
}
function fimDoMes(){
 if(!s.vida)return
 vencerPrazos();conferirObjetivo();brotar();planosMes64();mesImperio74();mesEstados87();mesVazamento92();mesPessoal95();mesForum98();mesEventos100();mesPotencia();mesEx104();mesProtesto105();mesRomance111();mesCongresso110();mesPastas112();mesPovo114();foraMes()
}
// ---------- tempo com o celular aberto ----------
let meio61=0
const noCelular61=()=>device52?!modal.open:modal.open&&!!modal.querySelector('.handset:not(:has(.fala61))')
function tempoNoCelular(){
 // Metade da velocidade. Batalhas e avisos de tela esperam o presidente voltar ao mapa.
 if(!noCelular61()||clockStatus()||(meio61=1-meio61))return
 const f=document.activeElement
 worldTick()
 if(--s.remaining>0)return
 if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)&&f.value&&f.id!=='find38'){s.remaining=3;return}
 s.remaining=monthSeconds();month();persist();atualizarTopo()
 if(device52){const a=$('aside'),y=a.scrollTop;render();a.scrollTop=y}
 toast('Novo mês · '+date(s.m))
 const h=$('.handset .status38');if(h&&!device52){h.insertAdjacentHTML('afterend','<div class="mes61" role="status">Novo mês · '+date(s.m)+'</div>');setTimeout(()=>document.querySelectorAll('.mes61').forEach(x=>x.remove()),3500)}
}
