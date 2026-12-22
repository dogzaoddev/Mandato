const sea49=[
 ['Costa de Angola',6,1370,340],['Golfo da Guiné',6,1260,180],['Cabo da Boa Esperança',6,1590,790],['Costa oriental africana',6,2160,380],['Atlântico Sul',0,899,602],['Costa brasileira',0,754,413],['Caribe',3,15,-132],['Pacífico Sul',4,-174,469],['Oceano Índico',7,2510,255],['Mar do Japão',7,3420,-482],['Atlântico Norte',5,819,-562],['Mar da Tasmânia',8,3860,850]]
const craft49=[5,1,4,2,6,3],air49=j=>[1,3,6].includes(j)
const phase49=['Em patrulha','Retornando','Em recuperação']
function fleetBrief49(){
 const list=state49().patrols
 if(!list.length)return 'Nenhuma missão no mar. Na reserva temos '+republic().equipment[5]+' fragatas e '+republic().equipment[1]+' caças.'
 return list.map(p=>p.qty+' × '+arsenal[p.kind]+' · '+sea49[p.zone][0]+' · '+phase49[p.phase]+' ('+p.hp+'%)').join('. ')
}
function room49(){
 const g=state49(),d=defense(),r=republic()
 return '<article class="focus46"><small>COMANDO CONJUNTO · '+date(s.m)+'</small><h2>'+['Vigilância','Atenção','Mobilização'][g.alert]+'</h2>'+meter('Prontidão nacional',Math.round(s.dev.readiness.reduce((a,b)=>a+b)/3))+
 '<p>'+men(g.reserve)+' reservistas disponíveis · '+men(d.units.reduce((a,u)=>a+u.size,0))+' em divisões.</p>'+btn('Alterar alerta','alertLevel49()','wide')+btn('Mobilizar 5.000 · 2 bi','reserve49()','wide')+'</article>'+
 (d.war?actions(btn('Campanha','warRoom()'),btn('Pedir apoio','requestAid()'),btn('Paz e rendição','peaceTalk()')):'')+
 btn('Posicionar divisões','barracks()','worldLink')+d.units.map(u=>btn(divisionName(u)+' · '+(u.location==null?'Brasil':cn(u.location)),'forcesMap('+(u.location??'null')+')','link')).join('')+
 world().wars.filter(w=>w.stage===2&&w.called!=null).map(w=>btn('Pedido de ajuda · '+cn(w.called),'go(22)','worldLink')).join('')+
 '<h3>Enviar patrulha</h3><p>3 meses em missão, 1 de retorno e até 2 em manutenção. Custo único de 2 bi por envio.</p>'+
 '<label>Região<select id="sea49">'+sea49.map(([n],i)=>'<option value="'+i+'" '+(g.zone===i?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
 '<label>Unidade<select id="craft49">'+craft49.map(j=>'<option value="'+j+'">'+arsenal[j]+' · '+r.equipment[j]+' disponíveis</option>').join('')+'</select></label>'+
 '<label>Quantidade<input id="qty49" type="number" min="1" max="100" value="1"></label>'+btn('Enviar e acompanhar no mapa','deploy49()','gold wide')+btn('Produzir quantidade selecionada','make49()','wide')+btn('Ver estoque e produção em massa','go(24)','worldLink')+
 '<h3>Frotas e esquadrões</h3>'+(g.patrols.map(p=>'<article><small>'+phase49[p.phase]+' · '+date(p.due)+'</small><h3>'+p.qty+' × '+arsenal[p.kind]+' · '+sea49[p.zone][0]+'</h3>'+meter('Condição',p.hp)+btn('Localizar','focus49('+p.id+')','link')+(p.phase===0?btn('Recolher','recall49('+p.id+')','wide'):'')+'</article>').join('')||'<p>Nenhuma unidade deslocada.</p>')+
 btn('Dissuasão e negociação nuclear','panel46(2)','worldLink')+btn('Mapa de tropas','troopMap()','worldLink')
}
function alertLevel49(){
 show('Nível de alerta','<p>A prontidão aumenta a cada mês. O custo sai do Tesouro até voltar à vigilância.</p>'+['Vigilância · sem custo','Atenção · +2 por 1 bi/mês','Mobilização · +4 por 2 bi/mês'].map((v,i)=>btn(v,'state49().alert='+i+';persist();hub49(1)','card')).join(''))
}
function reserve49(){
 const g=state49(),d=defense()
 if(g.reserve<5000)return toast('Aguarde a formação de novos reservistas.')
 if(!paySimple(2))return
 g.reserve-=5000
 d.units.push({id:++d.serial,size:5000,location:null,gear:null,alias:'Reserva'})
 persist();render()
}
function make49(){
 const j=+$('#craft49').value,n=+$('#qty49').value,z=+$('#sea49').value
 if(!craft49.includes(j)||!Number.isInteger(n)||n<1||n>100)return toast('Escolha entre 1 e 100 unidades.')
 const {cost}=productionOrder(j,n)
 show('Confirmar produção','<p>'+n+' × '+arsenal[j]+' · '+(unlimited()?'MOD sem custo':'R$ '+cost+' bi')+'. As unidades ficarão no estoque até você autorizar o envio.</p>'+actions(btn('Cancelar','modal.close()'),btn('Confirmar produção','finish49('+j+','+n+','+z+')','gold')))
}
function finish49(j,n,z){
 if(!canPay(productionOrder(j,n).cost))return toast('Saldo insuficiente.')
 produceUnit(j,n)
 $('#craft49').value=j;$('#qty49').value=n;$('#sea49').value=z
}
function deploy49(){
 const g=state49(),r=republic(),zone=+$('#sea49').value,kind=+$('#craft49').value,qty=+$('#qty49').value
 if(!Number.isInteger(qty)||qty<1||qty>100||!sea49[zone]||!craft49.includes(kind))return toast('Escolha entre 1 e 100 unidades.')
 if(qty>r.equipment[kind])return toast('Estoque insuficiente. Use Produzir quantidade selecionada.')
 if(!paySimple(2))return
 r.equipment[kind]-=qty
 g.zone=zone
 const p={id:++g.serial,zone,kind,qty,phase:0,due:s.m+3,hp:100}
 g.patrols.push(p)
 record46('Patrulha · '+sea49[zone][0],qty+' × '+arsenal[kind])
 incoming38(-2,'Missão iniciada em '+sea49[zone][0]+'. Retorno previsto para '+date(p.due+1)+'.')
 persist();focus49(p.id)
}
function recall49(id){
 const p=state49().patrols.find(u=>u.id===id)
 if(!p||p.phase)return
 p.phase=1;p.due=s.m+1;modal.close();persist();render()
}
function position49(p){
 const [,region,x,y]=sea49[p.zone]
 if(p.phase===2)return [0,580,536]
 if(p.phase===1)return [region,x+(580-x)*.25,y+(536-y)*.25]
 return [region,x,y]
}
let tracked49
function focus49(id){
 const p=state49().patrols.find(u=>u.id===id)
 if(!p)return
 tracked49=id
 const [region,a,b]=position49(p)
 modal.close();resetView();layer=14;area=region;zoom=1.65
 x=(centers[area][0]-a)*zoom;y=(centers[area][1]-b)*zoom-65
 go(0)
}
function inspect49(id){
 const p=state49().patrols.find(u=>u.id===id)
 if(!p)return
 show(sea49[p.zone][0],'<h3>'+p.qty+' × '+arsenal[p.kind]+'</h3>'+meter('Condição',p.hp)+'<p>'+phase49[p.phase]+' até '+date(p.due)+'</p>'+(!p.phase?btn('Recolher agora','recall49('+id+')','wide'):'')+btn('Sala de guerra','hub49(1)','gold wide'))
}
function fleetMonth49(){
 const g=state49()
 g.reserve=Math.min(10000,g.reserve+500)
 s.dev.readiness=s.dev.readiness.map(n=>clamp(n+2*g.alert))
 for(const p of g.patrols){
  if(!p.phase)p.hp-=20
  if(p.phase===2)p.hp=clamp(p.hp+30)
  if(s.m<p.due)continue
  if(!p.phase){p.phase=1;p.due=s.m+1;s.a[3]=clamp(s.a[3]+2)}
  else if(p.phase===1){p.phase=2;p.due=s.m+Math.max(1,Math.ceil((100-p.hp)/30))}
  else{p.phase=3;republic().equipment[p.kind]+=p.qty}
  incoming38(-2,sea49[p.zone][0]+' · '+p.qty+' × '+arsenal[p.kind]+'. '+(['','Missão concluída. Estamos voltando.','Chegamos à base. Revisão até '+date(p.due)+'.','Recuperação concluída. Unidades disponíveis.'][p.phase]))
 }
 g.patrols=g.patrols.filter(p=>p.phase<3)
}
function routes49(){
 if(![0,4,6,14].includes(layer))return ''
 const rows={}
 const missions=state49().patrols.slice().sort((a,b)=>Number(b.id===tracked49)-Number(a.id===tracked49))
 return missions.map(p=>{
  const [,a,b]=position49(p)
  const air=air49(p.kind),key=p.phase===2?'base':p.zone+'-'+p.phase,n=rows[key]||0
  rows[key]=n+1
  const scale=Math.min(3.6,1.75/zoom),direction=Math.atan2(536-b,580-a)
  const dx=Math.cos(direction)*68,dy=Math.sin(direction)*40
  const path=p.phase===1?'M'+(-dx)+' '+(-dy)+'L'+dx+' '+dy:'M-68 0C-68 -40 68 -40 68 0S-68 40 -68 0'
  const model=air?'<path d="M24 0L5 -4 -7 -20 -11 -19 -6 -4 -20 -7 -17 0 -20 7 -6 4 -11 19 -7 20 5 4Z" fill="#e8f5ff" stroke="#123553" stroke-width="2"/><circle cx="8" r="3" fill="#249763"/>':'<path d="M-25 -7H10L25 0 10 7H-25Z" fill="#557283" stroke="#16374a" stroke-width="2"/><path d="M-15 -4H6V4H-15Z" fill="#d2e2e7"/><circle r="4" fill="#16663e"/><path d="M-28 -5L-44 -9M-28 5L-44 9" stroke="white" stroke-width="2"/>'
  const art=p.phase===2?unitArt(p.kind):movingEvent(path,model,air?7:17,'auto')
  const label=p.qty+' '+(p.qty===1?['Tanque','Caça','Submarino','Drone','Porta-aviões','Fragata','Helicóptero'][p.kind]:arsenal[p.kind])+' · '+(p.phase===1?'Retorno':p.phase===2?'Base ':'')+(p.phase===1?'':p.hp+'%')
  return '<g class="country fleet49" onclick="inspect49('+p.id+')" transform="translate('+a+' '+b+') scale('+scale+') translate(0 '+(Math.ceil(n/2)*(n%2?84:-84))+')"><title>'+arsenal[p.kind]+' · '+phase49[p.phase]+'</title><ellipse rx="71" ry="32" fill="#05406619" stroke="#13607b" stroke-dasharray="5 4"/>'+art+'<rect x="-80" y="18" width="160" height="18" rx="7" fill="#062b42"/><text y="31" text-anchor="middle" style="font:bold 11px system-ui;stroke:none;fill:white">'+label+'</text></g>'
 }).reverse().join('')
}
