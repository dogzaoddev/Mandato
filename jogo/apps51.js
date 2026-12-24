// Um único catálogo alimenta a tela do celular, o atalho do mapa e a busca.
const apps51=[
 ['WhatsApp','#1bb168',null,()=>phoneList()],
 ['Pulso','#2170aa','M2 12H7L10 4L14 20L17 12H22',()=>go(8)],
 ['Jornal','#b16940','M4 5H18V20H4ZM18 9H21V18Q21 20 18 20M7 9H15M7 13H10M7 16H10M13 13H15V16H13Z',()=>hub37(0)],
 ['Configurações','#52677d','M4 6H9M13 6H20M4 12H13M17 12H20M4 18H7M11 18H20M9 4H13V8H9ZM13 10H17V14H13ZM7 16H11V20H7Z',[
  ['Cópia de segurança','telaSalvar()'],['Inteligência artificial','telaIA()'],['Restaurar partida','restaurarArquivo()'],['MODs','modSettings()'],['Gráficos e animações','graphics40()'],['Tempo do jogo','clockSettings()'],['Dia e noite','clockMap43()'],['Ritmo do Pulso','preferences44()'],['Partidas salvas','telaPartidas()'],['Nova partida','newGame()'],['Atualizar jogo','atualizarJogo()'],['Dificuldade','telaModo()'],['Sons','telaSom()'],['Conta e perfis','telaConta()']
 ]],
 ['Exército','#547345',agencies[0][2],[
  ['Sala de guerra · Patrulhas','hub49(1)'],['Patentes e oficiais','panel46(1)'],['Alto comando e operações','desk(2)'],['Divisões e equipamentos','barracks()'],['Bases e alianças','foreignList()'],['Mapa de tropas','troopMap()'],['Fronteiras, Marinha e Aeronáutica','go(16)'],['Agenda militar','go(26)'],['Produção militar · lotes','go(24)'],['Compras nacionais','go(21)'],['Projetos secretos','programs()'],['Identidade militar','hub37(4)'],['Defesa estratégica · ADE','agencyTab(1)'],['Relatórios militares','militaryReports()']
 ]],
 ['Agências','#22678d',icons[2],()=>go(10),'Agências federais'],
 ['Equipe','#8652a6','M9 3H15V9H9ZM12 9V13M5 16V13H19V16M2 16H8V21H2ZM16 16H22V21H16Z',()=>go(11),'Equipe e diretores'],
 ['Empregos','#b37127','M3 7H21V20H3ZM8 7V4H16V7M3 11L12 14L21 11M12 12V16',()=>go(33),'Agência de empregos'],
 ['ABIN','#305477',agencies[6][2],()=>agencyTab(3)],
 ['AEB','#4658aa',agencies[5][2],()=>agencyTab(2)],
 ['Segurança','#247b8a',agencies[1][2],()=>agencyTab(4)],
 ['Obras','#ab6634','M3 21H21M5 21V4H14V21M14 9H19V21M8 8H11M8 12H11M8 16H11',[
  ['Obras por estado','abrirObras88(\'estado\')'],['Obras nas grandes cidades','abrirObras88(\'cidade\')'],['Indústria e energia','abrirObras88(\'nacional\')'],['Megaobras','abrirObras88(\'mega\')'],['Obras em andamento','abrirObras88(\'tudo\',1)'],['Obras prontas','abrirObras88(\'tudo\',2)'],['Estados e governadores','desk(1)'],['Clima e alertas','hub37(6)']
 ]],
 ['Governo','#297568',icons[2],[
  ['Escritório presidencial','hub49()'],['Governo e apoio','go(5)'],['Instituições · Como melhorar','trust44()'],['Poder e crises · Conselho','panel46()'],['Orçamento e projetos','go(6)'],['Controladoria','go(17)'],['Central da República','desk()'],['Diário oficial','go(7)'],['Memória política','hub37(8)']
 ]],
 ['Mundo','#2468a8','M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2M2 12H22M12 2C5 8 5 16 12 22C19 16 19 8 12 2',[
  ['Mundo Vivo','go(22)'],['Diplomacia e pactos','panel46(3)'],['Viagem de Estado','telaViagem()'],['Encontros presidenciais','go(18)'],['Potências mundiais','hub37(7)'],['Mapa mundial','go(0);flyTo(9)']
 ]],
 ['Maya','#974877','M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z',()=>chat37(-5)],
 ['Estados','#237f68',icons[0],()=>go(0)],
 ['Cúpula','#12243f','M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3M3.5 9H20.5M3.5 15H20.5M12 3C8 8 8 16 12 21C16 16 16 8 12 3',()=>telaCupula()],
 ['Império','#7a4b12','M3 18H21M4 18L3 7L8 11L12 4L16 11L21 7L20 18',()=>telaImperio()]
]
const appIcon51=([name,color,path])=>'<div class="tile51" style="--tile:'+color+'">'+(path?'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>':waLogo)+'</div>'
function launcher51(){
 const e=phoneState(),i=phoneContacts().filter(j=>e.badges[j]).sort((a,b)=>(e.threads[b]?.at(-1)?.seq||0)-(e.threads[a]?.at(-1)?.seq||0))[0]
 const notice=i==null?'':btn(avatar38(i)+'<span>WhatsApp · '+e.unread+' nova'+(e.unread>1?'s':'')+'</span><strong>'+escapeText(who37(i))+'</strong><div>'+escapeText(e.threads[i]?.at(-1)?.t||brief37(i))+'</div>','chat37('+i+')','notice38')
 return '<section class="launcher51"><div class="phoneTitle51"><small>'+date(s.m)+' · Presidência</small><h2>Celular</h2></div><input type="search" placeholder="Buscar apps e funções" aria-label="Buscar apps e funções" oninput="find51(this)"><div class="results51"></div><div class="pastas80">'+pastas80()+'</div>'+notice+'</section>'
}
const extras51=[...departments.map((n,i)=>[agencyName(i)+' · '+n,i===7?'go(14)':'agencyTab('+agencySections.findIndex(a=>a[1]===i)+')',i===7?18:5]),
 ['Bastidores','backstage48()',0],['Empresas','go(29)',7],['Segurança e prisões','go(19)',10],['Organograma · ministros e diretores','go(11)',6],['Assessor de leis','go(9)',12],['Formação profissional','go(33)',7],['Mudar governo','go(5)',12],
 ['Minha vida · família e folga','telaClique(2)',24],['Postar foto pessoal','postar95()',24],['Copa do Mundo · sediar',"telaTema102('copa')",26],['Olimpíadas e Paralimpíadas',"telaTema102('olimp')",26],['Fórmula 1',"telaTema102('f1')",26],['Shows e festivais',"telaTema102('shows')",26],['Fórum anônimo · boatos','telaForum98()',25],['Direct · paquera','telaDm97()',24],['Produção dos estados','launch51(15)',15],['Pedidos dos governadores','launch51(15);choose52(\'mode\',1)',15],['Agentes e missões','ir80(1)',8],['Dossiês e informes','ir80(1,1)',8],['Contraespionagem','ir80(1,2)',8],['Sentinela e órbitas ao vivo','ir80(0)',9],['Lua, Marte e estação orbital','ir80(0,1)',9],['Internet por satélite · Rede Cruzeiro','ir80(0,2)',9],
 ['Programa nuclear','ir80(2)',18],['Energia nuclear civil','ir80(2,1)',18],['Votações e sanções coletivas','ir80(3)',19],['Corrida tecnológica','ir80(4)',20],
 ['Live do presidente','ir80(6)',22],['Coletiva de imprensa','ir80(6,1);pressRoom()',22],['Pronunciamento','ir80(6,1);speech()',22],['Pesquisa de opinião','ir80(6,2)',22],['Nome e bandeira do país','ir80(7)',23]]
