const hubs=[['Manaus',320,211],['Belém',504,182],['Recife',720,289],['Salvador',664,366],['São Paulo',534,537],['Porto Alegre',459,640],['Cuiabá',384,409],['Palmas',506,323],['Fortaleza',664,219],['Rio Branco',195,320],['Belo Horizonte',577,478],['Porto Velho',258,300]]
const bases=[['Campo Grande',408,486],['Rio de Janeiro',589,514],['Anápolis',462,424]]
const branches=['Exército','Marinha','Aeronáutica']
const divisions=['Equipe e diretores','Obras públicas','Indústria nacional','Energia nuclear','Programa espacial','Forças Armadas','Controladoria','Encontros presidenciais']
const departments=['Defesa','Segurança','Educação','Tecnologia','Saúde','Espaço','Inteligência','Energia']
const agencyName=i=>i===7?'ANEC':agencies[i][0]
const founded=i=>i===7?!!s.dev?.atomic:s.running.includes(i)||done(i)
function setupDev(){
 publicSafety()
 s.dev??={sites:{},staff:{},build:[],pacts:{},readiness:[45,40,40],funds:[0,0],cases:[],risk:15,cycle:s.m,patrol:false}
 const d=s.dev
 for(let i=0;i<8;i++)if(founded(i)&&d.sites[i]==null){
  const free=hubs.map((_,n)=>n).filter(n=>!Object.values(d.sites).includes(n))
  d.sites[i]=free[Math.floor(Math.random()*free.length)]
 }
 return d
}
const plans=[
 ['Hospital regional',10,3,'Apoio dos trabalhadores +6',0],
 ['Ferrovia de cargas',17,5,'PIB +0,3 p.p. e receita +1 bi/mês',1],
 ['Aeroporto',14,4,'Apoio externo +5 e PIB +0,2 p.p.',0],
 ['Hidrelétrica',22,6,'Receita +2 bi/mês e energia +12 pontos',2],
 ['Estatal de veículos',16,5,'Receita +1 bi/mês e apoio dos trabalhadores +4',1],
 ['Estatal de aeronaves',24,7,'Receita +2 bi/mês e ciência +5',2],
 ['Estatal de semicondutores',30,8,'Receita +3 bi/mês e ciência +9',3],
 ['Centro de pesquisa nuclear civil',12,4,'Ciência +8 e habilita a usina',0],
 ['Usina nuclear civil',40,10,'Energia +30 pontos e receita +4 bi/mês',4],
 ['Base espacial de Alcântara',18,4,'Ciência +5 e habilita voos tripulados',0],
 ['Missão orbital tripulada',14,3,'Apoio externo +8 e ciência +6',0],
 ['Missão lunar brasileira',32,6,'Apoio externo +15 e ciência +12',0]
]
const finished=id=>s.dev.build.some(b=>b.id===id&&b.left===0)
const energy=()=>Math.min(100,40+Object.values(s.live49?.cities||{}).filter(p=>p.done&&p.j===2).length*4+s.dev.build.reduce((n,b)=>n+(b.left?0:b.id===3?12:b.id===8?30:0),0))
function devNet(){
 if(!s.dev)return 0
 const d=s.dev
 const revenue=d.build.reduce((n,b)=>n+(b.left?0:plans[b.id][4]),0)
 const g=s.strategy46
 return revenue-(s.live49?.alert||0)+(s.live49?.tech[4]?.done?3:0)+(g?g.union.filter(i=>!blocked(i)).length-(g.sanctions||0):0)+(s.expansion?.works[20]?.done?3:0)-securityCost()-d.funds[0]-d.funds[1]-(d.atomic?1:0)-(patrolActive()?1:0)
}
function finishBuild(b){
 const id=b.id
 const effects=[[6,0,0,0],[0,0,0,.3],[0,5,0,.2],[0,0,0,0],[4,0,0,0],[0,0,5,0],[0,0,9,0],[0,0,8,0],[0,0,0,0],[0,0,5,0],[0,8,6,0],[0,15,12,0]]
 const [workers,dip,sci,gdp]=effects[id]
 s.science=clamp(s.science+sci)
 if(id>=10)s.launchMonth=s.m
 respond(plans[id][0]+' • '+locationName(b)+' • Concluída',[0,workers,0,0,0,1,dip,0,gdp])
}
const locationName=b=>b.id>=9?'Alcântara':hubs[b.city][0]
function advanceDev(){
 const d=setupDev()
 const people=Object.values(d.staff)
 if(!unlimited())d.pay=(d.pay||0)+people.reduce((n,p)=>n+p.salary,0)
 // Salários em milhares de reais, com resíduos acumulados até completar um bilhão.
 if(!unlimited()){transfer(-Math.floor(d.pay/1000000));d.pay%=1000000}
 for(const b of d.build.filter(b=>b.left)){
  const expert=d.staff[b.id>=9?'d5':b.id>=7?'d7':b.id>=4?'m3':'m0']
  b.left=Math.max(0,b.left-(expert?.skill>=85&&s.m%3===0?2:1))
  if(!b.left)finishBuild(b)
 }
 d.readiness=d.readiness.map((v,i)=>clamp(v+Math.min(5,(i?d.funds[i-1]:s.budget[0])-2)))
 const patrol=patrolActive()
 if(patrol)s.security=clamp(s.security+(d.readiness[0]>30?2:1))
 if(d.readiness[1]>=65)s.a[5]=clamp(s.a[5]+1)
 if(d.readiness[2]>=65)s.science=clamp(s.science+1)
 for(const [role,p] of Object.entries(d.staff)){
  const i=+role[1],low=i===7?false:s.budget[i]<projects[i][3]
  p.loyalty=clamp(p.loyalty+(low?-6:1))
  if(!low&&p.skill>=80){
   if([0,1,6].includes(i))s.security=clamp(s.security+1)
   else s.science=clamp(s.science+1)
  }
  if(s.m%3===0||low&&!p.warned){
   p.report=low?'Discordo dos cortes. Solicito R$ '+projects[i][3]+' bi mensais para manter o setor ativo.':'Relatório de '+departments[i]+' • '+(i<7?'Orçamento de R$ '+s.budget[i]+' bi. '+(done(i)?'Projeto concluído.':'Prioridade ao projeto '+projects[i][0]+'.'):'Autonomia energética em '+energy()+'%.')
   log(p.name+' • '+departments[i],p.report)
   p.warned=low
  }
 }
 const contracts=d.build.filter(b=>b.left).length
 d.risk=clamp(d.risk+3+contracts*3+people.filter(p=>p.loyalty<50).length*4)
 if(!d.scandal&&d.risk>=35){
  const person=people.sort((a,b)=>a.loyalty-b.loyalty)[0]
  d.scandal={subject:person?.name||'Comissão de contratos',date:s.m}
  log('Denúncia de corrupção','A Controladoria recebeu uma denúncia sobre contratos. Aguardando decisão do governo.')
 }
 const c=d.scandal
 if(c?.due&&s.m>=c.due){
  const guilty=c.proven
  if(guilty)for(const [k,p] of Object.entries(d.staff))if(p.name===c.subject)delete d.staff[k]
  const result=c.subject+(guilty?' • Fraude confirmada, contratos revistos':' • Denúncia sem provas')
  respond(result,[guilty?5:0,2,0,0,0,1,1,5,0])
  d.cases.unshift(result);d.scandal=null;d.risk=8
 }else if(c&&!c.due&&s.m>c.date){
  respond('Denúncia sem resposta • '+c.subject,[0,-3,-1,-2,0,-3,-1,-3,0])
 }
 if(!d.invite&&(s.m-d.cycle)%3===0)newInvite()
}
function newInvite(){
 const d=s.dev
 d.invite={i:Math.floor((s.m-d.cycle)/3)%neighbors.length}
 log('Convite presidencial • '+neighbors[d.invite.i][1],'O Itamaraty aguarda sua resposta em Encontros presidenciais.')
}
function devPage(){
 const i=tab-11
 return '<h2>'+divisions[i]+'</h2><p>Tesouro · R$ '+treasury()+' bi　 Saldo '+signed(balance())+' bi/mês</p>'+[team,works,()=>planList([4,5,6]),atomic,space,forces,audit,summit][i]()
}
function planList(ids,city=0){
 return ids.map(id=>{
  const [name,cost,time,effect]=plans[id]
  const alt=expansion().works[({9:4,10:8,11:10})[id]]
  if(alt)return '<article>'+name+' · '+(alt.done?'Concluída':'em andamento até '+date(alt.end))+'</article>'
  const b=s.dev.build.find(p=>p.id===id&&(id>=4||p.city===city))
  const req=({8:7,10:9,11:10})[id]
  return '<article><span class="eyebrow">'+(b?locationName(b):id>=9?'Alcântara':hubs[city][0])+'</span><h3>'+name+'</h3><p>'+effect+'</p>'+
  (b?b.left?meter(b.left+' meses restantes',Math.round(100*(1-b.left/time))):'<b>Concluída</b>':req&&!finished(req)?'Requer '+plans[req][0]:btn('Iniciar · R$ '+cost+' bi · '+time+' meses','buildPlan('+id+','+city+')'))+'</article>'
 }).join('')
}
function buildPlan(id,city){
 const [name,cost,time]=plans[id]
 if(!canPay(cost))return show(name,'<p>Recursos insuficientes no Tesouro.</p>')
 show(name,'<p>'+plans[id][3]+'. Prazo de '+time+' meses. Pagamento único de R$ '+cost+' bi. Novos contratos aumentam o risco de corrupção.</p>'+btn('Confirmar investimento','construct('+id+','+city+')','gold'))
}
function construct(id,city){
 const [name,cost,left]=plans[id]
 if(!canPay(cost)||s.dev.build.some(b=>b.id===id&&(id>=4||b.city===city)))return
 const b={id,city,left}
 s.dev.build.push(b);transfer(-cost)
 log(name+' • '+locationName(b),'Investimento aprovado de R$ '+cost+' bi.')
 save('Investimento iniciado',tab===0?0:tab)
}
function works(){
 return btn('Megaprojetos','hub37(2)','worldLink')+btn('Escolher cidade no mapa','worksMap()','gold')+'<p>Toque em um marcador para contratar uma obra ou acompanhar o andamento.</p>'+hubs.map(([n],i)=>btn(n+'　·　'+s.dev.build.filter(b=>b.id<4&&b.city===i).length+' obras','site('+i+')','card')).join('')
}
function worksMap(){layer=3;resetView();go(0)}
function site(i){show(hubs[i][0],planList([0,1,2,3],i))}
function atomic(){
 return btn('Equipe da ANEC','go(11);focusTeam51(7)','worldLink')+btn('Diplomacia e programa militar nuclear','panel46(2)','worldLink')+meter('Autonomia energética',energy())+'<p>Agência Nacional de Energia Civil · ANEC</p>'+(s.dev.atomic?'<b>Sede em '+hubs[s.dev.sites[7]][0]+' · R$ 1 bi/mês</b>'+planList([7,8],s.dev.sites[7]):btn('Fundar ANEC · R$ 1 bi/mês','foundEnergy()','gold'))
}
function foundEnergy(){
 s.dev.atomic=true;setupDev()
 log('ANEC fundada','Sede em '+hubs[s.dev.sites[7]][0]+'. A pesquisa civil está disponível.')
 save('Agência criada')
}
function space(){return btn("Corrida tecnológica","hub49(4)","worldLink")+btn('Exploração espacial','hub37(3)','worldLink')+networkPanel()+(done(5)?planList([9,10,11]):'<p>Conclua a implantação da AEB para iniciar a campanha lunar.</p>'+btn('Abrir agências','agencyTab(2)'))}
const firstNames=['Ana','Ivo','Rita','Caio','Dora','Breno','Inês','Pedro','Joana','André','Marta','Léo','Iara','Raul','Sara','Davi']
const families=['Miranda','Menezes','Pontes','Vidal','Vargas','Barros','Sá','Rocha','Farias','Salas','Oliveira']
function candidate(i,j){
 return {name:firstNames[i]+' '+families[(i+j*3)%11],skill:[92,76,81][j],loyalty:[48,90,72][j],salary:[42,29,35][j],style:['Técnico','Articulador','Gestor'][j]}
}
const roleName=k=>(k[0]==='d'?'Diretoria · '+agencyName(+k[1]):'Ministério · '+departments[+k[1]])
function team(){
 const staff=s.dev.staff,people=Object.values(staff)
 const mode=device52?.mode||0
 const ids=departments.map((_,i)=>i).filter(i=>{
  const roles=[staff['m'+i]]
  if(founded(i))roles.push(staff['d'+i])
  return !mode||roles.some(p=>mode===1?!p:p?.loyalty<50)
 })
 const payroll=people.reduce((sum,p)=>sum+p.salary,0)
 function node(kind,i){
  const role=kind+i,p=staff[role],title=roleName(role)
  const choose="hire('"+role+"')"
  if(kind==='d'&&!founded(i))return '<div class="direct51"><small>'+title+'</small>'+btn('Implantar '+agencyName(i),i===7?'go(14)':'agencyTab('+agencySections.findIndex(a=>a[1]===i)+')','link')+'</div>'
  return '<div class="'+(kind==='d'?'direct51':'minister51')+'"><small>'+title+'</small>'+
   (p?'<h3>'+escapeText(p.name)+'</h3><p>'+p.style+' · R$ '+p.salary+' mil/mês</p>'+meter('Competência',p.skill)+meter('Lealdade',p.loyalty)+
   (p.report?'<details><summary>Relatório</summary><p>'+escapeText(p.report)+'</p></details>':'')+
   actions(btn('Substituir',choose),btn('Demitir',"dismiss51('"+role+"')",'danger')):btn('Nomear · Cargo vago',choose,'wide'))+'</div>'
 }
 return '<div class="root51"><small>PRESIDÊNCIA</small><h3>'+escapeText(s.name)+'</h3>'+people.length+' titulares · R$ '+payroll+' mil/mês</div>'+
 '<p>Ministros respondem à Presidência. Cada diretoria abre com a implantação da agência. Competência a partir de 80 melhora ciência ou segurança com verba suficiente. Lealdade abaixo de 50 aumenta o risco de denúncias.</p>'+
 (device52?tabs52(['Equipe','Vagas','Em risco']):'')+
 (ids.length?'':'<p>Nenhuma área neste filtro.</p>')+
 '<div class="tree51">'+ids.map(i=>'<article id="team51-'+i+'">'+node('m',i)+node('d',i)+'</article>').join('')+'</div>'
}
function hire(role){
 const i=+role[1]+(role[0]==='d'?8:0)
 show(roleName(role),[0,1,2].map(j=>{
  const p=candidate(i,j)
  if(s.dev.staff[role]?.name===p.name)return ''
  return '<article><h3>'+p.name+'</h3><p>'+p.style+' · R$ '+p.salary+' mil/mês<br>Competência '+p.skill+' · Lealdade '+p.loyalty+'</p>'+btn('Nomear '+p.name,'appoint(\''+role+'\','+i+','+j+')')+'</article>'
 }).join(''))
}
function appoint(role,i,j){
 const p=candidate(i,j)
 if(s.dev.staff[role]?.name===p.name)return toast('Esta pessoa já ocupa o cargo.')
 s.dev.staff[role]=p
 log('Nomeação • '+p.name,roleName(role))
 save('Nomeação registrada');focusTeam51(+role[1])
}
function audit(){
 const d=s.dev,c=d.scandal
 return meter('Risco de corrupção',d.risk)+'<p>Novos contratos e baixa lealdade aumentam o risco. A partir de 35%, surgem denúncias. Ignorá-las reduz o apoio mensalmente.</p>'+
 (c?'<article><span class="eyebrow">Denúncia de irregularidade</span><h3>'+c.subject+'</h3><p>Suspeita de superfaturamento. A apuração leva dois meses. Se comprovada, o responsável perde o cargo e o governo recupera R$ 5 bi.</p>'+(c.due?'Conclusão em '+date(c.due):actions(btn('Investigar · 1 bi','investigate(true)','gold'),btn('Arquivar','investigate(false)','danger')))+'</article>':'<p>Nenhuma denúncia aberta.</p>'+btn('Auditoria preventiva · 2 bi','preventAudit()'))+d.cases.map(t=>'<article>'+t+'</article>').join('')
}
function preventAudit(){
 if(!canPay(2)||s.dev.risk===0)return toast('Verifique o saldo e o risco atual.')
 transfer(-2);s.dev.risk=Math.max(0,s.dev.risk-20)
 log('Auditoria preventiva','Risco reduzido para '+s.dev.risk+'%.');save('Auditoria concluída')
}
function investigate(open){
 const d=s.dev,c=d.scandal
 if(open){
  c.due=s.m+2;c.proven=Math.random()<d.risk/100+.25;transfer(-1)
  log('Investigação aberta • '+c.subject,'Relatório previsto para '+date(c.due)+'.')
 }else{
  const t='Denúncia arquivada • '+c.subject
  d.scandal=null;d.risk=25;d.cases.unshift(t)
  respond(t,[0,-5,-2,-5,0,-3,-4,-7,0])
 }
 save('Decisão registrada')
}
const presidents=['Lucía Vidal','Mateo Pardo','Clara Ríos','Luis Prado','Inés Molina','Hugo Arias','Paula Díaz','Arturo Vera','Nia James','Ravi Misra','María Soto']
presidents.push(...northern.map(n=>n[6]))
function summit(){
 const d=s.dev,p=d.invite
 return btn('✈ Fazer uma viagem de Estado','telaViagem()','gold wide')+(p?'<article><span class="eyebrow">Convite · '+neighbors[p.i][1]+'</span><h3>'+(world().leaders[p.i]||presidents[p.i])+'</h3><p>“Presidente, podemos ampliar nossa parceria. Qual acordo o Brasil propõe?”</p>'+meter('Apoio bilateral',s.countries[p.i][1])+'<p>Comércio exige 50% de apoio e dá +0,3 p.p. ao PIB. Pesquisa exige 35% e dá +6 em ciência. Uma visita prévia pode melhorar o apoio.</p>'+actions(btn('Comércio · 4 bi','negotiate(1)'),btn('Pesquisa · 3 bi','negotiate(2)'),btn('Recusar','negotiate(0)','danger'))+'</article>':'<p>Novos convites a cada trimestre.</p>')+btn('Relações exteriores','go(3)','link')+Object.values(d.pacts).map(p=>'<article>'+p+'</article>').join('')
}
function negotiate(k,partnerIndex){
 const d=s.dev,i=partnerIndex??d.invite.i,c=s.countries[i],name=neighbors[i][1]
 if(k&&blocked(i))return show(name,'<p>Embargo ativo.</p>')
 if(k&&c[3]===s.m)return show(name,'<p>Acordo já firmado neste mês.</p>')
 if(partnerIndex!=null&&k&&(c[1]<(k===1?50:35)||!canPay(k===1?4:3)))return show(name,'<p>Confira o apoio bilateral e o saldo disponível para esta proposta.</p>'+btn('Ver relações','partner('+i+')'))
 if(k&&c[1]<(k===1?50:35))return toast('Proposta recusada. Negocie outra pauta ou melhore a relação.')
 if(k&&!canPay(k===1?4:3))return toast('Saldo insuficiente')
 s.safety.tension[i]=clamp(tension(i)+(k?-8:6));c[1]=clamp(c[1]+(k?7:-5));if(d.invite?.i===i)d.invite=null
 const title=['Convite recusado','Acordo comercial','Parceria científica'][k]+' • '+name
 if(k)visit46(i,partnerIndex==null)
 remember37(i,k?2:-1,title);if(k){c[3]=s.m;d.pacts[i]=title+' · '+date(s.m)}
 if(k===2)s.science=clamp(s.science+6)
 respond(title,k?[k===1?-4:-3,1,3,2,0,2,4,0,k===1?.3:0]:[0,0,-1,0,0,0,-3,0,0],{text:['Recusamos o convite de ','Firmamos um acordo comercial com ','Firmamos uma parceria científica com '][k]+name+'.'})
 save(title)
}
const patrolText=(t='')=>/fronteir/.test(normalize(t))&&/patrulh|vigiar|vigilancia|monitorar|guarnecer/.test(normalize(t))
function patrolActive(){
 if(!s.dev)return false
 if(s.dev.override!=null)return s.dev.override
 const order=s.laws.findLast(l=>['Em vigor','Sob contestação'].includes(l.status)&&patrolText(l.body))
 return order?!/retirar|suspender|encerrar|cancelar/.test(normalize(order.body)):s.dev.patrol
}
function forces(){
 return btn('Patrulhas navais e aéreas','hub49(1)','worldLink')+btn('Patentes e comando do Exército','panel46(1)','worldLink')+btn('Produção militar · +100','agencyTab(1)','worldLink')+btn('Compras nacionais','go(21)','link')+btn('Ver bases e patrulhas no mapa','openBases()','link')+'<article><h3>Fronteiras</h3><p>Patrulha '+(patrolActive()?'ativa':'inativa')+' · Custo adicional de R$ 1 bi/mês quando ativa. Melhora a segurança.</p>'+btn(patrolActive()?'Recolher patrulhas':'Patrulhar fronteiras','togglePatrol()','gold')+'</article>'+branches.map((n,i)=>'<article><span class="eyebrow">Base · '+bases[i][0]+'</span><h3>'+n+'</h3>'+meter('Prontidão',s.dev.readiness[i])+'<p>'+[s.budget[0],...s.dev.funds][i]+' bi/mês · '+['Apoia a segurança das fronteiras','Favorece relações exteriores','Favorece o avanço científico'][i]+'</p>'+btn('Definir verba','forceBudget('+i+')')+'</article>').join('')
}
function togglePatrol(){
 s.dev.override=!patrolActive()
 log('Exército',s.dev.override?'Início das patrulhas de fronteira.':'Patrulhas recolhidas.')
 save('Ordem registrada')
}
function forceBudget(i){
 show(branches[i],'<p>Com R$ 2 bi por mês a prontidão fica estável. Verbas maiores aceleram o preparo.</p><select id="fund">'+Array.from({length:16},(_,n)=>'<option value="'+n+'" '+(n===[s.budget[0],...s.dev.funds][i]?'selected':'')+'>'+n+' bi/mês</option>').join('')+'</select>'+actions(btn('Salvar verba','setForce('+i+')','gold')))
}
function setForce(i){
 const n=+$('#fund').value
 if(i===0)s.budget[0]=n
 else s.dev.funds[i-1]=n
 log(branches[i],'Nova verba de R$ '+n+' bi/mês.');save('Orçamento atualizado')
}
function openBases(){layer=4;resetView();go(0)}
function facilities(){
 const d=s.dev
 if(!d)return ''
 let html=''
 function pin(city,code,label,action,color){
  const [n,a,b]=city
  const w=Math.max(36,code.length*13+14)
  html+=`<g class="sprite facility" transform="translate(${a} ${b})" role="button" tabindex="0" aria-label="${label} · ${n}" onclick="${action}" onkeydown="if(event.key==='Enter')${action}"><title>${label} · ${n}</title><path d="M0 0L-7 -12H7Z" fill="${color}"/><rect x="${-w/2}" y="-41" width="${w}" height="31" rx="8" fill="${color}" stroke="white" stroke-width="2"/><text y="-19" text-anchor="middle" style="font:bold 18px Arial;stroke:none;fill:white">${code}</text></g>`
 }
 if(layer===3){
  hubs.forEach((city,i)=>pin(city,'+',city[0]+' · Obras','site('+i+')','#126b63'))
  return html
 }
 if(patrolActive()){
  const border=land.BRA.slice(1).split(' ')
  for(const [i,start] of [2,30,58,84,110].entries()){
   const points=border.slice(start,start+23)
   const path='M'+points.join(' ')+' '+points.slice().reverse().join(' ')
   const soldiers='<g stroke="#fff" stroke-width="1.6" fill="#364f31"><circle r="18" fill="#e2ebc5"/><path d="M-10 13V3Q0 -5 10 3V13Z"/><circle cy="-5" r="7" fill="#a16f49"/><path d="M-10 -5Q-9 -20 1 -16Q10 -16 10 -5Z"/><path d="M-6 6L0 10L6 6" fill="none" stroke="#ffdd78"/></g>'
   html+=sprite('soldier','Exército · Patrulha de fronteira','go(16)',soldiers,points[9],path,26+i*4)
  }
 }
 if(d.funds[1]>0)html+=sprite('airpatrol','Aeronáutica · Voo de treinamento','go(16)','<path fill="#455779" stroke="white" stroke-width="2" d="M0 -24L6 -6L22 6L20 11L5 6L3 17L9 22H-9L-3 17L-5 6L-20 11L-22 6L-6 -6Z"/>','393 231','M462 424Q215 224 358 174T462 424',24)
 if(d.funds[0]>0)html+=sprite('navy','Marinha · Ronda costeira','go(16)','<path fill="#30465e" stroke="white" stroke-width="2" d="M-25 0H-8V-13H5V0H24L15 12H-14Z"/>','689 516','M604 565Q726 500 741 346Q726 500 604 565',25)
 if(layer!==4)for(const b of d.build){
  if(b.id>=9)continue
  const [name,x,y]=hubs[b.city]
  const shift=Object.values(d.sites).includes(b.city)?48:0
  pin([name,x,y+shift],b.left?'…':'✓',plans[b.id][0],b.id<4?'site('+b.city+')':b.id<7?'go(13)':'go(14)',b.left?'#986326':'#1a6757')
 }
 for(const [k,city] of Object.entries(d.sites)){
  const i=+k
  pin(hubs[city],agencyName(i),agencyName(i),'headquarters('+i+')','#1e5065')
 }
 bases.forEach((city,i)=>pin(city,['EX','MAR','FAB'][i],branches[i],'baseInfo('+i+')','#425237'))
 return html
}
function headquarters(i){
 show(agencyName(i)+' · '+hubs[s.dev.sites[i]][0],'<p>'+(i===7?'Agência Nacional de Energia Civil':agencies[i][1])+'</p><p>Direção · '+(s.dev.staff['d'+i]?.name||'Cargo vago')+'</p>'+actions(btn('Gerenciar','modal.close();'+(i===7?'go(14)':'agencyTab('+agencySections.findIndex(a=>a[1]===i)+')'),'gold'),btn('Equipe','modal.close();go(11);focusTeam51('+i+')')))
}
function baseInfo(i){
 show(branches[i]+' · '+bases[i][0],meter('Prontidão',s.dev.readiness[i])+'<p>Instalação fictícia da simulação.</p>'+btn('Comando das forças','modal.close();go(16)','gold'))
}
