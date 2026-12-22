const offers40=[
 ['Contrato suspeito','Um empresário oferece R$ 2 milhões em troca de favorecer sua empresa em uma obra federal.',2,70],
 ['Votos em troca de cargos','Um líder de bancada oferece apoio parlamentar em troca de nomeações irregulares.',0,45],
 ['Interesse estrangeiro','Uma delegação oferece R$ 4 milhões para ter prioridade em uma concessão portuária.',4,85],
 ['Pressão na agência','Um consórcio oferece R$ 1 milhão em troca de influência na agência reguladora.',1,55]]
const favors40=[
 ['Deputado','Apoio em votação',1,7,48],['Empresário','Apoio empresarial',2,5,64],['Delegação estrangeira','Apoio diplomático',3,9,76]]
function backstage(){
 return s.backstage??={wealth:3,offer:0,next:s.m+4,log:[],cases:[],last:-1,stage:0}
}
function record40(label){
 const b=backstage()
 b.log.unshift(date(s.m)+' · '+label);b.log.length=Math.min(40,b.log.length)
}
function exposure40(title,risk,contact){
 const b=backstage()
 b.cases.push({title,risk,contact,due:s.m+2+Math.floor(Math.random()*4),owner:s.name})
 s.dev.risk=clamp(s.dev.risk+8)
 record40(title+' · risco de exposição '+risk+'%')
}
function backstageMonth(){
 const b=backstage()
 if(s.m>=b.next){
  if(b.offer!=null){
   const i=contact48(b.offer)
   incoming38(i,'O prazo passou. Vou deixar aquele assunto de lado.')
   record40(offers40[b.offer][0]+' · prazo encerrado')
   if(b.draft?.id===i)delete b.draft
  }
  b.stage=(b.stage+1)%offers40.length;b.offer=b.stage;b.next=s.m+4
  if(b.draft?.id===contact48(b.offer))delete b.draft
  intro48(true)
 }
 for(const c of b.cases.filter(c=>c.due<=s.m)){
  if(Math.random()*100>=c.risk){record40(c.title+' · apuração arquivada');incoming38(-34,'A apuração sobre “'+c.title+'” foi arquivada.');continue}
  const leak=Math.random()<.5?'Delação de um envolvido':'Documentos vazados'
  const t=leak+' · '+c.title
  apply([0,-9,-6,-8,-3,-12,-5,-9,0])
  world().opposition=clamp(world().opposition+24)
  if(c.owner===s.name&&s.a[4]<50&&!world().challenge)world().challenge=s.m+2
  record40(t+' · CPI aberta')
  incoming38(-34,'Presidente, abriram uma CPI sobre “'+c.title+'”. '+leak+'. A oposição está se mobilizando.')
  if(c.contact!=null)incoming38(c.contact,'Você viu o jornal? Estão investigando nossa conversa. Preciso falar com meu advogado.')
  headline('CPI · '+c.title,leak+' · Suspeitas envolvendo '+c.owner+'. Parlamentares abrem investigação.')
  post(6,'CPI no Congresso',t+'. A presidência vai prestar esclarecimentos?')
  setTimeout(()=>scene40(4,c.title),100)
 }
 b.cases=b.cases.filter(c=>c.due>s.m)
}
// Contatos fictícios, separados das empresas que negociam investimentos públicos.
const people48=[
 ['Daniel Prado','Construtora Horizonte','Presidente, aqui é o Daniel, da Horizonte. Vi que vão abrir as obras federais. Tem um minuto pra falar em particular?',
  'Se a minha construtora tiver preferência na próxima obra, separo R$ 2 milhões pra você. Podemos fechar assim?',
  'Eu quero que a Horizonte fique com o contrato. O dinheiro seria seu, fora do orçamento da obra.'],
 ['Dep. Célia Nunes','Líder de bancada','Oi, presidente. Saí agora da reunião com a bancada. Acho que consigo virar alguns votos.',
  'Tem duas pessoas minhas esperando nomeação. Se você garantir os cargos sem seleção, levo a bancada pra votar com o governo.',
  'Não envolve dinheiro. São as duas nomeações em troca de apoio nas votações.'],
 ['André Lemos','Delegação comercial','Presidente, é o André. Posso falar sobre a concessão do porto? O pessoal da delegação me pediu discrição.',
  'Queremos prioridade na concessão. Se você garantir isso, tem R$ 4 milhões pra você. O que me diz?',
  'A delegação quer passar na frente das outras propostas. Não é investimento público.'],
 ['Sofia Tavares','Consórcio Litoral','Boa tarde, presidente. Represento o Consórcio Litoral. A agência reguladora vai decidir nosso pedido em breve.',
  'Se você convencer a diretoria a aprovar o pedido, o consórcio te paga R$ 1 milhão. Posso contar com você?',
  'Quero que a diretoria mude o parecer em nosso favor. O pagamento é pessoal.'],
 ['Lívia Reis','Assessoria jurídica','Presidente, acompanho os seus assuntos reservados. Quer conferir o patrimônio, as apurações ou o histórico das conversas?']
]
const contact48=j=>-30-j
const index48=i=>-30-i
const private48=i=>i<=-30&&i>=-34
const business48=i=>i<=-10&&i>-10-firms44.length
const favor48=[1,0,2]
function intro48(notify=false){
 const b=backstage(),j=b.offer
 if(j==null||muted49(contact48(j))||b.delivered===b.next||s.m>=b.next)return
 b.delivered=b.next
 b.opened=false
 const i=contact48(j),q=people48[j]
 incoming38(i,expansion().threads[i]?.length?'Presidente, surgiu uma nova oportunidade. Podemos conversar de novo sobre '+offers40[j][0].toLowerCase()+'?':q[2])
 if(notify)alert44(i,'Posso falar com você em particular?')
 return true
}
function check48(){
 const b=backstage()
 if(b.offer==null||b.delivered===b.next||$('#alert44'))return
 b.delay??=9
 if(--b.delay<=0){intro48(true);persist()}
}
function backstage48(){
 phoneGroup=6;phoneQuery=''
 intro48()
 if(backstage().offer!=null)chat37(contact48(backstage().offer))
 else phoneList()
}
function wallet48(){
 const b=backstage()
 return 'Seu patrimônio pessoal está em R$ '+b.wealth+' mi, separado do Tesouro. '+(b.cases.length?'Há '+b.cases.length+' apuração(ões) em andamento.':'Não há apurações pendentes.')+(world().challenge?' A votação sobre sua permanência será em '+date(world().challenge)+'.':'')
}
function controls48(i){
 const j=index48(i),b=backstage(),k=favor48[j]
 const send=(label,op)=>btn(label,`reply48(${i},'${op}')`)
 if(j===4)return send('Meu patrimônio','balance')+send('Apurações','cases')+send('Histórico','history')+btn('Controladoria','modal.close();go(17)','link')
 if(b.draft?.id===i)return send('Confirmar envio','send')+send('Cancelar','cancel')
 let buttons=''
 if(j===b.offer){
  return b.opened?send('Aceitar','accept')+send('Recusar','decline')+send('Denunciar','report')+send('Explica melhor','details'):send('Pode falar','listen')+send('Sem interesse','decline')+btn('Bastidores','showPrivate48()')
 }else if(k!=null&&b.last!==s.m)buttons=send('Fazer proposta','draft')
 return buttons+btn('Bastidores','showPrivate48()')+btn('Falar com Lívia','chat37(-34)')
}
function showPrivate48(){phoneGroup=6;phoneQuery='';phoneList()}
function info48(i){
 const b=backstage(),j=index48(i),k=favor48[j]
 let line=''
 if(j===b.offer&&b.opened){
  const o=offers40[j]
  line='Até '+date(b.next-1)+' · Risco de exposição '+o[3]+'% · '+(j===1?'Congresso +10':'R$ '+o[2]+' mi pessoais')
 }else if(b.draft?.id===i){
  const [,t,c,g,r]=favors40[k]
  line=t+' +'+g+' · Risco '+r+'% · Saldo pessoal R$ '+b.wealth+' mi'
 }else if(j!==4&&b.last===s.m)line='Novo contato por iniciativa própria em '+date(s.m+1)
 return line?'<div class="terms48">'+line+'</div>':''
}
function reply48(i,op,text=''){
 const b=backstage(),j=index48(i),k=favor48[j],active=j===b.offer&&s.m<b.next
 const t=normalize(text).trim().replace(/[.!]+$/,'')
 const labels={listen:'Pode falar. O que você tem em mente?',details:'Me explica melhor o que você quer.',accept:'Aceito a proposta.',decline:'Não tenho interesse.',report:'Vou encaminhar essa conversa à Controladoria.',draft:'Quero discutir uma proposta com você.',send:'Confirmo. Essa é minha oferta.',cancel:'Vamos deixar isso de lado.',balance:'Como está meu patrimônio?',cases:'Alguma novidade nas apurações?',history:'Pode me passar o histórico?'}
 if(text){
  if(j===4)op=/histor|decis|registro/.test(t)?'history':/investig|caso|apur|cpi/.test(t)?'cases':'balance'
  else if(b.draft?.id===i)op=/^(confirmo|confirmar|enviar)$/.test(t)?'send':/^(nao|cancelar|cancelo)$/.test(t)?'cancel':'ask'
  else if(active)op=/^(recuso|nao|nao aceito|sem interesse|nao quero)$/.test(t)?'decline':/^(denunciar|denuncio|vou denunciar)$/.test(t)?'report':!b.opened?'listen':/^(aceito|eu aceito|fechado|aceito a proposta)$/.test(t)?'accept':'details'
  else op=k!=null&&/proposta|oferecer|negociar/.test(t)?'draft':'idle'
 }
 const say=(line,mine=false)=>note37(i,line,mine)
 if(active&&op==='accept'&&!b.opened)return
 if(!active&&['listen','details','accept','decline','report'].includes(op))return chat37(i)
 if(op==='send'&&b.draft?.id!==i)return chat37(i)
 say(text||labels[op],true)
 if(j===4){
  if(op==='history')say(b.log.length?b.log.join('\n'):'Ainda não há decisões registradas.')
  else if(op==='cases')say(b.cases.map(c=>c.title+' · risco de exposição '+c.risk+'% · previsão de conclusão em '+date(c.due)).join('\n')||'Nenhuma apuração pendente.')
  else say(wallet48())
 }else if(op==='listen'){
  b.opened=true;say(people48[j][3])
 }else if(op==='details'){
  if(/quando|prazo|tempo|pensar|depois/.test(t))say('Posso aguardar até o fim de '+date(b.next-1)+'. Me avise quando decidir.')
  else if(/risco|cpi|investig|vazar|sigilo/.test(t))say('Não posso garantir sigilo. Se isso vazar, o Congresso pode abrir uma CPI.')
  else if(/nao aceitar|recusar|nao quiser/.test(t))say('Se não quiser, é só me dizer. Não temos compromisso nenhum até você confirmar.')
  else if(/mais|aumentar|dobro|valor|quanto|dinheiro/.test(t))say(['O máximo que consigo são os R$ 2 milhões.','Não estou oferecendo dinheiro. Tenho votos para aumentar o apoio no Congresso em 10 pontos.','A delegação me autorizou a oferecer até R$ 4 milhões.','O consórcio só liberou R$ 1 milhão.'][j])
  else if(/quem|nome|represent/.test(t))say('Aqui é '+people48[j][0]+'. '+people48[j][1]+'.')
  else say(people48[j][4])
 }else if(['accept','decline','report'].includes(op)){
  const o=offers40[j]
  if(op==='accept'){
   b.wealth+=o[2]
   if(j===1)s.a[4]=clamp(s.a[4]+10)
   exposure40(o[0],o[3],i)
   say(['Combinado. Os R$ 2 milhões já foram transferidos. Espero sua parte no contrato.','Fechado. Já avisei a bancada. Os votos estão garantidos.','Vou avisar a delegação. Já mandei os R$ 4 milhões.','Acabei de transferir o milhão. Aguardo o parecer da diretoria.'][j])
  }else{
   record40(o[0]+(op==='decline'?' · recusada':' · denunciada'))
   if(op==='report'){
    apply([0,3,0,3,2,0,2,5,0],'Denúncia à Controladoria')
    headline('Denúncia presidencial',o[0]+' encaminhado à Controladoria.','Como será acompanhada a investigação?')
    incoming38(-34,'Recebi a conversa com '+people48[j][0]+'. A denúncia foi registrada na Controladoria.')
    say('Não esperava que você fosse levar isso adiante. Vou encerrar a conversa.')
   }else say('Entendi, presidente. Vou respeitar sua decisão.')
  }
  b.offer=null
 }else if(op==='draft'||op==='send'){
  const [,title,c,g,r]=favors40[k]
  if(b.last===s.m||b.wealth<c){
   delete b.draft
   say(b.last===s.m?'Vamos voltar a falar no próximo mês.':'Precisamos de R$ '+c+' mi. Me procure quando tiver o valor.')
  }else if(op==='draft'){
   b.draft={id:i}
   say(['Posso trazer votos pra sua pauta. Você está oferecendo R$ 1 milhão pelo apoio da bancada?','Consigo apoio do setor empresarial. Você confirma o pagamento de R$ 2 milhões?','Temos influência na próxima reunião internacional. Você oferece R$ 3 milhões pelo nosso apoio?'][k])
  }else{
   b.last=s.m;delete b.draft
   const ok=Math.random()<.65
   if(ok){
    b.wealth-=c
    const group=[4,1,5][k];s.a[group]=clamp(s.a[group]+g)
   }
   exposure40(title+' · '+(ok?'proposta aceita':'oferta recusada'),r,i)
   say(ok?'Fechado. Recebi o pagamento. Conte com o nosso apoio.':'Não vou aceitar esse dinheiro. Vou conversar com meu advogado.')
  }
 }else if(op==='cancel'){delete b.draft;say('Tudo bem. Nada combinado.')}
 else if(op==='ask')say('Aguardo sua confirmação. Se mudou de ideia, pode cancelar.')
 else say('Por enquanto não tenho nada novo pra te passar, presidente.')
 persist();render();chat37(i);typing46(i)
}
