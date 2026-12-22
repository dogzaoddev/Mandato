// Um comando nacional por partida. Unidades em serviço saem do estoque disponível.
const classifiedPrograms=[
 ['Aurora','Melhora a recuperação das divisões e reduz as baixas.'],
 ['Horizonte','Revela a força adversária e reforça a campanha.'],
 ['Cruzeiro','Aumenta a contribuição de aliados e facilita acordos de bases.']
]
function defense(){
 const r=republic()
 while(r.equipment.length<arsenal.length)r.equipment.push(0)
 return r.defense??={units:[],sites:[],research:[0,0,0],history:[],land:{},truce:{},stance:0,serial:0}
}
const allied=i=>pact(i,1)||world().members.includes(i)
const foreignSite=i=>defense().sites.find(b=>b.i===i)
const annexed=i=>s.republic?.defense?.land[i]===100
const enemy=i=>s.republic?.defense?.war?.i===i
const formation=i=>defense().units.filter(u=>u.location===i)
const strength=i=>formation(i).reduce((a,u)=>a+u.size,0)
const men=n=>n.toLocaleString('pt-BR')
const unlocked=i=>defense().research[i]===3
const divisionName=u=>(u.alias?u.alias+' · ':'')+u.id+'ª Divisão · '+men(u.size)+' militares'
const posture=['Cautela','Mobilização','Conciliação']
function defenseSave(message){
 modal.close();persist();desk(2);toast(message)
}
function defenseHub(){
 const d=defense(),w=d.war
 return btn('Agenda militar','go(26)','worldLink')+btn('Mapa de tropas','troopMap()','worldLink')+'<article class="hq"><small>ALTO COMANDO　·　'+posture[d.stance]+'</small><h3>'+men(d.units.reduce((a,u)=>a+u.size,0))+' militares</h3><p>'+d.units.length+' divisões · '+d.sites.length+' bases no exterior · '+new Set([...world().members,...world().treaties.filter(t=>t.j===1).map(t=>t.i)]).size+' aliados</p>'+
 (w?btn('Brasil × '+cn(w.i)+' · '+w.control+'%　›','warRoom()','gold wide'):'')+
 '<div class="defMenu">'+[['Divisões','barracks()'],['Bases e alianças','foreignList()'],['Reunião','council()'],['Projetos secretos','programs()'],['Mapa de forças','overseasMenu()'],[w?'Negociar paz':'Declarar guerra',w?'peaceTalk()':'targets()']].map(([n,f])=>btn(n,f)).join('')+'</div></article>'+
 (d.history.length?btn('Relatórios militares　›','militaryReports()','link'):'')
}
function reportArmy(text){
 const d=defense()
 d.history.unshift(date(s.m)+' · '+text)
 d.history.length=Math.min(60,d.history.length)
}
function militaryReports(){
 show('Relatórios militares',defense().history.map(t=>'<article>'+escapeText(t)+'</article>').join(''))
}
function council(){
 const d=defense(),w=d.war
 show('Reunião do alto comando','<p>Presidente '+escapeText(s.name)+', escolha uma diretriz para este mês.</p>'+
 commands.map((n,i)=>'<article><b>'+n+'</b><p>'+[
 'Temos '+men(d.units.reduce((a,u)=>a+u.size,0))+' militares. Com cautela, perdemos menos efetivo e avançamos mais devagar.',
 w?'A mobilização acelera o avanço, com mais baixas.':'Vamos elevar a prontidão das tropas em 5 pontos.',
 'A conciliação facilita acordos de paz e melhora o apoio externo.'
 ][i]+'</p>'+(d.council===s.m?(d.stance===i?'Diretriz em vigor':''):btn(posture[i],'setStance('+i+')','gold'))+'</article>').join(''))
}
function setStance(i){
 const d=defense()
 if(d.council===s.m)return
 d.council=s.m;d.stance=i
 republic().generals[i]=clamp(republic().generals[i]+4)
 if(i===1)s.dev.readiness[0]=clamp(s.dev.readiness[0]+5)
 if(i===2)s.a[5]=clamp(s.a[5]+3)
 reportArmy('Conselho · '+posture[i]);defenseSave('Diretriz definida')
}
function programs(){
 const d=defense()
 show('Projetos secretos','<p>Pesquisa reservada · 4 bi por projeto · dois meses.</p>'+classifiedPrograms.map(([n,t],i)=>'<article><b>Projeto '+n+'</b><p>'+t+'</p>'+(d.research[i]?['','Em pesquisa · 2 meses','Em pesquisa · 1 mês','Concluído'][d.research[i]]:btn('Iniciar projeto','startResearch('+i+')','gold'))+'</article>').join(''))
}
function startResearch(i){
 if(defense().research[i]||!paySimple(4))return
 defense().research[i]=1;persist();render();programs()
}
function barracks(){
 const d=defense()
 show('Divisões brasileiras',btn('Patentes do Exército','panel46(1)','link')+'<p>Uma divisão reúne até 5.000 militares. Tropas em casa recuperam efetivo a cada mês.</p>'+btn('Criar divisão · 4 bi','raiseDivision()','gold wide')+
 d.units.map(u=>'<article><b>'+divisionName(u)+'</b><p>'+(u.duty|| (u.location==null?'Brasil':cn(u.location)+' · '+(enemy(u.location)?'Campanha':'Guarnição')))+' · '+(u.gear==null?'Sem equipamento adicional':arsenal[u.gear])+'</p><small>'+honors(u)+'</small>'+
 (u.duty?btn('Ver missão','modal.close();go(26)','link'):u.location==null?actions(btn('Equipar','gearMenu('+u.id+')'),btn('Mobilizar','dispatchMenu('+u.id+')')):actions(btn('Mapa','forcesMap('+u.location+')'),btn('Repatriar','recall('+u.id+')')) )+'</article>').join(''))
}
function raiseDivision(){
 const d=defense()
 if(!paySimple(4))return
 d.units.push({id:++d.serial,size:5000,location:null,gear:null})
 persist();render();barracks()
}
const findUnit=id=>defense().units.find(u=>u.id===id)
function gearMenu(id){
 const u=findUnit(id)
 show('Equipar divisão','<p>Produza equipamentos na Indústria nacional. Cada divisão pode receber uma unidade de apoio.</p>'+arsenal.map((n,i)=>republic().equipment[i]?btn(n+' · '+republic().equipment[i],'equipDivision('+id+','+i+')','card'):'').join('')+(u.gear!=null?btn('Devolver ao estoque','equipDivision('+id+',null)'):'')+btn('Ver indústria','modal.close();desk(2);document.getElementById(\'industry\').scrollIntoView()','link'))
}
function equipDivision(id,i){
 const u=findUnit(id),r=republic()
 if(!u||u.duty||u.location!=null||i!=null&&!r.equipment[i])return
 if(u.gear!=null)r.equipment[u.gear]++
 if(i!=null)r.equipment[i]--
 u.gear=i;persist();render();barracks()
}
function dispatchMenu(id){
 const d=defense()
 show('Destino da divisão',(d.war?btn('Invadir · '+cn(d.war.i),'deployDivision('+id+','+d.war.i+')','danger wide'):'')+
 d.sites.map(b=>btn(cn(b.i)+' · '+formation(b.i).length+'/'+b.capacity+' divisões','deployDivision('+id+','+b.i+')','card')).join('')+btn('Negociar base no exterior','foreignList()','link'))
}
function deployDivision(id,i){
 const u=findUnit(id),b=foreignSite(i),d=defense()
 if(!u||u.duty||u.location!=null||u.size<500)return show('Divisão em recuperação','<p>Aguarde o próximo mês para recompor o efetivo.</p>')
 if(!enemy(i)&&(!b||formation(i).length>=b.capacity))return show('Base indisponível','<p>Confira a capacidade e o acordo com o anfitrião.</p>')
 if(enemy(i)&&!formation(i).length){
  d.war.seconds=0
  headline('Invasão • '+cn(i),'Forças brasileiras iniciam uma campanha militar.','Quando as tropas poderão voltar?')
 }
 u.location=i
 reportArmy(divisionName(u)+' enviada para '+cn(i))
 bulletin('Mobilização · '+cn(i),divisionName(u)+' em '+(enemy(i)?'campanha.':'guarnição.'),'forces'+i)
 persist();forcesMap(i)
}
function recall(id){
 const u=findUnit(id)
 if(!u||u.location==null)return
 bulletin('Repatriação · '+cn(u.location),divisionName(u)+' regressou ao Brasil.',u.base??9)
 reportArmy(divisionName(u)+' retornou de '+cn(u.location));u.location=null
 persist();render();barracks()
}
function foreignList(){
 const w=world(),d=defense()
 show('Bases e alianças','<p>Negocie uma instalação ou um pacto de defesa bilateral. Aliados podem apoiar campanhas e solicitar proteção.</p>'+
 btn(w.bloc?'Gerir bloco · '+escapeText(w.bloc):'Criar aliança militar','modal.close();go(22);worldTab(2);'+(w.bloc?'':'nameBloc()'),'gold wide')+
 neighbors.map((n,i)=>btn('<b>'+cn(i)+'</b> · '+s.countries[i][1]+'%'+(allied(i)?' · aliado':'')+(foreignSite(i)?'<br>Base BR · '+men(strength(i))+' militares':''),'foreignCommand('+i+')','card')).join(''))
}
function foreignCommand(i){
 if(enemy(i))return warRoom()
 if(annexed(i))return forceDetail(i)
 const b=foreignSite(i),w=world(),support=s.countries[i][1]
 const need=60-(allied(i)?15:0)-(unlocked(2)?10:0)
 const forbidden=blocked(i)
 show(cn(i)+' · Defesa',meter('Apoio bilateral',support)+
 (b?'<article><b>Base brasileira · '+formation(i).length+'/'+b.capacity+' divisões</b><p>'+men(strength(i))+' militares · renovação em '+date(b.end)+'</p>'+actions(btn('Guarnecer','chooseDivision('+i+')'),btn('Ver mapa','forcesMap('+i+')'))+btn('Encerrar acordo','closeSite('+i+')','link')+'</article>':
 forbidden?'<p>As negociações estão suspensas por embargo.</p>':'<p>O governo local exige '+need+'% de apoio para uma base por 12 meses. Uma contrapartida maior reduz o mínimo em 10 pontos.</p>'+btn('Propor base · 2 divisões · 4 bi','baseOffer('+i+',0)','card')+btn('Base ampliada · 4 divisões · 7 bi','baseOffer('+i+',1)','card'))+
 (pact(i,1)?'<p>Defesa mútua em vigor.</p>':!forbidden?btn('Propor defesa mútua · 70% · 3 bi','defenseTreaty('+i+')','card'):'')+
 (w.members.includes(i)?'<p>Membro de '+escapeText(w.bloc)+'</p>':w.bloc&&!forbidden?btn('Convidar para o bloco · 65%','blocInvite('+i+')','card'):'')+
 btn('Relações diplomáticas','partner('+i+')','link')+btn('Declaração de guerra','declareReview('+i+')','danger wide'))
}
function defenseTreaty(i){
 if(blocked(i)||pact(i,1)||s.countries[i][1]<70||!canPay(3))return show('Proposta recusada','<p>Confira embargo, apoio de 70% e saldo de 3 bi.</p>')
 treaty(i,1);foreignCommand(i)
}
function blocInvite(i){
 if(s.countries[i][1]<65||blocked(i))return show('Convite recusado','<p>É necessário apoio de 65% e comércio aberto.</p>')
 inviteBloc(i);foreignCommand(i)
}
function baseOffer(i,large){
 if(foreignSite(i)||blocked(i))return
 const threshold=60-(allied(i)?15:0)-(unlocked(2)?10:0)-large*10
 const support=s.countries[i][1],cost=large?7:4
 if(support<threshold)return show('Proposta recusada','<p>'+cn(i)+' pede '+threshold+'% de apoio. Hoje temos '+support+'%.</p>'+(large?'':btn('Oferecer base ampliada','baseOffer('+i+',1)','gold'))+btn('Voltar','foreignCommand('+i+')','link'))
 show('Proposta aceita · '+cn(i),'<p>'+cost+' bi por '+(2+2*large)+' vagas de divisão. Renovação automática gratuita após 12 meses se o apoio for de pelo menos 40% e não houver embargo.</p>'+actions(btn('Cancelar','foreignCommand('+i+')'),btn('Assinar acordo','signBase('+i+','+large+')','gold')))
}
function signBase(i,large){
 if(foreignSite(i)||blocked(i)||!paySimple(large?7:4))return
 defense().sites.push({i,capacity:large?4:2,end:s.m+12})
 headline('Base brasileira • '+cn(i),'Firmamos um acordo de presença militar por 12 meses.','Qual será o efetivo brasileiro na base?')
 persist();render();foreignCommand(i)
}
function withdrawBase(i){
 const d=defense()
 d.sites=d.sites.filter(b=>b.i!==i)
 formation(i).forEach(u=>u.location=null)
 headline('Base encerrada • '+cn(i),'As divisões retornaram ao Brasil.','Como ficam as relações com o país?')
}
function closeSite(i){
 show('Encerrar base?', '<p>As divisões serão repatriadas.</p>'+actions(btn('Cancelar','foreignCommand('+i+')'),btn('Encerrar','withdrawBase('+i+');defenseSave(\'Base encerrada\')','danger')))
}
function chooseDivision(i){
 const free=defense().units.filter(availableUnit)
 show(enemy(i)?'Enviar para a campanha':'Guarnecer · '+cn(i),free.map(u=>btn(divisionName(u),'deployDivision('+u.id+','+i+')','card')).join('')+btn('Criar ou equipar divisão','barracks()','link'))
}
function targets(){
 if(defense().war)return warRoom()
 show('Escolher país','<p>Uma campanha brasileira por vez. Revise as consequências antes de confirmar.</p>'+neighbors.map((n,i)=>btn(cn(i)+(allied(i)?' · aliado':'')+'　›','declareReview('+i+')','card')).join(''))
}
function declareReview(i){
 const d=defense()
 if(d.war)return warRoom()
 if(d.truce[i]>s.m)return show('Trégua em vigor','<p>Acordo válido até '+date(d.truce[i])+'.</p>')
 if(d.land[i]>=100)return show('Território anexado','<p>Todos os setores já estão sob controle brasileiro.</p>')
 show('Guerra contra '+cn(i)+'?', '<p>O comércio será interrompido. Tratados bilaterais serão rompidos, a base local será evacuada e o país deixará o bloco brasileiro.</p><p>Apoio externo −'+(allied(i)||pact(i,4)?20:10)+' pontos. A invasão exige uma ordem separada.</p>'+actions(btn('Cancelar','modal.close()'),btn('Confirmar guerra','declareWar('+i+')','danger')))
}
function declareWar(i){
 const d=defense(),w=world()
 if(d.war||d.truce[i]>s.m||d.land[i]>=100)return
 s.a[5]=clamp(s.a[5]-(allied(i)||pact(i,4)?20:10))
 if(foreignSite(i))withdrawBase(i)
 w.members=w.members.filter(n=>n!==i);w.treaties=w.treaties.filter(t=>t.i!==i)
 delete s.dev.pacts[i]
 for(const m of republic().missions)if(!m.result&&m.to===i){m.result='Repatriada após ruptura';republic().equipment[m.unit]++}
 s.countries[i][1]=0;s.safety.tension[i]=100
 d.war={i,seconds:0,round:0,control:d.land[i]||0,start:d.land[i]||0,loss:0,helpers:[],last:'Aguardando ordem de invasão.',power:Math.round(32+w.stability[i]/2)}
 headline('Declaração de guerra • '+cn(i),'O Brasil declarou guerra. O comércio bilateral está suspenso.','Quais serão os custos dessa decisão?')
 remember37(i,-5,"Declaração de guerra");post(leaderID(i),'Guerra com o Brasil','Condenamos a declaração e pedimos uma reunião de emergência.')
 reportArmy('Guerra declarada contra '+cn(i));setTimeout(()=>scene40(2,cn(i)),60)
 persist();render();warRoom()
}
function warRoom(){
 const w=defense().war
 if(!w)return
 const i=w.i
 show('Brasil × '+cn(i),meter('Controle brasileiro',w.control)+'<p>'+men(strength(i))+' militares · '+men(w.loss)+' baixas · rodada '+w.round+'</p><p>'+w.last+'</p>'+
 (unlocked(1)?'<p>Resistência estimada · '+w.power+'</p>':'')+
 (w.helpers.length?'<small>Apoio de '+w.helpers.map(cn).join(', ')+'</small>':'')+
 (w.control<100?actions(btn(strength(i)?'Reforçar':'Invadir','chooseDivision('+i+')','gold'),btn('Pedir apoio','requestAid()')):'')+
 actions(btn('Ver batalha','forcesMap('+i+')'),btn('Negociar paz','peaceTalk()','gold'))+
 '<p>Com tropas em campo, a batalha avança a cada 12 segundos ativos ou na virada do mês. Feche a janela para o tempo correr.</p>'+formation(i).map(u=>btn(divisionName(u)+' · Repatriar','recall('+u.id+')','card')).join(''))
}
function requestAid(){
 const w=defense().war
 const list=neighbors.map((n,i)=>i!==w.i&&allied(i)&&!w.helpers.includes(i)&&!blocked(i)?btn(cn(i)+' · '+s.countries[i][1]+'%','acceptAid('+i+')','card'):'').join('')
 show('Mobilizar aliados','<p>Os membros do bloco e parceiros de defesa com apoio de 55% ou mais podem ajudar. Uma base guarnecida aumenta o apoio prestado.</p>'+(list||'<p>Sem aliados disponíveis.</p>')+btn('Voltar','warRoom()','link'))
}
function acceptAid(i){
 const w=defense().war
 if(!allied(i)||blocked(i)||w.helpers.includes(i))return
 if(s.countries[i][1]<55)return show('Apoio recusado','<p>'+cn(i)+' pede uma relação mais próxima.</p>'+btn('Voltar','warRoom()'))
 w.helpers.push(i)
 headline('Apoio militar • '+cn(i),'O aliado confirmou apoio ao Brasil na guerra com '+cn(w.i)+'.','Que compromisso assumimos em troca?')
 persist();render();warRoom()
}
function battleRound(){
 const d=defense(),w=d.war,r=republic()
 if(!w||w.control>=100||!strength(w.i))return
 w.seconds=0;w.round++
 w.helpers=w.helpers.filter(i=>allied(i)&&!blocked(i))
 const team=formation(w.i)
 const force=team.reduce((n,u)=>n+u.size/170+(u.gear==null?0:[10,12,8,7,16,11,9][u.gear]),0)
 const help=w.helpers.reduce((n,i)=>n+6+(strength(i)?6:0)+(unlocked(2)?4:0),0)
 const points=Math.min(12,expansion().teams.length*2)+force+help+s.dev.readiness[0]/4+[7,12,9][r.chief]+(unlocked(1)?10:0)+[0,15,4][d.stance]+Math.random()*32
 const victory=points>=w.power
 let lost=0
 for(const u of team){
  const casualties=Math.min(u.size,Math.ceil((1-Math.min(3,Math.floor((u.xp||0)/10))*.05)*(victory?65:210)*(unlocked(0) ? .6 : 1)*[.75,1.35,1][d.stance]))
  credit(u,3,victory?'Mérito de campanha':null)
  u.size-=casualties;lost+=casualties
  if(u.size<500)u.location=null
 }
 w.control=Math.max(w.start,clamp(w.control+(victory?20:-10)))
 w.loss+=lost;r.loss+=lost
 w.last=(victory?'Avanço':'Recuo')+' · '+lost+' baixas nesta rodada.'
 if(w.control===100)w.last=cn(w.i)+' oferece rendição. Defina os termos de paz.'
 else if(!strength(w.i))w.last+=' Divisões em recuperação. Mobilize reforços ou negocie a paz.'
 reportArmy(cn(w.i)+' · '+w.control+'% · '+w.last)
 if(w.control===100||w.round%3===1){
  recordNews('Brasil × '+cn(w.i)+' · '+w.control+'%',w.last,'forces'+w.i,'Defesa')
  post(militaryPaper,'Frente de '+cn(w.i),'Brasil controla '+w.control+'% dos setores. '+w.last)
 }
 if(w.round%3===0)s.a[0]=clamp(s.a[0]-1)
}
function campaignTick(){
 const w=defense().war
 if(!w||w.control>=100||!strength(w.i)||++w.seconds<12)return
 battleRound();persist()
 if(tab===23&&filter===2)render()
 else map()
}
function defenseMonth(){
 const d=defense()
 battleRound()
 d.units.filter(u=>u.location==null&&!u.duty).forEach(u=>u.size=Math.min(5000,u.size+(unlocked(0)?1500:750)))
 d.research.forEach((v,i)=>{
  if(v&&v<3&&++d.research[i]===3){
   reportArmy('Projeto '+classifiedPrograms[i][0]+' concluído')
   recordNews('Defesa · Pesquisa concluída','Consulte Projetos secretos no alto comando.',9,'Sigiloso')
  }
 })
 for(const b of [...d.sites])if(s.m>=b.end){
  if(blocked(b.i)||s.countries[b.i][1]<40)withdrawBase(b.i)
  else{b.end+=12;reportArmy('Base renovada · '+cn(b.i))}
 }
}
const peaceOptions=['Cessar-fogo','Acordo com cessão de setores','Aceitar rendição e anexar','Rendição brasileira']
function peaceTalk(){
 const d=defense(),w=d.war
 if(!w)return
 const limit=d.stance===2?40:60
 show('Mesa de paz · '+cn(w.i),meter('Controle brasileiro',w.control)+
 '<p>O cessar-fogo devolve as áreas ocupadas nesta guerra. A rendição brasileira também reduz o apoio interno em 8 pontos. Todo acordo inclui três meses de trégua.</p>'+
 peaceOptions.map((t,k)=>k===1&&(w.control<limit||w.control<=w.start)?'<p>Cessão disponível com avanço e controle de '+limit+'%.</p>':k===2&&w.control<100?'<p>Rendição adversária disponível com 100%.</p>':btn(t,'reviewPeace('+k+')','card')).join('')+btn('Retomar negociação depois','warRoom()','link'))
}
function settlement(k,w){
 return k===2?100:k===1?w.start+Math.ceil((w.control-w.start)/2):w.start
}
function reviewPeace(k){
 const w=defense().war
 show(peaceOptions[k],'<p>Controle permanente brasileiro em '+cn(w.i)+' após o acordo · '+settlement(k,w)+'%. Todas as divisões voltarão ao Brasil.'+(k===2?' A anexação reduz em 12 pontos o apoio internacional.':'')+'</p>'+actions(btn('Voltar','peaceTalk()'),btn('Assinar paz','endCampaign('+k+')','gold')))
}
function endCampaign(k){
 const d=defense(),w=d.war
 if(!w||k===2&&w.control<100||k===1&&(w.control<=w.start||w.control<(d.stance===2?40:60)))return
 const i=w.i
 d.land[i]=settlement(k,w);d.truce[i]=s.m+3
 if(annexed(i)){
  territoryState(i)
  world().wars=world().wars.filter(c=>c.a!==i&&c.b!==i)
  delete republic().zones[i]
 }
 formation(i).forEach(u=>u.location=null)
 if(k===3)s.a[0]=clamp(s.a[0]-8)
 s.a[5]=clamp(s.a[5]+[6,-4,-12,0][k])
 s.safety.tension[i]=[40,65,80,50][k]
 s.countries[i][1]=[35,15,0,30][k]
 delete d.war
 const result=peaceOptions[k]+' · '+d.land[i]+'% dos setores sob controle brasileiro. '+men(w.loss)+' baixas.'
 reportArmy(cn(i)+' · '+result)
 headline('Paz • '+cn(i),result,'Como o governo vai apoiar as famílias dos militares?')
 defenseSave('Acordo assinado')
}
function overseasMenu(){
 const d=defense()
 const ids=new Set([...d.sites.map(b=>b.i),...republic().missions.filter(m=>!m.result&&m.to>=0).map(m=>m.to)])
 if(d.war)ids.add(d.war.i)
 show('Mapa de forças',btn('Tropas no Brasil','troopMap()','gold wide')+btn('Ver todas no mapa','forcesMap()','gold wide')+
 ([...ids].map(i=>'<article><b>'+cn(i)+'</b> · '+(enemy(i)?'Campanha':foreignSite(i)?'Base':'Missão')+
 '<p>'+men(strength(i))+' militares'+(formation(i).length?' · '+formation(i).length+' divisões':'')+'</p>'+
 actions(btn('Localizar','forcesMap('+i+')'),btn('Detalhes','forceDetail('+i+')'))+'</article>').join('')||'<p>Sem forças no exterior. Negocie uma base e envie uma divisão.</p>')+btn('Bases e alianças','foreignList()','link'))
}
function forcesMap(i){
 modal.close();resetView();layer=4
 if(i!=null){
  area=regionOf(i);zoom=1.55
  x=(centers[area][0]-capitals[i][0])*zoom
  y=(centers[area][1]-capitals[i][1])*zoom-36
 }else{
  area=4;zoom=centers[4][2]
 }
 go(0)
}
function battlefieldArt(){
 const d=defense(),w=d.war
 const locations=new Set([...d.sites.map(b=>b.i),...Object.keys(d.land).filter(i=>d.land[i]).map(Number),...republic().missions.filter(m=>m.to>=0&&!m.result).map(m=>m.to)])
 if(w)locations.add(w.i)
 return [...locations].map(i=>{
  const [a,b]=capitals[i],scale=focusScale()*(layer===4&&zoom>=1?1.35:1),combat=enemy(i)
  const roster=formation(i),visits=republic().missions.filter(m=>m.to===i&&!m.result)
  const deployed=strength(i),control=combat?w.control:d.land[i]||0
  const label=combat?'BR × '+cn(i):foreignSite(i)?'Base BR · '+cn(i):visits.length?'Missão BR · '+cn(i):'Brasil · '+control+'%'
  const detail=deployed?men(deployed)+' militares':visits.length?arsenal[visits[0].unit]:combat?(control===100?'Rendição oferecida':'Aguardando tropas'):foreignSite(i)?'Base sem guarnição':'Setores anexados'
  const tone=combat?'#982f36':'#09594f'
  const active=combat&&deployed&&control<100
  const march=active?[-1,1].map(sign=>'<g transform="scale('+sign+' 1)"><g fill="'+(sign===1?'#177965':'#c74838')+'" stroke="white" stroke-width="1.5">'+(moving()?'<animateMotion dur="4s" path="M-96 23 Q-65 40 -20 25" repeatCount="indefinite"/>':'')+'<path transform="'+(moving()?'':'translate(-44 22)')+'" d="M-14 0h28l-4 7h-20zM-7 0v-7h12v3h11v3H5v1Z"/></g></g>').join('')+'<circle class="ripple" cy="26" r="18" fill="none" stroke="#d3412d" stroke-width="5"/><path d="M0 9L6 20L16 19L9 28L12 38L0 34L-12 38L-7 28L-15 20L-5 20Z" fill="#ffcc59" stroke="#a33429" stroke-width="2"/>':''
  const gear=deployed?'<g transform="translate(0 '+(active?66:32)+') scale(.88)">'+marchingSquad(roster,combat)+'</g>':''
  const transform='translate('+a+' '+b+') scale('+scale+')'
  return '<g pointer-events="none" transform="'+transform+'">'+march+gear+'</g><g class="country overseas"  role="button" tabindex="0" aria-label="'+label+'" onclick="forceDetail('+i+')" onkeydown="if(event.key===\'Enter\')forceDetail('+i+')" transform="'+transform+'"><title>'+label+'</title><rect x="-96" y="-93" width="192" height="102" fill="transparent"/><circle r="9" fill="#1a835c" stroke="#ffdb57" stroke-width="4"/><path stroke="'+tone+'" stroke-width="4" d="M0 -9V-31"/><rect x="-96" y="-93" width="192" height="66" rx="12" fill="'+tone+'" stroke="white" stroke-width="2"/><text text-anchor="middle" y="-69" style="fill:white;stroke:none;font:bold 16px Arial">'+label+'</text><text text-anchor="middle" y="-46" style="fill:#fff3ae;stroke:none;font:15px Arial">'+detail+'</text></g>'
 }).join('')
}
function forceDetail(i){
 if(enemy(i))return warRoom()
 const site=foreignSite(i),d=defense()
 show('Brasil · '+cn(i),'<p>'+men(strength(i))+' militares · '+(d.land[i]||0)+'% de controle territorial</p>'+
 (site?'<p>Base no exterior · '+formation(i).length+'/'+site.capacity+' divisões</p>':'')+
 formation(i).map(u=>btn(divisionName(u)+' · Repatriar','recall('+u.id+')','card')).join('')+
 republic().missions.filter(m=>m.to===i&&!m.result).map(m=>'<p>'+m.title+' · retorno em '+date(m.end)+'</p>').join('')+(annexed(i)?'<p>Território anexado ao Brasil.</p>'+btn('Assembleia local','territoryTalk('+i+')','gold'):btn('Defesa e acordos','foreignCommand('+i+')','gold')))
}
function occupationArt(){
 const d=defense(),landShare={...d.land}
 if(d.war)landShare[d.war.i]=d.war.control
 return Object.entries(landShare).map(([i,n])=>{
  const path=land[neighbors[i][0]]
  if(!path||!n)return ''
  return '<defs><clipPath id="brSector'+i+'" clipPathUnits="objectBoundingBox"><rect width="'+n/100+'" height="1"/></clipPath></defs><path d="'+path+'" clip-path="url(#brSector'+i+')" pointer-events="none" fill="#168659" opacity=".85"/>'
 }).join('')
}
function campaignBanner(){
 const w=defense().war
 return '<div class="liveStrip" style="--phase:#cc463e"><button class="focusFront" onclick="forcesMap('+w.i+')"><span class="phase">BRASIL · '+w.control+'% DE CONTROLE</span><strong>'+cn(w.i)+' · '+men(strength(w.i))+' militares</strong><small>'+w.last+'</small></button><div>'+btn('Comando','warRoom()','frontInfo')+btn('Paz','peaceTalk()','nextFront')+'</div></div>'
}
