// Um único catálogo alimenta a tela do celular, o atalho do mapa e a busca.
const apps51=[
 ['WhatsApp','#1bb168',null,()=>phoneList()],
 ['Pulso','#2170aa','M2 12H7L10 4L14 20L17 12H22',()=>go(8)],
 ['Jornal','#b16940','M4 5H18V20H4ZM18 9H21V18Q21 20 18 20M7 9H15M7 13H10M7 16H10M13 13H15V16H13Z',()=>hub37(0)],
 ['Configurações','#52677d','M4 6H9M13 6H20M4 12H13M17 12H20M4 18H7M11 18H20M9 4H13V8H9ZM13 10H17V14H13ZM7 16H11V20H7Z',[
  ['Conta e sincronização','cloud40()'],['Atualizar aplicativo','updateApp42()'],['Instalar aplicativo','installApp()'],['MODs','modSettings()'],['Gráficos e animações','graphics40()'],['Tempo do jogo','clockSettings()'],['Dia e noite','clockMap43()'],['Ritmo do Pulso','preferences44()'],['Minhas partidas','home()'],['Nova partida','newGame()']
 ]],
 ['Exército','#547345',agencies[0][2],[
  ['Sala de guerra · Patrulhas','hub49(1)'],['Patentes e oficiais','panel46(1)'],['Alto comando e operações','desk(2)'],['Divisões e equipamentos','barracks()'],['Bases e alianças','foreignList()'],['Mapa de tropas','troopMap()'],['Fronteiras, Marinha e Aeronáutica','go(16)'],['Agenda militar','go(26)'],['Produção militar · lotes','go(24)'],['Compras nacionais','go(21)'],['Projetos secretos','programs()'],['Identidade militar','hub37(4)'],['Defesa estratégica · ADE','agencyTab(1)'],['Programa nuclear mundial','panel46(2)'],['Relatórios militares','militaryReports()']
 ]],
 ['Agências','#22678d',icons[2],()=>go(10),'Agências federais'],
 ['Equipe','#8652a6','M9 3H15V9H9ZM12 9V13M5 16V13H19V16M2 16H8V21H2ZM16 16H22V21H16Z',()=>go(11),'Equipe e diretores'],
 ['Empregos','#b37127','M3 7H21V20H3ZM8 7V4H16V7M3 11L12 14L21 11M12 12V16',()=>go(33),'Agência de empregos'],
 ['ABIN','#305477',agencies[6][2],()=>agencyTab(3)],
 ['AEB','#4658aa',agencies[5][2],()=>agencyTab(2)],
 ['Segurança','#247b8a',agencies[1][2],()=>agencyTab(4)],
 ['Obras','#ab6634','M3 21H21M5 21V4H14V21M14 9H19V21M8 8H11M8 12H11M8 16H11',[
  ['Obras públicas','go(12)'],['Megaprojetos','hub37(2)'],['Cidades e infraestrutura','hub49(6)'],['Estados e governadores','desk(1)'],['Indústria nacional','go(13)'],['Energia civil · ANEC','go(14)'],['Clima e alertas','hub37(6)']
 ]],
 ['Governo','#297568',icons[2],[
  ['Escritório presidencial','hub49()'],['Governo e apoio','go(5)'],['Instituições · Como melhorar','trust44()'],['Poder e crises · Conselho','panel46()'],['Orçamento e projetos','go(6)'],['Controladoria','go(17)'],['Constituição','hub37(5)'],['Central da República','desk()'],['Diário oficial','go(7)'],['Pronunciamento','speech()'],['Pesquisas e transmissões','hub49(5)'],['Memória política','hub37(8)']
 ]],
 ['Mundo','#2468a8','M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2M2 12H22M12 2C5 8 5 16 12 22C19 16 19 8 12 2',[
  ['Mundo Vivo','go(22)'],['Organização Mundial','hub49(2)'],['Diplomacia e pactos','panel46(3)'],['Encontros presidenciais','go(18)'],['Potências mundiais','hub37(7)'],['Corrida tecnológica','hub49(4)'],['Mapa mundial','go(0);flyTo(9)']
 ]],
 ['Maya','#974877','M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z',()=>chat37(-5)],
 ['Mapa','#237f68',icons[0],()=>go(0)]
]
const appIcon51=([name,color,path])=>'<div class="tile51" style="--tile:'+color+'">'+(path?'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>':waLogo)+'</div>'
function launcher51(){
 const e=phoneState(),i=phoneContacts().filter(j=>e.badges[j]).sort((a,b)=>(e.threads[b]?.at(-1)?.seq||0)-(e.threads[a]?.at(-1)?.seq||0))[0]
 const notice=i==null?'':btn('<span>WhatsApp · '+e.unread+' nova'+(e.unread>1?'s':'')+'</span><strong>'+escapeText(who37(i))+'</strong><div>'+escapeText(e.threads[i]?.at(-1)?.t||brief37(i))+'</div>','chat37('+i+')','notice38')
 return '<section class="launcher51"><div class="phoneTitle51"><small>'+date(s.m)+' · Presidência</small><h2>Celular</h2></div><input type="search" placeholder="Buscar apps e funções" aria-label="Buscar apps e funções" oninput="find51(this)"><div class="results51"></div><div class="apps38">'+apps51.map((a,j)=>{
  const n=j===0?e.unread:j===1?s.unread:0
  return btn(appIcon51(a)+(n?'<em>'+n+'</em>':'')+'<span>'+a[0]+'</span>','launch51('+j+')','app51')
 }).join('')+'</div>'+notice+'</section>'
}
const extras51=[...departments.map((n,i)=>[agencyName(i)+' · '+n,i===7?'go(14)':'agencyTab('+agencySections.findIndex(a=>a[1]===i)+')']),['Bastidores','backstage48()'],['Empresas e empregos','go(29)'],['Espiões e tensões','go(20)'],['Segurança e prisões','go(19)'],['Satélites · AEB e ABIN','go(25)'],['Organograma · ministros e diretores','go(11)'],['Assessor de leis','go(9)'],['Rede Cruzeiro','agencyTab(2)'],['Sentinela','agencyTab(3)'],['Formação profissional','go(33)'],['Central de inteligência','hub49(3)'],['Mudar governo','go(5)']]
function find51(input){
 const box=input.closest('.launcher51'),q=normalize(input.value.trim())
 box.classList.toggle('searching51',!!q)
 const items=apps51.flatMap(([n,,,items,title],j)=>[[title||n,'launch51('+j+')'],...(Array.isArray(items)?items:[])]).concat(extras51)
 box.querySelector('.results51').innerHTML=q?items.filter(([name],j)=>normalize(name).includes(q)&&items.findIndex(a=>a[0]===name)===j).map(([name,fn])=>btn(name,'modal.close();'+fn,'result51')).join('')||'<p>Nenhuma função encontrada.</p>':''
}
function launch51(j){
 modal.close()
 phoneGroup=0;phoneQuery=''
 const action=apps51[j][3]
 if(Array.isArray(action)){tab=32;filter=j;render();$('aside').scrollTop=0;return}
 action()
}
function section51(){
 const app=apps51[filter]
 const info=filter===3?'Mandato v51 · '+(account40()?escapeText(account40()):'Partida local'):filter===4?men(defense().units.reduce((a,u)=>a+u.size,0))+' militares em divisões · '+state49().patrols.length+' patrulhas':filter===12?'Presidente '+escapeText(s.name):filter===13?escapeText(country37())+' · '+tier37():date(s.m)
 return '<div class="head51">'+appIcon51(app)+'<div><small>'+info+'</small><h2>'+(app[4]||app[0])+'</h2></div></div>'+app[3].map(([name,fn],k)=>{
  if(filter===3&&k===1)return updateButton42()
  if(filter===3&&k===0)return '<article><small>Conta e sincronização</small>'+btn('☁ '+syncLabel40(),fn,'sync40 worldLink')+'</article>'
  if(filter===3&&k===3)name+=' · '+(unlimited()?'Dinheiro ilimitado':'Desativados')
  return btn(name,fn,'worldLink')
 }).join('')
}
function agencyLinks51(i){
 const links=[
  [['Aplicativo Exército','launch51(4)']],
  [['Segurança e prisões','go(19)'],['Mapa de segurança','securityLayer()']],
  [['Estados e escolas','desk(1)'],['Formação profissional','go(33)']],
  [['IA e corrida tecnológica','hub49(4)'],['Indústria nacional','go(13)']],
  [['Hospitais e obras','go(12)'],['Saúde nos estados','desk(1)']],
  [['Programa espacial','go(15)'],['Satélites · AEB e ABIN','go(25)']],
  [['ABIN · Exterior e espiões','go(20)'],['Central de inteligência','hub49(3)'],['Contraespionagem','desk(3)']]
 ]
 return '<div class="links51">'+links[i].map(([n,fn])=>btn(n,fn,'worldLink')).join('')+btn('Equipe · '+(escapeText(s.dev.staff['d'+i]?.name||'Diretoria')),'go(11);focusTeam51('+i+')','link')+'</div>'
}
function focusTeam51(i){document.getElementById('team51-'+i)?.scrollIntoView({block:'start'})}
function dismiss51(role){
 const p=s.dev.staff[role]
 if(!p)return
 show('Demitir '+escapeText(p.name)+'?','<p>'+roleName(role)+' ficará sem titular. O salário e os efeitos dessa pessoa deixam de contar a partir do próximo mês.</p>'+actions(btn('Cancelar','modal.close()'),btn('Confirmar demissão',"remove51('"+role+"')",'danger')))
}
function remove51(role){
 const p=s.dev.staff[role]
 if(!p)return
 delete s.dev.staff[role]
 log('Demissão • '+p.name,roleName(role))
 save('Cargo vago',11);focusTeam51(+role[1])
}
function jobs51(){
 const r=republic().regions,c=council44(),pending=c.sites.filter(f=>f.stage==='building')
 const expected=pending.reduce((sum,f)=>sum+f.deal.jobs,0)
 return '<h2>Agência de empregos</h2><article class="focus46"><small>CONTRATOS EMPRESARIAIS</small><h2>'+men(jobCount44())+' vagas criadas</h2><p>'+men(expected)+' previstas em '+pending.length+' obras.</p>'+btn('Empresas e empregos · Negociar','go(29)','gold wide')+btn('WhatsApp · Empresas','phoneGroup=4;phoneQuery=\'\';phoneList()','worldLink')+'</article>'+
 '<h3>Formação profissional</h3><p>Estados por desemprego. Cada turma custa 1 bi e melhora o índice de emprego em até 4 pontos após dois meses.</p>'+
 r.map((u,i)=>({u,i})).sort((a,b)=>a.u.jobs-b.u.jobs).map(({u,i})=>'<article><div class="row"><h3>'+u.uf+'</h3><b>'+(100-u.jobs)+'% de desemprego</b></div><p>'+men(c.sites.filter(f=>f.r===i).reduce((v,f)=>v+f.jobs,0))+' vagas criadas por contratos</p>'+(u.training51!=null?'<small>Turma em curso até '+date(u.training51)+'</small>':u.jobs>=100?'Emprego pleno':btn('Abrir turma · 1 bi','train51('+i+')','wide'))+btn('Ver estado','regional('+i+')','link')+'</article>').join('')
}
function train51(i){
 const u=republic().regions[i]
 if(!u||u.training51!=null||u.jobs>=100||!paySimple(1))return
 u.training51=s.m+2
 persist();render();toast('Turma aberta em '+u.uf)
}
