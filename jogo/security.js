// Indicadores fictícios. Cada partida mantém seu próprio histórico.
function publicSafety(){
 return s.safety??={held:840,capacity:1000,gangs:55,history:[],agents:[],reports:[],stock:[],orders:[],tension:neighbors.map((n,i)=>clamp((100-s.countries[i][1])*.65))}
}
const lawTypes=['Combate às facções','Exército em apoio à polícia','Ressocialização','Ampliação de presídios']
function lawTags(text=''){
 const t=normalize(text)
 if(/revogar|proibir o apoio|retirar o exercito|encerrar o apoio/.test(t))return []
 return [/facc|crime organizado|organizac\w* criminos|quadrilh|milicia|narcotraf/.test(t),
 /exercito|forcas armadas|militares/.test(t)&&/polic|seguranca publica|facco|crime organizado/.test(t),
 /ressocial|reintegrac|reabilitac.*pres/.test(t),
 /(?:constru|amplia|cria|aument).*(?:presidio|penitenci|vagas prision)/.test(t)].flatMap((ok,i)=>ok?[i]:[])
}
const activeLaw=l=>['Em vigor','Sob contestação'].includes(l.status)
const tagsOf=l=>l.safetyTags??lawTags((l.title||'')+' '+(l.body||''))
const policy=i=>s.laws.some(l=>activeLaw(l)&&tagsOf(l).includes(i))
const joint=()=>policy(1)||!!s.safety?.joint
const units=i=>s.safety?.stock[i]||0
function securityCost(){return (joint()?2:0)+(policy(2)?1:0)+(policy(3)?2:0)}
function securityMonth(){
 const q=publicSafety(),old=q.gangs,level=s.security
 const support=joint()&&s.budget[0]>=3
 const police=Math.min(10,s.budget[1]+units(0)+Number(done(1)))
 const pressure=police+(support?3:0)+(policy(0)&&police>=3?3:0)
 if(policy(3))q.capacity+=60
 const admit=Math.round(pressure*(1+old/12))
 const release=Math.min(q.held,Math.round(q.held*(policy(2)?.065:.035)))
 q.held+=admit-release
 const full=q.held>q.capacity
 const prevention=Number(policy(2))+Number(s.budget[2]>=9)
 q.gangs=clamp(old+3-Math.floor(pressure/2)-prevention+(full?4:0))
 const change=old-q.gangs
 s.security=clamp(s.security+Math.sign(change)*2-(full?3:0))
 const mood=Math.sign(change)*2-(full?3:0)
 s.a[0]=clamp(s.a[0]+mood)
 const laws=s.laws.filter(l=>activeLaw(l)&&tagsOf(l).length).map(l=>l.title)
 const result={date:date(s.m),admit,release,held:q.held,capacity:q.capacity,old,now:q.gangs,level,end:s.security,full,laws,support,mood}
 q.history.unshift(result);q.history.length=Math.min(24,q.history.length)
 if(laws.length||joint()||full||s.m%3===0){
  const verdict=change>0?'Facções perdem influência':change<0?'Facções ganham influência':'Influência das facções estável'
  log(verdict,admit+' entradas e '+release+' saídas. Influência de '+old+' para '+q.gangs+'. '+(full?'Há superlotação. ':'')+laws.join(', '))
  post(full?10:change>0?0:3,verdict,full?'A lotação chegou a '+q.held+' pessoas para '+q.capacity+' vagas. Precisamos de uma resposta.':change>0?'A presença das facções diminuiu. Espero que o bairro continue melhorando.':'O boletim registrou '+admit+' prisões, mas a influência das facções não caiu. O que vai mudar?')
 }
}
function recordCard(r){
 return '<article><span class="eyebrow">'+r.date+' · '+(r.support?'Ação conjunta':'Polícia')+'</span><h3>'+(r.old>r.now?'Influência em queda':r.old<r.now?'Influência em alta':'Influência estável')+'</h3><p>Facções '+r.old+' → '+r.now+' · Segurança '+r.level+' → '+r.end+'<br>Prisões +'+r.admit+' · Saídas −'+r.release+'<br>Custódia '+r.held+' / '+r.capacity+' vagas<br>Apoio dos trabalhadores '+signed(r.mood)+' p.p.</p>'+(r.full?'<strong class="danger">Superlotação prejudica a segurança.</strong>':'')+'<small class="pre">'+escapeText(r.laws.join(' · '))+'</small></article>'
}
function safetyPage(){
 const q=publicSafety()
 const names=['Painel','Efeitos das leis','Histórico']
 const tabs=names.map((t,i)=>btn(t,'filter='+i+';render()',filter===i?'active':'')).join('')
 const latest=q.history[0]
 const top='<h2>Segurança e prisões</h2><div class="tabs">'+tabs+'</div>'
 if(filter===2)return top+(q.history.map(recordCard).join('')||'<p>O primeiro boletim sai na virada do mês.</p>')
 if(filter===1)return top+'<p>Revise como cada lei em vigor entra na simulação. Leis com o mesmo efeito não acumulam bônus. Alterações valem a partir do próximo boletim.</p>'+btn('Criar lei','createLaw()','gold')+s.laws.map((l,i)=>!activeLaw(l)?'':'<article><h3>'+escapeText(l.title)+'</h3><p class="pre">'+escapeText(l.body)+'</p><b>'+(tagsOf(l).map(j=>lawTypes[j]).join(' · ')||'Sem efeito específico')+'</b><br>'+btn('Vincular efeitos','editTags('+i+')','link')+'</article>').join('')
 return top+(latest?'<p><b>'+latest.date+' · '+latest.admit+' prisões · '+latest.release+' saídas</b><br>Influência das facções '+signed(latest.now-latest.old)+' p.p. · Segurança '+signed(latest.end-latest.level)+' p.p.</p>':'')+meter('Segurança nacional',s.security)+meter('Influência das facções',q.gangs)+meter('Ocupação · '+q.held+' / '+q.capacity+' vagas',Math.round(100*q.held/q.capacity))+
 '<article><span class="eyebrow">Operação do mês</span><h3>'+(joint()?'Polícia e Exército':'Polícia')+'</h3><p>'+(policy(0)?'Lei das facções ativa.':'Sem lei específica contra facções.')+' '+(s.budget[1]+units(0)+Number(done(1))<3?'Polícia sem recursos para aplicar o reforço legal.':'')+(joint()&&s.budget[0]<3?' Exército precisa de 3 bi para atuar.':'')+'<br>Custos extras de R$ '+securityCost()+' bi/mês.</p>'+
 (policy(1)?'<b>Apoio determinado por lei</b>':btn(q.joint?'Encerrar apoio':'Pedir apoio militar · 2 bi/mês','toggleJoint()'))+
 '<p>Mais prisões podem causar superlotação. A ressocialização amplia as saídas e reduz a influência das facções.</p>'+btn('Ampliar presídio · 250 vagas','expandJail()','link')+'</article>'+
 actions(btn('Ver no mapa','securityLayer()'),btn('Compras','go(21)'))+(q.history[0]?recordCard(q.history[0]):'<p>Avance um mês para medir os resultados.</p>')
}
function securityLayer(){layer=5;resetView();go(0)}
function editTags(i){
 show('Efeitos da lei',lawTypes.map((t,j)=>'<label class="choice"><input type="checkbox" '+(tagsOf(s.laws[i]).includes(j)?'checked':'')+'>'+t+['',' · 2 bi/mês',' · 1 bi/mês',' · 60 vagas por 2 bi/mês'][j]+'</label>').join('')+btn('Salvar efeitos','storeTags('+i+')','gold'))
}
function storeTags(i){
 s.laws[i].safetyTags=Array.from(modal.querySelectorAll('input')).flatMap((el,j)=>el.checked?[j]:[])
 modal.close();persist();render();toast('Efeitos salvos')
}
function toggleJoint(){
 s.safety.joint=!s.safety.joint
 log('Apoio militar à polícia',joint()?'Cooperação autorizada.':'Apoio encerrado.')
 save('Ordem atualizada')
}
function expandJail(){
 show('Ampliar presídio','<p>250 vagas adicionais por R$ 6 bi.</p>'+(canPay(6)?btn('Confirmar ampliação','buyCells()','gold'):'Saldo insuficiente'))
}
function buyCells(){
 if(!canPay(6))return
 transfer(-6);s.safety.capacity+=250;log('Sistema prisional','250 novas vagas abertas.');save('Presídio ampliado')
}
const supplies=[
 ['Viaturas policiais',3,1,'+1 de capacidade policial por lote, até o limite de 10.'],
 ['Veículos de transporte militar',6,2,'Exército +10 de prontidão.'],
 ['Navios de apoio',10,3,'Marinha +10 de prontidão.'],
 ['Aviões de transporte',9,3,'Aeronáutica +10 de prontidão.'],
 ['Ambulâncias',3,1,'Apoio dos trabalhadores +4.'],
 ['Laboratórios móveis',5,2,'Ciência +6.']
]
function shop(){
 const q=publicSafety()
 return '<h2>Compras nacionais</h2>'+btn('Produção militar · +100','agencyTab(1)','worldLink')+'<p>Pagamento na encomenda. O equipamento entra em serviço após a entrega. Tesouro · R$ '+treasury()+' bi.</p>'+supplies.map(([name,cost,time,desc],i)=>{
 const order=q.orders.find(o=>o.i===i)
 return '<article><span class="eyebrow">'+units(i)+' lotes recebidos</span><h3>'+name+'</h3><p>'+desc+'</p>'+(order?'<b>Entrega em '+date(order.due)+'</b>':btn('Comprar · R$ '+cost+' bi','offerGoods('+i+')'))+'</article>'
 }).join('')
}
function offerGoods(i){
 const [name,cost,time]=supplies[i]
 show(name,'<p>Entrega em '+date(s.m+time)+'. Custo único de R$ '+cost+' bi.</p>'+(canPay(cost)?btn('Confirmar compra','orderGoods('+i+')','gold'):'Saldo insuficiente'))
}
function orderGoods(i){
 const [name,cost,time]=supplies[i]
 if(!canPay(cost)||s.safety.orders.some(o=>o.i===i))return
 transfer(-cost);s.safety.orders.push({i,due:s.m+time})
 log('Encomenda • '+name,'Entrega em '+date(s.m+time)+'.');save('Compra confirmada')
}
function deliveries(){
 const q=publicSafety()
 for(const {i,due} of q.orders)if(due<=s.m){
  q.stock[i]=units(i)+1
  if(i>0&&i<4)s.dev.readiness[i-1]=clamp(s.dev.readiness[i-1]+10)
  if(i===4)s.a[0]=clamp(s.a[0]+4)
  if(i===5)s.science=clamp(s.science+6)
  log('Entrega • '+supplies[i][0],supplies[i][3])
 }
 q.orders=q.orders.filter(o=>o.due>s.m)
}
const fieldAgents=['Arara','Jatobá','Orion']
const tension=i=>publicSafety().tension[i]
const risk=(i,j)=>Math.max(3,Math.min(85,15+Math.floor(tension(i)*.65)-(republic().shield>=s.m?12:0)-Math.min(10,republic().spies[j]?.xp||0)))
function foreignDesk(){
 const q=publicSafety()
 return '<h2>ABIN · Exterior</h2>'+btn('Sentinela · Satélites da ABIN','agencyTab(3)','worldLink')+btn('Dossiês e agentes','desk(3)','worldLink')+intelPanel()+'<p>Espionagem fictícia. Uma missão dura dois meses. Se descoberta, a delegação pode provocar uma crise. A partir de 70% de tensão, as relações e o comércio se deterioram.</p>'+
 (!done(6)?btn('Implantar a ABIN','go(10)','gold'):s.budget[6]<3?btn('Reforçar verba da ABIN','go(6)'): '<b>'+q.agents.length+' de 3 agentes em missão</b>')+
 q.agents.map(a=>'<article>'+fieldAgents[a.agent]+' · '+neighbors[a.i][1]+'<br><small>Retorno em '+date(a.due)+'</small></article>').join('')+
 q.reports.slice(0,3).map(t=>'<article>'+t+'</article>').join('')+
 neighbors.map(([,name],i)=>'<article><h3>'+name+'</h3>'+meter('Tensão',tension(i))+'<p>Apoio bilateral '+s.countries[i][1]+'% · Risco de incidente '+risk(i)+'%</p>'+
 (done(6)&&s.budget[6]>=3&&q.agents.length<3&&!q.agents.some(a=>a.i===i)?btn('Enviar espião','agentOffer('+i+')'):'')+' '+btn('Diplomacia','partner('+i+')','link')+'</article>').join('')
}
function agentOffer(i){
 const q=publicSafety(),agent=fieldAgents.findIndex((_,n)=>!q.agents.some(a=>a.agent===n))
 show(neighbors[i][1],'<p>Agente '+fieldAgents[agent]+' · R$ 2 bi · dois meses. Risco de exposição de '+risk(i,agent)+'%. Um relatório bem-sucedido revela a posição do parceiro e reduz a tensão em 5 pontos. Incidente aumenta a tensão em 30 e reduz o apoio em 15.</p>'+(canPay(2)?btn('Autorizar envio','sendAgent('+i+','+agent+')','gold'):'Saldo insuficiente'))
}
function sendAgent(i,agent){
 const q=publicSafety()
 if(!done(6)||s.budget[6]<3||!canPay(2)||agent<0||q.agents.some(a=>a.i===i||a.agent===agent))return
 transfer(-2)
 q.agents.push({agent,i,due:s.m+2,risk:risk(i,agent)})
 save('Missão iniciada')
}
function foreignMonth(){
 const q=publicSafety()
 for(const {i,due,agent,risk} of q.agents)if(s.m>=due){
  const c=s.countries[i],name=neighbors[i][1],caught=Math.random()*100<risk
  q.tension[i]=clamp(tension(i)+(caught?30:-5))
  agentResult(agent,i,caught)
  const title=fieldAgents[agent]+' · '+name+' · '+date(s.m)
  if(caught){
   c[1]=clamp(c[1]-15)
   respond('Incidente diplomático • '+name,[0,0,-2,0,0,-2,-5,0,0])
  }
  q.reports.unshift(title+' — '+(caught?'Agente descoberto. O governo local protestou.':'Relatório reservado. '+(c[1]>=50?'Há abertura a um acordo comercial.':c[1]>=35?'Há interesse em pesquisa, mas resistência ao comércio.':'O parceiro exige reaproximação antes de negociar.')+' PIB '+signed(c[0])+'%.'))
 }
 q.reports.length=Math.min(q.reports.length,15)
 q.agents=q.agents.filter(a=>a.due>s.m)
 q.tension.forEach((n,i)=>{
  const c=s.countries[i]
  q.tension[i]=clamp(n+(c[1]<38&&!abertura70()?2:c[1]>=60&&n>6?-2:c[1]>=45&&n>14?-1:0)+(frontierClosed()?3:0))
  if(q.tension[i]>=70){
   c[1]=clamp(c[1]-2);c[0]=Math.max(-6,round(c[0]-.2))
   if(n<70||s.m%3===0)log('Crise diplomática • '+neighbors[i][1],'O comércio regional perdeu força. Considere enviar uma missão diplomática.')
  }
 })
}
function safetySprites(){
 const q=publicSafety(),r=q.history[0]
 let out=''
 const art='<rect x="-24" y="-9" width="48" height="18" rx="5" fill="#fff" stroke="#10355a" stroke-width="3"/><path d="M-12 -8H9L15 0H-15Z" fill="#34557b"/><path d="M-22 5H23" stroke="#2276be" stroke-width="4"/><rect x="-6" y="-16" width="12" height="6" rx="2" fill="#e53b37" class="siren"/><circle cx="-13" cy="10" r="5"/><circle cx="13" cy="10" r="5"/>'
 const active=joint()&&s.budget[0]>=3
 const patrolArt='<g transform="scale(1.34)"><circle cx="0" cy="-12" r="16" fill="#228cff" opacity=".24" class="glow"/>'+art+'<rect x="0" y="-16" width="6" height="6" rx="2" fill="#1679ee"/></g>'
 {
  out+=sprite('citycar','Ronda urbana · Ver boletim','go(19)',patrolArt,'612 396','M560 448 Q626 401 655 369 Q626 401 560 448',11)
  if(units(0)||policy(0))out+=sprite('reinforcement','Reforço policial · Ver boletim','go(19)',patrolArt,'536 485','M489 468 Q535 493 573 481 Q535 493 489 468',12)
  out+=sprite('citycar','Ronda no Norte · Ver boletim','go(19)',patrolArt,'330 240','M265 266 Q301 206 380 235 Q301 206 265 266',13)
 }
 if(active)out+=sprite('joint','Exército em apoio à polícia','go(19)',art.replace('#fff','#62845a').replace('#2276be','#e6cb75').replace('class="siren"',''), '566 424','M527 462 Q587 414 632 378 Q587 414 527 462',11)
 if(layer===5||q.held>q.capacity){
  out+=sprite('jail','Presídio · '+q.held+' pessoas para '+q.capacity+' vagas','go(19)','<rect x="-25" y="-22" width="50" height="43" rx="6" fill="'+(q.held>q.capacity?'#ae3834':'#233951')+'" stroke="white" stroke-width="3"/><path d="M-14 -13V12M0 -13V12M14 -13V12" stroke="white" stroke-width="5"/>','392 310')
 }
 if(r&&(layer===5||active||policy(0)||r.full)){
  const upset=r.mood<0||r.full
  const people=[-16,0,16].map((x,i)=>'<g class="residents" style="animation-delay:-'+i*.3+'s"><circle cx="'+x+'" cy="-10" r="6" fill="#724f40" stroke="white" stroke-width="2"/><path d="M'+x+' 13v-15m-8 9l8 -6l8 6" stroke="'+(upset?'#b73630':'#116459')+'" stroke-width="6" stroke-linecap="round"/></g>').join('')
  out+=sprite('crowd','Reação popular · Ver Pulso','go(8)',people,'596 295')
 }
 if(layer===5)q.tension.forEach((t,i)=>{
  if(t>=70)out+=sprite('tensions','Tensão · '+neighbors[i][1],'partner('+i+')','<circle class="ripple" r="19" fill="#c63434" opacity=".65"/><text text-anchor="middle" y="7" style="fill:white;stroke:none;font-size:23px">!</text>',capitals[i].join(' '))
 })
 return out
}
