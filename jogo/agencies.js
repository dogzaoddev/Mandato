// Cada agência compartilha a verba e o progresso do projeto nacional do setor.
const agencies=[
 ['ADE','Agência de Defesa Estratégica','M12 2L3 6V11Q3 18 12 22Q21 18 21 11V6Z M8 11L11 14L16 9',
  ['Logística de emergência',3,'Segurança +5 e apoio popular entre trabalhadores +3',[3,0,0,0,0,0,0,0],5],
  ['Cooperação regional',4,'Apoio externo +5 e das forças de segurança +3',[0,0,0,3,0,5,0,0]]],
 ['ANSP','Agência Nacional de Segurança Pública','M12 2L22 9L18 21H6L2 9Z M12 7V16M8 11H16',
  ['Patrulha de bairro',3,'Segurança +8 e apoio das forças de segurança +2',[0,0,0,2,0,0,0,0],8],
  ['Prevenção nas escolas',2,'Segurança +3 e apoio estudantil +4',[0,0,4,0,0,0,0,0],3]],
 ['AEP','Agência de Educação Pública','M2 8L12 3L22 8L12 13Z M6 11V17Q12 22 18 17V11 M22 8V16',
  ['Bolsas de permanência',3,'Apoio estudantil +6 e dos trabalhadores +2',[2,0,6,0,0,0,0,0]],
  ['Laboratórios escolares',4,'Ciência +6 e apoio estudantil +3',[0,0,3,0,0,0,0,0],0,6]],
 ['ABIA','Agência Brasileira de Inteligência Artificial','M5 5H19V19H5Z M9 9H15V15H9Z M9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22',
  ['Computação científica',4,'Ciência +9 e apoio empresarial +2',[0,2,0,0,0,0,0,0],0,9],
  ['Automação industrial',5,'PIB +0,3 p.p. e apoio dos trabalhadores −3',[-3,4,0,0,0,0,0,.3]]],
 ['ANSa','Agência Nacional de Saúde Pública','M9 3H15V9H21V15H15V21H9V15H3V9H9Z',
  ['Clínicas itinerantes',4,'Apoio dos trabalhadores +7 e do Congresso +2',[7,0,0,0,2,0,0,0]],
  ['Pesquisa de vacinas',5,'Ciência +6 e apoio externo +4',[0,0,0,0,0,4,0,0],0,6]],
 ['AEB',projects[5][0],'M5 19Q2 12 9 6Q16 0 19 5Q22 12 15 18Q8 24 5 19Z M5 5Q12 2 18 9Q24 16 19 19Q12 22 6 15Q0 8 5 5Z M11 12H13',
  ['Lançar satélite de pesquisa',6,'Novo lançamento em Alcântara, ciência +8 e apoio externo +3',[0,0,0,0,0,3,0,0],0,8],
  ['Monitoramento ambiental',3,'Ciência +4 e apoio externo +5',[0,0,0,0,0,5,0,0],0,4]],
 ['ABIN',projects[6][0],'M2 12Q12 -3 22 12Q12 27 2 12Z M8 12A4 4 0 1 0 16 12A4 4 0 1 0 8 12',
  ['Relatório estratégico',2,'Revela as pautas previstas para os próximos três meses',[0,0,0,0,0,0,0,0]],
  ['Proteção de infraestrutura',4,'Segurança +7 e ciência +2',[0,0,0,0,0,0,0,0],7,2]]
]
const agencySections=[
 ['Todas',null],['Defesa',0],['AEB',5],['ABIN',6],['Polícia',1],['Educação',2],['IA',3],['Saúde',4]
]
function agencyTab(index){
 tab=10;filter=index;render();$('aside').scrollTop=0
}
function agencyPage(){
 const selected=agencySections[filter][1]
 if(selected==null)return directory51()
 if(device52&&selected===1)return agency52(selected)
 const panel=selected===0?'<article class="hq"><small>ADE · DEFESA</small>'+industryPage()+btn('Identidade militar','hub37(4)','worldLink')+btn('Alto comando','desk(2)','link')+'</article>':''
 if(device52)return agency52(selected)+panel
 const tabs=agencySections.map(([name],i)=>btn(name,'agencyTab('+i+')',filter===i?'active':'')).join('')
 return '<div class="row"><h2>Agências federais</h2><small>v58</small></div><div class="agencyTabs">'+tabs+'</div>'+agencyLinks51(selected)+agencyCard51(selected)+panel
}
function directory51(){
 const total=agencies.filter((_,i)=>done(i)).length+Number(!!s.dev.atomic)
 const colors=['#507146','#26848c','#8456a4','#2265ac','#aa495c','#4658aa','#305477','#a07124']
 const mode=device52?.mode||0
 const ids=[6,5,0,1,2,3,4,7].filter(i=>!mode||founded(i)===(mode===1))
 return '<h2>Agências federais</h2><p>'+total+' de 8 implantadas · Tesouro de R$ '+treasury()+' bi</p>'+(device52?tabs52(['Todas','Criadas','Disponíveis']):'')+(ids.length?'':'<p>Nenhuma agência neste filtro.</p>')+'<div class="agGrid51">'+ids.map(i=>{
  const name=agencyName(i),ready=i===7?s.dev.atomic:done(i)
  const state=ready?'Implantada':founded(i)?'Em implantação':'Disponível'
  const path=i===7?'M14 2L4 14H11L10 22L20 10H13Z':agencies[i][2]
  return '<button class="agCard51" aria-label="Abrir '+name+'" onclick="'+(i===7?'go(14)':'agencyTab('+agencySections.findIndex(a=>a[1]===i)+')')+'">'+appIcon51([name,colors[i],path])+'<strong>'+name+'</strong>'+departments[i]+'<small>'+state+(founded(i)&&hubs[s.dev.sites[i]]?' · '+hubs[s.dev.sites[i]][0]:'')+'</small></button>'
 }).join('')+'</div>'+btn('Bases e sedes','openBases()','worldLink')+btn('Organograma e diretores','go(11)','worldLink')
}
function agencyCard51(i){
  const [name,title,path]=agencies[i], [project,desc,need,min]=projects[i]
  const active=s.running.includes(i),ready=done(i),pace=Math.floor(s.budget[i]/min)
  const eta=pace?Math.ceil((need-s.progress[i])/pace)+' meses para concluir':'Aguardando verba'
  const state=ready?'Implantada':active?'Em implantação':'Disponível'
  return `<article class="agency"><div class="row"><strong><svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"><path d="${path}"/></svg>${name}</strong><small>${state}</small></div><h3>${title}</h3>${active?'<small>Sede em '+hubs[s.dev.sites[i]][0]+'</small>':''}<p>${desc}</p>
  ${active&&!ready?meter(eta,Math.floor(s.progress[i]*100/need)):''}
  <p>${sectors[i]} · R$ ${s.budget[i]} bi/mês<br><small>Mínimo de R$ ${min} bi/mês · ${ready?'Missões':project}</small></p>
  ${ready?[3,5,6].includes(i)?btn('Missões no app '+apps51[{3:20,5:9,6:8}[i]][0],'launch51('+{3:20,5:9,6:8}[i]+')','card'):operations(i):''}
  ${btn(active||ready?'Ajustar verba':'Criar agência','agencyBudget('+i+')',active||ready?'link':'gold')}</article>`
}
function agencyBudget(i){
 const [name,title]=agencies[i],min=projects[i][3],active=s.running.includes(i)||done(i)
 show(name+' · '+(active?'Verba':'Fundação'),'<p>'+title+'</p><label for="allocation">Orçamento mensal de '+sectors[i]+' em R$ bi</label><select id="allocation" onchange="projection('+i+')">'+Array.from({length:16},(_,n)=>'<option '+(n===(active?s.budget[i]:Math.max(min,s.budget[i]))?'selected':'')+'>'+n+'</option>').join('')+'</select><p id="projection"></p><small>O valor substitui a verba atual da área. Abaixo do mínimo, a implantação e novas missões ficam pausadas.</small>'+actions(btn('Cancelar','modal.close()'),btn(active?'Salvar verba':'Confirmar criação','fundAgency('+i+')','gold')))
 projection(i)
}
function projection(i){
 const n=+$('#allocation').value,pace=Math.floor(n/projects[i][3])
 $('#projection').textContent='Saldo mensal do governo '+signed(balance()+s.budget[i]-n)+' bi. '+(!pace?'Verba insuficiente.':done(i)?'Missões liberadas.':'Prazo estimado de '+Math.ceil((projects[i][2]-s.progress[i])/pace)+' meses.')
}
function fundAgency(i){
 const created=!s.running.includes(i)&&!done(i)
 s.budget[i]=+$('#allocation').value
 if(created)s.running.push(i)
 log(agencies[i][0]+(created?' • Fundação autorizada':' • Orçamento atualizado'),'Verba mensal de R$ '+s.budget[i]+' bi para '+sectors[i]+'.')
 save(created?'Implantação iniciada':'Verba atualizada')
}
function operations(i){
 const last=s.operations?.[i]
 const report=i===6&&s.forecastUntil>=s.m?'<p>Previsão da ABIN</p>'+Array.from({length:s.forecastUntil-s.m+1},(_,k)=>'<p><small>'+date(s.m+k+1)+' · '+nextEvent(s.m+k+1)[1]+'</small></p>').join(''):''
 const info=last?'<p><small>Última missão · '+date(last.m)+'<br>'+agencies[i][last.j][0]+'</small></p>':''
 return report+info+(last?.m===s.m?'<b>Nova missão no próximo mês</b>':s.budget[i]<projects[i][3]?'<b>Missões pausadas</b>':[3,4].map(j=>btn(agencies[i][j][0]+' · R$ '+agencies[i][j][1]+' bi','authorize('+i+','+j+')','card')).join(''))
}
function authorize(i,j){
 const [title,cost,effect]=agencies[i][j]
 show(title,'<p>'+effect+'.</p><p>Custo único de R$ '+cost+' bi. Saldo após a missão de R$ '+treasury(cost)+' bi.</p><small>Uma missão por agência a cada mês.</small>'+actions(btn('Cancelar','modal.close()'),canPay(cost)?btn('Autorizar missão','executeMission('+i+','+j+')','gold'):'Saldo insuficiente'))
}
function executeMission(i,j){
 const [title,cost,,effects,security=0,science=0]=agencies[i][j]
 if(!done(i)||s.budget[i]<projects[i][3]||s.operations?.[i]?.m===s.m||!canPay(cost))return
 s.operations??={}
 s.operations[i]={m:s.m,j}
 if(i===5){const o=extras80();if(j===3){s.launchMonth=s.m;o.pesquisa++}else o.ambiente=1}
 if(i===6&&j===3)s.forecastUntil=s.m+2
 s.security=clamp(s.security+security)
 s.science=clamp(s.science+science)
 respond(agencies[i][0]+' • '+title,[-cost,...effects])
 save('Missão concluída • '+title)
}
