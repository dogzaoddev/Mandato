// Calendário civil e militar. Todas as datas usam o mês da partida.
const militaryPaper=authors.push(['Correio da Defesa','Jornal militar · Brasília','Imprensa'])-1
function service(){
 return s.service??={works:[],orders:[],tour:null,unrest:{},dispatches:[],emergency:{i:26,foreign:false,due:s.m+2}}
}
const availableUnit=u=>u.location==null&&!u.duty&&u.size>=500
const hostReady=i=>allied(i)&&!blocked(i)&&!annexed(i)&&!enemy(i)
const placeName=e=>e.foreign?cn(e.i):provinces[e.i]
const dutyName=e=>e.drill?'Exercício conjunto':e.foreign?'Terremoto':'Enchente'
const eventPoint=e=>e.foreign?capitals[e.i]:seats[e.i]
const eventRef=e=>e.foreign?'country'+e.i:e.i
function bulletin(title,text,place=null){
 const v=service()
 v.dispatches.unshift({title,text,when:date(s.m)})
 v.dispatches.length=Math.min(30,v.dispatches.length)
 recordNews(title,text,place,'Defesa')
 s.pendingPosts=(s.pendingPosts||[]).filter(q=>q.item.author!==militaryPaper||q.item.thread)
 post(militaryPaper,title,text,date(s.m),null,{priority44:true})
}
function militaryJournal(){
 const list=service().dispatches
 show('Correio da Defesa','<p>As notícias também chegam ao Pulso com o atraso da imprensa.</p>'+list.map(n=>'<article><small>'+n.when+'</small><h3>'+escapeText(n.title)+'</h3><p>'+escapeText(n.text)+'</p></article>').join('')+btn('Abrir Pulso','modal.close();go(8)','gold'))
}
function honors(u){
 const points=u.xp||0
 return ['Em formação','Treinada','Veterana','Elite'][Math.min(3,Math.floor(points/10))]+' · '+points+' XP'+(u.medals?.length?'<br>★ '+u.medals.join(' · ★ '):'')
}
function credit(u,points,award){
 const prev=Math.floor((u.xp||0)/10)
 u.xp=(u.xp||0)+points
 u.medals??=[]
 if(award&&!u.medals.includes(award))u.medals.push(award)
 if(prev<3&&Math.floor(u.xp/10)>prev)bulletin('Promoção da '+u.id+'ª Divisão','A unidade chegou a '+u.xp+' XP. A experiência reduz as baixas em futuras campanhas.')
}
function veteranPanel(){
 show('Veteranos e medalhas','<p>Promoções com 10, 20 e 30 XP. Cada nível reduz as baixas em 5%. Socorro rende 10 XP, exercício conjunto 8, desfile 2 e rodada de combate 3.</p>'+
 defense().units.map(u=>'<article><b>'+divisionName(u)+'</b><p>'+honors(u)+'</p><small>'+(u.duty|| (u.location!=null?cn(u.location):provinces[u.base??9]))+'</small></article>').join('')+btn('Gerir divisões','barracks()','gold'))
}
function servicePage(){
 const v=service(),e=v.emergency
 const parade=s.m%12===8
 const panel=(title,body)=>'<article><h3>'+title+'</h3>'+body+'</article>'
 return '<h2>Agenda militar</h2><small>'+date(s.m)+' · '+defense().units.filter(availableUnit).length+' divisões disponíveis</small>'+
 '<div class="defMenu">'+btn('Veteranos e medalhas','veteranPanel()')+btn('Correio da Defesa','militaryJournal()')+'</div>'+
 (e?panel(dutyName(e)+' · '+placeName(e),'<p>Pedido de socorro até '+date(e.due-1)+'. Uma divisão por um mês · 2 bi.</p>'+btn('Enviar ajuda','serviceOrder(false)','gold wide')):'')+
 v.orders.map((o,k)=>panel(dutyName(o)+' · '+placeName(o),'<p>'+o.id+'ª Divisão · retorno em '+date(o.end)+'</p>'+btn('Acompanhar','serviceMap(\'order\','+k+')','link'))).join('')+
 panel('Visita presidencial',v.tour?'<p>Comitiva em viagem para '+placeName(v.tour)+'. Retorno em '+date(v.tour.end)+'.</p>'+btn('Ver voo','serviceMap(\'tour\')','link'):btn('Escolher destino · 1 bi','visitMenu()','worldLink'))+
 panel('Exercícios internacionais','<p>Treine uma divisão por um mês com um aliado. Custo de 2 bi.</p>'+btn('Escolher aliado','serviceOrder(true)','worldLink'))+
 panel('7 de Setembro · Brasília',parade?'<p>'+men(v.parade?.size||0)+' militares representados no desfile deste ano.</p>'+btn('Assistir ao desfile','serviceMap(\'parade\')','gold wide'):'<p>Desfile automático em '+date(s.m+(8-s.m%12+12)%12)+'. As divisões livres e as três forças participam.</p>')+
 panel('Bases em construção',v.works.map(b=>meter(provinces[b.i]+' · entrega em '+date(b.end),b.end-s.m===2?25:70)+btn('Ver obra','focusRegion('+b.i+')','link')).join('')+btn('Escolher estado','desk(1)','worldLink'))+
 panel('Territórios anexados',territoriesPanel())+
 btn('Comando militar','desk(2)','worldLink')
}
function serviceOrder(drill){
 const free=defense().units.filter(availableUnit)
 const partners=neighbors.map((n,i)=>[i,n[1]]).filter(([i])=>hostReady(i)&&!service().orders.some(o=>o.drill&&o.i===i))
 if(drill&&!partners.length)return show('Exercícios conjuntos','<p>É necessário um aliado disponível, sem embargo. Negocie defesa mútua ou convide um país para o bloco.</p>'+btn('Bases e alianças','foreignList()','gold'))
 if(!free.length)return show('Divisão necessária','<p>Crie uma divisão ou aguarde o retorno das tropas.</p>'+btn('Gerir divisões','barracks()','gold'))
 show(drill?'Exercício conjunto':'Missão humanitária',(drill?'<label>Aliado</label><select id="host35">'+optionsOf(partners)+'</select>':'<p>'+dutyName(service().emergency)+' · '+placeName(service().emergency)+'</p>')+
 '<label>Divisão disponível</label><select id="unit35">'+optionsOf(free.map(u=>[u.id,divisionName(u)]))+'</select><p>Retorno em '+date(s.m+1)+' · 2 bi</p>'+btn('Confirmar envio','startService('+drill+')','gold wide'))
}
function startService(drill){
 const v=service(),u=findUnit(+$('#unit35').value)
 const e=drill?{foreign:true,i:+$('#host35').value}:v.emergency
 if(!e||!availableUnit(u)||drill&&!hostReady(e.i)||!paySimple(2))return
 const o={...e,drill,id:u.id,end:s.m+1}
 if(!drill)v.emergency=null
 u.duty=(drill?'Exercício':'Socorro')+' · '+placeName(o)
 v.orders.push(o)
 bulletin(u.duty,u.id+'ª Divisão '+(drill?'participa de treinamento com forças aliadas.':'leva equipes de resgate e suprimentos aos atingidos.'),eventRef(o))
 persist();serviceMap('order',v.orders.length-1)
}
function visitMenu(){
 const choices=provinces.map((n,i)=>[-i-1,'Brasil · '+n]).filter(([i])=>i!==-10)
 const foreign=neighbors.map((n,i)=>[i,n[1]]).filter(([i])=>!enemy(i)&&!annexed(i))
 show('Viagem presidencial','<label>Destino</label><select id="visit35">'+optionsOf(choices.concat(foreign))+'</select><p>A comitiva viaja com escolta. A visita melhora o apoio local ou a relação bilateral no próximo mês.</p>'+btn('Autorizar voo · 1 bi','startTour()','gold'))
}
function startTour(){
 const v=service(),n=+$('#visit35').value
 if(v.tour||!paySimple(1))return
 const t=v.tour={i:n<0?-1-n:n,foreign:n>=0,end:s.m+1}
 bulletin('Visita presidencial · '+placeName(t),'A comitiva partiu de Brasília com escolta aérea.',eventRef(t))
 persist();serviceMap('tour')
}
function serviceMap(kind,k=0){
 const v=service(),e=kind==='tour'?v.tour:kind==='order'?v.orders[k]:{i:9}
 if(!e)return
 modal.close();resetView();layer=14
 if(e.foreign)area=regionOf(e.i)
 const [a,b]=eventPoint(e)
 const width=kind==='tour'?Math.max(Math.abs(a-seats[9][0]),Math.abs(b-seats[9][1])):0
 zoom=kind==='parade'?2.2:width?Math.min(1.6,520/width):1.6
 const cx=width?(a+seats[9][0])/2:a,cy=width?(b+seats[9][1])/2:b
 x=(centers[area][0]-cx)*zoom;y=(centers[area][1]-cy)*zoom-(kind==='parade'?10:60)
 go(0)
}
function territoriesPanel(){
 const list=neighbors.map((n,i)=>i).filter(annexed)
 return list.map(i=>{
  const z=territoryState(i)
  return '<h3>'+cn(i)+'</h3>'+meter('Resistência',z.level)+'<p>'+(z.petition?'Pedido de independência em votação.':z.level>=40?'Manifestações em andamento.':'Assembleia local em atividade.')+'</p>'+btn('Negociar','territoryTalk('+i+')','gold')+btn('Localizar','forcesMap('+i+')','link')
 }).join('')||'<p>Não há territórios sob anexação integral.</p>'
}
function territoryState(i){
 const v=service()
 return v.unrest[i]??={level:35,petition:false}
}
function territoryTalk(i){
 const z=territoryState(i)
 show('Assembleia · '+cn(i),meter('Resistência',z.level)+'<p>'+(z.petition?'A assembleia pede independência. Enquanto o pedido estiver aberto, o apoio externo cai dois pontos por mês.':'O governo local solicita investimentos e autonomia.')+'</p>'+
 (z.action===s.m?'<p>Próxima decisão no mês seguinte.</p>':btn('Investir em serviços · 3 bi · −25','settleTerritory('+i+',0)','card')+(!z.autonomy?btn('Conceder autonomia · −30','settleTerritory('+i+',1)','card'):'<p>Autonomia concedida.</p>')+(z.petition?btn('Recusar pedido · +15','settleTerritory('+i+',2)','card')+btn('Reconhecer independência','independenceReview('+i+')','gold'):''))
 )
}
function independenceReview(i){
 show('Reconhecer independência?', '<p>'+cn(i)+' recuperará todos os setores. A decisão é permanente para esta anexação.</p>'+actions(btn('Voltar','territoryTalk('+i+')'),btn('Confirmar independência','settleTerritory('+i+',3)','gold')))
}
function settleTerritory(i,k){
 const z=territoryState(i)
 if(!annexed(i)||z.action===s.m||k===0&&!paySimple(3))return
 z.action=s.m
 z.level=clamp(z.level+[-25,-30,15,0][k])
 if(k===1)z.autonomy=true
 if(k===3){
  delete defense().land[i];delete service().unrest[i]
  defense().truce[i]=s.m+6;s.countries[i][1]=55;s.safety.tension[i]=20
  s.a[5]=clamp(s.a[5]+6)
 }
 z.petition=false
 const outcome=['Investimentos locais aprovados','Autonomia regional concedida','Independência recusada','Independência reconhecida'][k]
 bulletin(cn(i)+' · '+outcome,'A assembleia recebeu a decisão da Presidência.','country'+i)
 log(outcome+' • '+cn(i),outcome+'.',null,{question:'Como ficam os moradores da região?'})
 save(outcome,26)
}
function serviceMonth(){
 const v=service(),r=republic()
 for(const b of v.works.filter(b=>b.end<=s.m)){
  if(!r.bases.includes(b.i))r.bases.push(b.i)
  bulletin('Base inaugurada · '+provinces[b.i],'A unidade já pode receber divisões.',b.i)
 }
 v.works=v.works.filter(b=>b.end>s.m)
 if(v.tour&&v.tour.end<=s.m){
  const t=v.tour
  if(t.foreign&&!enemy(t.i)&&!annexed(t.i)){
   s.countries[t.i][1]=clamp(s.countries[t.i][1]+6)
   s.safety.tension[t.i]=clamp(tension(t.i)-5)
  }else if(!t.foreign){
   const u=r.regions[t.i];u.pop=clamp(u.pop+7)
  }
  bulletin('Retorno de '+placeName(t),'A comitiva presidencial voltou a Brasília.',eventRef(t))
  v.tour=null
 }
 for(const o of v.orders.filter(o=>o.end<=s.m)){
  const u=findUnit(o.id)
  delete u.duty
  if(o.foreign&&(enemy(o.i)||annexed(o.i)||o.drill&&!hostReady(o.i))){
   bulletin('Missão interrompida · '+cn(o.i),'A delegação regressou após uma mudança diplomática.',eventRef(o))
   continue
  }
  credit(u,o.drill?8:10,o.drill?'Cooperação internacional':'Mérito humanitário')
  if(o.foreign){
   if(!o.drill)strategy46().countries[o.i].aid=s.m+24
   remember37(o.i,o.drill?1:3,o.drill?'Treino conjunto':'Ajuda humanitária')
   s.countries[o.i][1]=clamp(s.countries[o.i][1]+(o.drill?5:9))
   s.a[5]=clamp(s.a[5]+(o.drill?1:4))
  }else{
   const region=r.regions[o.i]
   region.pop=clamp(region.pop+12);region.health=clamp(region.health+7)
   s.a[0]=clamp(s.a[0]+3)
  }
  if(o.drill)s.dev.readiness[0]=clamp(s.dev.readiness[0]+6)
  bulletin('Retorno da '+u.id+'ª Divisão',o.drill?'Exercício concluído com '+cn(o.i)+'. Prontidão do Exército aumentou.':'Resgate concluído em '+placeName(o)+'. A equipe recebeu a medalha de mérito humanitário.',eventRef(o))
 }
 v.orders=v.orders.filter(o=>o.end>s.m)
 if(v.emergency&&v.emergency.due<=s.m){
  const e=v.emergency
  if(!e.foreign)r.regions[e.i].pop=clamp(r.regions[e.i].pop-5)
  bulletin('Socorro · '+placeName(e),'O prazo para envio de uma divisão terminou sem participação das tropas brasileiras.',eventRef(e))
  v.emergency=null
 }
 if(!v.emergency&&s.m%3===0){
  const foreign=s.m%6===3
  const i=foreign?pick(neighbors.map((_,j)=>j).filter(j=>!annexed(j)&&!enemy(j))):pick([3,4,8,12,18,25,26])
  if(i!=null){
   const e=v.emergency={i,foreign,due:s.m+2}
   bulletin(dutyName(e)+' · '+placeName(e),'Equipes pedem socorro. Há dois meses para mobilizar uma divisão na Agenda militar.',eventRef(e))
  }
 }
 if(s.m%12===8){
  const team=defense().units.filter(availableUnit)
  team.forEach(u=>credit(u,2,'Sete de Setembro'))
  v.parade={size:team.reduce((sum,u)=>sum+u.size,0),year:s.m}
  s.a[3]=clamp(s.a[3]+2)
  bulletin('7 de Setembro · Brasília','Exército, Marinha e Aeronáutica desfilam na capital. '+men(v.parade.size)+' militares das divisões estão representados.','parade')
 }
 for(let i=0;i<neighbors.length;i++)if(annexed(i)){
  const z=territoryState(i),before=z.level
  z.level=clamp(z.level+(z.autonomy?-4:10)+(s.reg>=2?3:0))
  if(z.level<40)z.petition=false
  if(z.level>=40&&before<40)bulletin('Protestos · '+cn(i),'Manifestantes pedem serviços públicos e autonomia.','country'+i)
  if(z.level>=65&&!z.petition){
   z.petition=true
   bulletin('Independência · '+cn(i),'A assembleia pede votação. Consulte Territórios na Agenda militar.','country'+i)
   post(8,'Assembleia de '+cn(i),'Moradores aguardam uma resposta do governo brasileiro sobre a independência.')
  }
  if(z.petition)s.a[5]=clamp(s.a[5]-2)
 }
}
function eventMarker(x,y,label,action,tone='#15465b'){
 const width=Math.max(108,label.length*9+26)
 return '<g class="country servicePin" tabindex="0" role="button" aria-label="'+label+'" onclick="'+action+'" onkeydown="if(event.key===\'Enter\')'+action+'" transform="translate('+x+' '+y+') scale('+focusScale()+')"><rect x="'+(-width/2)+'" y="-17" width="'+width+'" height="36" rx="10" fill="'+tone+'" stroke="white" stroke-width="2"/><text text-anchor="middle" y="6" style="font:bold 16px Arial;fill:white;stroke:none">'+label+'</text></g>'
}
function movingEvent(path,art,seconds,rotate='0'){
 return '<g pointer-events="none">'+(moving()?'<animateMotion path="'+path+'" begin="-'+seconds*.42+'s" dur="'+seconds+'s" repeatCount="indefinite" rotate="'+rotate+'"/>':'')+art+'</g>'
}
function paradeArt(){
 const [a,b]=seats[9]
 const size=focusScale()*(layer===14?1.55:1.06)
 const colors=['#225842','#124c80','#4179a0']
 const rows=colors.map((color,j)=>{
  const soldiers=marchingSquad([{size:5000}]).replaceAll('#456942',color).replaceAll('#254c40',color)
  return '<g transform="translate('+(j-1)*112+' 0)"><path d="M-45 15V-38" stroke="#162d46" stroke-width="3"/><path d="M-45 -38h34l-6 10 6 10h-34Z" fill="'+color+'" stroke="white"/>'+soldiers+'<text y="39" style="font:bold 14px Arial" text-anchor="middle">'+['Exército','Marinha','FAB'][j]+'</text></g>'
 }).join('')
 return '<g class="parade35" transform="translate('+a+' '+b+') scale('+size+')"><g pointer-events="none"><rect x="-183" y="-54" width="366" height="108" fill="#d7dfcf" stroke="#59806a" stroke-width="2" rx="18"/><path d="M-173 -44H173M-173 45H173" stroke="#fff" stroke-width="3" stroke-dasharray="12 8"/>'+rows+
 movingEvent('M-205 -98L205 -98',colors.map((c,i)=>'<g transform="translate('+(i===1?32:0)+' '+(i-1)*22+')"><path d="M-84 0H0" stroke="'+['#048451','#ffcf37','#1879b8'][i]+'" stroke-width="5"/><g transform="rotate(90) scale(.7)">'+unitArt(1)+'</g></g>').join(''),7)+'</g></g>'+eventMarker(a,b+85*size,'7 SET · Brasília','go(26)','#146449')
}
function serviceArt(){
 if(![0,4,6,13,14].includes(layer))return ''
 const v=service()
 let out=''
 for(const b of v.works){
  const [x,y]=seats[b.i],late=b.end===s.m+1
  out+='<g pointer-events="none" transform="translate('+x+' '+y+') scale('+focusScale()+')"><path d="M-25 0h50v-12h-50Z" fill="#506d6d"/>'+(late?'<path fill="#38544c" d="M-20 -12v-21l20 -9 20 9v21Z"/><rect x="-6" y="-26" width="12" height="14" fill="#cedbc9"/>':'')+localSymbol({work:1},b.i)+'</g>'+eventMarker(x,y+22*focusScale(),bLabel(b.i),'regional('+b.i+')')
 }
 for(const [i,z] of Object.entries(v.unrest))if(annexed(+i)&&z.level>=40){
  const [x,y]=capitals[i]
  out+='<g pointer-events="none" transform="translate('+x+' '+(y+46)+')">'+localSymbol({protest:true},+i)+'</g>'+eventMarker(x,y+78*focusScale(),z.petition?'Independência':'Protestos · '+z.level+'%','territoryTalk('+i+')','#9d3a35')
 }
 for(const o of [...v.orders,...(v.emergency?[v.emergency]:[])]){
  const [x,y]=eventPoint(o),scale=focusScale()
  const cross='<rect x="-14" y="-14" width="28" height="28" rx="6" fill="#036f65" stroke="white"/><path d="M-9 0H9M0 -9V9" stroke="white" stroke-width="5"/>'
  const activity=o.drill?'<g transform="translate(-43 0)">'+marchingSquad([findUnit(o.id)])+'</g><g transform="translate(43 0)">'+marchingSquad([{size:5000}]).replaceAll('#456942','#335795')+'</g>':
   (o.foreign?'<path stroke="#af552d" stroke-width="5" fill="none" d="M-40 -12L-23 8L-8 0L11 16L29 -5L43 5"/>':'<path class="waves35" d="M-49 8q12 -12 24 0t24 0t24 0t24 0" fill="none" stroke="#2276ae" stroke-width="6"/>')+(o.id?movingEvent('M-50 -17Q0 -35 50 -17Q0 -35 -50 -17',unitArt(6)+cross,7):cross)
  out+='<g pointer-events="none" transform="translate('+x+' '+y+') scale('+scale+')">'+activity+'</g>'+eventMarker(x,y+40*scale,o.drill?'BR + '+neighbors[o.i][0]:o.id?'Resgate · '+o.id+'ª Divisão':dutyName(o)+' · SOS','go(26)',o.id?'#116258':'#a54031')
 }
 if(v.tour){
  const [x,y]=eventPoint(v.tour),[a,b]=seats[9],scale=focusScale()
  const path='M'+a+' '+b+' Q'+(a+x)/2+' '+(Math.min(b,y)-95)+' '+x+' '+y
  const plane='<g transform="rotate(90) scale('+scale+')"><path fill="white" stroke="#1a405b" stroke-width="2" d="M0 -29Q6 -28 5 -9L29 6V12L5 4L4 21L11 27H-11L-4 21L-5 4L-29 12V6L-5 -9Q-6 -28 0 -29Z"/><path stroke="#198051" stroke-width="5" d="M0 -18V19"/><path stroke="#ffcf33" stroke-width="2" d="M2 -18V19"/>'+[-1,1].map(j=>'<g transform="translate('+j*39+' 26) scale(.72)">'+unitArt(1)+'</g>').join('')+'</g>'
  out+='<path pointer-events="none" d="'+path+'" stroke="#145880" fill="none" stroke-width="3" stroke-dasharray="7 6"/>'+(moving()?movingEvent(path,plane,10,'auto'):'<g pointer-events="none" transform="translate('+x+' '+y+')">'+plane+'</g>')+eventMarker(x,y-42*scale,'Voo presidencial','go(26)')
 }
 if(s.m%12===8)out+=paradeArt()
 return out
}
function bLabel(i){return 'Base '+provinces[i]+' · '+(service().works.find(b=>b.i===i).end===s.m+1?'70%':'25%')}
