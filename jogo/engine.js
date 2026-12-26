const neighbors=[
 ['ARG','Argentina',2.6,68,260,665],['URY','Uruguai',2.1,78,398,704],['PRY','Paraguai',2.4,65,345,535],['BOL','Bolívia',2,62,240,415],['PER','Peru',3.1,71,78,312],['COL','Colômbia',2.8,58,103,100],['VEN','Venezuela',1.1,46,225,58],['CHL','Chile',2.5,70,144,605],['GUY','Guiana',4.2,59,332,54],['SUR','Suriname',1.9,61,421,69],['ECU','Equador',2.2,60,48,180]]
const groups=['Trabalhadores','Empresários','Estudantes','Forças de segurança','Congresso','Comunidade internacional','Instituições democráticas']
const regimes=['Democracia','Presidencialismo forte','Ditadura','Ditadura de mão de ferro']
const economies=['Mista','Capitalista','Socialista','Comunista']
const sectors=['Exército','Polícia','Educação','Tecnologia','Saúde','Programa espacial','Inteligência']
const projects=[
 ['Defesa integrada','Modernizar a defesa eleva o apoio das forças de segurança.',4,5],
 ['Polícia comunitária','Aumenta a segurança e a confiança dos trabalhadores.',3,4],
 ['Escolas em tempo integral','Eleva o apoio estudantil e a produtividade.',4,6],
 ['IA brasileira','Centros de pesquisa elevam a produtividade nacional.',5,5],
 ['Hospitais regionais','Melhora o atendimento e o apoio das famílias.',4,6],
 ['Agência Espacial Brasileira','Cria a agência e lança um satélite nacional. Melhora a previsão de enchentes e o prestígio externo.',6,4],
 ['Agência Brasileira de Inteligência','Cria a agência e uma rede de análise que revela a próxima pauta no Gabinete.',4,3]]
const catalog=[
 ['Congresso','Energia solar popular','Deputados propõem subsídios para instalar painéis solares em casas de baixa renda.',[-6,4,-1,3,0,3,1,0,.1]],
 ['Agenda','Visita a Recife','Visite o Porto Digital e converse com pesquisadores sobre investimentos em tecnologia.',[-1,1,2,3,0,1,0,0,.1]],
 ['Itamaraty','Proposta da Argentina','Buenos Aires propõe reduzir tarifas para produtos agrícolas.',[-2,-1,4,0,0,1,3,0,.3],0],
 ['Congresso','Piso dos professores','Reajuste nacional dos salários da rede pública.',[-9,3,-2,7,0,3,0,0,.1]],
 ['Defesa Civil','Enchentes no Sul','Governadores pedem recursos para reconstruir moradias.',[-10,6,0,1,1,2,1,0,0]],
 ['Exterior','Acordo com a União Europeia','Reduza tarifas de importação em troca de acesso ao mercado europeu.',[-3,-3,6,1,0,-2,5,0,.4]],
 ['Congresso','Crédito industrial','Um fundo para pequenas fábricas pode acelerar contratações.',[-7,2,6,0,0,2,0,0,.3]],
 ['Agenda','Fórum de segurança','Reúna governadores para integrar as polícias estaduais.',[-3,1,0,0,5,2,0,0,0]],
 ['Congresso','Imposto sobre dividendos','Tribute dividendos para ampliar a arrecadação federal.',[12,3,-7,1,0,-2,-1,0,-.2]],
 ['Exterior','Parceria orbital','Um consórcio asiático oferece bolsas para engenheiros brasileiros.',[-5,0,2,6,0,0,4,0,.2]]]
const initial=()=>({m:0,cash:180,gdp:2.3,a:[68,60,66,62,55,64,80],reg:0,eco:0,
 budget:[5,4,7,4,8,1,1],progress:sectors.map(()=>0),running:[],countries:neighbors.map(n=>n.slice(2,4)),
 inbox:catalog.slice(0,3),laws:[],log:[],queue:[],speech:-1,changed:-1,security:60,science:42})
