// Dados da campanha ficam no próprio save. Os índices seguem a ordem de geo.js.
const provinces=Object.keys(states)
const seats=[[140,311],[266,331],[295,122],[231,196],[450,215],[393,487],[453,123],[378,380],[461,557],[516,413],[476,406],[511,315],[508,518],[555,240],[588,519],[593,276],[558,458],[626,472],[614,360],[645,240],[681,331],[694,312],[692,258],[660,293],[687,275],[465,595],[428,637]]
const localWorks=['Hospital','Escola','Delegacia','Polo de empregos','Praça e moradias']
const commands=['Gen. Rosa Melo','Alm. Luiz Sá','Brig. Gil Torres']
const arsenal=['Tanques','Caças','Submarinos','Drones','Porta-aviões','Fragatas','Helicópteros']
const candidates=['Helena Paiva','Sandro Pires','Alice Bragares','Miguel Mota']
const governor=i=>['Ana','Raul','Clara','Joel','Vera','Marcos'][i%6]+' '+['Prado','Lins','Neves','Teles','Alves','Maia','Silva'][i%7]
function republic(){
 if(s.republic)return s.republic
 return s.republic={
  regions:provinces.map((uf,i)=>{
   const score=()=>clamp(approval()+Math.floor(Math.random()*41)-20)
   return {uf,gov:governor(i),ally:score()>55,mayor:score()>50,pop:score(),health:score(),edu:score(),crime:100-score(),jobs:score(),growth:0}
  }),
  generals:[67,60,72],chief:0,bases:[],equipment:[0,0,0,0],missions:[],loss:0,
  shield:-1,spies:fieldAgents.map(()=>({xp:0,trust:70})),briefs:[],press:[],history:[],zones:{},news:[],serial:0,
  term:s.m,baseGDP:s.gdp,baseLaws:s.laws.length,campaign:0,rival:pick(candidates),wars:0,projects:0,
  memory:[],fans:{},following:[],tours:0
 }
}
function recordNews(title,text,place=null,kind='Brasil'){
 const r=republic()
 r.news.unshift({id:++r.serial,title,text,place,kind,when:date(s.m)})
 if(r.news.length>60)r.news.pop()
}
const sections=['Agora','Estados','Defesa','ABIN','Eleições','Legado']
function desk(i=0){
 modal.close();tab=23;filter=i;render();$('aside').scrollTop=0
}
function republicPage(){
 return '<h2>Central da República</h2><div class="tabs pulseTabs desks">'+sections.map((n,i)=>btn(n,'desk('+i+')',filter===i?'active':'')).join('')+'</div>'+[newsPage,regionPage,commandPage,secretPage,votePage,legacyPage][filter]()
}
function newsPage(){
 const r=republic()
 return btn('Crises internacionais　›','go(22)','worldLink')+r.news.map(n=>'<article><small>'+n.kind+' · '+n.when+'</small><h3>'+escapeText(n.title)+'</h3><p>'+escapeText(n.text)+'</p>'+(n.place!=null?btn('Ver no mapa ↗','locateNews('+n.id+')','link'):'')+'</article>').join('')
}
function newsBar(){
 const r=republic(),n=r.news[0]
 if(expansion().alert&&!expansion().alert.help&&layer===0)return '<div class="bulletins">'+btn('<b>ALERTA</b> '+weather37[expansion().alert.i][0],'hub37(6)')+btn('Localizar','weatherFocus()')+'</div>'
 if(layer===13)return '<div class="bulletins">'+btn('<b>Apoio</b> 🟢 ≥60%　🟡 45–59%　🔴 &lt;45%','desk(1)')+btn('Estados ›','desk(1)')+'</div>'
 return '<div class="bulletins">'+btn('<b>AGORA</b> '+(n?escapeText(n.title):'Central da República'),n?.place!=null?'locateNews('+n.id+')':'desk()')+btn('Todas ›','desk()')+'</div>'
}
function locateNews(id){
 const n=republic().news.find(x=>x.id===id)
 if(!n)return desk()
 if(n.place==='parade')return s.m%12===8?serviceMap('parade'):go(26)
 if(typeof n.place==='number')return focusRegion(n.place)
 if(n.place.startsWith('forces'))return forcesMap(+n.place.slice(6))
 if(n.place.startsWith('country')){
  const i=+n.place.slice(7)
  resetView();area=regionOf(i);zoom=1.35
  x=(centers[area][0]-capitals[i][0])*zoom;y=(centers[area][1]-capitals[i][1])*zoom-40
  layer=11;go(0);return
 }
 const index=world().wars.findIndex(c=>keyOf(c)===n.place)
 if(index<0)return go(22)
 go(0);focusFront(index)
}
function focusRegion(i){
 modal.close();resetView();layer=13;zoom=2.25
 x=(420-seats[i][0])*zoom;y=(420-seats[i][1])*zoom-40
 go(0)
}
function regionPage(){
 const r=republic()
 return btn('Mapa de aprovação ↗','resetView();layer=13;go(0)','gold wide')+'<p>Escolha onde investir. As obras terminam no mês seguinte.</p>'+r.regions.map((u,i)=>btn('<b>'+u.uf+'　'+u.pop+'%</b> · '+u.gov+'<br><small>'+(u.ally?'Base':'Oposição')+' · '+(u.work!=null?localWorks[u.work]+' em obra':u.protest?'Manifestação':'Desemprego '+(100-u.jobs)+'%')+'</small>','regional('+i+')','card')).join('')
}
function regional(i){
 const u=republic().regions[i]
 show(u.uf+' · '+u.gov,'<small>Governo de '+(u.ally?'base':'oposição')+' · Prefeitura da capital '+(i===9?'integrada ao DF':u.mayor?'aliada':'opositora')+'</small>'+
 meter('Aprovação',u.pop)+meter('Criminalidade',u.crime)+meter('Saúde',u.health)+meter('Educação',u.edu)+meter('Desemprego',100-u.jobs)+
 '<p>Economia local · '+(u.jobs>=60?'aquecida':u.jobs>=40?'estável':'fraca')+' · '+u.growth+' obras entregues</p>'+actions(btn('Localizar ↗','focusRegion('+i+')'),btn(service().works.some(b=>b.i===i)?bLabel(i):'Construir base','buildBase('+i+')'))+
 (u.protest?btn('Ouvir manifestantes','listenRegion('+i+')','gold wide'):'')+
 (u.work!=null?'<p>Em obra · '+localWorks[u.work]+'</p>':'<h3>Investir · 3 bi por obra</h3>'+localWorks.map((n,j)=>btn(n,'investRegion('+i+','+j+')','card')).join('')))
}
function paySimple(n){
 if(!canPay(n)){show('Saldo insuficiente','<p>São necessários R$ '+n+' bi.</p>');return false}
 transfer(-n);return true
}
function investRegion(i,j){
 const u=republic().regions[i]
 if(u.work!=null||!paySimple(3))return
 u.work=j
 recordNews(u.uf+' · '+localWorks[j]+' em construção','Entrega prevista para '+date(s.m+1),i)
 persist();focusRegion(i)
}
function listenRegion(i){
 const u=republic().regions[i]
 if(!u.protest)return
 u.pop=clamp(u.pop+6);u.protest=false;u.heard=s.m
 post(0,u.uf+' · Audiência','O governo ouviu a manifestação. Agora queremos ver resultados.')
 save('Audiência realizada')
}
function protest(i){
 const u=republic().regions[i]
 if(u.protest||u.heard===s.m)return
 u.protest=true;u.pop=clamp(u.pop-4)
 recordNews(u.uf+' · Manifestação na capital','Moradores pedem '+(u.crime>55?'segurança':u.health<u.edu?'atendimento médico':'melhores escolas')+'.',i,'Ruas')
 post(social+1,'#Mobilização'+u.uf,'Estamos reunidos na capital. Quem do governo vai ouvir nossas reivindicações?')
}
function regionalMonth(){
 const r=republic()
 r.regions.forEach((u,i)=>{
  if(u.work!=null){
   const j=u.work
   if(j===0)u.health=clamp(u.health+14)
   if(j===1)u.edu=clamp(u.edu+14)
   if(j===2)u.crime=clamp(u.crime-15)
   u.jobs=clamp(u.jobs+(j===3?16:3));u.pop=clamp(u.pop+(j===4?15:8))
   u.growth++;r.projects++;u.protest=false
   recordNews(u.uf+' · '+localWorks[j]+' entregue','Moradores celebram a inauguração.',i)
   s.a[j%4]=clamp(s.a[j%4]+1);delete u.work
  }
  u.crime=clamp(u.crime+Math.sign(100-s.security-u.crime)+pick([-1,0,1]))
  u.jobs=clamp(u.jobs+pick([-2,0,1,2]))
  const services=(u.health+u.edu+u.jobs+100-u.crime)/4
  u.pop=clamp(u.pop*.8+approval()*.12+services*.08+(u.ally?1:-1)+(u.mayor ? .5 : -.5)-(u.protest?2:0)-(s.reg>=2?1:0))
 })
 const unhappy=r.regions.findIndex(u=>!u.protest&&u.pop<(s.reg>=2?55:40))
 if(unhappy>=0)protest(unhappy)
 if(r.regions.filter(u=>u.protest).length>=4)s.a[0]=clamp(s.a[0]-2)
}
function statePaths(){
 if(layer!==13)return Object.values(states).map(d=>'<path d="'+d+'"/>').join('')
 return republic().regions.map((u,i)=>'<path class="country" pointer-events="all" onclick="regional('+i+')" fill="'+(u.pop>=60?'#50b598':u.pop>=45?'#f5d685':'#ea907b')+'" d="'+states[u.uf]+'"/>').join('')
}
function domesticArt(){
 const r=republic()
 return r.regions.map((u,i)=>{
  const [a,b]=seats[i],event=u.work!=null||u.protest||r.bases.includes(i)||u.growth
  if(layer!==13&&!event)return ''
  return '<g class="country" onclick="regional('+i+')" transform="translate('+a+' '+b+')">'+(layer===13?'<text text-anchor="middle" style="font:bold 17px Arial">'+u.uf+(zoom>2.6?' '+u.pop+'%':'')+'</text>':'')+(event?localSymbol(u,i):'')+'</g>'
 }).join('')
}
function buildBase(i){
 const r=republic()
 if(service().works.some(b=>b.i===i))return show(bLabel(i),'<p>Construção em andamento.</p>'+btn('Ver obra','focusRegion('+i+')'))
 if(r.bases.includes(i))return show('Base existente','<p>Já há uma base neste estado.</p>')
 show('Base militar · '+provinces[i],'<p>Permite enviar forças a partir deste estado. Custo de 5 bi. Entrega em dois meses.</p>'+btn('Confirmar construção','confirmBase('+i+')','gold'))
}
function confirmBase(i){
 const r=republic()
 if(r.bases.includes(i)||service().works.some(b=>b.i===i)||!paySimple(5))return
 service().works.push({i,end:s.m+2});bulletin('Obras militares · '+provinces[i],'Nova base prevista para '+date(s.m+2)+'.',i)
 persist();focusRegion(i)
}
function commandPage(){
 const r=republic()
 return btn('Produção militar · +100','go(24)','worldLink')+defenseHub()+'<h3>Comando militar</h3>'+btn('Bases · '+(r.bases.map(i=>provinces[i]).join(', ')||'Escolher estado'),'desk(1)','worldLink')+
 '<p>Brasília é a sede permanente. O comandante influencia as baixas e o risco de golpe.</p>'+
 commands.map((n,i)=>'<article><b>'+n+'</b><p>'+['Conciliadora · competência 74','Arrojado · competência 90','Cauteloso · competência 80'][i]+'</p>'+meter('Lealdade',r.generals[i])+(r.chief===i?'<small>Comando ativo</small>':btn('Nomear','appointChief('+i+')','link'))+'</article>').join('')+
 industryPage()+
 btn('Enviar forças ↗','orders()','gold wide')+'<h3>Operações · '+r.loss+' baixas</h3>'+r.missions.map(m=>'<article>'+m.title+'<p>'+escapeText(m.result||'Em trânsito até '+date(m.end))+'</p></article>').join('')
}
function appointChief(i){
 const r=republic()
 r.generals[r.chief]=clamp(r.generals[r.chief]-4);r.chief=i
 save('Comando alterado')
}
function productionOrder(i,amount){
 const types=i===null?arsenal.map((_,j)=>j):[i]
 const count=types.length*amount
 return {types,count,cost:count*3}
}
function reviewBatch(i){
 const {count,cost}=productionOrder(i,100)
 const label=i===null?'100 de cada um dos '+arsenal.length+' tipos':'100 unidades de '+arsenal[i].toLowerCase()
 show('Confirmar produção','<p>'+label+' · '+count+' unidades no total.</p><p>'+
 (unlimited()?'Sem custo com o MOD de dinheiro ilimitado.':'Custo de R$ '+cost.toLocaleString('pt-BR')+' bi. Saldo atual de R$ '+s.cash.toLocaleString('pt-BR')+' bi.')+'</p>'+
 (canPay(cost)?actions(btn('Cancelar','modal.close()'),btn('Produzir '+count,'produceUnit('+i+',100)','gold')):'<p>Saldo insuficiente para o lote.</p>'+btn('Voltar','modal.close()')))
}
function produceUnit(i,amount=1){
 const {types,count,cost}=productionOrder(i,amount)
 if(!paySimple(cost))return
 const stock=republic().equipment
 for(const j of types)stock[j]+=amount
 modal.close()
 const scroll=$('aside').scrollTop
 persist();render();$('aside').scrollTop=scroll
 toast(count===1?'Unidade pronta':count+' unidades adicionadas ao estoque')
}
function optionsOf(list){return list.map(([v,t])=>'<option value="'+v+'">'+escapeText(t)+'</option>').join('')}
function orders(){
 const r=republic()
 const units=arsenal.map((n,i)=>[i,n]).filter(([i])=>r.equipment[i])
 if(!units.length)return show('Sem unidades','<p>Produza uma unidade primeiro.</p>')
 show('Enviar forças','<label>Origem</label><select id="origin29">'+optionsOf([...new Set([9,...r.bases])].map(i=>[i,provinces[i]]))+'</select><label>Unidade</label><select id="unit29">'+optionsOf(units)+'</select><label>Destino · apoio ou patrulha</label><select id="dest29">'+optionsOf(neighbors.map((n,i)=>[i,n[1]+' · apoio']).filter(([i])=>!enemy(i)&&(inWar(i)||pact(i,1)||world().members.includes(i))).concat(provinces.map((n,i)=>[-1-i,n+' · patrulha'])))+'</select><p>Retorno no mês seguinte. Missões de guerra têm risco de baixas. Navios e submarinos patrulham a costa.</p>'+btn('Mobilizar','deploy29()','gold wide'))
}
function deploy29(){
 const r=republic(),unit=+$('#unit29').value,from=+$('#origin29').value,to=+$('#dest29').value
 if(!r.equipment[unit]||enemy(to))return
 const war=world().wars.find(c=>c.stage===2&&[c.a,c.b].includes(to))
 const title=arsenal[unit]+' · '+provinces[from]+' → '+(to>=0?cn(to):provinces[-to-1])
 r.equipment[unit]--
 r.missions.unshift({unit,from,to,title,end:s.m+1,combat:!!war,chief:r.chief})
 if(war){war.backed=to;war.heat=clamp(war.heat+8);world().stability[to]=clamp(world().stability[to]+6)}
 if(to>=0)s.countries[to][1]=clamp(s.countries[to][1]+5)
 bulletin(title,'Mobilização autorizada.',war?keyOf(war):from)
 resetView();layer=4;save('Operação iniciada',0)
}
function militaryArt(){
 return republic().missions.filter(m=>!m.result).map(m=>{
  const start=[2,4,5].includes(m.unit)?[710,535]:seats[m.from],end=m.to>=0?capitals[m.to]:seats[-m.to-1]
  const path=[2,4,5].includes(m.unit)?'M710 535 Q865 300 770 '+Math.max(130,end[1]):'M'+start.join(' ')+' Q'+((start[0]+end[0])/2)+' '+(Math.min(start[1],end[1])-50)+' '+end.join(' ')
  return sprite('unit29',m.title,'desk(2)',unitArt(m.unit),start.join(' '),path,13)
 }).join('')
}
function militaryMonth(){
 defenseMonth()
 const r=republic()
 for(const m of r.missions)if(!m.result&&s.m>=m.end){
  const lost=m.combat&&Math.random()*100>[74,90,80][m.chief]
  const losses=m.combat?(lost?8:1):0
  if(!lost)r.equipment[m.unit]++
  if(m.to<0){const u=r.regions[-m.to-1];u.crime=clamp(u.crime-8)}
  r.loss+=losses
  m.result=(lost?'Unidade perdida':'Missão concluída')+' · '+losses+' baixas · produção de 3 bi'
  recordNews(m.title,m.result,m.from,'Defesa')
 }
 r.missions=r.missions.filter((m,i)=>i<25||!m.result)
 r.generals=r.generals.map((v,i)=>clamp(v+(s.a[3]<40?-6:s.a[3]>65?2:-1)+(i===r.chief&&r.shield>=s.m?4:0)))
 if(r.generals[r.chief]<30&&s.a[3]<45&&r.shield<s.m){
  recordNews('Tentativa de golpe',commands[r.chief]+' desafia o governo.',9,'Defesa')
  if(r.generals[r.chief]<20&&approval()<45){succession('Golpe militar',pick(candidates));s.reg=2}
  r.generals[r.chief]=50
 }
}
function territory(c,before){
 const r=republic(),w=world()
 if(c.stage===2&&before!==2){
  r.wars++;c.demand=s.m+1
  c.called=[c.a,c.b].find(i=>pact(i,1)||w.members.includes(i))??c.b
  post(leaderID(c.called),crisisName(c),'Solicitamos proteção ao Brasil. Aguardamos uma resposta até '+date(c.demand)+'.')
  recordNews('Ultimato · '+crisisName(c),cn(c.called)+' pede proteção até '+date(c.demand)+'.',keyOf(c),'Urgente')
 }
 if(before===2&&c.stage!==2)addressUltimatum(c)
 if(c.stage===2||before===2){
  const winner=c.backed??(w.stability[c.a]+Math.random()*25>w.stability[c.b]+12?c.a:c.b)
  const loser=winner===c.a?c.b:c.a
  const prior=r.zones[loser]
  const size=Math.min(45,(prior?.owner===winner?prior.size:0)+10)
  r.zones[loser]={owner:winner,size}
  w.stability[loser]=clamp(w.stability[loser]-4)
  if(w.intense&&c.stage===2&&w.wars.filter(x=>x.stage===2).length>=2&&c.heat>=85&&!w.global){
   w.global=true;startConflict()
   recordNews('Guerra mundial · frentes conectadas','Alianças arrastam outras nações para a disputa. O comércio com os envolvidos perde força.',keyOf(c),'Urgente')
   for(const x of w.wars)if(x.stage===1)x.heat=100
   s.a[5]=clamp(s.a[5]-5)
  }
 }
 if(!c.stage){
  if(c.heat<50){delete r.zones[c.a];delete r.zones[c.b]}
  if(w.wars.filter(x=>x.stage===2).length<2)w.global=false
 }
}
function zonesArt(){
 return Object.entries(republic().zones).map(([i,z])=>{
  const d=land[neighbors[i][0]]
  if(!d)return ''
  return '<defs><clipPath id="zone'+i+'" clipPathUnits="objectBoundingBox"><rect width="'+z.size/100+'" height="1"/></clipPath></defs><path pointer-events="none" d="'+d+'" fill="#864676" opacity=".75" clip-path="url(#zone'+i+')"/>'
 }).join('')
}
function territorialReport(){
 return (world().global?'<article>Guerra mundial · várias frentes ativas</article>':'')+Object.entries(republic().zones).map(([i,z])=>'<p>'+cn(z.owner)+' controla '+z.size+'% dos setores de '+cn(+i)+' · faixa roxa no mapa</p>').join('')
}
function agentResult(agent,i,caught){
 const r=republic(),a=r.spies[agent]
 a.xp+=caught?1:3;a.trust=clamp(a.trust+(caught?-15:6))
 classified(fieldAgents[agent]+' · '+cn(i),caught?'Identidade exposta. Confiança reduzida.':'Missão concluída. Estabilidade local de '+world().stability[i]+'%. '+(inWar(i)?'Conflito em andamento.':'Sem guerra aberta.'))
}
function classified(title,text){
 const r=republic()
 r.briefs.unshift({title,text,when:date(s.m)})
 r.briefs=r.briefs.slice(0,24)
 recordNews('ABIN · Relatório reservado','Abra a central da ABIN para consultar.',9,'Sigiloso')
}
function secretPage(){
 const r=republic()
 if(!done(6))return '<article><h3>Relatórios confidenciais</h3><p>Conclua o projeto da ABIN para acessar os dossiês.</p>'+btn('Implantar ABIN','go(10)','gold')+'</article>'
 return btn('Sentinela · Satélites da ABIN','agencyTab(3)','worldLink')+btn('Missões no exterior ↗','go(20)','worldLink')+r.spies.map((a,i)=>'<article><b>'+fieldAgents[i]+' · '+a.xp+' XP</b>'+meter('Confiança',a.trust)+'</article>').join('')+
 '<h3>Dossiês</h3><select id="dossier">'+optionsOf(partiesNames.map((n,i)=>[-i-1,n]).concat(neighbors.map((n,i)=>[i,n[1]])))+'</select>'+actions(btn('Consultar','readDossier()'),btn('Contraespionagem · 2 bi','shield29()','gold'))+
 (r.shield>=s.m?'<p>Proteção até '+date(r.shield)+'</p>':'')+r.briefs.map(b=>'<article><small>RESERVADO · '+b.when+'</small><h3>'+escapeText(b.title)+'</h3><p>'+escapeText(b.text)+'</p></article>').join('')
}
function readDossier(){
 const i=+$('#dossier').value,w=world()
 if(i<0)classified(partiesNames[-1-i],parties[-1-i]+' · apoio ao governo '+w.parties[-1-i]+'%. '+(w.parties[-1-i]<45?'Articula oposição.':'Aberto ao diálogo.'))
 else classified(cn(i),(w.leaders[i]||'Governo local')+' · estabilidade '+w.stability[i]+'%. Tensão '+tension(i)+'%. '+(inWar(i)?'Há risco de interrupção das entregas.':'Sem guerra declarada.'))
 save('Dossiê recebido')
}
function shield29(){
 const r=republic()
 if(r.shield>=s.m)return toast('Proteção ativa')
 if(!paySimple(2))return
 r.shield=s.m+3;world().intrusion=false
 classified('Rede protegida','Por três meses a contraespionagem reduz o risco de exposição, vazamentos e golpes.')
 save('Rede protegida')
}
function activeNews(){
 const r=republic()
 const i=r.regions.reduce((a,u,j)=>u.pop<r.regions[a].pop?j:a,0)
 const p=s.posts.find(p=>p.author!==12&&!p.viral)
 if(p){
  stamp(p);p.viral=true;p.likes+=250+Math.floor(Math.random()*1000);p.shares+=45
  r.fans[p.author]=(r.fans[p.author]||0)+Math.floor(p.likes/5)
  const tag=subject(p.topic+' '+p.text)[1]
  recordNews('Em alta · #'+subject(p.topic+' '+p.text)[1].replaceAll(' ',''),authors[p.author][0]+' · '+p.likes+' curtidas.',null,'Pulso')
 }
 if(r.regions[i].pop<48||s.reg>=2)protest(i)
 else recordNews(provinces[i]+' · Audiência popular','Moradores querem investimentos em serviços públicos.',i)
}
function intelligenceMonth(){
 const r=republic()
 if(done(6)&&r.generals[r.chief]<45)classified('Conspiração no comando',commands[r.chief]+' perdeu apoio. Troque o comando ou ative a contraespionagem.')
 if(done(6)&&r.shield<s.m&&r.briefs.length&&(r.spies.some(a=>a.trust<45)||s.m%9===0)){
  const b=r.briefs[0]
  post(7,'Vazamento na ABIN','Documento divulgado — '+b.title+'. '+b.text)
  institution44('Vazamento na ABIN',-Math.min(s.a[6],4));s.a[6]=clamp(s.a[6]-4);recordNews('Vazamento na ABIN','Jornal divulgou um relatório reservado.',9)
 }
 if(s.m%3===1){
  const i=pick(r.regions)
  r.rumor=s.m
  post(social+1,'#Boato · '+i.uf,'Estão dizendo que o governo cancelou todas as obras em '+i.uf+'. Alguém pode confirmar?')
  recordNews('Boato sobre obras · '+i.uf,'Confira o boato no Pulso antes da virada do mês.',provinces.indexOf(i.uf),'Pulso')
 }else if(r.rumor!=null&&s.m>r.rumor){
  s.a[0]=clamp(s.a[0]-2);delete r.rumor
  post(6,'Checagem','É falsa a notícia sobre o cancelamento geral de obras. O silêncio do governo pesou na aprovação.')
 }
}
function refute(){
 const r=republic()
 if(r.rumor==null)return
 delete r.rumor
 log('Checagem de fatos','Não houve cancelamento geral de obras.',null,{question:'Onde posso acompanhar as obras do meu estado?'})
 save('Esclarecimento publicado')
}
function rememberLaw(l){
 const r=republic()
 const t=normalize(l.body)
 const topic=subject(t)[1]
 const direction=policyDirection(t)
 const prior=r.memory.find(x=>x.topic===topic&&x.direction)
 if(topic!=='Governo'&&direction&&prior?.direction===-direction){
  post(4,l.title,'Em '+date(prior.m)+' o governo anunciou “'+prior.text+'”. Agora a direção mudou. O que justifica essa decisão?',date(s.m),null,{thread:l.pulseId})
  s.a[4]=clamp(s.a[4]-2)
  recordNews('Congresso cobra explicações · '+topic,'Mudança de posição desde '+date(prior.m)+'.',9,'Pulso')
 }
 r.memory.unshift({topic,direction,text:l.body.split('\n')[0].slice(0,140),m:s.m})
 r.memory.length=Math.min(r.memory.length,100)
}
function publicProfile(i){
 const r=republic(),posts=pulseHistory().filter(p=>p.author===i)
 show(escapeText(authors[i][0]),'<small>'+escapeText(authors[i][1])+'</small><p>'+((i+1)*1321+(r.fans[i]||0)+Number(r.following.includes(i))).toLocaleString('pt-BR')+' seguidores · confiança '+signed(socialState().trust[i]||0)+'</p>'+btn(r.following.includes(i)?'Deixar de seguir':'Seguir','follow29('+i+')','gold')+posts.slice(0,16).map(p=>'<article><b>'+escapeText(p.topic)+'</b><p>'+escapeText(p.text)+'</p>'+btn('Ver conversa','discussion('+stamp(p).uid+')','link')+'</article>').join(''))
}
function follow29(i){
 const r=republic()
 if(r.following.includes(i))r.following=r.following.filter(n=>n!==i)
 else r.following.push(i)
 persist();publicProfile(i)
}
function trend29(){
 return btn('Perfis','directory29()','link')+(republic().rumor!=null?btn('Checar e desmentir boato','refute()','gold wide'):'')+btn('Seguindo · '+republic().following.length,'following29()','link')
}
function following29(){
 show('Seguindo',republic().following.map(i=>btn(escapeText(authors[i][0]),'publicProfile('+i+')','card')).join('')||'<p>Toque no nome de um autor no Pulso para acompanhar o perfil.</p>')
}
function poll29(){
 const r=republic()
 return clamp(approval()*.65+r.regions.reduce((a,u)=>a+u.pop,0)/27*.35+r.campaign)
}
function votePage(){
 const r=republic()
 return '<h3>'+escapeText(s.name)+' × '+r.rival+'</h3>'+meter('Intenção de voto',poll29())+
 '<p>Prefeituras · '+date(nextLocal())+'<br>Estados e Presidência · '+date(nextNational())+'</p>'+
 (!hasVote()?'<p>Eleições suspensas. A oposição organiza manifestações.</p>':actions(btn('Campanha · 2 bi','campaign29(0)'),btn('Debate','debate29()','gold')))+
 '<p>Uma ação eleitoral por mês. O efeito diminui a cada semestre.</p>'+meter('Pressão da oposição',world().opposition)+
 (world().challenge?'<p>Destituição em análise até '+date(world().challenge)+'.</p>':'')+
 btn('Negociar com partidos','go(22);worldTab(3)','worldLink')+
 '<h3>Constituição</h3>'+btn('Regras e ministérios','hub37(5)','worldLink')+'<p>'+(r.limit?'Mandato único':'Reeleição permitida')+' · emenda exige 60% no Congresso ou regime de força.</p>'+btn(r.limit?'Permitir reeleição':'Limitar a um mandato','amend29()','card')+
 r.history.slice(0,6).map(h=>'<p>'+h+'</p>').join('')
}
function amend29(){
 const r=republic()
 if(s.a[4]<60&&s.reg<2)return toast('Falta apoio no Congresso')
 if(r.amend===s.m)return toast('Aguarde a próxima sessão')
 r.limit=!r.limit;r.amend=s.m
 log('Emenda constitucional',r.limit?'O mandato presidencial será único.':'A reeleição volta a ser permitida.',null,{question:'A regra já vale na próxima eleição?'})
 save('Emenda promulgada')
}
function debate29(){
 show('Debate com '+republic().rival,'<p>Qual deve ser a prioridade do próximo governo? O resultado depende do apoio de cada grupo.</p>'+groups.slice(0,4).map((n,i)=>btn(n+' · '+s.a[i]+'%','campaign29('+(i+1)+')','card')).join(''))
}
function campaign29(i){
 const r=republic()
 if(r.action===s.m){modal.close();return toast('Ação eleitoral já realizada')}
 if(!i&&!paySimple(2))return
 r.action=s.m
 const delta=i?(s.a[i-1]>=55?3:-2):2
 r.campaign=Math.max(-12,Math.min(12,r.campaign+delta))
 post(7,i?'Debate presidencial':'Campanha',s.name+' registra '+signed(delta)+' pontos na disputa contra '+r.rival+'.')
 save('Pesquisa · '+poll29()+'%')
}
function succession(reason,name){
 if(name!==s.name){backstage().wealth=3;scene40(0,name)}
 const r=republic()
 r.press.unshift({name:s.name,start:r.term,end:s.m,score:approval(),gdp:round(s.gdp-r.baseGDP),laws:s.laws.length-r.baseLaws,wars:r.wars,works:r.projects,reason})
 r.term=s.m;r.baseGDP=s.gdp;r.baseLaws=s.laws.length;r.wars=0;r.projects=0;r.campaign=0
 s.name=name;r.rival=pick(candidates.filter(n=>n!==name))
 recordNews(reason,'Presidência assumida por '+name+'. Você continua no comando da nova gestão.',9,'Sucessão')
 log(reason,'Presidente em exercício — '+name+'.',null,{question:'Quais serão as prioridades deste mandato?'})
}
function electionMonth(){
 const r=republic()
 r.result=''
 if(s.m%6===0)r.campaign=Math.trunc(r.campaign*.8)
 if(!hasVote()){
  if(s.m%3===0)protest(Math.floor(Math.random()*27))
  if(nationalDue()){succession('Mandato prolongado',s.name);r.result='Mandato prolongado sem eleições.'}
  return
 }
 if(!nationalDue()&&s.m%24)return
 const national=nationalDue()
 let wins=0
 for(const [i,u] of r.regions.entries()){
  if(!national&&i===9)continue
  const win=u.pop+r.campaign+Math.random()*16>=58
  if(national){if(win!==u.ally)u.gov=governor(i+Math.floor(s.m/12)*27);u.ally=win}
  else u.mayor=win
  wins+=Number(win)
 }
 const msg=date(s.m)+' · '+wins+(national?' governos estaduais e distrital':' prefeituras de capitais')+' na base.'
 r.history.unshift(msg);recordNews('Resultado das eleições',msg,9,'Eleições')
 if(national&&r.term!==s.m){
  const score=poll29(),win=score>=50&&!r.limit
  const result=r.limit?'Fim do mandato único':win?'Reeleição':'Vitória da oposição'
  succession(result,win?s.name:r.rival)
  r.result=result+' · '+score+'% de apoio. Presidente — '+s.name
 }
}
function legacyPage(){
 const r=republic()
 const entries=[{name:s.name,start:r.term,end:s.m,score:approval(),gdp:round(s.gdp-r.baseGDP),laws:s.laws.length-r.baseLaws,wars:r.wars,works:r.projects,reason:'Em exercício'},...r.press]
 return '<h3>Comparar mandatos</h3>'+entries.map(e=>'<article><small>'+date(e.start)+' — '+date(e.end)+'</small><h3>'+escapeText(e.name)+'</h3><b>'+e.reason+'</b>'+meter('Aprovação',e.score)+'<p>'+e.laws+' propostas e leis · '+e.works+' obras estaduais · '+e.wars+' guerras no mundo · variação do crescimento '+signed(e.gdp)+' p.p.</p></article>').join('')+
 '<h3>Memória das medidas</h3>'+r.memory.map(m=>'<article><small>'+date(m.m)+' · '+m.topic+'</small><p>'+escapeText(m.text)+'</p></article>').join('')+btn('Diário oficial','go(7)','link')
}

