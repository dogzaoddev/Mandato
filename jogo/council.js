// Cenários fictícios. Empresas e países não participam de negociações reais.
const firms44=[
 ['Embraer','aeronaves',2200,3],['Petrobras','refino',3500,4],['Vale','logística',2600,3],['Volkswagen','automóveis',3000,4],['Samsung','eletrônicos',2400,3],['Ambev','bebidas',1800,2],
 ['Ford','veículos elétricos',4200,5],['Toyota','motores híbridos',3100,4],['BYD','baterias',3800,4],['Microsoft','centro de dados',1400,3],['Nestlé','alimentos',1900,2],['Siemens','equipamentos médicos',2100,3],['Mercado Livre','distribuição',3000,2],['WEG','turbinas',2500,4]]
const firmID44=i=>-10-i
const firmIndex44=id=>-10-id
const maya44=-5
function council44(){
 if(s.council)return s.council
 const pool=[0,1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26]
 return s.council={last:-1,changes:[],pitches:{},baseline:s.a[6],sites:firms44.map((_,i)=>{
  const r=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
  return {r,x:seats[r][0]-13,y:seats[r][1]-18,existing:i<6,stage:'open',jobs:0}
 })}
}
function institution44(reason,delta){
 if(!delta||!s.council)return
 const log=council44().changes
 log.unshift({when:date(s.m),reason,delta})
 if(log.length>12)log.pop()
}
const repairs44=[['Publicar contratos e despesas',4,0],['Ouvir entidades em audiência pública',6,1],['Financiar auditoria independente',9,3]]
function advice44(){
 const c=council44(),last=c.changes.find(x=>x.delta<0)
 const cause=last?'Última perda registrada — '+last.reason+' ('+last.delta+' pontos). ':''
 const drain=s.reg?'O regime atual reduz o índice em '+s.reg+' ponto(s) por mês. Voltar à democracia rende até '+(s.reg*12)+' pontos. ':'A democracia não aplica perda mensal. '
 return 'Instituições democráticas em '+s.a[6]+'%. '+cause+drain+(c.last===s.m?'Já houve uma ação neste mês.':'Minha sugestão é '+(canPay(3)?'financiar uma auditoria independente (+9).':'publicar contratos e despesas (+4).'))
}
function trust44(){
 const c=council44()
 show('Instituições democráticas',meter('Apoio institucional',s.a[6])+'<p>'+escapeText(advice44())+'</p><small>Desafiar o STF custa 20 pontos. Leis também podem alterar o índice. Confira a estimativa na minuta.</small><h3>Ações de confiança</h3>'+(c.last===s.m?'Nova ação em '+date(s.m+1):repairs44.map(([t,n,cost],j)=>btn(t+' · +'+n+' · '+(cost?cost+' bi':'grátis'),'repair44('+j+')','card')).join(''))+btn('Rever regime','government()','link')+btn('Conversar com Maya','chat37(-5)','link')+'<h3>Histórico</h3><p>Desde a atualização · início em '+c.baseline+'%</p>'+c.changes.map(e=>'<p>'+e.when+' · '+escapeText(e.reason)+' · '+signed(e.delta)+'</p>').join(''))
}
function repair44(i){
 const c=council44(),[reason,gain,cost]=repairs44[i]
 if(c.last===s.m||s.a[6]>=100)return toast('Sem ação disponível neste mês.')
 if(cost&&!paySimple(cost))return
 c.last=s.m
 const old=s.a[6]
 s.a[6]=clamp(old+gain)
 institution44(reason,s.a[6]-old)
 headline('Transparência · '+reason,'Apoio institucional passou de '+old+'% para '+s.a[6]+'%.')
 persist();render();trust44()
}
const site44=i=>council44().sites[i]
const jobCount44=()=>council44().sites.reduce((n,c)=>n+c.jobs,0)
function terms44(i,k){
 const [name,type,jobs,months]=firms44[i],site=site44(i)
 const eligible=s.a[1]>=55||site.existing
 return {cost:[0,1,3][k],jobs:Math.round(jobs*[.6,.85,1][k]),months:months+(2-k),label:['Sem isenção','Isenção parcial','Isenção total'][k],ok:k!==0||eligible}
}
function briefFirm44(i){
 const f=site44(i),[name,type,jobs]=firms44[i]
 if(f.stage==='built')return 'Unidade em operação em '+provinces[f.r]+'. Criamos '+men(f.jobs)+' empregos.'
 if(f.stage==='building')return 'Estamos em obras em '+provinces[f.r]+'. Previsão de '+men(f.deal.jobs)+' vagas em '+date(f.end)+'.'
 if(f.stage==='paused')return 'Retomamos em '+date(f.until)+'.'
 return 'Presidente, queremos '+(f.existing?'ampliar nossa operação':'instalar uma unidade')+' de '+type+' em '+provinces[f.r]+'. São até '+men(jobs)+' vagas. Podemos discutir incentivos?'
}
function business44(){
 return '<h2>Empresas no Brasil</h2><p>Simulação fictícia · '+men(jobCount44())+' vagas criadas pelos contratos. Os locais e valores são do jogo.</p>'+btn('WhatsApp · Empresas','phoneGroup=4;phoneQuery=\'\';phoneList()','gold wide')+firms44.map(([name,type],i)=>{
 const f=site44(i)
 return '<article><small>'+provinces[f.r]+' · '+(f.existing?'Expansão':'Nova unidade')+'</small><h3>'+name+'</h3><p>'+briefFirm44(i)+'</p>'+actions(btn('Conversar','chat37('+firmID44(i)+')'),f.existing||f.deal?btn('Localizar','locateFirm44('+i+')','link'):'')+'</article>'
 }).join('')
}
function negotiate44(i){
 const f=site44(i)
 if(f.stage!=='open')return chat37(firmID44(i))
 show(firms44[i][0]+' · '+provinces[f.r],'<p>'+briefFirm44(i)+'</p><small>Proposta fictícia. O custo é uma renúncia de receita única, em bilhões. As vagas e o índice de emprego aumentam na inauguração.</small>'+[0,1,2].map(k=>{
 const t=terms44(i,k)
 return btn('<b>'+t.label+'</b> · '+t.cost+' bi<br>'+men(t.jobs)+' vagas · '+t.months+' meses<br><small>'+(t.ok?'Confirmar acordo':'Enviar contraproposta')+'</small>','settle44('+i+','+k+')','card')
 }).join('')+btn('Recusar por 3 meses','settle44('+i+',3)','danger')+btn('Voltar à conversa','chat37('+firmID44(i)+')','link'))
}
function settle44(i,k){
 const f=site44(i),id=firmID44(i)
 if(f.stage!=='open')return
 if(k===3){f.stage='paused';f.until=s.m+3;note37(id,'Vamos adiar as negociações.',true);note37(id,briefFirm44(i))}
 else{
  const t=terms44(i,k)
  if(t.ok&&t.cost&&!paySimple(t.cost))return
  note37(id,'Ofereço o seguinte acordo — '+t.label+'.',true)
  if(!t.ok){f.counter=true;note37(id,'Com o apoio empresarial abaixo de 55%, pedimos pelo menos isenção parcial. Podemos garantir '+men(terms44(i,1).jobs)+' vagas nessa opção.')}
  else{
   Object.assign(f,{stage:'building',deal:t,end:s.m+t.months})
   note37(id,'Fechado. '+briefFirm44(i))
   headline(firms44[i][0]+' · acordo em '+provinces[f.r],t.label+' · '+men(t.jobs)+' vagas previstas para '+date(f.end)+'.','Como a população vai acompanhar as contratações?')
  }
 }
 persist();render();chat37(id)
}
function locateFirm44(i){
 const f=site44(i)
 modal.close();resetView();layer=3;zoom=2.6;x=(420-f.x)*zoom;y=(420-f.y)*zoom;go(0)
}
function mayaReply44(t){
 const c=council44(),r=republic()
 if(/nuclear|bomba|atomica/.test(t))return 'Brasil · '+stages46[strategy46().br.phase]+'. Sanções de '+(strategy46().sanctions||0)+' bi por mês. Veja Poder e crises → Nuclear.'
 if(/risco|crise|relatorio|comand|militar|reuniao/.test(t))return advice46()
 if(/institu|democra|stf|confianca|regime|ditadura/.test(t))return advice44()
 if(/obra|constru|projeto/.test(t)){
  const list=Object.entries(expansion().works).filter(([,w])=>!w.done)
  return list.length?'Próximas entregas — '+list.sort((a,b)=>a[1].end-b[1].end).slice(0,3).map(([i,w])=>builds37[i][0]+' em '+date(w.end)).join(', ')+'.':'Sem megaprojetos em andamento. Sugiro avaliar o trem-bala e a internet nacional em Megaprojetos.'
 }
 if(/empresa|emprego|vaga|isenc|industr/.test(t)){
  const i=c.sites.findIndex(f=>!f.existing&&f.stage==='open')
  return 'Os contratos já geraram '+men(jobCount44())+' vagas. '+(i>=0?'A '+firms44[i][0]+' estuda investir em '+provinces[c.sites[i].r]+'. Pergunte sobre isenção no WhatsApp.':'Consulte o painel de empresas para acompanhar as entregas.')
 }
 if(/seguran|policia|preso|facc/.test(t))return 'Segurança em '+s.security+'%. Há '+s.safety.held+' presos para '+s.safety.capacity+' vagas. '+(s.safety.held>s.safety.capacity?'Sugiro ampliar a capacidade ou investir em ressocialização.':'O índice das facções está em '+s.safety.gangs+'.')
 if(/apoio|popular|pesquisa/.test(t)){
  const u=r.regions.reduce((a,b)=>a.pop<b.pop?a:b)
  return 'Aprovação nacional de '+approval()+'%. Em '+u.uf+' há '+u.pop+'% de apoio. '+(u.protest?'Há protestos. Sugiro uma audiência.':'Confira os serviços e as obras no mapa dos estados.')
 }
 if(/pais|aliad|diploma|internacional|guerra/.test(t))return 'Apoio externo em '+s.a[5]+'%. Temos '+neighbors.filter((_,i)=>allied(i)).length+' aliados e '+world().wars.filter(w=>w.stage===2).length+' guerras ativas no mundo. Use a camada Apoio externo para localizar parceiros.'
 if(/lei|ideia|sugest/.test(t))return s.ideas?.find(a=>a.state==='new')?.body||'Consulte o assessor no Gabinete para analisar as pautas da população.'
 return s.a[6]<50?advice44():'Posso conferir apoio, instituições, segurança, empresas, obras, alianças e sugestões de leis. '+(s.inbox.length?'Há '+s.inbox.length+' pedidos no Gabinete.':'A agenda está em dia.')
}
function pitch44(i,k){
 const c=council44(),e=expansion()
 if(blocked(i)||e.last[i]===s.m)return chat37(i)
 const score=s.countries[i][1]+bond37(i)*3+stance46(i)
 const cost=[2,4,6][k],need=[70,50,35][k],ok=score>=need
 if(ok&&!paySimple(cost))return
 note37(i,'Proponho cooperação comercial com investimento de R$ '+cost+' bi.',true)
 if(!ok)note37(i,score<35?'Precisamos melhorar a relação antes do acordo. Que tal uma visita?':'Nossa contraproposta é R$ '+(score>=50?4:6)+' bi. Podemos rever os termos?')
 else{
  e.last[i]=s.m;c.pitches[i]=s.m+6
  s.gdp=round(Math.min(12,s.gdp+.3));s.countries[i][1]=clamp(s.countries[i][1]+6)
  remember37(i,2,'Acordo de investimento')
  note37(i,'Acordo fechado. Retomaremos a negociação em seis meses.')
  headline('Investimento · '+cn(i),'Acordo comercial de R$ '+cost+' bi. PIB +0,3 p.p. e apoio bilateral +6.')
 }
 persist();render();chat37(i)
}
function offerTrade44(i){
 if(blocked(i)||council44().pitches[i]>s.m)return
 show('Negociar · '+cn(i),'<p>Proponha uma parceria. Se o país aceitar, o PIB ganha 0,3 ponto e o apoio bilateral sobe 6 pontos. Só há cobrança quando o acordo é aceito.</p>'+[2,4,6].map((v,k)=>btn('Propor R$ '+v+' bi','pitch44('+i+','+k+')','card')).join('')+btn('Voltar','chat37('+i+')','link'))
}
function councilMonth44(){
 const c=council44()
 for(const [i,f] of c.sites.entries()){
  if(f.stage==='paused'&&s.m>=f.until)f.stage='open'
  if(f.stage!=='building'||f.end>s.m)continue
  f.stage='built';f.jobs=f.deal.jobs
  const r=republic().regions[f.r]
  r.jobs=clamp(r.jobs+Math.ceil(f.jobs/400));r.pop=clamp(r.pop+5);r.growth++
  s.a[0]=clamp(s.a[0]+2)
  incoming38(firmID44(i),briefFirm44(i))
  headline(firms44[i][0]+' · inauguração em '+r.uf,men(f.jobs)+' empregos criados.')
 }
 if(s.m%3===1){
  const i=[6,7,8,9,10,11,12,13,0,1,2,3,4,5].find(i=>!muted49(firmID44(i))&&c.sites[i].stage==='open'&&!c.sites[i].asked)
  if(i!=null){present44(i,true);return}
 }
 if(s.m%3===2){
  const i=pick(neighbors.map((_,i)=>i).filter(i=>!blocked(i)&&!(c.pitches[i]>s.m)))
  if(i!=null){incoming38(i,'Presidente, podemos negociar um investimento? O apoio ao Brasil está em '+s.countries[i][1]+'%. Que valor pretende propor?');return}
 }
 incoming38(maya44,s.a[6]<45?advice44():mayaReply44(pick(['emprego','segurança','obra','apoio','lei'])))
}
function companyButtons44(i){
 const f=site44(i)
 return (f.stage==='open'?btn('Negociar incentivos','negotiate44('+i+')'):'')+(f.deal||f.existing?btn('Ver no mapa','locateFirm44('+i+')'):'')+btn('Empresas e empregos','modal.close();go(29)')
}
function firmReply44(i,t){
 const f=site44(i),d=f.deal
 if(f.stage==='paused')return briefFirm44(i)
 if(!d&&/contraproposta|menos|reduzir|parcial|menor/.test(t)){
  f.counter=true
  const a=terms44(i,1)
  return 'Podemos reduzir o incentivo para R$ 1 bi. Nesse caso, garantimos '+men(a.jobs)+' vagas em '+a.months+' meses. Funciona para o governo?'
 }
 if(!d&&/sem (isenc|incentivo)|zero/.test(t)){
  const a=terms44(i,0)
  return a.ok?'Sem incentivo, podemos manter '+men(a.jobs)+' vagas em '+a.months+' meses. Podemos formalizar?':'Precisamos de pelo menos R$ 1 bi para viabilizar o projeto. Podemos fechar com isenção parcial?'
 }
 if(/quem|nome|represent/.test(t))return 'Sou '+directors44[i]+', da equipe de investimentos da '+firms44[i][0]+'.'
 if(/isen|imposto|custo|invest|contraproposta/.test(t))return d?d.label+' com custo único de R$ '+d.cost+' bi.':'Com isenção parcial pedimos 1 bi e oferecemos '+men(terms44(i,1).jobs)+' vagas. A total custa 3 bi e cria '+men(terms44(i,2).jobs)+' vagas. Também avaliamos propostas sem incentivo.'
 if(/vagas|emprego|prazo|quando|salario/.test(t))return d?briefFirm44(i):'Com incentivo total, até '+men(firms44[i][2])+' empregos em '+firms44[i][3]+' meses. Com incentivo menor o prazo aumenta.'
 if(/onde|cidade|estado|local/.test(t))return 'O projeto fica em '+provinces[f.r]+'. O endereço no mapa permanece o mesmo até a entrega.'
 return briefFirm44(i)
}

