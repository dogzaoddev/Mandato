const capitals=[[346,714],[381,718],[361,564],[190,425],[48,353],[95,86],[209,22],[149,694],[349,51],[397,67],[24,163]]
const places={
 'Ônibus lotados':['Recife',720,289],
 'Internet nas escolas':['Curitiba',492,567],
 'Fila nos hospitais':['Belém',504,182],
 'Rondas nos bairros':['Goiânia',491,427],
 'Frete para o Norte':['Manaus',320,211],
 'Visita a Recife':['Recife',720,289],
 'Enchentes no Sul':['Porto Alegre',459,640]
}
let markers=[],motion=localStorage.getItem('mandato.motion')!=='off'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const moving=()=>motion&&!reduced.matches
reduced.onchange=()=>{if($('#world'))map()}
function toggleMotion(){
 motion=!motion
 localStorage.setItem('mandato.motion',motion?'on':'off')
 map()
}
function atlasDetails(i){
 const m=markers[i]
 show(m.city,m.items.map(([title,action])=>btn(escapeText(title)+'　›','modal.close();'+action,'card')).join(''))
}
function flight(i,active){
 const [a,b]=capitals[i]
 const path='M515 413 Q'+((515+a)/2+75)+' '+((413+b)/2-65)+' '+a+' '+b
 const color=active?'#107c67':'#3359a7'
 return `<g pointer-events="none"><path d="${path}" stroke="white" opacity=".65" stroke-width="6" fill="none"/><path d="${path}" stroke="${color}" stroke-width="3" stroke-dasharray="8 7" fill="none"/>${moving()?`<path fill="${color}" stroke="white" stroke-width="1.5" d="M16 0L-9 -11L-5 0L-9 11Z"><animateMotion dur="${5+i%3}s" rotate="auto" repeatCount="indefinite" path="${path}"/></path>`:''}</g>`
}
function signals(){
 markers=[]
 let routes='',effects=''
 function add([city,a,b],title,action,tone,symbol){
  let m=markers.find(m=>m.city===city)
  if(!m){m={city,a,b,tone,symbol,items:[]};markers.push(m)}
  m.items.push([title,action])
 }
 effects+=landscape(add)+safetySprites()
 const capital=[expansion().works[3]?.done?'Nova capital':'Brasília',...seats[9]]
 const route=(i,title,action,active)=>{
  routes+=flight(i,active)
  add([neighbors[i][1],...capitals[i]],title,action,active?'#08735e':'#3456a0','+')
 }
 s.countries.forEach((c,i)=>{if(c[2]===s.m||c[3]===s.m)route(i,c[2]===s.m?'Missão diplomática realizada':'Acordo comercial aprovado','partner('+i+')',true)})
 const laws=s.laws.filter(l=>l.start===s.m&&['Em vigor','Sob contestação'].includes(l.status))
 if(laws.length)add(capital,'Medidas publicadas neste mês ('+laws.length+')','go(1)','#a0650c','⚖')
 s.inbox.forEach(([source,title,,,j],i)=>{
  const action='eventView('+i+')'
  if(j!=null){if(i<6)return route(j,title,action,false);return}
  if(places[title]||source==='Ruas'||source==='STF'){
   add(places[title]||capital,title,action,'#ba4939','!')
   if(source==='Defesa Civil')effects+='<g transform="translate(460 600)" pointer-events="none"><path fill="#487998" stroke="white" stroke-width="2" d="M-24 0a12 12 0 0 1 4-23a19 19 0 0 1 37-2a13 13 0 1 1 5 25Z"/>'+[-15,0,15].map((n,k)=>`<path class="rain" style="animation-delay:-${k*.26}s" d="M${n} 3l-5 11" stroke="#23659a" stroke-width="4"/>`).join('')+'</g>'
  }
 })
 const bills=s.inbox.filter(e=>e[0]==='Congresso')
 if(bills.length)add(capital,'Propostas do Congresso ('+bills.length+')','go(2)','#926013','★')
 if(done(5)){
  effects+=`<g pointer-events="none"><path d="M200 510Q480 -80 807 430" fill="none" stroke="#426481" stroke-dasharray="3 9" stroke-width="2"/><g transform="${moving()?"":"translate(650 278)"}">${moving()?'<animateMotion dur="16s" repeatCount="indefinite" path="M200 510Q480 -80 807 430"/>':''}<g transform="rotate(28)" stroke="white" stroke-width="2"><path fill="#134473" d="M-30 -10h21v20h-21zM9 -10h21v20H9z"/><rect x="-9" y="-14" width="18" height="28" rx="4" fill="#db972e"/></g></g></g>`
  add(['Alcântara',571,198],'Satélite nacional em órbita','go(6)','#274c79','✦')
 }
 if(layer>=6)return '<g class="'+(moving()?'liveMap':'')+'">'+worldSignals()+'</g>'
 if(layer===5)return '<g class="'+(moving()?'liveMap':'')+'">'+safetySprites()+'</g>'
 if(layer===3||layer===4)return '<g class="'+(moving()?'liveMap':'')+'">'+facilities()+worldSignals()+'</g>'
 return '<g class="'+(moving()?'liveMap':'')+'">'+routes+effects+markers.map(({a,b,city,tone,symbol,items},i)=>`<g class="signal" style="color:${tone}" transform="translate(${a} ${b})" role="button" tabindex="0" aria-label="${city} • ${escapeText(items[0][0])}" onclick="atlasDetails(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();atlasDetails(${i})}"><title>${city} · ${escapeText(items[0][0])}</title><circle r="30" fill="transparent"/><circle class="ripple" r="18" style="animation-delay:-${i*.45}s" fill="none" stroke="currentColor" stroke-width="3"/><circle class="core" r="17" fill="currentColor" stroke="white" stroke-width="3"/><text text-anchor="middle" y="7" style="fill:white;stroke:none;font-size:22px;font-weight:bold">${items.length>1?items.length:symbol}</text></g>`).join('')+facilities()+worldSignals()+'</g>'
}