function find51(input){
 const box=input.closest('.launcher51'),q=normalize(input.value.trim())
 box.classList.toggle('searching51',!!q)
 const items=apps51.flatMap(([n,,,items,title],j)=>j===21?[]:[[title||n,'launch51('+j+')',j],...(Array.isArray(items)?items.map(([label,fn])=>[label,fn,j]):[])]).concat(extras51)
 items.push(['Influenciadores · Pulso','launch51(1);filter=7;render()',1])
 box.querySelector('.results51').innerHTML=q?items.filter(([name],j)=>normalize(name).includes(q)&&items.findIndex(a=>a[0]===name)===j).map(([name,fn,j])=>btn(name,fn.startsWith('launch51')?fn:'launch51('+j+');'+fn,'result51')).join('')||'<p>Nenhuma função encontrada.</p>':''
}
function launch51(j){
 modal.close();modal.replaceChildren()
 phoneGroup=0;phoneQuery='';aba89='conversas'
 const action=apps51[j][3]
 if(j===0)return phoneList()
 if(j===16)return telaCupula()
 if(j===17)return telaImperio()
 if(j===24)return telaClique()
 if(j===25)return telaForum98()
 if(j===26)return telaEventos100(0)
 start52(j)
 if(Array.isArray(action)||j===14||j===15){tab=32;filter=j;render();$('aside').scrollTop=0;return}
 action()
}
function agencyLinks51(i){
 const links=[
  [['Aplicativo Exército','launch51(4)']],
  [['Segurança e prisões','go(19)'],['Mapa de segurança','securityLayer()']],
  [['Estados e escolas','desk(1)'],['Formação profissional','go(33)']],
  [['Abrir o app Laboratório','launch51(20)'],['Indústria nacional','abrirObras88(\'nacional\')']],
  [['Obras','abrirObras88()'],['Saúde nos estados','desk(1)']],
  [['Abrir o app Satélites','launch51(9)']],
  [['Abrir o app Espionagem','launch51(8)']]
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
 Diretor.notar('O governo demitiu '+p.name+' do cargo '+roleName(role)+'. Era '+(p.loyalty<50?'pouco leal':'leal')+' e sabe muita coisa.',true);semear(p.name+' foi demitido por você do cargo '+roleName(role)+' e não perdoou',5,p.name)
 log('Demissão • '+p.name,roleName(role))
 save('Cargo vago',11);focusTeam51(+role[1])
}
function jobs51(){
 const r=republic().regions,c=council44(),pending=c.sites.filter(f=>f.stage==='building')
 const expected=pending.reduce((sum,f)=>sum+f.deal.jobs,0)
 return '<h2>Agência de empregos</h2><article class="focus46"><small>CONTRATOS EMPRESARIAIS</small><h2>'+men(jobCount44())+' vagas criadas</h2><p>'+men(expected)+' previstas em '+pending.length+' obras.</p>'+btn('Empresas e empregos · Negociar','go(29)','gold wide')+btn('WhatsApp · Empresas','phoneGroup=4;phoneQuery=\'\';phoneList()','worldLink')+'</article>'+
 (device52?geo52('work'):'')+'<h3>Formação profissional</h3>'+btn('Abrir turmas em vários estados','escolher84(\'turma\',null)','gold wide')+'<p>Estados por desemprego. Cada turma custa 1 bi e melhora o índice de emprego em até 4 pontos após dois meses.</p>'+
 r.map((u,i)=>({u,i})).sort((a,b)=>Number(b.i===device52?.state)-Number(a.i===device52?.state)||a.u.jobs-b.u.jobs).map(({u,i})=>'<article><div class="row"><h3>'+u.uf+'</h3><b>'+(100-u.jobs)+'% de desemprego</b></div><p>'+men(c.sites.filter(f=>f.r===i).reduce((v,f)=>v+f.jobs,0))+' vagas criadas por contratos</p>'+(u.training51!=null?'<small>Turma em curso até '+date(u.training51)+'</small>':u.jobs>=100?'Emprego pleno':btn('Abrir turma · 1 bi','train51('+i+')','wide'))+btn('Ver estado','regional('+i+')','link')+'</article>').join('')
}
function train51(i){
 const u=republic().regions[i]
 if(!u||u.training51!=null||u.jobs>=100||!paySimple(1))return
 u.training51=s.m+2
 persist();render();toast('Turma aberta em '+u.uf)
}
