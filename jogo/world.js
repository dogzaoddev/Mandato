// Cenário político fictício. Os pares representam disputas da simulação.
const flashpoints=[[6,8],[4,3],[12,13],[21,12],[0,7],[23,24],[5,6],[11,12],[14,15]]
const cn=i=>neighbors[i][1]
const deals=['Livre comércio','Defesa mútua','Cooperação militar','Pesquisa conjunta','Não agressão','União econômica']
const goods=['Petróleo','Gás natural','Alimentos','Minério','Automóveis','Aeronaves','Semicondutores','Equipamento de defesa']
const parties=['Frente Popular','União Cívica','Aliança Liberal']
function world(){
 return s.world??={seconds:0,round:0,alerts:[],stability:neighbors.map((_,i)=>55+(i*17)%40),leaders:{},wars:[],treaties:[],embargo:[],bloc:'',members:[],stock:[6,4,12,7,2,1,2,1],contracts:[],parties:[58,44,39],polls:[],opposition:10,events:[],pop:{},last:s.m,turn:0}
}
function headline(title,text,question){
 const w=world()
 const front=w.wars.find(c=>title.includes(crisisName(c)))
 const country=neighbors.findIndex(n=>title.endsWith(' • '+n[1]))
 recordNews(title,text,front?keyOf(front):country>=0?'country'+country:null,front?'Mundo Vivo':'Política')
 w.events.unshift({title,text,when:date(s.m)})
 w.events.length=Math.min(w.events.length,30)
 log(title,text,null,question?{question}:null)
}
const partiesNames=['Dep. Rosa Lins','Dep. Alice Bragares','Dep. Paulo Meira']
const pact=(i,j)=>world().treaties.some(p=>p.i===i&&p.j===j)
const blocked=i=>s.strategy46?.countries[i]?.collective>s.m||annexed(i)||enemy(i)||world().embargo.includes(i)
const inWar=i=>world().wars.some(c=>c.stage===2&&[c.a,c.b].includes(i))
function crisisName(c){return cn(c.a)+' × '+cn(c.b)}
const stages=['Trégua','Tensão','Guerra','Negociação de paz']
// O relógio e a virada do mês compartilham o mesmo período de trégua.
function initPeace(){
 const w=world()
 if(w.nextCrisis)return
 schedulePeace()
 if(!w.intense)w.global=false
}
function schedulePeace(){
 const w=world()
 w.nextCrisis={month:s.m+4,seconds:w.seconds+600}
}
function tryCrisis(){
 const w=world()
 initPeace()
 if(w.wars.some(c=>c.stage)||defense().war)return
 if(s.m<w.nextCrisis.month&&w.seconds<w.nextCrisis.seconds)return
 schedulePeace()
 if(Math.random()<.6)startConflict()
}
function conflictPace(){
 const w=world()
 show('Conflitos automáticos','<p>No ritmo tranquilo, o mundo inicia no máximo uma crise por vez. Depois de uma trégua, o jogo aguarda quatro meses ou dez minutos ativos antes de sortear outra crise. Suas campanhas continuam disponíveis.</p>'+
 ['Tranquilo','Intenso'].map((n,i)=>btn((!!w.intense===!!i?'✓ ':'')+n,'setConflictPace('+i+')','card')).join(''))
}
function setConflictPace(n){
 const w=world()
 w.intense=!!n
 if(!w.intense){w.global=false;schedulePeace()}
 modal.close();persist();render()
}
function startConflict(){
 const w=world()
 if(!w.intense&&(w.wars.some(c=>c.stage)||defense().war))return
 const pair=pick(flashpoints.filter(([a,b])=>!annexed(a)&&!annexed(b)&&!enemy(a)&&!enemy(b)&&!w.wars.some(c=>[c.a,c.b].some(n=>n===a||n===b))))
 if(!pair)return
 const [a,b]=pair,c={a,b,stage:1,age:0,cause:pick(['Disputa territorial','Bloqueio comercial','Incidente diplomático']),heat:w.intense?72:58,decision:-1}
 c.updated=w.seconds;w.wars.push(c)
 headline('Crise • '+crisisName(c),c.cause+'. O Itamaraty aguarda a posição brasileira.')
}
function changeFront(c){
 const w=world(),before=c.stage,was=c.heat
 c.updated=w.seconds
 c.age++
 c.heat=clamp(c.heat+Math.round(w.intense?Math.random()*23-5:Math.random()*24-12))
 if(c.stage===1){
  if(w.intense)c.stage=c.heat>=75||c.age>=2&&c.heat>=55?2:c.heat<50?3:1
  else if(c.heat>=75)c.stage=2
  else if(c.heat<50||c.age>=3)c.stage=3
 }
 else if(c.stage===2){
  for(const i of [c.a,c.b]){
   w.stability[i]=clamp(w.stability[i]-7)
   s.countries[i][0]=Math.max(-6,round(s.countries[i][0]-.6))
  }
  if(c.age>=5||c.heat<50)c.stage=3
 }else if(c.stage===3)c.stage=0
 if(!c.stage)schedulePeace()
 territory(c,before)
 c.delta=c.heat-was
 if(before!==c.stage){
  c.decision=-1
  const allied=[c.a,c.b].find(i=>pact(i,1)||w.members.includes(i))
  const call=allied!=null&&c.stage===2
  if(call)c.called=allied
  headline(stages[c.stage]+' • '+crisisName(c),call?cn(allied)+' invoca o acordo de defesa. Abra Mundo Vivo para responder.':c.stage===2?'Combates interrompem rotas comerciais. Alta nos preços de energia e alimentos.':c.stage===3?'Delegações discutem cessar-fogo.':'As delegações assinaram uma trégua.')
 }
}
function foreignNews(){
 const w=world(),i=pick(neighbors.map((_,j)=>j).filter(j=>!annexed(j)))
 if(i==null)return
 w.stability[i]=clamp(w.stability[i]+Math.round(Math.random()*24-16))
 const coup=w.stability[i]<35,kind=coup?0:Math.floor(Math.random()*4)+1
 w.bulletin={i,kind,at:w.seconds}
 if(kind<=1){
  if(coup)scene40(5,cn(i))
  w.leaders[i]=pick(['Alex','Dani','Sam','Andrea'])+' '+pick(['Costa','Silva','Mora','West'])
  if(expansion().mem[i]){
   expansion().mem[i].score=Math.trunc(bond37(i)/2)
   remember37(i,0,'Posse de '+w.leaders[i])
  }
  const gov=strategy46().countries[i]
  gov.profile=coup?3:pick([0,1,2,3].filter(n=>n!==gov.profile))
  gov.regime=coup?'Junta militar':'República'
  strategy46().ledger.unshift({m:s.m,title:cn(i),text:gov.regime+' · '+w.leaders[i]+' · '+profiles46[gov.profile],foreign:true})
  syncExecutives()
  post(leaderID(i),'Novo governo em '+cn(i),'Assumo a presidência e convido o Brasil a discutir o futuro da nossa relação.')
  w.stability[i]=coup?42:72
  s.countries[i][1]=clamp(s.countries[i][1]+(coup?-10:5))
  headline((coup?'Golpe de Estado':'Eleição')+' • '+cn(i),w.leaders[i]+' assume o governo. Apoio ao Brasil em '+s.countries[i][1]+'%.')
 }else if(kind===2){
  s.countries[i][0]=round(Math.max(-6,s.countries[i][0]-1.2));w.stability[i]=clamp(w.stability[i]-25)
  headline('Recessão • '+cn(i),'PIB recua 1,2 ponto. A demanda por importações está em risco.')
 }else{
  const j=pick(neighbors.map((_,n)=>n).filter(n=>n!==i&&!annexed(n)))
  if(j==null)return
  w.foreignPact=[i,j]
  headline('Pacto regional • '+cn(i),cn(i)+' e '+cn(j)+' anunciam cooperação econômica. Estabilidade nos dois países aumenta.')
  for(const k of [i,j])w.stability[k]=clamp(w.stability[k]+7)
 }
}
const localEvents=[
 ['Ministério','Transporte escolar','Prefeituras pedem recursos para rotas rurais.',[-4,2,0,4,0,1,0,0,0]],
 ['Ministério','Falta de remédios','Hospitais solicitam reposição de medicamentos.',[-5,5,0,0,0,1,0,0,0]],
 ['Congresso','Seguro agrícola','Comissão rural propõe proteger safras contra estiagens.',[-6,2,4,0,0,3,0,0,.1]],
 ['Ministério','Bolsa de inovação','Laboratórios solicitam bolsas de pesquisa.',[-3,0,1,5,0,1,1,0,.1]],
 ['Ruas','Greve no transporte','Sindicatos pedem mediação salarial para retomar o serviço.',[-4,5,-2,0,0,1,0,0,0]],
 ['Itamaraty','Refúgio temporário','Famílias deslocadas pedem abrigo no Brasil.',[-4,2,0,3,-1,1,5,1,0]]
]
function priorityEvent(id){
 const options=localEvents.filter((e,i)=>!skipAgenda(e[1],s.m,e[2])&&!pendingAgenda(e[1])&&(id==null?i<4:id===i))
 if(!options.length)return
 const item=structuredClone(pick(options))
 s.inbox.push(item);post(6,item[1],item[2])
}
function worldTick(){
 const w=world()
 if(++w.seconds%25)return
 const lastHeadline=w.events[0]
 w.round++
 if(w.round%3===2)activeNews()
 if(w.round%2===1)advanceFronts()
 const k=w.round%12
 if(k===1||k===7){
  report44()
 }else if(k===2||k===9)foreignNews()
 else if(k===3||k===6)priorityEvent()
 else if(k===4&&!w.wars.some(c=>c.stage))advanceFronts()
 else if(k===5||k===10)politicsNews()
 else if(k===8)advanceFronts()
 else if(k===11)street()
 else if(k===4&&w.wars.some(c=>c.stage)){
  const ally=pick(w.wars.filter(c=>c.stage))
  post(8,crisisName(ally),'Correspondentes acompanham a situação. Tensão regional em '+ally.heat+'%.')
 }
 else if(!s.dev.invite)newInvite()
 else post(7,'Mercado','Petróleo a R$ '+price(0)+' bi por lote. '+w.wars.filter(c=>c.stage===2).length+' conflito(s) em andamento.')
 persist()
 if(tab===4&&$('aside .launcher51 input')?.value)map()
 else if(tab===23&&filter===3)map()
 else if(![6,8,22,27].includes(tab))render()
 else if(tab===22&&filter===0&&[2,4,8,9].includes(k))render()
 if([2,4,8].includes(k)&&w.events[0]&&w.events[0]!==lastHeadline)toast(w.events[0].title)
}
function worldMonth(){
 const w=world()
 checkPromises()
 w.turn++
 w.wars=w.wars.filter(c=>c.stage)
 for(const c of w.wars){
  if(s.m>=(c.demand??0))addressUltimatum(c)
  changeFront(c)
 }
 if(!w.intense)tryCrisis()
 else if(w.wars.length<2&&(w.turn%3===1||!w.wars.length))startConflict()
 if(w.wars.some(c=>c.stage===2))priorityEvent(5)
 if(w.turn%4===0){
  const minister=pick(Object.values(s.dev.staff))
  if(minister&&minister.loyalty<60){
   minister.loyalty=clamp(minister.loyalty-7)
   headline('Dissidência no gabinete',minister.name+' critica a postura da presidência e exige mudanças.')
  }
 }
 if(w.loan){transfer(-w.loan.amount);if(!--w.loan.left)w.loan=null}
 if(republic().shield>=s.m)w.intrusion=false
 if(w.intrusion){s.a[0]=clamp(s.a[0]-3);w.intrusion=false;headline('Desinformação','A confiança dos trabalhadores caiu três pontos.')}
 if(done(6)&&w.turn%4===2){w.intrusion=true;headline('ABIN • Possível interferência','Um alerta aguarda verificação na central de inteligência.')}
 if(w.turn%2===0)foreignNews()
 if(w.turn%3===0)priorityEvent()
 for(const {i,j} of w.treaties){
  if(blocked(i))continue
  if(j===2)s.dev.readiness[0]=clamp(s.dev.readiness[0]+1)
  if(j===3)s.science=clamp(s.science+1)
  if(j===4)s.safety.tension[i]=clamp(tension(i)-3)
  if(j===5){transfer(1);s.countries[i][0]=Math.min(10,round(s.countries[i][0]+.1))}
 }
 ;[2,1,4,2,+finished(4),+finished(5),+finished(6),+done(0)].forEach((n,j)=>w.stock[j]=Math.min(50,w.stock[j]+n))
 for(const c of w.contracts){
  if(blocked(c.i)||w.stock[c.j]<c.q||inWar(c.i)&&Math.random()<.4){
   headline('Entrega interrompida • '+cn(c.i),goods[c.j]+' sem entrega por embargo, conflito ou falta de estoque.');s.countries[c.i][1]=clamp(s.countries[c.i][1]-3)
  }else{w.stock[c.j]-=c.q;transfer(c.total);s.countries[c.i][3]=s.m;headline('Exportação • '+cn(c.i),goods[c.j]+' · Receita de R$ '+c.total+' bi.')}
  c.left--
 }
 w.contracts=w.contracts.filter(c=>c.left>0)
 orbitalMonth();regionalMonth();militaryMonth();serviceMonth();intelligenceMonth();backstageMonth();domesticMonth();expansionMonth();councilMonth44();strategyMonth46();national49();follow44();if(s.launchMonth===s.m)setTimeout(()=>scene40(3,'Alcântara'),80)
}
function crisisDecision(index,k){
 const w=world(),c=w.wars[index]
 if(c.decision===s.m)return
 if(enemy(c.a)||enemy(c.b))return warRoom()
 const side=c.called??c.b,other=side===c.a?c.b:c.a
 const options=[
 ['Neutralidade',0,0,-2,0],['Ajuda humanitária',4,-8,6,3],['Mediar a paz',3,-36,3,4],['Sanções',1,8,4,-2],['Apoio militar',8,18,12,-6],['Cúpula de emergência',5,-22,4,2]]
 const [name,cost,heat,relation,dip]=options[k]
 if(!canPay(cost))return toast('Saldo insuficiente')
 transfer(-cost);c.heat=clamp(c.heat+heat);c.decision=s.m;c.position=name
 s.countries[side][1]=clamp(s.countries[side][1]+relation)
 if(k===3||k===4){
  s.safety.tension[other]=clamp(tension(other)+20)
  s.countries[other][1]=clamp(s.countries[other][1]-12)
  if(k===3&&!blocked(other))w.embargo.push(other)
  if(k===4)c.backed=side
  if(k===4)s.dev.readiness[0]=clamp(s.dev.readiness[0]-10)
 }
 if(c.called!=null&&k===0)s.countries[side][1]=clamp(s.countries[side][1]-10)
 delete c.called
 s.a[5]=clamp(s.a[5]+dip)
 headline(name+' • '+crisisName(c),['Manteremos a neutralidade.','Enviaremos ajuda humanitária para '+cn(side)+'.','O Brasil oferece mediação para um acordo de paz.','Aplicamos sanções a '+cn(other)+'.','Prestaremos apoio militar a '+cn(side)+'.','Convocamos uma cúpula de emergência.'][k]+' Tensão do conflito em '+c.heat+'%.',
 ['Como vamos proteger os brasileiros na região?','Como a ajuda vai chegar aos civis?','Os dois lados já aceitaram conversar?','Quais produtos serão afetados pelas sanções?','Por quanto tempo vamos prestar apoio militar?','Quem vai participar da cúpula?'][k])
 save('Posição enviada')
}
function conflictPage(){
 const w=world()
 return btn('Conflitos · '+(w.intense?'Intenso':'Tranquilo'),'conflictPace()','worldLink')+(defense().war?btn('Campanha brasileira','warRoom()','gold wide'):'')+territorialReport()+'<p>Conflitos fictícios entre governos autônomos. Escolha uma posição por mês ou quando a situação mudar.</p>'+w.wars.map((c,i)=>{
  const side=c.called??c.b,other=side===c.b?c.a:c.b
  return '<article><span class="eyebrow">'+stages[c.stage]+' · '+c.cause+'</span><h3>'+crisisName(c)+'</h3>'+meter('Tensão',c.heat)+
  (done(6)?'<p>ABIN · Probabilidade estimada de escalada '+clamp(c.heat-10)+'%. Estabilidade de '+cn(side)+' em '+w.stability[side]+'%.</p>':'')+
  (c.called!=null?'<b>'+cn(side)+' pede proteção'+(c.demand?' até '+date(c.demand):'')+'.</b>':'')+
  (c.decision===s.m||!c.stage?'<p>'+(c.position||'Situação encerrada')+'</p>':['Neutralidade','Ajuda humanitária · 4 bi','Mediar a paz · 3 bi','Sanções contra '+cn(other)+' · 1 bi','Apoio militar a '+cn(side)+' · 8 bi','Cúpula de emergência · 5 bi'].map((t,k)=>btn(t,'crisisDecision('+i+','+k+')','card')).join(''))+'</article>'
 }).join('')+btn('Ver mapa de conflitos','geoLayer(6)','link')+w.events.slice(0,10).map(e=>'<article><small>'+e.when+'</small><h3>'+escapeText(e.title)+'</h3><p>'+escapeText(e.text)+'</p></article>').join('')
}
let counterpart=0
function chooseCountry(){
 return '<label for="counterpart">País parceiro</label><select id="counterpart" onchange="counterpart=+this.value;render()">'+neighbors.map(([,n],i)=>'<option value="'+i+'" '+(i===counterpart?'selected':'')+'>'+n+'</option>').join('')+'</select>'+meter('Apoio bilateral',s.countries[counterpart][1])
}
function price(j){
 const shortage=world().wars.filter(c=>c.stage===2).length
 return Math.max(1,[4,3,2,2,6,10,7,9][j]+(j<3||j===7?shortage:0)+Math.round(Math.sin(s.m+j)))
}
function market(){
 const w=world()
 return '<p>Tesouro R$ '+treasury()+' bi · Máximo de 50 lotes por produto. Fábricas e Defesa produzem os bens avançados.</p>'+(w.loan?'<p>Financiamento • '+w.loan.left+' parcelas de R$ '+w.loan.amount+' bi</p>':'')+chooseCountry()+
 (blocked(counterpart)?'<p>Embargo em vigor. Revise em Alianças.</p>':goods.map((n,j)=>btn('<div class="row">'+n+'<b>'+w.stock[j]+' lotes</b></div><small>Referência · R$ '+price(j)+' bi por lote</small>','offerTrade('+j+')','card')).join(''))+
 '<h3>Contratos de exportação</h3>'+w.contracts.map(c=>'<p>'+cn(c.i)+' · '+goods[c.j]+' · '+c.q+' lotes · '+c.left+' entregas restantes.</p>').join('')
}
function offerTrade(j){
 show(goods[j],'<p>'+cn(counterpart)+' · '+world().stock[j]+' em estoque</p><label>Operação</label><select id="operation"><option>Vender</option><option>Comprar</option><option>Exportar por 3 meses</option></select><label>Lotes por entrega</label><input type="number" min="1" max="10" value="1" id="lots"><label>Preço por lote em R$ bi</label><input type="number" min="1" max="99" id="unit" value="'+price(j)+'">'+actions(btn('Negociar','quoteTrade('+j+')','gold')))
}
function quoteTrade(j){
 if(!$('#lots').reportValidity()||!$('#unit').reportValidity()||!+$('#unit').value||!+$('#lots').value)return
 const i=counterpart,q=+$('#lots').value,k=$('#operation').selectedIndex,ask=+$('#unit').value,w=world()
 const discount=pact(i,0)||pact(i,5)?1:0
 const limit=Math.max(1,price(j)+(k===1?1:-1)*(1-discount+Number(tension(i)>50)))
 const unit=k===1?Math.max(limit,ask):Math.min(limit,ask)
 const total=unit*q
 const error=blocked(i)?'Embargo ativo.':k===1?w.stock[j]+q>50?'Sem espaço.':!canPay(total)?'Saldo insuficiente.':'':w.stock[j]<q?'Estoque insuficiente.':k===2&&w.contracts.some(c=>c.i===i&&c.j===j)?'Contrato já ativo.':''
 const finance=k===1&&!w.loan&&w.stock[j]+q<=50&&!blocked(i)?btn('Financiar · 3 × R$ '+Math.ceil(total*1.1/3)+' bi','financeBuy('+[i,j,q,total]+')','card'):''
 show(error?'Negociação indisponível':unit===ask?'Proposta aceita':'Contraproposta',error?'<p>'+error+'</p>'+finance:'<p>'+cn(i)+' · '+goods[j]+'<br>'+q+' × R$ '+unit+' bi por lote<br>'+(k===1?'Custo':'Receita')+' de R$ '+total+' bi'+(k===2?' por mês, com três entregas a partir do próximo mês.':' agora.')+'</p>'+actions(btn('Recusar','modal.close()'),btn('Fechar negócio','trade('+[i,j,k,q,total]+')','gold'))+finance)
}
function trade(i,j,k,q,total){
 const w=world()
 if(k===2)w.contracts.push({i,j,q,total,left:3})
 else{w.stock[j]+=k===1?q:-q;transfer(k===1?-total:total)}
 s.countries[i][3]=s.m
 headline(['Venda','Compra','Contrato'][k]+' • '+cn(i),goods[j]+' · '+q+' lotes por R$ '+total+' bi por entrega.','Qual será o impacto desse negócio nos preços aqui no Brasil?')
 save('Negócio fechado',22);worldTab(1)
}
function alliances(){
 const w=world(),i=counterpart
 return btn('Diplomacia e blocos econômicos','panel46(3)','worldLink')+chooseCountry()+btn('Bases e defesa','foreignCommand('+i+')','link')+meter('Tensão',tension(i))+'<p>'+escapeText(w.leaders[i]||presidents[i])+' · Estabilidade '+w.stability[i]+'%</p>'+
 btn(blocked(i)?'Retirar embargo':'Impor embargo','embargo('+i+')','danger')+
 deals.map((name,j)=>'<article><h3>'+name+'</h3><p>'+['Reduz a margem na negociação.','Pedidos de apoio durante guerras.','+1 de prontidão do Exército por mês.','+1 de ciência por mês.','−3 de tensão por mês.','+1 bi por mês e melhora o PIB do parceiro.'][j]+' Apoio mínimo '+[50,70,60,55,40,80][j]+'%.</p>'+btn(pact(i,j)?'Romper tratado':'Propor acordo · 3 bi','treaty('+i+','+j+')')+'</article>').join('')+
 '<h3>Bloco internacional</h3>'+(w.bloc?'<p>'+escapeText(w.bloc)+' · Brasil, '+w.members.map(cn).join(', ')+'</p>'+btn('Convidar '+cn(i),'inviteBloc('+i+')'):'<p>Crie um bloco de defesa e convide parceiros com pelo menos 65% de apoio.</p>'+btn('Criar aliança','nameBloc()'))
}
function nameBloc(){show('Nova aliança','<input id="bloc" maxlength="36" placeholder="Nome do bloco">'+btn('Criar','createBloc()','gold wide'))}
function createBloc(){
 const n=$('#bloc').value.trim()
 if(!n)return
 world().bloc=n;headline('Aliança de defesa','Criamos o bloco “'+n+'”.','Quais países poderão entrar na aliança?');modal.close();persist();render()
}
function inviteBloc(i){
 const w=world()
 if(blocked(i)||w.members.includes(i)||s.countries[i][1]<65)return toast('Convite indisponível. Verifique membros, apoio e embargos.')
 w.members.push(i);headline('Novo aliado • '+cn(i),'O parceiro ingressou no bloco de defesa brasileiro.','Que compromissos assumimos com o novo aliado?');persist();render()
}
function embargo(i){
 if(s.strategy46?.countries[i]?.collective>s.m)return toast('Sanções coletivas até '+date(s.strategy46.countries[i].collective))
 if(annexed(i))return forceDetail(i)
 if(enemy(i))return toast('Negocie a paz para retomar o comércio.')
 const w=world()
 if(blocked(i))w.embargo=w.embargo.filter(n=>n!==i)
 else{w.embargo.push(i);s.safety.tension[i]=clamp(tension(i)+15);s.countries[i][1]=clamp(s.countries[i][1]-8)}
 remember37(i,blocked(i)?-3:1,blocked(i)?'Embargo':'Reabertura');headline('Comércio • '+cn(i),blocked(i)?'Brasil suspende negociações.':'Negociações retomadas.','Como ficam os contratos que já estavam em andamento?');persist();render()
}
function treaty(i,j){
 const w=world(),existing=pact(i,j)
 if(existing){w.treaties=w.treaties.filter(p=>p.i!==i||p.j!==j);s.countries[i][1]=clamp(s.countries[i][1]-5)}
 else{
  if(blocked(i)||!canPay(3)||s.countries[i][1]<[50,70,60,55,40,80][j])return toast('Confira embargo, apoio e saldo.')
  transfer(-3);w.treaties.push({i,j})
 }
 remember37(i,existing?-3:2,(existing?'Rompimento · ':'Acordo · ')+deals[j]);headline(deals[j]+' • '+cn(i),existing?'Tratado rompido.':'Tratado assinado.',existing?'O que muda com o rompimento desse tratado?':'Quando começam a valer as regras desse tratado?');persist();render()
}
function politicsNews(){
 const w=world(),i=(w.round+s.m)%3
 const msg=parties[i]+' marca '+w.parties[i]+'% de apoio ao governo. A oposição tem '+w.opposition+'% de mobilização.'
 post(i===1?5:4,'Pesquisa parlamentar',msg)
 if(w.opposition>50)priorityEvent(4)
}
function domesticMonth(){
 const w=world()
 const dissent=Object.values(s.dev.staff).filter(p=>p.loyalty<45).length
 w.parties=[s.a[0],s.a[4],s.a[1]].map((n,i)=>clamp((n+w.parties[i])/2+Math.round(Math.random()*6-3)))
 w.opposition=clamp(80-(approval()+s.a[4])/2+dissent*8+(s.dev.scandal?15:0)+s.reg*6)
 if(w.opposition>=45)priorityEvent(4)
 if(w.opposition>=60&&!w.challenge&&!imune()&&!s.fora){
  Som.tocar('alerta')
  if(s.reg>=2)scene40(5,country37())
  w.challenge=s.m+2;headline(s.reg<2?'Pedido de impeachment':'Dissidência no governo','A oposição tenta destituir a presidência em dois meses.')
 }
 if(w.challenge&&s.m>=w.challenge){
  const lost=!imune()&&(s.reg>=2?s.a[3]:s.a[4])<40&&approval()<45
  if(lost){succession('Destituição',republic().rival);s.reg=0;s.a[4]=50;s.dev.staff={}}
  headline(lost?'Presidência destituída':'Tentativa de destituição rejeitada',lost?'Novo gabinete assume na simulação. A equipe foi dissolvida.':'O governo manteve apoio suficiente.')
  w.challenge=null
 }
 
 if(w.turn%3===0){
  const issue=pick(Object.values(s.dev.staff))
  if(issue)issue.pop=clamp((issue.loyalty+issue.skill+approval())/3)
  politicsNews()
 }
}
function domesticPage(){
 const w=world()
 return meter('Mobilização da oposição',w.opposition)+(w.challenge?'<p>Votação de destituição em '+date(w.challenge)+'.</p>':'')+
 parties.map((n,i)=>'<article><small>'+partiesNames[i]+'</small><h3>'+n+'</h3>'+meter('Apoio ao governo',w.parties[i])+btn('Negociar apoio · 2 bi','coalition('+i+')','link')+'</article>').join('')+
 '<h3>Popularidade da equipe</h3>'+Object.values(s.dev.staff).map(p=>meter(p.name,clamp((p.skill+p.loyalty+approval())/3))).join('')+btn('Nomear ministros','go(11)','card')
}
function coalition(i){
 const w=world()
 if(w.talk===s.m||!canPay(2))return toast('Uma negociação por mês. Verifique o saldo.')
 transfer(-2);w.talk=s.m;w.parties[i]=clamp(w.parties[i]+8);s.a[4]=clamp(s.a[4]+4)
 headline('Acordo parlamentar • '+parties[i],'O Congresso ganhou quatro pontos de apoio ao governo.','Quais pautas entraram na negociação?');persist();render()
}
function worldTab(i){filter=i;render();$('aside').scrollTop=0}
function worldPage(){
 return btn('Central da República ↗','desk()','link')+'<h2>Mundo Vivo</h2><small>Simulação fictícia · '+date(s.m)+'</small><div class="tabs pulseTabs">'+['Crises','Mercado','Alianças','Política'].map((n,i)=>btn(n,'worldTab('+i+')',i===filter?'active':'')).join('')+'</div>'+[conflictPage,market,alliances,domesticPage][filter]()
}
const worldLayers=['Conflitos','Aliados','Hostilidade','Comércio','Influência','Estabilidade','Embargos']
function worldColor(i){
 const w=world()
 if(layer===6)return inWar(i)?'#e27862':w.wars.some(c=>c.stage&&[c.a,c.b].includes(i))?'#f4c270':'#e8e7dc'
 if(layer===7)return pact(i,1)||w.members.includes(i)?'#47b590':w.foreignPact?.includes(i)?'#ab9cdb':'#e6e7df'
 if(layer===8)return tension(i)>=70?'#d86152':tension(i)>=40?'#f3b668':'#dadfd3'
 if(layer===9)return s.countries[i][3]!=null?'#66b8ce':'#e8e7dc'
 if(layer===10)return ['#dedcee','#b4abda','#9482c8','#70539e'][Math.min(3,Math.floor(s.countries[i][1]/25))]
 if(layer===11)return ['#dc7963','#efc96a','#b8cd98','#5ab389'][Math.min(3,Math.floor(w.stability[i]/25))]
 return blocked(i)?'#43485a':'#e8e7dc'
}
function geoLayer(n){layer=n;flyTo(area>=5?9:4);go(0)}
function worldSignals(){
 const w=world()
 let out=''
 for(const c of liveFronts())out+=frontArt(c,w.wars.indexOf(c))
 const news=w.bulletin
 if(news&&w.seconds-news.at<115){
  const [a,b]=capitals[news.i]
  const title=['Golpe de Estado','Eleição','Recessão','Pacto regional','Pacto regional'][news.kind]
  const partner=w.foreignPact?.[1]
  if(news.kind>=3&&partner!=null){
   const [u,v]=capitals[partner]
   out+='<path class="frontLine" stroke="#247781" stroke-width="3" vector-effect="non-scaling-stroke" stroke-dasharray="6 6" fill="none" pointer-events="none" d="M'+a+' '+b+' Q'+((a+u)/2)+' '+(Math.min(b,v)-65)+' '+u+' '+v+'"/>'
  }
  out+=`<g class="country" onclick="newsDetail()" transform="translate(${a} ${b}) scale(${focusScale()})"><title>${cn(news.i)} · ${title}</title><circle class="ripple" r="18" stroke="#155471" stroke-width="3" fill="none"/><rect x="-72" y="-54" width="144" height="34" rx="10" fill="#155471"/><text text-anchor="middle" y="-31" style="font:bold 17px Arial;fill:white;stroke:none">${title}</text></g>`
 }
 if(layer===9)for(let i=0;i<neighbors.length;i++)if(s.countries[i][3]!=null||w.contracts.some(c=>c.i===i))out+=flight(i,true)
 return out
}
function intelPanel(){
 const w=world()
 if(!done(6))return ''
 return '<article><span class="eyebrow">Contrainteligência · ABIN</span><h3>'+ (w.intrusion?'Suspeita de interferência externa':'Monitoramento ativo')+'</h3><p>Confiabilidade estimada '+Math.min(95,55+s.budget[6]*4)+'%. '+(w.intrusion?'Uma campanha de desinformação pode reduzir o apoio no próximo mês.':'Sem incidentes pendentes.')+'</p>'+(w.intrusion?btn('Verificar e publicar alerta · 1 bi','counterIntel()'):'')+'</article>'
}
function counterIntel(){
 if(!canPay(1))return toast('Saldo insuficiente')
 transfer(-1);world().intrusion=false
 headline('ABIN • Alerta público','A agência divulgou a verificação das informações.','Onde podemos conferir os dados da agência?');save('Alerta publicado')
}
function financeBuy(i,j,q,total){
 const w=world()
 if(w.loan||blocked(i)||w.stock[j]+q>50)return
 w.loan={left:3,amount:Math.ceil(total*1.1/3)}
 w.stock[j]+=q;s.countries[i][3]=s.m
 headline('Financiamento • '+cn(i),goods[j]+' em três parcelas de R$ '+w.loan.amount+' bi.','Como as parcelas vão afetar o orçamento?')
 save('Compra financiada',22);worldTab(1)
}