const key='mandato.v1',clamp=x=>Math.min(100,Math.max(0,Math.round(x))),round=x=>Math.round(x*10)/10
let s=initial()
const date=m=>new Date(2027,m,1).toLocaleDateString('pt-BR',{month:'short',year:'numeric'}).replace('. de','')
const approval=()=>clamp(s.a.slice(0,4).reduce((a,b)=>a+b)/4)
const unlimited=()=>s.mods?.money===true
const canPay=cost=>unlimited()||s.cash>=cost
const treasury=(cost=0)=>unlimited()?'∞':s.cash-cost
function transfer(amount){if(!unlimited())s.cash+=amount}
const income=()=>Math.round(29+s.gdp+[0,2,-1,-2][s.eco])
const balance=()=>{const n=income()+(typeof devNet==="function"?devNet():0)-s.budget.reduce((a,b)=>a+b);return unlimited()?Math.max(0,n):n}
function log(title,body,v,notice){if(typeof Diretor!=='undefined')Diretor.notar(title+' — '+body+(notice?.law?' TEXTO DA LEI: '+notice.law.body.slice(0,4500):notice?.text?' '+notice.text.slice(0,300):''),!!(v||notice));if(typeof reportPulse==="function")reportPulse(title,body,v,notice);s.log.unshift([date(s.m),title,body]);s.log.length=Math.min(200,s.log.length)}
function apply(v,reason='Decisão de governo',pesado=false){
 if(!pesado)v=ajustarModo(v)
 const previous=s.a[6]
 transfer(v[0]);s.a=s.a.map((n,i)=>clamp(n+v[i+1]));s.gdp=round(Math.max(-8,Math.min(12,s.gdp+v[8])))
 if(typeof institution44==='function')institution44(reason,s.a[6]-previous)
}
function respond(title,v,notice){
 v=ajustarModo(v)
 apply(v,title,true)
 log(title,summary(v)||'Sem mudança imediata nos indicadores.',v,notice)
}
const signed=x=>(x>0?'+':'')+String(x).replace('.',',')
const summary=v=>v.map((n,i)=>n?([ 'Tesouro',...groups,'PIB'][i]+' '+signed(n)+(i===0?' bi':' p.p.')):'').filter(Boolean).join(' · ')
const themes=[
 ['Fronteiras','fronteira estrangeiro imigracao entrada migrante visto turista imigração fechar proibir ingresso',[-3,2,-6,-4,5,-4,-9,-5,-.5]],
 ['Educação','escola faculdade ensino professor educacao universidade estudante creche bolsa',[-8,3,-1,7,0,2,1,0,.1]],
 ['Saúde','saude hospital remedio vacina medico sus farmacia',[-9,6,0,2,0,2,0,0,0]],
 ['Segurança','seguranca policia exercito crime militar arma prisao defesa soldado',[-7,1,1,-3,7,1,-1,-2,0]],
 ['Tributação','imposto taxa tributo renda taxar arrecadar icms iva',[10,-3,-6,-1,0,-2,0,0,-.3]],
 ['Tecnologia','tecnologia satelite espacial nasa ciencia inteligencia pesquisa foguete inovacao',[-8,0,4,5,0,1,3,0,.3]],
 ['Direitos civis','censura imprensa censurar eleicao protesto manifestacao jornal congresso stf fechar partido',[-2,-6,-4,-8,4,-9,-9,-14,-.4]],
 ['Meio ambiente','floresta amazonia ambiental energia solar verde desmatamento clima',[-5,1,-3,5,0,1,5,0,.1]],
 ['Trabalho','salario emprego aposentadoria jornada trabalhador auxilio moradia transporte aluguel beneficio',[-7,6,-4,3,0,1,0,0,.1]],
 ['Economia','comercio empresa exportacao privatizar industria importacao investimento mercado',[-4,1,5,0,0,2,3,0,.3]],
 ['Administração pública','',[-2,1,-1,0,0,1,0,0,0]]]