// O trajeto está em coordenadas do mapa. Quando pausado, cada veículo fica em um ponto da rota.
function sprite(kind,label,action,art,point,path='',seconds=10){
 const flight=path&&moving()
 return `<g class="sprite ${kind}" role="button" tabindex="0" aria-label="${label}" onclick="${action}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();${action}}" transform="${flight?'':'translate('+point+')'}"><title>${label}</title>${flight?'<animateMotion dur="'+seconds+'s" path="'+path+'" repeatCount="indefinite"/>':''}<circle r="28" fill="transparent"/><g transform="scale(${layer===0&&['citycar','reinforcement','ship'].includes(kind)?.72:1})">${art}</g></g>`
}
function frontierClosed(){
 const law=s.laws.findLast(l=>l.id===0&&!patrolText(l.body)&&['Em vigor','Sob contestação'].includes(l.status))
 return !!law&&law.v[6]<0
}
function landscape(add){
 let out=''
 const closed=frontierClosed()
 if(closed){
  const edge=land.BRA.split(' 471.9,129.6')[0]
  out+='<g class="frontier" fill="none" pointer-events="none"><path stroke="#bf3438" stroke-width="6" d="'+edge+'"/><path stroke="#ffbf96" stroke-width="2" stroke-dasharray="6 12" d="'+edge+'"/></g>'
  add(['Controle de fronteiras',193,293],'Entrada suspensa · Ver leis','go(1)','#b62e31','×')
 }
 const trade=s.countries.some(c=>c[2]===s.m||c[3]===s.m)
 const vessel='<path fill="#fff" stroke="#234460" stroke-width="2" d="M-21 0v-17h10v17Z"/><path fill="#e39d36" d="M-9 -12H3V0H-9Z"/><path fill="#b53b39" d="M5 -12H17V0H5Z"/><path d="M-27 -2H28L17 12H-19Z" fill="#123453" stroke="white" stroke-width="2"/><path d="M-28 15h48m-42 6h21" stroke="white" stroke-width="3" stroke-linecap="round"/>'
 if(!closed||trade){
  out+=sprite('ship','Porto de Santos · Comércio exterior','go(3)',vessel,'673 609','M555 562 Q665 664 803 588 Q665 664 555 562',24)
  if(trade||s.gdp>=3)out+=sprite('ship','Porto de Suape · Comércio exterior','go(3)',vessel,'771 380','M805 461 Q749 419 726 312 Q749 419 805 461',19)
 }
 const level=Math.min(4,Math.max(0,Math.ceil(s.gdp)))
 for(const [a,b] of [[534,537],[589,514],[720,289],[320,211],[664,366],[459,640],[515,413]]){
  if(!level)break
  out+='<g class="lights" style="animation-delay:-'+(a%5)*.49+'s" transform="translate('+a+' '+b+')" pointer-events="none"><circle r="'+(8+level*4)+'" fill="#ffe38c" opacity=".38"/>'
  for(let i=0;i<level*3;i++){
   const r=9+i*1.35
   out+='<circle cx="'+r*Math.cos(i*2.4)+'" cy="'+r*Math.sin(i*2.4)+'" r="2.6" fill="#fffad0" stroke="#d49426"/>'
  }
  out+='</g>'
 }
 if(s.security<50||s.inbox.some(e=>e[1]==='Rondas nos bairros')){
  const car='<path fill="#f9fcfd" stroke="#18334c" stroke-width="3" d="M-22 7V-4L-12 -6L-7 -14H9L15 -5L23 -2V7Z"/><path fill="#194969" d="M-5 -11H7L11 -5H-9Z"/><path d="M-20 2H20" stroke="#195985" stroke-width="4"/><rect class="siren" x="-6" y="-21" width="12" height="6" rx="2" fill="#dc4844"/><circle cx="-13" cy="8" r="5"/><circle cx="13" cy="8" r="5"/>'
  out+=sprite('police','Patrulhamento · Segurança abaixo da meta ou pedido de reforço','go(6)',car,'457 455','M419 469 Q458 468 492 430 Q458 468 419 469',10)
  if(s.security<35)out+=sprite('police','Patrulhamento no Sudeste','go(6)',car,'576 479','M522 505 Q565 439 619 477 Q565 439 522 505',12)
 }
 const protest=s.inbox.findIndex(e=>e[1]==='Protestos nas capitais')
 if(protest>=0){
  out+='<path d="M421 358L473 404" stroke="#5d6566" stroke-width="12"/><path d="M421 358L473 404" stroke="#fff" stroke-dasharray="6 4" stroke-width="2"/>'
  const tractor='<path fill="#f2ad3b" stroke="#634821" stroke-width="2" d="M-21 4V-20H0V-6H24V7Z"/><path fill="#244560" d="M-17 -16H-4V-6H-17Z"/><path d="M14 -6V-16" stroke="#283343" stroke-width="4"/><circle cx="-13" cy="6" r="12" fill="#263133" stroke="#fff" stroke-width="2"/><circle cx="-13" cy="6" r="5" fill="#f3bf5b"/><circle cx="17" cy="10" r="8" fill="#263133" stroke="white" stroke-width="2"/>'
  out+=sprite('tractor','Protesto · Rodovia bloqueada','eventView('+protest+')',tractor,'445 379','M433 374L455 389L433 374',6)
 }
 const fire=s.inbox.findIndex(e=>e[1]==='Queimadas na Amazônia')
 if(fire>=0){
  for(let i=0;i<Math.min(5,1+s.m-s.fireStart);i++){
   const flame='<g class="flame" style="animation-delay:-'+i*.3+'s"><path fill="#e24b21" stroke="#fff2ce" stroke-width="2" d="M0 17Q-23 12 -12 -12L-5 -4L0 -25Q30 10 0 17Z"/><path fill="#ffdb56" d="M0 15Q-10 10 1 -5Q13 11 0 15Z"/></g>'
   out+=sprite('fire','Foco de queimada · Analisar pedido','eventView('+fire+')',flame,[[359,265],[316,282],[401,249],[282,250],[382,299]][i].join(' '))
  }
 }
 if(s.launchMonth===s.m){
  const rocket='<path class="flame" fill="#ff963e" d="M-7 15L0 48L7 15Z"/><path d="M-12 0L-20 20L0 14L20 20L12 0" fill="#cd4532"/><path fill="white" stroke="#17435e" stroke-width="2" d="M0 -28Q15 -16 9 16H-9Q-15 -16 0 -28Z"/><circle r="6" cy="-6" fill="#328ab6"/>'
  out+=sprite('rocket','Lançamento em Alcântara · Programa espacial','go(6)',rocket,'605 112','M571 198Q588 84 690 -70',7)
 }
 return out
}