// As contas de presidência representam o cargo e acompanham trocas de governo.
const executiveBase=authors.length
presidents.forEach((name,i)=>authors.push([name,'Presidência · '+cn(i),'Exterior']))
const commentators=authors.length
authors.push(['Léo Vieira','Empresário · Curitiba','Povo'],['Mari Reis','Influenciadora governista','Povo'],['Ivo Maia','Influenciador de oposição','Povo'])
function syncExecutives(){
 presidents.forEach((name,i)=>authors[leaderID(i)][0]=world().leaders[i]||name)
}
function directory29(){
 show('Perfis do Pulso',authors.map(([name,info],i)=>i===12?'':btn(escapeText(name)+'<br><small>'+escapeText(info)+'</small>','publicProfile('+i+')','card')).join(''))
}
function publicMemory(text){
 const topic=subject(text)[1],t=normalize(text)
 if(topic==='Governo'||!/promet|vamos|farei|vou |garanto|compromet/.test(t))return
 const direction=policyDirection(t)
 if(!direction)return
 const r=republic()
 r.memory.unshift({topic,direction,text:text.slice(0,140),m:s.m,promise:true})
 r.memory.length=Math.min(r.memory.length,100)
}
function policyDirection(t){
 return /aument|elev|ampli|reajust/.test(t)?1:/reduz|cort|diminu|baix/.test(t)?-1:/suspens|proib|vedad|fechar/.test(t)?-2:/autoriza|permit|libera|reabr/.test(t)?2:0
}
function addressUltimatum(c){
 if(c.called==null||c.decision>=0)return
 const i=c.called
 s.countries[i][1]=clamp(s.countries[i][1]-8)
 headline('Ultimato expirado · '+cn(i),cn(i)+' perdeu confiança no compromisso brasileiro.')
 delete c.called
}
function localSymbol(u,i){
 let art=''
 if(u.work!=null){
  art='<path d="M-8 12V-12H12M-12 -9H12M-8 -12L-1 -18L8 -12" stroke="#ffd36e" stroke-width="3" fill="none"/><g class="hoist29"><path d="M8 -10V4" stroke="white"/><rect x="3" y="4" width="10" height="6" fill="#ffb23b" rx="1"/></g>'
 }else if(u.protest){
  art=[-9,0,9].map((x,j)=>'<g transform="translate('+x+' 4)"><g class="march29" style="animation-delay:-'+j*.25+'s"><circle r="3.4" fill="#ffdda2"/><rect x="-4" y="4" width="8" height="8" rx="3" fill="'+(j===1?'#ff7b5d':'#82dcbd')+'"/></g></g>').join('')+'<path stroke="white" stroke-width="2" d="M0 -6V0"/><rect x="-10" y="-14" width="20" height="9" rx="2" fill="#ff936c"/>'
 }else if(republic().bases.includes(i)){
  art='<path fill="#80dfbf" d="M0 -14L12 -9V1Q12 9 0 15Q-12 9 -12 1V-9Z"/><path fill="#163446" d="M0 -9L2 -3H9L4 1L6 8L0 4L-6 8L-4 1L-9 -3H-2Z"/>'
 }else{
  art='<path fill="#a4e4fb" d="M-12 11V-5H-5V-13H4V0H12V11Z"/><path stroke="#17425e" stroke-width="3" stroke-dasharray="3 2" d="M-8 -2V10M0 -10V10M8 3V10"/>'
 }
 return '<g transform="translate(0 -22) scale('+Math.min(1.2,focusScale())+')"><circle class="ripple" r="16" fill="none" stroke="#184762" stroke-width="3"/><circle r="19" fill="#173849" stroke="white" stroke-width="2"/>'+art+'</g>'
}