// Os contatos representam personagens fictícios. Apenas a tela de negociação pode fechar um contrato.
const directors44=['Lia Prado','Renato Dias','Ana Vilar','Igor Cruz','Clara Min','Nelson Alves','Marina Lopes','Helena Sato','Paulo Lin','Raquel Maia','Caio Neves','Luís Costa','Eva Ramos','Carlos Luz']
function present44(i,notify=false){
 const id=firmID44(i),f=site44(i),[name,type,jobs,months]=firms44[i],uf=provinces[f.r]
 const intro='Presidente '+s.name+', tudo bem? Aqui é '+directors44[i]+', da equipe de investimentos da '+name+'.'
 const project=f.existing?'Queremos ampliar nossa operação de '+type+' em '+uf+'.':'Estamos avaliando '+uf+' para uma nova unidade de '+type+'.'
 const ask='Com isenção total, conseguimos abrir '+men(jobs)+' vagas em '+months+' meses. O governo teria interesse? Podemos discutir outro incentivo.'
 const nova=!expansion().threads[id]?.length
 // Quando a empresa chama, chega uma mensagem só.
 if(notify)incoming38(id,(nova?intro+' ':'')+project+' '+ask)
 else{if(nova)note37(id,intro);note37(id,project);note37(id,ask)}
 f.asked=true
}
function proposal44(i){
 const f=site44(i)
 if(f.stage!=='open')return ''
 const t=terms44(i,f.counter?1:2)
 return '<div class="offer44"><b>'+(f.counter?'Contraproposta':'Proposta inicial')+' · '+provinces[f.r]+'</b><strong>'+men(t.jobs)+' vagas em '+t.months+' meses</strong>'+t.label+' · R$ '+t.cost+' bi'+btn('Comparar condições ›','negotiate44('+i+')')+'</div>'
}
function alert44(id,preview){
 if(muted49(id)||Date.now()-(negado67.get(id)||0)<500)return
 Som.tocar('msg');$('#alert44')?.remove()
 const box=document.createElement('div')
 box.id='alert44'
 box.setAttribute('role','status')
 box.innerHTML=btn('<small>WhatsApp presidencial · agora</small><strong>'+escapeText(who37(id))+'</strong>'+escapeText(preview),'chat37('+id+')')+'<button aria-label="Dispensar aviso">×</button>'
 box.lastElementChild.onclick=()=>box.remove()
 ;(modal.open?modal:device52?.host||document.body).append(box)
 setTimeout(()=>box.remove(),14000)
 const cell=$('.cell40')
 if(cell){
  if(!cell.querySelector('em'))cell.append(document.createElement('em'))
  cell.querySelector('em').textContent=expansion().unread
 }
}
function outreach44(){
 const c=council44()
 c.seconds??=20+Math.floor(Math.random()*20)
 if(--c.seconds>0)return
 c.seconds=140+Math.floor(Math.random()*101)
 const e=phoneState()
 const pool=firms44.map((_,i)=>i).filter(i=>!muted49(firmID44(i))&&!site44(i).asked&&site44(i).stage==='open')
 const waiting=Object.keys(e.badges).filter(id=>business48(+id)&&e.badges[id]).length
 if(waiting>=3||!podeChamar())return
 if(pool.length&&(!c.lastCall||Math.random()<.65)){
  const i=pick(pool)
  present44(i,true)
  alert44(firmID44(i),directors44[i]+' quer negociar '+men(firms44[i][2])+' vagas em '+provinces[site44(i).r]+'.')
  c.lastCall=true
 }else{
  if(e.badges[maya44]||IA.viva())return
  const text=s.a[6]<45?advice44():mayaReply44(pick(['obra','apoio','emprego','lei','segurança']))
  if(e.threads[maya44]?.at(-1)?.t===text)return
  incoming38(maya44,text)
  alert44(maya44,text.slice(0,95)+(text.length>95?'…':''))
  c.lastCall=false
 }
 persist()
}