const normalize=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
// Classificador local de vizinho mais próximo com vetores de trigramas.
const examples=[
 ['fechar fronteiras para estrangeiros','proibir entrada de turistas','controle migratório e vistos','ninguém mais entra no brasil','liberar imigração de refugiados'],
 ['ensino em tempo integral','construir escolas','aumentar salário de professores','bolsas universitárias','alfabetização nas creches'],
 ['ampliar atendimento médico','leitos nos hospitais','remédios gratuitos pelo sus','vacinação infantil','postos de saúde'],
 ['combater violência nas ruas','mais policiais nas cidades','investir no exército','financiar forças armadas','segurança pública'],
 ['reduzir carga tributária','impostos sobre grandes fortunas','isentar imposto de renda','taxar os ricos','aumentar tributos federais'],
 ['criar uma nasa brasileira','financiar inteligência artificial','programa espacial e satélites','internet para todos','pesquisa científica'],
 ['fechar congresso','suspender eleições','censurar jornais','proibir protestos','liberdade de imprensa','fechar o stf'],
 ['preservar amazônia','combater desmatamento','energia limpa e renovável','painéis solares','proteção das florestas'],
 ['reajustar salário mínimo','reduzir jornada de trabalho','moradia popular','auxílio para famílias','fim da escala 6x1','transporte gratuito'],
 ['estimular exportações','abrir comércio','crédito para pequenas empresas','privatizar estatais','investir na indústria']
]
function vector(t){
 const v=new Map()
 for(const w of normalize(t).match(/[a-z0-9]{3,}/g)||[]){
  if('quero para dos das uma por hoje brasil criar lei seja que fazer mais todos'.split(' ').includes(w))continue
  v.set(w+'!',2)
  for(let j=0;j<w.length-2;j++)v.set(w.slice(j,j+3),1)
 }
 return [v,Math.sqrt([...v.values()].reduce((a,x)=>a+x*x,0))||1]
}
const training=examples.flatMap((phrases,i)=>[...phrases,...themes[i][1].split(' ')].map(t=>[i,...vector(t)]))
function classify(text){
 const [v,n]=vector(text)
 let best=.19,id=themes.length-1
 for(const [i,u,m] of training){
  let dot=0
  for(const [k,val] of u)dot+=val*(v.get(k)||0)
  const score=dot/(n*m)
  if(score>best){id=i;best=score}
 }
 return id
}
function draft(text){
 const id=typeof patrolText==='function'&&(patrolText(text)||lawTags(text).length)?3:classify(text),t=normalize(text)
 const days=t.match(/(\d+)\s*(dia|mes|ano)/)
 const duration=days?Math.ceil(+days[1]*({dia:1/30,mes:1,ano:12}[days[2]])):0
 const reverse=id===0?/reabr|liber|permit|abrir/.test(t):/reduz|cort|diminu|abol|elimin|revog|exting/.test(t)
 let body=text.trim().replace(/^(eu )?(quero|desejo|pretendo|vamos) (que )?/i,'').replace(/[.!]+$/,'')
 if(id===0&&/entrada|ninguem mais entra|fechar (as )?fronteiras/.test(t))body='Fica '+(reverse?'autorizada':'suspensa')+' a entrada de estrangeiros em território brasileiro'+(days?' por '+days[0]+(t.slice(days.index+days[0].length).match(/^e?s/)?.[0]||''):'')
 else body='Fica estabelecida a seguinte diretriz nacional: '+body
 return {id,reverse,duration,body:'Art. 1º '+body+'.\n\nArt. 2º Esta medida entra em vigor na data de sua publicação.'}
}
function releaseCourtCases(){
 if(!(typeof advisory==="function"?advisory():s.reg===3)||!s.inbox.some(e=>e[0]==='STF'))return false
 for(const e of s.inbox){
  if(e[0]!=='STF')continue
  for(const law of grupoSTF125(e))if(law.status==='Sob contestação'){
   law.status='Em vigor'
   if(typeof courtComment==='function')courtComment(law)
  }
 }
 s.inbox=s.inbox.filter(e=>e[0]!=='STF')
 return true
}
function decideLaw(l){
 if(l.lote)return valeLote125(l)
 if(typeof snapshot44==='function')l.before44=snapshot44()
 if(s.dev&&patrolText(l.body))s.dev.override=null
 l.status='Em vigor';l.start=s.m;if(l.ementa)l.signer=s.name;l.address='pending';if(typeof scene40==='function')setTimeout(()=>scene40(1,l.title),50);Som.tocar('lei')
 respond(l.title+' • Em vigor',l.v,{law:l});leiProtesto105(l);marco115('lei','Entra em vigor: '+l.title,2)
 if(l.ia)efeitoExterior(l,1)
 else if(l.id===0)s.countries.forEach(c=>c[1]=clamp(c[1]+l.v[6]))
 if(typeof advisory==="function"?advisory():s.reg===3){
  if(typeof courtComment==='function')courtComment(l)
  return
 }
 if(l.decree||(l.ia?l.ia.stf:[0,6].includes(l.id))){
  l.status='Sob contestação'
  s.inbox.unshift(['STF',l.title,'O Supremo questiona a constitucionalidade da medida. Decida antes de avançar o mês.',null,null,s.laws.indexOf(l)])
 }
}
function repeal(l,status){
 l.status=status
 apply(l.v.map((n,i)=>i?-n:0),status+' · '+l.title)
 if(l.ia)efeitoExterior(l,-1)
 else if(l.id===0)s.countries.forEach(c=>c[1]=clamp(c[1]-l.v[6]))
 log(l.title,status+' • Efeitos políticos e econômicos revertidos. Gastos já realizados foram mantidos.',null,{text:'A medida “'+l.title+'” deixou de vigorar. Motivo — '+status+'.'})
}
// Identidades estáveis para propostas, inclusive nos saves anteriores ao registro de decisões.
function agendaKey(t=''){
 const text=normalize(t).replace(/\s+n[º°o.]?\s*\d+\s*$/,'').replace(/[^a-z0-9]+/g,' ').trim()
 if(/^(internet (nas|para as|em) escolas( publicas)?|conectar escolas publicas a rede de fibra optica)$/.test(text))return 'internet nas escolas'
 return text
}
function lawTextKey(text=''){
 return agendaKey(normalize(text).replace(/^\s*art\.\s*1[º°.]?\s*/,'').replace(/^fica estabelecida a seguinte diretriz nacional:\s*/,'').replace(/\s*art\.\s*2[º°.]?\s*esta medida entra em vigor na data de sua publicacao\.?\s*$/,''))
}
const liveLaw=l=>['Em vigor','Sob contestação','Na Câmara'].includes(l.status)
function matchingLaw(title,body){
 const key=agendaKey(title),content=lawTextKey(body)
 return s.laws.find(l=>liveLaw(l)&&(
  key&&(agendaKey(l.title)===key||agendaKey(l.ideaTitle)===key||lawTextKey(l.comparison||l.body)===key)||
  content&&lawTextKey(l.comparison||l.body)===content))
}
function sameDraft(a,b){
 const text=lawTextKey(a.comparison||a.body)
 return !!text&&text===lawTextKey(b.comparison||b.body)&&Number(a.duration||0)===Number(b.duration||0)&&!!a.reverse===!!b.reverse
}
function archivePendingCopies(){
 // Preservar os índices usados em processos do STF e no histórico.
 const existing=s.laws.filter(l=>liveLaw(l)&&l.status!=='Na Câmara')
 for(const l of s.laws)if(l.status==='Na Câmara'){
  if(existing.some(other=>sameDraft(l,other)))l.status='Arquivada por duplicidade'
  else existing.push(l)
 }
}
function permanentProposal(src,title){
 return ['Congresso','Ruas','Ministério','Exterior','Itamaraty'].includes(src)&&
 !['Greve no transporte','Protestos nas capitais','Refúgio temporário'].includes(title)&&!title.startsWith('Missão comercial')
}
function markDecision(src,title,approved){
 if(src==='STF')return
 const key=agendaKey(title)
 s.decisions??={}
 if(s.decisions[key]===-1)return
 s.decisions[key]=approved&&permanentProposal(src,title)?-1:s.m+(approved?12:6)
}
function skipAgenda(title,m=s.m,body=''){
 const key=agendaKey(title),until=s.decisions?.[key]
 return until===-1||until>m||!!matchingLaw(title,body)
}
function pendingAgenda(title){
 return s.inbox.some(e=>e[0]!=='STF'&&agendaKey(e[1])===agendaKey(title))
}
function cleanAgenda(){
 const seen=new Set()
 s.inbox=s.inbox.filter(([src,title,body])=>{
  if(src==='STF')return true
  const key=agendaKey(title)
  if(seen.has(key)||skipAgenda(title,s.m,body))return false
  seen.add(key);return true
 })
}
function restoreAgenda(){
 archivePendingCopies()
 s.decisions??={}
 for(const [key,value] of Object.entries(s.decisions)){
  if(value===-1||s.decisions[agendaKey(key)]==null)s.decisions[agendaKey(key)]=value
 }
 const templates=[...catalog,...localEvents,...concerns.map(([name,,,,body])=>['Ruas',name,body])]
 const approved=new Set([...s.log.map(row=>row[1]),...(s.posts||[]).map(p=>p.topic),...(s.officialArchive||[]).map(p=>p.topic)]
  .filter(t=>typeof t==='string'&&/\s*•\s*aprovad[ao]$/i.test(t)).map(t=>agendaKey(t.split('•')[0])))
 for(const [src,title,body] of templates){
  const key=agendaKey(title)
  if(!permanentProposal(src,title)){
   if(s.decisions[key]===-1)s.decisions[key]=s.m+12
   continue
  }
  if(approved.has(key)||s.laws.some(l=>!['Na Câmara','Rejeitada','Arquivada por duplicidade'].includes(l.status)&&(agendaKey(l.title)===key||lawTextKey(l.comparison||l.body)===lawTextKey(body))))markDecision(src,title,true)
 }
 if(s.orbit?.covered.length===27)markDecision('Ruas','Internet nas escolas',true)
 cleanAgenda()
}
catalog.push(
 ['Congresso','Farmácia itinerante','Levar medicamentos a comunidades distantes dos centros urbanos.',[-4,4,0,1,0,2,0,0,0]],
 ['Congresso','Primeiro emprego','Oferecer vagas de aprendizagem remunerada a jovens da rede pública.',[-5,3,2,4,0,2,0,0,.1]],
 ['Congresso','Corredores de fauna','Construir passagens seguras para animais em rodovias federais.',[-3,1,-1,2,0,1,3,0,0]],
 ['Congresso','Bibliotecas abertas','Abrir bibliotecas públicas à noite e aos fins de semana.',[-2,2,0,4,0,1,0,0,0]],
 ['Congresso','Alertas de enchente','Instalar sirenes e medidores nos rios de áreas de risco.',[-4,3,0,0,2,2,0,0,0]],
 ['Congresso','Bolsas aeroespaciais','Financiar estudantes de engenharia em centros de pesquisa espacial.',[-3,0,2,5,0,1,2,0,0]]
)
function nextEvent(m=s.m){
 let i=(Math.ceil(m/2)+2)%catalog.length
 if(m%2===0){
  const j=(m/2+2)%neighbors.length
  return ['Itamaraty','Missão comercial • '+neighbors[j][1],s.countries[j][1]<45?'Relações tensas. O parceiro exige concessões para retomar negócios.':'Delegação propõe ampliar a exportação de produtos brasileiros.',[s.countries[j][1]<45?-8:-3,2,4,0,0,1,3,0,.2],j]
 }
 for(let n=0;n<catalog.length;n++){
  const item=catalog[(i+n)%catalog.length]
  // Enchente existe, mas não logo depois da posse.
  if(item[1]==='Enchentes no Sul'&&m-posse70()<6)continue
  if(skipAgenda(item[1],m,item[2]))continue
  if(!pendingAgenda(item[1]))return structuredClone(item)
 }
 return ['Agenda','Reunião de ministros','Avalie o andamento dos projetos federais.',[0,0,0,0,0,1,0,0,0]]
}
const done=i=>s.progress[i]>=projects[i][2]
function month(){
 const before=approval(),net=balance(),obras=vivas85(),antes=[...s.a]
 s.m++;s.sem=1;transfer(net)
 if(typeof securityMonth==="function"){deliveries();securityMonth();foreignMonth()}
 const [army,police,edu,tech,health,space,intel]=s.budget
 s.security=clamp(s.security+Math.floor((army+2*police+intel-12)/3))
 s.science=clamp(s.science+Math.floor((tech*2+edu+space-14)/4))
 const trend=n=>Math.max(-3,Math.min(3,Math.round(n/3)))
 apply([0,trend(health-8)+(s.security<35?-3:0)+(!canPay(0)?-4:0),trend(tech-4),trend(edu-7),trend(army+police-9),!canPay(0)?-3:0,0,-s.reg,round((s.science-45)/150+(!canPay(0)?-.4:0)+(s.security-60)/200+(2-s.gdp)*.08)],'Efeito mensal · '+regimes[s.reg])
 // O país esquece parte da raiva com o tempo: quem está muito embaixo recupera devagar.
 s.a=s.a.map((n,i)=>i>5?n:n<20?n+2:n<42?n+1:n)
 for(const i of s.running){
  const [title,,need,min]=projects[i]
  if(done(i)||s.budget[i]<min)continue
  s.progress[i]=Math.min(need,s.progress[i]+Math.floor(s.budget[i]/min))
  if(done(i)){
   if(i===5)s.launchMonth=s.m
   if(i<=1)s.security=clamp(s.security+15)
   if([2,3,5].includes(i))s.science=clamp(s.science+12)
   respond(title+' • Concluído',[[0,0,1,0,12,1,1,0,0],[0,7,0,0,7,0,0,1,0],[0,3,0,10,0,0,0,0,.3],[0,0,8,6,0,0,3,0,.6],[0,12,0,3,0,1,0,0,.1],[0,1,4,6,0,0,9,0,.4],[0,0,0,0,5,3,1,0,.1]][i])
  }
 }
 archivePendingCopies()
 for(const l of s.laws){
  if(l.status==='Na Câmara'){
   const passou=votar110(l)
   if(passou)decideLaw(l)
   else if(passou===false){l.status='Rejeitada';if(!l.lote)log(l.title,'A Câmara rejeitou a proposta por falta de apoio.')}
  }else if(l.status==='Em vigor'&&l.duration&&s.m-l.start>=l.duration)repeal(l,'Prazo encerrado')
 }
 for(const [m,title,v] of s.queue)if(m===s.m)respond(title,v)
 s.queue=s.queue.filter(q=>q[0]>s.m)
 s.countries.forEach((c,i)=>{
  c[0]=round(Math.max(-6,Math.min(10,c[0]*.87+neighbors[i][2]*.13+(c[1]-60)/120+Math.sin(i+s.m)*.2)))
  c[1]=clamp(c[1]+(abertura70()?0:Math.trunc((s.a[5]-50)/16)))
 })
 const e=nextEvent()
 if(done(5)&&e[0]==='Defesa Civil'){e[3][0]=-4;e[2]+=' O satélite antecipou o alerta e poupou R$ 6 bi.'}
 if(!pendingAgenda(e[1])&&!skipAgenda(e[1],s.m,e[2]))s.inbox.push(e)
 if(s.m%12===7&&!skipAgenda('Queimadas na Amazônia')&&!s.inbox.some(e=>e[1]==='Queimadas na Amazônia')){
  s.fireStart=s.m
  s.inbox.push(['Defesa Civil','Queimadas na Amazônia','Brigadistas pedem apoio aéreo. A cada mês sem resposta, o fogo se espalha. Recusar deixa o combate por conta dos estados.',[-(done(5)?4:8),3,0,4,2,1,5,0,0]])
  log('Queimadas na Amazônia','A Defesa Civil pediu reforços para o combate ao fogo.')
 }else if(s.inbox.some(e=>e[1]==='Queimadas na Amazônia')){
  respond('Queimadas avançam na Amazônia',[-2,-2,0,-1,0,0,-2,0,-.1])
 }
 if(approval()<45&&!skipAgenda('Protestos nas capitais')&&!s.inbox.some(x=>x[1]==='Protestos nas capitais'))s.inbox.push(['Ruas','Protestos nas capitais','Manifestantes pedem redução da tarifa de ônibus.',[-9,8,-2,4,0,2,1,1,0]])
 if(typeof advanceDev==='function')advanceDev()
 if(typeof worldMonth==='function')worldMonth()
 if(typeof month53==='function')month53()
 if(s.safety?.history[0])s.safety.history[0].end=s.security
 if(typeof fimDoMes==='function')fimDoMes()
 // Vários problemas no mesmo mês não somam uma queda sem fim: cada grupo perde no máximo um tanto por virada.
 if(!s.fora){const p=typeof modo62==='function'?modo62().perda:1;s.a=s.a.map((n,i)=>i>6?n:Math.max(n,antes[i]-Math.max(1,Math.round((antes[i]>=40?4:antes[i]>=25?2:1)*p))))}
 conferir85(obras)
 log('Balanço mensal','Aprovação '+approval()+'% ('+signed(approval()-before)+' p.p.)'+(unlimited()?'. ':' · Saldo mensal '+signed(net)+' bi. ')+(!canPay(0)?'Dívida pública pressiona a economia. ':'')+(s.republic?.result||''))
}
