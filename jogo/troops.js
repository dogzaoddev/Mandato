// A animação é ilustrativa. Os totais vêm da partida, sem consumir estoque.
function troopMap(){
 modal.close();resetView();layer=14;zoom=1.03;x=-62;y=7;go(0)
}
function troopStations(){
 const groups=new Map()
 for(const u of defense().units){
  if(u.location!=null||u.duty)continue
  const base=republic().bases.includes(u.base)?u.base:9
  if(!groups.has(base))groups.set(base,[])
  groups.get(base).push(u)
 }
 return groups
}
function garrisonInfo(i){
 const units=troopStations().get(i)||[]
 show('Guarnição · '+provinces[i],'<p>'+men(units.reduce((s,u)=>s+u.size,0))+' militares em treinamento. O exercício não consome equipamentos.</p>'+guarda131(i)+
 units.map(u=>'<article><b>'+divisionName(u)+'</b><p>'+(u.gear==null?'Infantaria':arsenal[u.gear])+(u.size<500?' · Em recuperação':'')+'</p>'+
 actions(btn('Equipar','gearMenu('+u.id+')'),btn('Transferir','homeTransfer('+u.id+')'),btn('Mobilizar','dispatchMenu('+u.id+')'))+'</article>').join('')+btn('Todas as divisões','barracks()','link'))
}
function homeTransfer(id){
 const u=findUnit(id)
 if(!u||u.duty||u.location!=null)return
 const choices=[...new Set([9,...republic().bases])].filter(i=>i!==(u.base??9))
 show('Transferir divisão','<p>'+divisionName(u)+'</p>'+(choices.length?choices.map(i=>btn(i===9?'Brasília':provinces[i],'stationDivision('+id+','+i+')','card')).join(''):'<p>Construa uma base em outro estado para transferir a divisão.</p>')+btn('Bases nos estados','desk(1)','link'))
}
function stationDivision(id,i){
 const u=findUnit(id)
 if(!u||u.duty||u.location!=null||i!==9&&!republic().bases.includes(i))return
 u.base=i;reportArmy(divisionName(u)+' transferida para '+provinces[i])
 persist();troopMap()
}
function troopSummary(){
 const all=defense().units,home=all.filter(u=>u.location==null&&!service().orders.some(o=>o.foreign&&o.id===u.id))
 const active=s.live49?.patrols||[]
 if(active.length){
  const away=active.filter(p=>p.phase!==2),total=away.reduce((n,p)=>n+p.qty,0)
  return '<div class="bulletins">'+btn('<b>Patrulhas</b> · '+total+' em missão · '+(active.filter(p=>p.phase===2).reduce((n,p)=>n+p.qty,0))+' em revisão','hub49(1)')+btn('Divisões ›','barracks()')+'</div>'
 }
 const count=list=>men(list.reduce((a,u)=>a+u.size,0))
 return '<div class="bulletins">'+btn('<b>BRASIL</b> '+count(home)+'　·　Exterior '+count(all.filter(u=>!home.includes(u))),'overseasMenu()')+btn('Divisões ›','barracks()')+'</div>'
}
function marchingSquad(units,combat=false){
 const total=units.reduce((n,u)=>n+u.size,0)
 if(!total)return ''
 const count=Math.min(6,Math.ceil(total/1800)),gear=[...new Set(units.map(u=>u.gear).filter(i=>i!=null))]
 const tempo=combat?3.6:7
 let out=''
 for(let j=0;j<count;j++){
  const x=(j%3-1)*19,y=Math.floor(j/3)*24
  out+='<g transform="translate('+x+' '+y+')"><ellipse cy="11" rx="8" ry="3" fill="#183224" opacity=".25"/>'+
  '<g stroke="#203733" stroke-width="4" stroke-linecap="round"><path class="strideA" d="M-2 2L-3 10"/><path class="strideB" d="M2 2L3 10"/></g>'+
  '<g class="marchBody"><path d="M-6 -5Q-5 -9 0 -8T6 -5L5 4H-5Z" fill="'+expansion().uniform+'" stroke="#173733" stroke-width="1.4"/><path d="M-4 -5L4 2" stroke="#c4ba7b" stroke-width="2"/><circle cy="-10" r="5.4" fill="#e7ad77" stroke="#1a3832"/><path d="M-7 -10Q-7 -18 0 -18Q7 -18 7 -10Z" fill="#254c40" stroke="white" stroke-width="1.4"/><path d="M-3 -12H3" stroke="#f5ca56" stroke-width="2"/></g></g>'
 }
 const support=gear.slice(0,2).map((i,j)=>'<g transform="translate('+(j?71:-69)+' 3) scale(.88)">'+exerciseUnit(i)+'</g>').join('')
 return '<g class="troopSquad" pointer-events="none">'+(moving()?'<animateMotion dur="'+tempo+'s" repeatCount="indefinite" path="M-18 0Q0 -10 18 0Q0 10 -18 0Z"/>':'')+out+support+'</g>'
}
function exerciseUnit(i){
 const naval=[2,4,5].includes(i)
 const detail=naval?'<path class="wake34" d="M-35 10h52m-60 5h34" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="9 4"/>':
 i===6?'<path class="rotor34" d="M-23 -13H23" stroke="#122c3a" stroke-width="3"/>':
 i===3?'<g class="drone34" fill="none" stroke="#144c6c" stroke-width="2">'+[-12,12].flatMap(x=>[-12,12].map(y=>'<circle r="6" cx="'+x+'" cy="'+y+'"/>')).join('')+'</g>':
 i===0?'<path class="wake34" d="M-9 6H10" stroke="#eabb58" stroke-width="3" stroke-dasharray="3 2"/>':
 '<path class="wake34" d="M-4 17v26M4 17v26" stroke="#fff" stroke-width="3" stroke-dasharray="12 3"/>'
 return unitArt(i)+detail
}
function reserveArt(){
 const stock=republic().equipment
 const routes=[
  [365,441,'M-28 0H28H-28',12],[330,257,'M-76 28Q0 -80 76 28Q0 75 -76 28Z',11],
  [652,558,'M-31 15L38 -14L-31 15',17],[513,215,'M-25 0Q0 -39 25 0Q0 39 -25 0Z',7],
  [704,475,'M-40 22L43 -19L-40 22',21],[758,340,'M-16 -37L15 39L-16 -37',15],
  [582,344,'M-49 0Q0 -50 49 0Q0 32 -49 0Z',9]
 ]
 return routes.map(([a,b,path,sec],i)=>{
  if(!stock[i])return ''
  const size=Math.min(1.35,1.55/zoom)
  const quantity=stock[i]>=100?3:stock[i]>=2?2:1
  const unit=Array.from({length:quantity},(_,j)=>'<g transform="translate('+(j-(quantity-1)/2)*36+' '+(j%2*17)+') scale(.78)">'+exerciseUnit(i)+'</g>').join('')
  const label=arsenal[i]+' · '+men(stock[i])
  return '<g transform="translate('+a+' '+b+')"><g pointer-events="none"><path d="'+path+'" fill="none" stroke="#336778" opacity=".58" stroke-width="2" stroke-dasharray="5 6"/><g>'+
   (moving()?'<animateMotion dur="'+sec+'s" begin="-'+(i+1)+'s" rotate="'+(i===1?'auto':'0')+'" path="'+path+'" repeatCount="indefinite"/>':'')+
   '<g class="reserve34" transform="scale('+size+')'+(i===1?' rotate(90)':'')+'">'+unit+'</g></g></g>'+
   '<g class="country" tabindex="0" role="button" aria-label="'+label+'" onclick="reserveInfo('+i+')" onkeydown="if(event.key===\'Enter\')reserveInfo('+i+')" transform="translate(0 '+(i===1?-70:i===5?57:i===3?58:i===6?60:46)+') scale('+size+')"><rect x="-34" y="-14" width="68" height="27" rx="9" fill="#183a54" stroke="white"/><title>'+label+'</title><text text-anchor="middle" y="5" style="fill:white;stroke:none;font:bold 15px Arial">×'+men(stock[i])+'</text></g></g>'
 }).join('')
}
function troopsArt(){
 if(![0,4,14].includes(layer))return ''
 let out=layer===14?reserveArt():''
 for(const [i,units] of troopStations()){
  if(i===9&&s.m%12===8&&layer===14)continue
  const [a,b]=seats[i],num=men(units.reduce((n,u)=>n+u.size,0))
  const scale=Math.min(layer===14?1.23:1,1.55/zoom)
  const x=i===9?423:a,y=i===9?355:b-49
  out+='<g transform="translate('+x+' '+y+') scale('+scale+')">'+marchingSquad(units)+
   '<g class="country garrison34" tabindex="0" role="button" aria-label="Tropas em '+provinces[i]+' · '+num+'" onclick="garrisonInfo('+i+')" onkeydown="if(event.key===\'Enter\')garrisonInfo('+i+')"><rect x="-56" y="-58" width="112" height="102" fill="transparent"/><rect x="-55" y="-56" width="110" height="30" rx="10" fill="#10483e" stroke="white" stroke-width="2"/><text text-anchor="middle" y="-35" style="fill:#ffdf83;stroke:none;font:bold 17px Arial">'+provinces[i]+' · '+num+'</text></g></g>'
 }
 return out
}
function reserveInfo(i){
 const count=defense().units.filter(u=>u.gear===i).length
 const active=republic().missions.filter(m=>m.unit===i&&!m.result).length
 show(arsenal[i],'<p>Em estoque · '+men(republic().equipment[i])+'<br>Com divisões · '+count+'<br>Em missões avulsas · '+active+'</p><small>Os ícones representam o lote em exercício. O número no mapa indica o estoque disponível.</small>'+actions(btn('Divisões','barracks()'),btn('Produzir','modal.close();go(24)','gold')))
}
