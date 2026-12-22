// Publicações ficam na própria partida. Nenhum dado sai do navegador.
const authors=[
 ['Lia Paes','Trabalhadora · Recife','Povo'],
 ['Davi Mota','Comerciante · Manaus','Povo'],
 ['Bia Torres','Estudante · Curitiba','Povo'],
 ['Rui Luz','Agente de segurança · Goiânia','Povo'],
 ['Dep. Rosa Lins','Câmara · PE','Política'],
 ['Sen. Bento Vale','Senado · RS','Política'],
 ['Correio do Cerrado','Brasília · Brasil','Imprensa'],
 ['Folha da Guanabara','Rio de Janeiro · Brasil','Imprensa'],
 ['El Faro Austral','Buenos Aires · Argentina','Exterior'],
 ['La Voz Andina','Santiago · Chile','Exterior'],
 ['Mara Reis','Enfermeira · Belém','Povo'],
 ['El Pulso del Plata','Montevidéu · Uruguai','Exterior'],
 ['República Federativa do Brasil','@Brasil · Perfil oficial','Governo']
]
for(const [,name] of neighbors)authors.push(['Delegação • '+name,'Diplomacia','Exterior'])
const courtAuthor=authors.push(['STF','Supremo Tribunal Federal','Política'])-1
function courtComment(law){
 initPulse()
 post(courtAuthor,law.title,law.decree
  ? 'Questionamos a imposição desta medida sem debate legislativo. O Supremo não tem poder para suspender seus efeitos.'
  : 'O Supremo pede a revisão da medida pelo Congresso. Esta manifestação não altera a vigência da lei.',date(s.m),null,{thread:law.pulseId})
}
const concerns=[
 ['Fila nos hospitais','Minha mãe chegou cedo ao posto e ficou sem consulta. Quando vem o reforço?',10,[-6,5,0,1,0,1,0,0,0],'Financiar um mutirão de consultas nos hospitais públicos.'],
 ['Ônibus lotados','Hoje deixei dois ônibus passarem de tão cheios. Precisamos de mais linhas no horário de pico.',0,[-5,4,1,3,0,1,0,0,.1],'Ampliar a frota de ônibus nas capitais.'],
 ['Internet nas escolas','O laboratório ganhou computadores, mas a internet ainda cai toda aula. Quem resolve?',2,[-4,1,2,6,0,1,0,0,.1],'Conectar escolas públicas à rede de fibra óptica.'],
 ['Rondas nos bairros','A equipe aqui cobre três bairros com uma viatura. Queremos reforço no turno da noite.',3,[-4,2,1,0,5,1,0,0,0],'Reforçar as equipes de patrulhamento noturno.'],
 ['Frete para o Norte','O frete ficou mais caro que a mercadoria. Como a gente vai manter os preços?',1,[-7,2,6,0,0,1,0,0,.2],'Subsidiar o transporte fluvial de cargas na região Norte.']
]
function post(author,topic,text,when=date(s.m),issue=null,meta={}){
 const item={author,topic,text,when,issue,...meta}
 if(author===12)return deliver(item)
 enqueue44(item)
}
let pulseTimer
function schedulePulse(){
 clearTimeout(pulseTimer)
 if(document.hidden||document.body.classList.contains('opening')||!s.pendingPosts?.length)return
 const next=Math.max(s.next44||0,Math.min(...s.pendingPosts.map(q=>q.due)))
 pulseTimer=setTimeout(flushPulse,Math.max(0,next-Date.now()))
}
function flushPulse(){
 if(document.hidden||document.body.classList.contains('opening'))return
 const latest=next44()
 if(latest)deliver(latest)
 if(latest){
  const fresh=s.unread
  if(tab===8){
   s.unread=0
   const aside=$('aside'),top=aside.scrollTop,before=aside.scrollHeight
   pulse(fresh,true)
   if(top>20)aside.scrollTop=top+aside.scrollHeight-before
  }else if(!modal.open&&!s.quiet44){
   toast('Pulso')
   $('output').innerHTML=btn('◉ '+escapeText(authors[latest.author][0])+' · '+escapeText(latest.text.slice(0,82))+(latest.text.length>82?'…':''),'go(8)','flash')
  }
  $('.pulseButton').outerHTML=pulseButton()
  if(modal.open&&modal.dataset.conversation){
   const top=modal.scrollTop
   discussion(+modal.dataset.conversation)
   modal.scrollTop=top
  }
  persist()
 }
 schedulePulse()
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)flushPulse()})
function pulseHistory(){return s.posts.concat(s.officialArchive||[])}
function deliver(item){
 if(item.clip53)audience53(item)
 s.posts.unshift(item)
 if(s.posts.length>150){
  const old=s.posts.pop()
  if(isRepost(old))(s.repostArchive??=[]).unshift(stamp(old))
  else if(old.author===12||old.thread&&byId(old.thread)?.author===12){
   const archive=s.officialArchive??=[]
   archive.unshift(stamp(old))
   if(archive.length>600)archive.pop()
  }
 }
 s.unread=Math.min(s.posts.length,(s.unread||0)+1)
}
function initPulse(){
 if(s.posts)return
 s.posts=[]
 for(const [d,t,b] of s.log.slice(0,15).reverse())deliver({author:6,topic:t,text:b,when:d})
 if(!s.posts.length)deliver({author:7,topic:'Brasil em números',text:'Aprovação em '+approval()+'%. O PIB está em '+signed(s.gdp)+'%.',when:date(s.m)})
}
const pick=a=>a[Math.floor(Math.random()*a.length)]
function street(){
 const options=concerns.filter(([title,,,,body])=>!pendingAgenda(title)&&title!==s.lastIssue&&!skipAgenda(title,s.m,body))
 if(!options.length)return
 const [title,text,id,v,body]=options.find(c=>s.security<40&&c[2]===3||s.budget[4]<5&&c[2]===10||s.budget[2]<5&&c[2]===2)||pick(options)
 s.lastIssue=title
 const ref='ruas-'+s.m+'-'+title
 s.inbox.push(['Ruas',title,body,v,null,null,false,ref])
 post(id,title,text,date(s.m),ref)
}
function reportPulse(title,body,v,notice){
 initPulse()
 const topic=title.split(' • ')[0]
 if(topic==='Balanço mensal'){
  if(s.m%3===0)post(pick([6,7]),'Radar econômico','PIB em '+signed(s.gdp)+'%, com R$ '+treasury()+' bi no Tesouro. '+body)
  if(s.m%2===1)street()
  return
 }
 if(title.startsWith('Posse de ')){
  post(4,'Posse','Presidente '+s.name+', a Câmara aguarda sua primeira decisão sobre “'+s.inbox[0][1]+'”.')
  post(0,s.scenario,'O governo começa com '+approval()+'% de aprovação. Qual das três prioridades sai primeiro?')
  return
 }
 const speech=topic==='Pronunciamento'
 const law=notice?.law
 let root
 if(notice||speech){
  const text=speech?title.slice('Pronunciamento • '.length):law?law.body+(law.duration&&!law.ementa?' Prazo de vigência em meses — '+law.duration+'.':''):notice.text||body
  root=stamp({author:12,topic:speech?'Presidente '+s.name:title,text,when:date(s.m)})
  deliver(root)
  if(speech)publicMemory(text)
  if(law){law.pulseId=root.uid;rememberLaw(law)}
 }
 // Cada reação recebe o identificador do comunicado no momento do agendamento.
 const comment=(author,label,text)=>post(author,label,text,date(s.m),null,{thread:root?.uid})
 if(law){
  const [id,text]=angle44(law)
  post(id,title,text,date(s.m),null,{thread:root.uid,priority44:true,tracked44:s.laws.indexOf(law)})
  reaction53(law)
  return
 }
 if(!speech&&!notice?.question&&!body.includes('votação')){
  const lead=law?.body?.startsWith('Art.')?law.body.split('\n')[0].slice(0,160)+' ':''
  comment(pick([6,7]),title,lead+(v?body.split(' · ').slice(0,2).join(' · '):body))
 }
 if(notice?.question)comment(pick([0,1,2,social,social+1]),title,notice.question)
 if(!v){
  if(topic==='Orçamento alterado'){
   const i=s.budget.reduce((a,x,j)=>x<s.budget[a]?j:a,0)
   comment(5,'Orçamento','Só R$ '+s.budget[i]+' bi por mês para '+sectors[i]+'? Vou pedir explicações na comissão.')
  }else if(body.includes('votação'))comment(4,topic,'O texto chegou à Câmara. A base tem '+s.a[4]+'% de apoio. Vamos discutir emendas antes da votação.')
  return
 }
 contextReactions(title,topic,v,comment,law)
 const votes=v[5]
 if(votes||v[7])comment(pick([4,5]),title,(v[7]<-6?'Vamos cobrar respeito às instituições. ':votes>0?'A base saiu fortalecida dessa decisão. ':'Vou cobrar explicações do Executivo. ')+'Apoio ao governo no Congresso em '+s.a[4]+'%.')
 if(title.startsWith('Missão • ')||topic==='Missão comercial'||topic==='Proposta da Argentina'){
  const partner=neighbors.findIndex(n=>title.includes(n[1]))
  if(partner>=0){
   const id=authors.findIndex(([name])=>name==='Delegação • '+neighbors[partner][1])
   comment(id,title,v[6]>0?'Recebemos com satisfação a iniciativa brasileira. Nossa equipe já prepara uma rodada de conversas.':'Lamentamos o impasse com Brasília. Vamos reavaliar as condições da parceria.')
  }
 }
 if(v[6]||v[8]||topic==='Missão'){
  const name=neighbors.find(n=>title.includes(n[1]))?.[1]
  comment(name==='Argentina'?8:name==='Uruguai'?11:pick([8,9,11]),title,(v[6]<0?'A decisão de Brasília preocupa parceiros comerciais. ':v[6]>0?'A iniciativa brasileira abre espaço para novas negociações. ':'Mercados regionais acompanham a economia brasileira. ')+'O apoio externo ao Brasil está em '+s.a[5]+'%.')
 }
}
function pulseButton(){
 return btn('<span aria-hidden="true">◉</span> Pulso'+(s.unread?' <em>'+s.unread+'</em>':''),'go(8)','pulseButton')
}
function openGovernment(){
 tab=8
 filter=6
 render()
 $('aside').scrollTop=0
}
// Reuse unchanged cards when a new post arrives while the player is reading.
let cards50=new Map()
function pulse(count,refresh=false){
 const comments=new Map(),cards=new Map()
 for(const p of pulseHistory())if(p.thread&&p.author!==12)comments.set(p.thread,(comments.get(p.thread)||0)+1)
 const tabs=['Tudo','Povo','Política','Imprensa','Exterior','Repostados','Governo','Influenciadores']
 const mine=tabs[filter]==='Repostados'
 const profile=tabs[filter]==='Governo'
 const list=mine?reposts():profile?pulseHistory().filter(p=>p.author===12&&!isRepost(p)):s.posts
 const banner='<article class="govBanner"><b>🇧🇷 República Federativa do Brasil</b><br><small>@Brasil · Presidente '+escapeText(s.name)+'</small><p>Comunicados, pronunciamentos e respostas oficiais</p></article>'

 const creators=filter===7
 const header=btn('Estúdio · Pesquisas e transmissões','hub49(5)','worldLink')+'<div class="row"><h2>Pulso</h2>'+btn('Ritmo · '+rates44[pace44()][0],'preferences44()','link')+btn('Pronunciar-se','speech()','link')+'</div><small>Vozes e jornais fictícios · '+s.posts.length+' publicações</small>'+(profile||creators?'':pulseTop())+'<div class="tabs pulseTabs">'+tabs.map((n,i)=>btn(n,n==='Governo'?'openGovernment()':'filter='+i+';render()',filter===i?'active':'')).join('')+'</div>'+(profile?banner:creators?panel53():'')
 list.forEach(({author,topic,text,when,issue},i)=>{
  const [name,info,group]=authors[author]
  if(creators?!voices53.includes(author):!mine&&filter&&tabs[filter]!==group)return
  const idx=issue?s.inbox.findIndex(e=>e[7]===issue):-1
  const initials=author===12?'🇧🇷':name.replace(/^(Dep.|Sen.) /,'').split(' ').map(w=>w[0]).slice(0,2).join('')
  const id=stamp(list[i]).uid
  cards.set(String(id),`<article class="publication" data-post="${Number(id)}"><div class="byline"><span class="avatar a${tabs.indexOf(group)}">${initials}</span><div>${author===12?btn(name,'openGovernment()','link govName'):btn(escapeText(name),'publicProfile('+author+')','link person29')}<br><small>${bio53(author)}</small></div><small>${when}</small></div>${card53(list[i])}<h3>${list[i].viral?'🔥 #'+subject(topic+' '+text)[1].replaceAll(' ','')+' · ':''}${escapeText(topic)}</h3><p>${escapeText(text)}</p>${!mine||s.posts.includes(list[i])?toolsFor(list[i],comments):btn('Desfazer repost','reviewRepost('+list[i].uid+',true)','link')}${idx>=0?btn('Analisar pedido →','eventView('+idx+')','link'):issue?'<small>Pedido respondido</small>':''}</article>`)
 })
 if(!cards.size)cards.set('empty','<p data-post="empty">'+(mine?'Você ainda não repostou nada nesta partida.':'Ainda não há publicações nesta categoria.')+'</p>')
 const fresh=!mine&&!profile?new Set(list.slice(0,count).map(p=>String(p.uid))):new Set()
 const previous=cards50
 cards50=cards
 const feed=$('#feed50')
 if(!refresh||!feed){
  const html='<div id="pulseHead50">'+header+'</div><div id="feed50">'+Array.from(cards,([key,html])=>fresh.has(key)?html.replace('class="publication"','class="publication fresh50"'):html).join('')+'</div>'
  if(refresh)$('aside').innerHTML=html
  return html
 }
 const tabBar=feed.previousElementSibling.querySelector('.pulseTabs')
 const scroll=tabBar.scrollLeft
 feed.previousElementSibling.innerHTML=header
 feed.previousElementSibling.querySelector('.pulseTabs').scrollLeft=scroll
 for(const node of Array.from(feed.children)){
  const key=node.dataset.post
  if(!cards.has(key)||cards.get(key)!==previous.get(key))node.remove()
 }
 let cursor=feed.firstElementChild
 for(const [key,html] of cards){
  if(cursor?.dataset.post===key)cursor=cursor.nextElementSibling
  else if(cursor)cursor.insertAdjacentHTML('beforebegin',html)
  else feed.insertAdjacentHTML('beforeend',html)
 }
 for(const node of feed.children)node.classList.toggle('fresh50',fresh.has(node.dataset.post))
}
