// Rede e missões fictícias. Os relatórios usam apenas indicadores da partida.
function orbit(){
 return s.orbit??={covered:[],launch:null,observer:null,reports:[]}
}
function spaceReady(i){return done(i)&&s.budget[i]>=projects[i][3]}
function spaceAccess(i){
 if(spaceReady(i))return ''
 const active=s.running.includes(i)
 return '<p>'+agencies[i][0]+' · '+(done(i)?'verba insuficiente':active?'implantação '+s.progress[i]+'/'+projects[i][2]:'aguardando criação')+'</p>'+btn(active||done(i)?'Ajustar verba da '+agencies[i][0]:'Criar '+agencies[i][0],'agencyBudget('+i+')','card')
}
function spacePage(){
 return '<h2>Programa espacial</h2>'+networkPanel()+observerPanel()
}
function networkPanel(){
 const o=orbit(),count=o.covered.length
 return '<article class="hq"><small>AEB　·　INTERNET POR SATÉLITE</small><h3>Rede Cruzeiro</h3>'+
 meter('Cobertura · '+count+' de 27 UFs',clamp(count*100/27))+
 '<p>'+count*4+' satélites ativos · '+count/9+' de 3 lançamentos</p>'+
 (count?'<small>'+o.covered.map(i=>provinces[i]).join(' · ')+'</small>'+btn('Ver rede no mapa','orbitalMap()','link'):'')+
 '<p>Cada lançamento conecta 9 estados no mês seguinte, começando pelos de menor índice de educação. As escolas recebem +5 em educação e a aprovação local sobe 3 pontos.</p>'+
 (count===27?'<b>Cobertura nacional concluída</b>':o.launch?'<p>'+(spaceReady(5)?'Próximo lançamento em '+date(o.launch):'Lançamento pausado')+'</p>'+spaceAccess(5):spaceAccess(5)||btn('Lançar 36 satélites · 6 bi','expandOrbit()','gold wide'))+
 '</article>'
}
function observerPanel(){
 const o=orbit(),a=o.observer
 const countries=neighbors.map((n,i)=>[i,n[1]]).filter(([i])=>!annexed(i)&&i!==a?.i)
 return '<article class="hq"><small>ABIN　·　OBSERVAÇÃO</small><h3>Sentinela</h3>'+
 '<p>Satélite de observação da ABIN lançado pela AEB. Gera um relatório reservado por mês sobre a situação do país escolhido.</p>'+
 (a?'<b>'+cn(a.i)+' · '+(a.arrived?'em observação':'em trânsito')+'</b>'+btn('Ver satélite no mapa','orbitalMap('+a.i+')','link'):'')+
 (!spaceReady(5)||!spaceReady(6)?spaceAccess(5)+spaceAccess(6):countries.length?btn(a?'Mudar país · 1 bi':'Lançar satélite · 5 bi','chooseOrbit()','gold wide'):'')+
 (a?btn('Encerrar observação','endOrbit()','link'):'')+
 '</article><h3>Relatórios da ABIN</h3>'+(o.reports.map(b=>'<article><small>'+b.when+' · RESERVADO</small><h3>'+b.name+'</h3><p>'+b.text+'</p></article>').join('')||'<p>O primeiro relatório chega na próxima virada do mês após o lançamento.</p>')
}
function expandOrbit(){
 const o=orbit()
 if(!spaceReady(5)||o.covered.length>=27||o.launch||!paySimple(6))return
 o.launch=s.m+1
 save('Lançamento programado')
}
function chooseOrbit(){
 const a=orbit().observer
 const countries=neighbors.map((n,i)=>[i,n[1]]).filter(([i])=>!annexed(i)&&i!==a?.i)
 show('Missão Sentinela','<label>País observado</label><select id="observed">'+optionsOf(countries)+'</select><p>Relatório previsto para '+date(s.m+1)+'.</p>'+actions(btn('Cancelar','modal.close()'),btn(a?'Redirecionar · 1 bi':'Confirmar lançamento · 5 bi','sendObserver()','gold')))
}
function sendObserver(){
 const o=orbit(),i=+$('#observed').value
 if(!spaceReady(5)||!spaceReady(6)||!neighbors[i]||annexed(i)||i===o.observer?.i||!paySimple(o.observer?1:5))return
 if(!o.observer){s.launchMonth=s.m;setTimeout(()=>scene40(3,"Alcântara"),60)}
 o.observer={i,arrived:false}
 persist();orbitalMap(i)
}
function endOrbit(){
 orbit().observer=null
 save('Observação encerrada')
}
function orbitalMonth(){
 const o=orbit(),a=o.observer
 if(o.launch&&o.launch<=s.m&&spaceReady(5)){
  const r=republic()
  const group=provinces.map((_,i)=>i).filter(i=>!o.covered.includes(i)).sort((i,j)=>r.regions[i].edu-r.regions[j].edu).slice(0,9)
  for(const i of group){
   const u=r.regions[i]
   u.edu=clamp(u.edu+5);u.pop=clamp(u.pop+3)
  }
  o.covered.push(...group);o.launch=null;s.launchMonth=s.m
  s.science=clamp(s.science+4);s.a[2]=clamp(s.a[2]+3)
  const text='A internet por satélite chegou a '+group.map(i=>provinces[i]).join(', ')+'. A Rede Cruzeiro já atende '+o.covered.length+' das 27 unidades federativas.'
  recordNews('AEB · Rede Cruzeiro',text,group[0],'Ciência')
  log('Rede Cruzeiro · '+o.covered.length*4+' satélites',text,null,{question:'Como as escolas rurais podem acessar a rede?'})
  if(o.covered.length===27){
   markDecision('Ruas','Internet nas escolas',true)
   s.inbox=s.inbox.filter(e=>e[0]!=='Ruas'||e[1]!=='Internet nas escolas')
  }
 }
 if(!a||!spaceReady(6)||!spaceReady(5))return
 const i=a.i
 if(annexed(i)){o.observer=null;return}
 a.arrived=true
 const w=world(),crisis=w.wars.find(c=>c.stage&&[c.a,c.b].includes(i))
 const text='Estabilidade '+w.stability[i]+'% · Tensão com o Brasil '+tension(i)+'% · Apoio bilateral '+s.countries[i][1]+'%. '+
 (enemy(i)?'Campanha brasileira em curso.':crisis?stages[crisis.stage]+' com '+cn(crisis.a===i?crisis.b:crisis.a)+' · intensidade '+crisis.heat+'%.':'Sem conflito regional ativo.')+
 (allied(i)?' Aliado militar do Brasil.':'')
 o.reports.unshift({name:cn(i),text,when:date(s.m)})
 o.reports=o.reports.slice(0,12)
 classified('Sentinela · '+cn(i),text)
}
function orbitalMap(i){
 modal.close();resetView();layer=4
 if(i!=null){
  area=regionOf(i);zoom=1.5
  x=(centers[area][0]-capitals[i][0])*zoom
  y=(centers[area][1]-capitals[i][1])*zoom-30
 }
 go(0)
}
function orbitalArt(){
 const o=orbit()
 let out=''
 if(o.covered.length&&layer===4){
  out+=o.covered.map(i=>'<path pointer-events="none" fill="#337bb5" fill-opacity=".22" stroke="#176d99" d="'+states[provinces[i]]+'"/>').join('')
  for(let j=0;j<o.covered.length/9;j++){
   const y=250+j*120
   const path='M175 '+y+' Q470 '+(y-230)+' 755 '+y
   out+='<path pointer-events="none" fill="none" stroke="#126799" stroke-width="2" stroke-dasharray="6 6" d="'+path+'"/>'+orbitalSprite(path,460,y-115,13+j*2)
  }
 }
 if(o.observer){
  const [a,b]=capitals[o.observer.i]
  const path='M'+(a-86)+' '+b+'a86 48 0 1 1 172 0a86 48 0 1 1 -172 0'
  out+='<ellipse pointer-events="none" cx="'+a+'" cy="'+b+'" rx="86" ry="48" fill="none" stroke="#305b81" stroke-width="2" stroke-dasharray="6 5"/>'+orbitalSprite(path,a,b-48,12)
  out+='<g class="country" onclick="go(25)" transform="translate('+a+' '+(b-58)+') scale('+focusScale()+')"><rect x="-66" y="-27" width="132" height="32" rx="10" fill="#173755"/><text text-anchor="middle" y="-6" style="font:bold 16px Arial;fill:white;stroke:none">ABIN · Ver dados</text></g>'
 }
 return out
}
function orbitalSprite(path,a,b,sec){
 return sprite('orbital','Programa espacial','go(25)','<g transform="rotate(25)" stroke="white" stroke-width="2"><path fill="#1656a1" d="M-26 -8H-6V8H-26ZM6 -8H26V8H6Z"/><rect x="-7" y="-11" width="14" height="22" rx="3" fill="#eaa928"/></g>',a+' '+b,path,sec)
}