function unitArt(unit){return '<g fill="#243f54" stroke="white" stroke-width="1.5"><path d="'+['M-15 3h30l-4 8h-22zM-9 2v-8h15v3h16v3H6v2Z','M0 -20L5 -4L18 5V9L4 6L4 14L9 19H-9L-4 14L-4 6L-18 9V5L-5 -4Z','M-21 0H-5V-7H3V0H22Q20 12 0 12T-21 0Z','M-12 -12L12 12M-12 12L12 -12M-7 -4H7V4H-7Z','M-27 0H27L19 10H-21Z M-19 -4H16V0H-19Z M6 -11H12V-4H6Z','M-21 0H21L15 9H-15Z M-10 0V-5H-4V-12H3V-5H9V0Z','M-17 -12H17M0 -12V-5M-12 -4H6Q19 6 6 9H-9L-21 0V-7Z M-10 12H13'][unit]+'"/></g>'}

function industryPage(){
 const r=republic()
 return '<h3 id="industry">Indústria nacional</h3>'+btn('Ver tropas em exercício','troopMap()','worldLink')+'<p>'+ (unlimited()?'Dinheiro ilimitado · produção sem custo.':'Produção imediata · R$ 3 bi por unidade ou R$ 300 bi por lote de 100.')+'</p>'+
 btn('Produzir 100 de cada tipo','reviewBatch(null)','gold wide')+
 arsenal.map((n,i)=>'<div class="productionRow">'+btn('<b>'+n+'</b><br><small>Estoque · '+r.equipment[i]+'</small><span>＋1</span>','produceUnit('+i+')')+btn('＋100','reviewBatch('+i+')')+'</div>').join('')
}
