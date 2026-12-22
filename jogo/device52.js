// O aparelho mantém o painel ativo na mesma árvore do DOM, inclusive nos formulários.
let device52=null
const schemes52=[
 ['#092f32','#6de3b2'],['#101627','#70dafa'],['#f9f1dc','#9b3827'],['#eef1f6','#275baf'],
 ['#101e17','#c9e878'],['#0c253e','#9cdafa'],['#241d37','#debcff'],['#fff6e5','#974415'],
 ['#071924','#5cf1dc'],['#100f30','#adbdff'],['#062738','#62e0f9'],['#29241c','#ffbf61'],
 ['#072e30','#ffdb94'],['#102040','#93c7ff'],['#321f36','#ffc0da'],['#113638','#96efd4']
]
function start52(j){
 if(!device52){
  const host=document.createElement('dialog')
  host.id='device52'
  host.innerHTML='<div class="handset case52"><div class="status38"><span></span><i></i><span>▴ 5G ▰</span></div><div class="bar52">'+btn('‹','back52()','back52')+'<strong></strong>'+btn('×','exit52()','close52')+'</div><div class="flash52" role="status"></div><div class="dock38"><button aria-label="Tela inicial do celular" onclick="phoneHome()"><i></i></button></div></div>'
  host.querySelector('.back52').setAttribute('aria-label','Voltar')
  host.querySelector('.close52').setAttribute('aria-label','Fechar celular')
  host.addEventListener('cancel',e=>{e.preventDefault();back52()})
  document.body.append(host)
  const aside=$('aside')
  device52={host,aside,origin:[tab,filter,aside.scrollTop],history:[]}
  host.querySelector('.flash52').before(aside)
  host.showModal()
 }
 const d=device52
 d.j=j;d.mode=0;d.state=null;d.country=null;d.last=null;d.history=[]
 d.host.querySelector('.status38 span').textContent=phoneTime()
 d.host.querySelector('.bar52 strong').textContent=apps51[j][0]
 d.host.setAttribute('aria-label',apps51[j][0])
}
function exit52(restore=true){
 const d=device52
 if(!d)return
 device52=null
 $('main').append(d.aside)
 d.host.close();d.host.remove()
 if(restore){
  ;[tab,filter]=d.origin
  render();d.aside.scrollTop=d.origin[2]
 }
}
function back52(){
 const d=device52,prev=d.history.pop()
 if(!prev)return phoneHome()
 d.last=null
 ;[tab,filter,d.mode,d.state,d.country]=prev
 render();d.aside.scrollTop=prev[5]
}
function sync52(){
 const d=device52
 if(!d)return
 if(tab===0){exit52(false);return}
 const last=d.last
 if(last&&(last[0]!==tab||last[1]!==filter)){
  last[5]=d.aside.scrollTop;d.history.push(last)
  if(d.history.length>30)d.history.shift()
  d.mode=0;d.state=null;d.country=null
 }
 d.last=[tab,filter,d.mode,d.state,d.country,0]
 const id=tab===10?([5,4,9,8,10,5,5,5][filter]??5):tab===11?6:tab===8?1:tab===33?7:tab===29?7:tab===27&&filter===1?2:d.j
 const [bg,ink]=schemes52[id]
 d.host.style.setProperty('--surface',bg);d.host.style.setProperty('--accent',ink)
 d.host.classList.toggle('light52',[2,3,7].includes(id))
 d.host.dataset.app=id
 d.host.classList.toggle("moving52",moving())
 const agency=tab===10?agencySections[filter][1]:null
 const title=agency!=null&&![1,5,6].includes(agency)?agencyName(agency):apps51[id][0]
 d.host.querySelector('.bar52 strong').textContent=title
 d.host.setAttribute('aria-label',title)
}
function choose52(key,n){
 const d=device52
 d[key]=n
 const top=d.aside.scrollTop
 render();d.aside.scrollTop=top
}
function tabs52(names){
 return '<div class="seg52">'+names.map((n,i)=>btn(n,"choose52('mode',"+i+")",device52.mode===i?'on52':'')).join('')+'</div>'
}
function stats52(pairs){
 return '<div class="stats52">'+pairs.map(([k,v,f])=>btn('<strong>'+v+'</strong><span>'+k+'</span>',f)).join('')+'</div>'
}
function menu52(id,items){
 return items.map(k=>{
  const [label,fn]=apps51[id][3][k]
  const mark=id===13?['◎','⚑','✦','◷','♜','⚙','↗'][k]:id===11?'0'+(k+1):id===12?'❖':'›'
  return btn('<span>'+label+'</span><b aria-hidden="true">'+mark+'</b>',fn,'row52')
 }).join('')
}
function geo52(type){
 const r=republic(),stations=troopStations(),d=device52
 const count=i=>(stations.get(i)||[]).reduce((n,u)=>n+u.size,0)
 const covered=type==='space'?orbit().covered:[]
 const values=r.regions.map((u,i)=>({army:count(i),work:100-u.jobs,crime:u.crime,space:covered.includes(i)?100:0,build:u.growth,approval:u.pop,health:u.health,edu:u.edu})[type])
 const val=i=>values[i]
 const top=provinces.map((_,i)=>i).sort((a,b)=>val(b)-val(a))
 const i=d.state??(type==='army'?9:top[0])
 const label={army:'militares na base',work:'% de desemprego',crime:'% de criminalidade',space:'% de cobertura',build:'obras entregues',approval:'% de aprovação',health:'% de saúde',edu:'% de educação'}[type]
 const f=type==='army'?'garrisonInfo('+i+')':'regional('+i+')'
 const value=type==='space'?(val(i)?'Conectado':'Sem cobertura'):men(val(i))+(label.startsWith('%')?'':' ')+label
 const legend=type==='army'?'Ponto = base · Cor forte = efetivo presente':type==='space'?'Cor forte = estado conectado':'Quanto mais forte a cor, maior o indicador'
 const cmd="choose52('state',"
 return '<section class="geo52"><svg viewBox="50 53 715 720" aria-label="Escolha um estado">'+provinces.map((uf,j)=>{
  const a=val(j),factor=type==='army'?Number(a>0):type==='build'?Math.min(1,a/5):a/100
  return '<path d="'+states[uf]+'" opacity="'+(.16+.74*factor)+'" onclick="'+cmd+j+')"><title>'+uf+'</title></path>'
 }).join('')+(type==='army'?[...new Set([9,...r.bases])].map(j=>'<circle cx="'+seats[j][0]+'" cy="'+seats[j][1]+'" r="11" onclick="'+cmd+j+')"/>').join(''):'')+'<g pointer-events="none" transform="translate('+seats[i].join(' ')+')"><circle r="24" class="pin52"/><text y="9" text-anchor="middle">'+provinces[i]+'</text></g></svg><div><small>LOCAL</small><select aria-label="Estado do painel" onchange="'+cmd+'+this.value)">'+provinces.map((uf,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+uf+'</option>').join('')+'</select><strong>'+value+'</strong>'+btn(type==='army'?'Guarnição':'Ver estado',f,'small52')+'</div><footer>'+legend+'</footer></section>'
}
function army52(){
 const d=defense(),g=state49(),ready=s.dev.readiness,mode=device52.mode
 const rows=[[0,3,4,5,7],[1,2,6,11,14],[8,9,10,12,13]]
 const headline=d.war?'Conflito · '+cn(d.war.i):['Vigilância','Atenção','Mobilização'][g.alert]
 return '<div class="radar52"><div><small>COMANDO CONJUNTO</small><h2>'+headline+'</h2>'+btn('Alterar alerta ›','alertLevel49()','quiet52')+'</div><div class="scope52"><i></i></div></div>'+
 stats52([['Militares',men(d.units.reduce((v,u)=>v+u.size,0)),'barracks()'],['Patrulhas',g.patrols.length,'hub49(1)'],['Estoque',men(republic().equipment.reduce((a,b)=>a+b,0)),'go(24)']])+
 tabs52(['Operações','Comando','Arsenal'])+
 (mode===0?geo52('army')+g.patrols.map(p=>btn(escapeText(sea49[p.zone][0])+' · '+p.qty+' × '+arsenal[p.kind]+' ↗','focus49('+p.id+')','wide')).join(''):
 mode===1?'<article><small>PRONTIDÃO</small>'+branches.map((n,i)=>meter(n,ready[i])).join('')+'</article>':
 '<div class="stock52">'+arsenal.map((n,i)=>btn('<svg viewBox="-40 -36 80 72">'+unitArt(i)+'</svg>'+n+' <b>'+republic().equipment[i]+'</b>','go(24)')).join('')+'</div>')+
 menu52(4,rows[mode])
}
function settings52(){
 const item=(n,value='')=>{
  const [name,fn]=apps51[3][3][n]
  return btn('<span>'+name+'</span><b>'+value+' ›</b>',fn,'row52'+(n===1?' update42':''))
 }
 return btn('<i>✦</i><div><strong>Inteligência artificial</strong><small>'+escapeText(IA.rotulo())+'</small></div>›','telaIA()','profile52')+
 '<small>SEGURANÇA</small><section>'+(Conta.disponivel?item(13,Conta.usuario?escapeText(Conta.perfil?.nome||'@'+Conta.usuario):'Entrar'):'')+item(0)+item(2)+'</section><small>PREFERÊNCIAS</small><section>'+item(11,modo62().nome)+item(12)+item(3,unlimited()?'∞ Ativo':'Desativados')+item(4,qualities40[quality40()])+item(5,monthSeconds()?monthSeconds()+' s':'Manual')+item(6,modes43[light43().mode])+item(7,rates44[pace44()][0])+'</section><small>PARTIDAS</small><section>'+item(8)+item(9)+'</section>'+(IA.noClaude?'':'<small>APLICATIVO</small><section>'+item(10,'Versão '+VERSAO)+'</section>')
}
function agency52(i){
 const o=orbit(),q=s.safety
 const status=done(i)?'Em operação':founded(i)?'Em implantação':'Aguardando criação'
 if(i===5)return '<section class="orbit52"><small>REDE CRUZEIRO · '+status+'</small><h2>'+o.covered.length*4+' satélites</h2><p>'+o.covered.length+' de 27 estados conectados</p><div class="planet52"><i>✦</i></div></section>'+tabs52(['Cobertura','Missões','Agência'])+[
  ()=>geo52('space')+networkPanel(),()=>agencyLinks51(5)+btn('Exploração espacial','hub37(3)','wide'),()=>agencyCard51(5)
 ][device52.mode]()
 if(i===6){
  const list=neighbors.map((_,n)=>n).sort((a,b)=>tension(b)-tension(a)),n=device52.country??list[0]
  return '<div class="intel52"><small>RESTRITO　/　'+status+'</small><h2>Monitoramento</h2><p>'+q.agents.length+' agentes em campo · '+q.reports.length+' relatórios</p></div>'+tabs52(['Exterior','Sentinela','Agência'])+[
   ()=>'<article><small>TENSÃO BILATERAL</small><select aria-label="País monitorado" onchange="choose52(\'country\',+this.value)">'+list.map(j=>'<option value="'+j+'" '+(j===n?'selected':'')+'>'+cn(j)+'</option>').join('')+'</select>'+meter(cn(n),tension(n))+'<p>'+escapeText(bilateral49(n).split('. ')[0])+'.</p>'+btn('Consultar dossiê','counterpart='+n+';hub49(3)','wide')+'</article>'+agencyLinks51(6),()=>observerPanel(),()=>agencyCard51(6)
  ][device52.mode]()
 }
 if(i===1)return '<small>SEGURANÇA PÚBLICA · '+status+'</small>'+stats52([['Segurança',s.security+'%','go(19)'],['Presos',men(q.held),'go(19)'],['Vagas',men(q.capacity),'go(19)']])+geo52('crime')+agencyLinks51(1)+agencyCard51(1)
 return '<small>'+agencies[i][1]+'</small>'+meter('Implantação',Math.min(100,Math.round(100*s.progress[i]/projects[i][2])))+
  (i===2||i===4?geo52(i===2?'edu':'health'):'')+agencyLinks51(i)+agencyCard51(i)
}
function globe52(){
 const w=world(),list=neighbors.map((_,i)=>i).sort((a,b)=>s.countries[b][1]-s.countries[a][1]),j=device52.country??list[0]
 return '<section class="globe52"><small>'+date(s.m)+' · RELAÇÕES</small><h2>'+s.a[5]+'% de apoio externo</h2><p>'+list.filter(allied).length+' aliados · '+w.wars.filter(x=>x.stage===2).length+' conflitos ativos</p></section><article><select aria-label="Parceiro" onchange="choose52(\'country\',+this.value)">'+list.map(i=>'<option value="'+i+'" '+(j===i?'selected':'')+'>'+cn(i)+'</option>').join('')+'</select>'+meter('Apoio',s.countries[j][1])+meter('Tensão',tension(j))+actions(btn('Negociar','partner('+j+')'),btn('Mensagem','chat37('+j+')'))+'</article>'+ '<div class="treaties53">'+menu52(13,[0,1,2,3,4,5,6])+'</div>'
}
function section52(){
 const m=device52?.mode||0
 if(filter===3)return settings52()
 if(filter===4)return army52()
 if(filter===13)return globe52()
 if(filter===11){
  const list=s.dev.build,live=list.filter(b=>b.left)
  return '<div class="blueprint52"><small>CARTEIRA NACIONAL</small><h2>'+live.length+' obras em andamento</h2><p>'+list.length+' projetos contratados</p></div>'+tabs52(['Estados','Cronograma'])+(m?live.map(b=>'<article>'+plans[b.id][0]+meter('Faltam '+b.left+' meses',clamp(100-100*b.left/plans[b.id][2]))+'</article>').join('')||'<p>Nenhuma obra nacional em andamento.</p>':geo52('build'))+menu52(11,[0,1,2,3,4,5,6])
 }
 if(filter===12)return '<section class="seal52"><small>★　'+escapeText(country37())+'　★</small><h2>'+escapeText(s.name)+'</h2>'+date(s.m)+'</section>'+stats52([['Aprovação',approval()+'%','go(5)'],['Congresso',s.a[4]+'%','panel46()'],['Instituições',s.a[6]+'%','trust44()']])+tabs52(['Gabinete','Gestão','Comunicação'])+menu52(12,[[0,1,2,3,7],[4,5,6,11],[8,9,10]][m])
 if(filter===14)return '<div class="maya52"><i>✦</i><h2>Bom trabalho, presidente.</h2><p>'+date(s.m)+' · Pautas prioritárias</p></div>'+btn('Conversar com Maya','chat37(-5)','gold wide')+risks49().slice(0,4).map((r,i)=>btn('<small>0'+(i+1)+'</small><h3>'+escapeText(r.title)+'</h3><p>'+escapeText(r.action)+'</p>Ver orientação ›','advise52('+i+')','card')).join('')
 if(filter===15)return '<small>ATLAS DA REPÚBLICA</small><h2>Brasil por estado</h2>'+tabs52(['Apoio','Emprego','Segurança'])+geo52(['approval','work','crime'][m])+btn('Abrir mapa em tela cheia','go(0)','gold wide')+'<h3>Regiões</h3><div class="grid52">'+areas.map((a,i)=>btn(a,'go(0);flyTo('+i+')')).join('')+'</div>'
}
function advise52(i){
 const r=risks49()[i]
 if(!r)return
 state49().memory[-5]={topic:'crisis',risk:r.key,open:r.open,label:r.label}
 note37(-5,r.title+' '+r.why+' '+r.action);chat37(-5)
}
