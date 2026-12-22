// Os índices anteriores dos perfis são mantidos para abrir partidas antigas.
const social=authors.length
authors.push(['Tiago Rosa','Caminhoneiro · Foz do Iguaçu','Povo'],['Cris Nobre','Criadora de conteúdo · Salvador','Povo'],['Diário da Base','Editorial governista','Imprensa'],['Ponto Crítico','Imprensa de oposição','Imprensa'],['Vera Diniz','Pesquisadora · São Luís','Povo'])
const subjects=[
 [/fronteir|imigra|entrada de estrangeir|turista/,'Fronteiras',social,'Trabalho no transporte internacional. Como fica a passagem de quem cruza a fronteira a trabalho?','Quais documentos vão pedir na fronteira? Preciso planejar minha próxima viagem.',-1],
 [/escola|educa|estudant|universi|professor/,'Educação',2,'Estudo no turno da noite. Minha turma também será atendida?','O que muda para as escolas do interior?',2],
 [/hospital|saude|consulta|medic|vacina/,'Saúde',10,'Quem já está na fila de atendimento precisa se cadastrar de novo?','O posto do bairro vai receber mais recursos?',4],
 [/facc|presidio|seguranca|polic|crime|ronda|exercito/,'Segurança',3,'Quando sai o primeiro balanço da segurança nos bairros?','Quem vai fiscalizar os resultados dessa medida?',1],
 [/imposto|tribut|taxa/,'Impostos',1,'A regra também vale para o pequeno comércio?','Como devo calcular o próximo recolhimento?',-1],
 [/espac|satelite|foguete|lunar|alcantara/,'Espaço',social+4,'As universidades brasileiras poderão participar das pesquisas?','Qual será o orçamento da próxima etapa do programa espacial?',5],
 [/tecnolog|pesquisa|inteligencia artificial|internet/,'Tecnologia',social+4,'Os resultados da pesquisa vão ficar disponíveis ao público?','Existe previsão de bolsas para os pesquisadores?',3],
 [/direito|imprensa|censura|liberdade|stf|eleic/,'Direitos civis',social+1,'A população vai poder questionar a medida em audiência pública?','Que garantia temos de que a regra será revista?',-1],
 [/ambient|floresta|queimada|desmatamento|energia solar/,'Meio ambiente',0,'Como vamos acompanhar o impacto ambiental na nossa região?','O governo vai publicar os resultados ambientais?',-1],
 [/salario|jornada|trabalhista|aposentadoria/,'Trabalho',0,'A mudança vale para quem trabalha em tempo parcial?','Como fica quem já tem contrato assinado?',-1],
 [/guerra|conflito|alianca|embargo|sancao|confronto/,'Diplomacia',social,'Tenho uma entrega internacional. Vai haver restrições ao comércio?','O governo pretende negociar uma saída pacífica?',-1],
 [/comercio|industria|empresa|export|frete|mercado/,'Comércio',1,'O pequeno comércio também poderá participar?','O custo do frete vai entrar na negociação?',-1],
 [/onibus|transporte|tarifa/,'Transporte',0,'O que muda para as linhas de ônibus da periferia?','Vai haver mais horários no fim do dia?',-1],
 [/.*/,'Governo',social+1,'Quando vamos ver o primeiro resultado?','Como o cidadão pode acompanhar essa decisão?',-1]
]
function subject(text){return subjects.find(a=>a[0].test(normalize(text)))}
function contextReactions(title,topic,v,comment){
 const [,tag,id,a,b]=subject(title)
 if(tag==='Governo')return
 const prev=s.posts.find(p=>p.author===id&&p.topic===title)
 if(!prev)comment(id,title,pick([a,b]))
}
function socialState(){
 return s.social??={seq:0,trust:{},promises:[],press:-1}
}
function stamp(p){
 if(!p.uid)p.uid=++socialState().seq
 if(p.likes==null){p.likes=Math.floor(Math.random()*42);p.shares=Math.floor(Math.random()*8)}
 return p
}
function byId(uid){return s.posts.find(p=>p.uid===uid)||s.officialArchive?.find(p=>p.uid===uid)}
function toolsFor(p,comments){
 stamp(p)
 const uid=p.uid
 if(p.author===12&&!isRepost(p)){
  const n=comments.get(uid)||0
  return '<div class="socialBar">'+btn(p.thread?'Ver conversa':'Comentários ('+n+')','discussion('+uid+')','link')+'</div>'
 }
 return '<div class="socialBar">'+btn((p.liked?'♥ ':'♡ ')+p.likes,'engage('+uid+',0)','link')+(isRepost(p)||p.shared?btn('Desfazer repost','reviewRepost('+uid+',true)','link'):btn('Repostar '+p.shares,'reviewRepost('+uid+',false)','link'))+
 (p.author!==12&&!p.answered?btn('Responder','compose('+uid+')','link'):'')+
 (p.thread||p.answered||p.shared?btn('Conversa','discussion('+uid+')','link'):'')+'</div>'
}
const repostTopic='Compartilhado pela Presidência'
const repostReaction='A Presidência repassou essa publicação. Isso significa que vai agir?'
const isRepost=p=>p.author===12&&p.topic===repostTopic&&!!p.thread
function reposts(){return s.posts.filter(isRepost).concat(s.repostArchive||[])}
function reviewRepost(uid,undo){
 const p=byId(uid)||s.repostArchive?.find(x=>x.uid===uid)
 if(!p)return
 const label=undo?'Desfazer repost':'Confirmar repost'
 show(undo?'Desfazer repost?':'Repostar pela Presidência?',
  '<article><b>'+authors[p.author][0]+'</b><p>'+escapeText(p.text)+'</p></article><p>'+
  (undo?'O original e as reações já publicadas ficam no Pulso.':'A publicação aparecerá no perfil da Presidência e poderá gerar reações.')+
  '</p>'+actions(btn('Cancelar','modal.close()'),btn(label,'modal.close();'+(undo?'undoRepost':'engage')+'('+uid+',1)','gold')))
}
function undoRepost(uid){
 const copies=reposts()
 const selected=byId(uid)||copies.find(x=>x.uid===uid)
 if(!selected)return
 // Na v26 só havia o identificador da conversa e a citação do original.
 const matches=(copy,p)=>copy.sourceId?copy.sourceId===p.uid:
  p.shared&&copy.thread===(p.thread||p.uid)&&copy.text===authors[p.author][0]+' • '+p.text
 const copy=isRepost(selected)?selected:copies.find(x=>matches(x,selected))
 const source=isRepost(selected)?s.posts.find(x=>matches(selected,x)):selected
 if(source){source.shared=false;source.shares=Math.max(0,source.shares-1)}
 if(copy){
  s.posts=s.posts.filter(x=>x!==copy)
  s.repostArchive=(s.repostArchive||[]).filter(x=>x!==copy)
  s.pendingPosts=(s.pendingPosts||[]).filter(({item})=>item.repostId?item.repostId!==copy.uid:
   copy.sourceId||item.thread!==copy.thread||item.author!==social+1||item.text!==repostReaction||(source&&item.topic!==source.topic))
  schedulePulse()
 }
 persist();render();toast('Repost desfeito')
}
function engage(uid,share){
 const p=byId(uid)
 if(!p)return
 if(share&&!p.shared&&!isRepost(p)){
  p.shared=true;p.shares++
  const copy=stamp({author:12,topic:repostTopic,text:authors[p.author][0]+' • '+p.text,thread:p.thread||uid,sourceId:uid,when:date(s.m)})
  deliver(copy)
  post(social+1,p.topic,repostReaction,date(s.m),null,{thread:copy.thread,repostId:copy.uid})
 }else if(!share){p.likes+=p.liked?-1:1;p.liked=!p.liked}
 persist();render()
}
function discussion(uid){
 const p=byId(uid)
 if(!p)return
 const root=p.thread||uid
 const messages=pulseHistory().filter(x=>x.uid===root||x.thread===root).reverse()
 show('Conversa',messages.map(x=>{
  stamp(x)
  return '<article class="'+(x.author===12?'govPost':'')+'"><b>'+authors[x.author][0]+'</b><br><small>'+escapeText(x.topic)+' · '+x.when+'</small><p>'+escapeText(x.text)+'</p>'+(x.author!==12&&!x.answered?btn('Responder','compose('+x.uid+')','link'):'')+'</article>'
 }).join('')+(messages.length===1&&p.author===12?'<p>Ainda não há comentários.</p>':''))
 modal.dataset.conversation=uid
}
let target
function compose(uid){
 target=byId(uid)
 if(!target||target.answered)return
 const {author,topic,text}=target
 show('Resposta do governo','<article><b>'+authors[author][0]+'</b><p>'+escapeText(text)+'</p></article><textarea maxlength="360" rows="4" id="reply" placeholder="Escreva sua resposta…" oninput="replyPreview()"></textarea><small id="interpret"></small><label>Compromisso verificável</label><select id="pledge"></select><p id="pledgeHint"></p>'+btn('Publicar resposta','sendReply()','gold'))
 replyPreview()
}
function meaning(text,p){
 const t=normalize(text)
 const [tagPattern,tag,id,,,sector]=subject(p.topic+' '+p.text)
 const relevant=t.split(/[^a-z]+/).some(w=>w.length>=5&&normalize(p.text+' '+p.topic).includes(w.slice(0,5)))||subject(t)[1]===subject(p.topic+' '+p.text)[1]&&subject(t)[1]!=='Governo'
 const hostile=/cale|idiota|burro|cala a boca|nao me import|nao interessa|problema seu|nao encha/.test(t)
 const no=/nao (vamos|vou|podemos|posso|sera|pretendo|farei|faremos)|recuso|negado|sem previsao/.test(t)
 const promise=!no&&/promet|compromet|vamos |vou |farei|faremos|garanto|sera feito/.test(t)
 const precise=/\d|prazo|amanha|proxim|ate |dias|meses/.test(t)
 const specific=tag==='Fronteiras'&&/carga|caminh|motorista|transporte|passaporte|documento|visto/.test(t)
 const kind=hostile?'Hostilidade':no?'Recusa':promise?'Promessa':relevant||precise?'Explicação':/entendo|obrigad|compreendo|lamento/.test(t)?'Acolhimento':'Resposta vaga'
 return {kind:specific&&kind==='Resposta vaga'?'Explicação':kind,relevant:relevant||specific,sector,precise,id,specific}
}
function pledgeOptions(p){
 const i=subject(p.topic+' '+p.text)[5]
 const options=[['none','Sem meta formal']]
 if(p.issue&&s.inbox.some(e=>e[7]===p.issue))options.push(['request','Aprovar o pedido no Gabinete'])
 if(i>=0&&s.budget[i]<15)options.push(['budget','Aumentar a verba de '+sectors[i]])
 if(subject(p.topic+' '+p.text)[1]==='Fronteiras'&&frontierClosed())options.push(['open','Reabrir a fronteira'])
 options.push(['law','Publicar uma nova lei sobre o tema'],['press','Dar uma coletiva'])
 return options
}
function replyPreview(){
 const {kind}=meaning($('#reply').value,target)
 $('#interpret').textContent='Leitura local • '+kind
 const options=pledgeOptions(target),el=$('#pledge')
 if(el.dataset.last!==kind||kind==='Promessa'&&!el.dataset.user){
  el.innerHTML=options.map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')
  if(kind==='Promessa'){
   const words=normalize($('#reply').value)
   const goal=/coletiva/.test(words)?'press':/reabr|liberar a fronteira/.test(words)?'open':/orcamento|verba|invest/.test(words)?'budget':/lei|decreto/.test(words)?'law':'request'
   el.selectedIndex=Math.max(0,options.findIndex(([key])=>key===goal))
  }
  el.dataset.last=kind;el.onchange=()=>el.dataset.user="1"
 }
 $('#pledgeHint').textContent='O jogo cobra a meta selecionada em dois meses. Escrever uma resposta não muda a lei.'
}
function sendReply(){
 const p=target,text=$('#reply').value.trim()
 if(!text||p.answered)return $('#reply').focus()
 const st=socialState(),{kind,sector,precise,relevant,specific}=meaning(text,p)
 const key=$('#pledge').value,who=authors[p.author][0],root=p.thread||p.uid
 const idx=p.author===1?1:p.author===2?2:p.author===3?3:authors[p.author][2]==='Exterior'?5:authors[p.author][2]==='Política'?4:0
 const lines={
 'Hostilidade':[-4,'Não aceito ser tratado assim. Meu questionamento continua sem resposta.'],
 'Recusa':[-1,'Pelo menos tivemos uma posição. Vou cobrar uma alternativa.'],
 'Promessa':[key==='none'?0:1,key==='none'?'Qual é a meta concreta?':'Vou acompanhar o prazo e voltar aqui para conferir.'],
 'Explicação':[relevant&&precise?3:relevant?2:0,relevant?'Obrigado pelo esclarecimento. Vou acompanhar a execução.':'O prazo ficou claro, mas ainda falta responder à minha pergunta.'],
 'Acolhimento':[1,'Obrigado por ouvir. Ainda precisamos de uma solução.'],
 'Resposta vaga':[-1,'Isso não esclarece o que perguntei. Pode explicar melhor?']}
 let [delta,response]=lines[kind]
 if(specific&&kind==='Explicação'){
  const denied=/proibid|nao (pode|podera|sera)|vetad|suspens/.test(normalize(text))
  response=denied?'Entendi a restrição. Preciso avisar os clientes e rever o prazo das entregas.':'Vou levar a orientação para os outros motoristas. Onde consultamos a regra oficial?'
  delta=denied?-1:2
 }
 if(st.trust[p.author]<0&&delta>0){response='Já ouvi respostas parecidas. Desta vez quero ver o resultado.';delta=0}
 if(voices53.includes(p.author))shift53(voices53.indexOf(p.author),delta*6)
 if(p.press){st.press=s.m;st.pressSeq=(st.pressSeq||0)+1;deliver(p)}
 publicMemory(text)
 p.answered=true
 if(key!=='none'){
  const label=$('#pledge').selectedOptions[0].text
  st.promises.unshift({pressSeq:(st.pressSeq||0)+1,key,label,author:p.author,idx,root,topic:p.topic,issue:p.issue,tag:subject(p.topic+' '+p.text)[1],sector,base:s.budget[sector],lawCount:s.laws.length,due:s.m+2})
 }
 const impact=groups[idx]+' '+signed(delta)+' p.p.'
 s.a[idx]=clamp(s.a[idx]+delta)
 st.trust[p.author]=Math.max(-8,Math.min(8,(st.trust[p.author]||0)+delta))
 deliver({author:12,topic:'Em resposta a '+who,text:text+(key==='none'?'':' • Meta até '+date(s.m+2)+' — '+st.promises[0].label),when:date(s.m),thread:root})
 post(p.author,p.topic,response,date(s.m),null,{thread:root,direct44:true})
 s.log.unshift([date(s.m),'Resposta a '+who,kind+' · '+impact])
 if(authors[p.author][2]==='Exterior'){
  const partnerIndex=leaderIDs.includes(p.author)?leaderIDs.indexOf(p.author):p.author>=executiveBase&&p.author<commentators?p.author-executiveBase:neighbors.findIndex(n=>who==='Delegação • '+n[1])
  if(partnerIndex>=0){
   s.countries[partnerIndex][1]=clamp(s.countries[partnerIndex][1]+delta)
   s.safety.tension[partnerIndex]=clamp(tension(partnerIndex)-delta)
  }
 }
 const profile=tab===8&&filter===6
 save(impact,8)
 if(profile){openGovernment();discussion(root)}
}
function checkPromises(){
 const st=socialState()
 for(const p of st.promises){
  if(p.result||s.m<p.due)continue
  const ok=({request:p.approved,budget:s.budget[p.sector]>p.base,open:!frontierClosed(),press:st.press>=p.due-2&&st.pressSeq>=(p.pressSeq||1),law:s.laws.slice(p.lawCount).some(l=>activeLaw(l)&&subject(l.body)[1]===p.tag)})[p.key]
  record46('Promessa · '+(ok?'Cumprida':'Não cumprida'),p.label)
  p.result=ok?'Cumprida':'Não cumprida'
  const n=ok?4:-6
  s.a[p.idx]=clamp(s.a[p.idx]+n);st.trust[p.author]=ok?3:-4
  post(p.author,p.topic,(ok?'Voltei para agradecer. O governo cumpriu a meta. ':'O prazo passou e a promessa ficou no papel. ')+p.label,date(s.m),null,{thread:p.root,direct44:true})
  log('Promessa • '+p.result,p.label+' · '+groups[p.idx]+' '+signed(n)+' p.p.')
 }
}
function showPromises(){
 show('Compromissos',socialState().promises.map(p=>'<article><b>'+p.label+'</b><p>'+escapeText(p.topic)+' · '+date(p.due)+'</p>'+(p.result||'Em acompanhamento')+'</article>').join('')||'<p>Ao responder, selecione uma meta para acompanhar aqui.</p>')
}
function pulseTop(){
 const heat={}
 for(const p of s.posts.slice(0,30)){
  stamp(p)
  const tag=subject(p.topic+' '+p.text)[1]
  heat[tag]=(heat[tag]||0)+p.likes+3*p.shares
 }
 const trending=Object.keys(heat).sort((a,b)=>heat[b]-heat[a]).slice(0,2)
 return '<div class="newsTop">'+trend29()+'<small> EM ALTA　#'+trending.map(t=>t.replaceAll(' ','')).join(' · #')+'</small>'+actions(btn('Coletiva','pressRoom()','link'),btn('Promessas ('+socialState().promises.filter(p=>!p.result).length+')','showPromises()','link'))+'</div>'
}
function pressRoom(article){
 if(socialState().press===s.m)return toast('Coletiva já realizada neste mês.')
 const topic=article||s.laws.at(-1)?.title||s.scenario||'Orçamento'
 const p={author:social+3,topic,text:'Presidente, sobre '+topic+', qual resultado a população pode cobrar e em que prazo?',when:date(s.m),press:true}
 stamp(p);s.posts.unshift(p);compose(p.uid);s.posts.shift()
}
