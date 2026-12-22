const qualities40=['Econômico','Equilibrado','Ultra']
const quality40=()=>Number(localStorage.getItem('mandato.gfx')??1)
function graphics40(){
 show('Gráficos e animações',qualities40.map((n,i)=>btn((quality40()===i?'✓ ':'')+n+'<br><small>'+['Mapa vetorial e menos efeitos','Luzes urbanas, tráfego e cenas','Mais luzes e tráfego intenso'][i]+'</small>','localStorage.setItem(\'mandato.gfx\','+i+');modal.close();render()','card')).join('')+btn('Cenas · '+(localStorage.skip40?'Desligadas':'Ativas'),'if(localStorage.skip40)delete localStorage.skip40;else localStorage.skip40=1;graphics40()','wide')+btn('Ciclo de luz e clima','hub37(6)','link'))
}
function air40(){
 if(![0,4,5,14].includes(layer))return ''
 const q=quality40(),a=expansion().alert
 let art=''
 const travel=(x,y,path,model,d)=>'<g transform="translate('+x+' '+y+')">'+movingEvent(path,model,d,'auto')+'</g>'
 const army=s.budget[0],fleet=republic().equipment
 if(layer!==5&&q){
  const jet='<g transform="rotate(90) scale(.82)"><path d="M0 -26L5 -5L20 7V11L4 6L4 14L9 19H-9L-4 14L-4 6L-20 11V7L-5 -5Z" fill="#e8e9df" stroke="#27384c" stroke-width="2"/><path fill="#31a079" d="M-4 8H4V14H-4Z"/></g>'
  if(army>2||fleet[1])art+=travel(0,0,'M515 413Q480 235 310 187Q230 245 515 413',jet+(s.dev.funds[1]>4||fleet[1]>5?'<g transform="translate(-28 24)">'+jet+'</g>':''),17)
  if(army>=4||s.dev.funds[0]>0||fleet[4])art+=travel(0,0,'M473 729Q790 560 790 337Q812 620 473 729','<path d="M-14 -7L-75 -14M-14 6L-75 14" stroke="#bdeff8" stroke-opacity=".6" stroke-width="3"/><path fill="#82939c" stroke="#172737" d="M-25 -8H20L31 0L20 8H-25Z"/><path stroke="white" stroke-dasharray="6 3" d="M-23 0H22"/><rect x="-11" y="-7" width="14" height="5" fill="#172839"/>',49)
  if(s.dev.funds[0]>=4||fleet[2])art+=travel(0,0,'M825 280Q840 460 661 608Q850 395 825 280','<ellipse rx="26" ry="6" fill="#071722" stroke="#8197a1"/><rect width="9" height="7" x="-6" y="-9" fill="#11202e"/>',35)
  if(patrolActive()||frontierClosed())art+=travel(0,0,'M179 224L176 314L275 351L176 314L179 224',unitArt(0),24)
  if(q===2&&layer!==14&&army>6)art+=reserveArt()
 }
 if(joint()||s.budget[1]>5||layer===5){
  art+=travel(0,0,'M503 545Q547 402 640 484Q578 570 503 545','<path d="M-27 -4L0 0L-27 4Z" fill="#f8b943"/><ellipse rx="16" ry="9" fill="#243850" stroke="white" stroke-width="2"/><path d="M-21 0H21M0 -21V21" stroke="#ddeaff" stroke-width="3">'+(moving()?'<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur=".25s" repeatCount="indefinite"/>':'')+'</path>',12)
 }
 if(republic().action===s.m)art+='<g transform="translate(410 340)"><rect width="114" height="32" rx="6" fill="#195345"/><text x="57" y="22" font-size="17" text-anchor="middle">Campanha</text></g>'
 if(s.security<40||republic().action===s.m||world().challenge){
  art+='<g transform="translate(450 392)">'+Array.from({length:13},(_,j)=>'<g class="crowd40" style="animation-delay:-'+j*.14+'s" transform="translate('+(j%5*10)+' '+Math.floor(j/5)*10+')"><circle r="4" fill="#e1ab76"/><path d="M0 4v8" stroke="'+(j%2?'#ffc44e':'#04c582')+'" stroke-width="7"/></g>').join('')+'<path d="M0 4V-23H36V-8H0" fill="#ffcd68" stroke="#183141"/></g>'
 }
 if(a){
  const [,x,y]=weather37[a.i]
  if([0,1,5].includes(a.i))art+='<g transform="translate('+x+' '+y+')">'+Array.from({length:8+8*q},(_,j)=>'<path class="drop40" style="animation-delay:-'+j*.11+'s" d="M'+(j*37%124-62)+' '+(j*13%58-62)+'l-6 14" stroke="#bdefff" stroke-width="3"/>').join('')+'</g>'
 }
 const fires=[]
 if(a?.i===3||s.inbox.some(o=>o[1]==='Queimadas na Amazônia'))fires.push(a?.i===3?[370,453]:[327,197])
 for(const w of world().wars)if(w.stage===2)fires.push(capitals[w.a],capitals[w.b])
 if(defense().war)fires.push(capitals[defense().war.i])
 for(const [x,y] of fires)art+='<g transform="translate('+x+' '+y+')"><circle class="blast40" r="24" fill="#ff8e31"/>'+Array.from({length:5},(_,j)=>'<circle class="smoke40" style="animation-delay:-'+j*.63+'s" cx="'+j*4+'" cy="-18" r="15" fill="#493f39"/>').join('')+'</g>'
 for(const [i,p] of Object.entries(expansion().works))if(!p.done){
  const [x,y]=place44(i),h=10+32*(s.m-p.start)/(p.end-p.start)
  art+='<g transform="translate('+x+' '+y+')"><rect x="-9" y="-'+h+'" height="'+h+'" width="18" fill="#c1d6d1" stroke="#293f46"/><path d="M14 0V-52H-24V-37M14 -52l-19 10h28" stroke="#f5bb4d" stroke-width="3" fill="none"/></g>'
 }
 return '<g pointer-events="none" class="'+(moving()?'fx40':'')+'">'+art+'</g>'
}
const films40=['Posse presidencial','Assinatura presidencial','Declaração de guerra','Lançamento espacial','Escândalo de corrupção','Tentativa de golpe']
function scene40(i,detail){
 if(!moving()||localStorage.skip40||!quality40())return
 const visuals=[
 '<path d="M12 86h216v9H12zM95 12h19v72H95zM119 12h19v72h-19zM25 79q30 -48 60 0zM150 54q35 55 70 0z"/><path class="sash40" stroke="#4ac583" stroke-width="8" d="M95 20l43 48"/>',
 '<rect x="68" width="105" height="98" fill="#efebd7"/><path stroke="#334048" d="M81 22h78M81 34h78M81 46h55"/><path class="sign40" fill="none" stroke="#125476" stroke-width="2" d="M80 78q36 -40 10 1l23 -9 -6 14 46 -15"/><path class="pen40" d="M82 78l6 -15 53 -51 9 8 -54 52Z" stroke="#785528"/>',
 '<path stroke="#d48a6d" d="M60 19l120 63M60 82l120 -63" stroke-width="6"/><circle class="alarm40" cx="120" cy="50" r="29" fill="#f75e28"/>',
 '<g class="rocket40"><path d="M110 61V26L120 6L130 26V61L143 78L120 70L97 78Z"/><path fill="#ff632e" d="M112 70l8 31 8 -31Z"/></g>',
 '<rect x="48" y="14" width="144" height="78" rx="5"/><path d="M48 14l72 53 72 -53" fill="#b18c4b"/><circle class="alarm40" cx="120" cy="58" r="16" fill="#ad4228"/>',
 '<path d="M55 38L120 6L185 38ZM60 85H180V94H60ZM75 44H90V81H75ZM110 44H125V81H110ZM145 44H160V81H145Z"/><path class="alarm40" fill="#f24f34" d="M105 0L137 38L114 55L135 100L99 53L121 35Z"/>']
 const el=document.createElement('div');el.className='film40';el.innerHTML='<svg viewBox="0 0 240 100" fill="#ffdc8f">'+visuals[i]+'</svg><small>MANDATO　·　'+date(s.m)+'</small><strong>'+films40[i]+'</strong>'+escapeText(detail)
 document.querySelector('.film40')?.remove()
 ;(modal.open?modal:document.body).append(el)
 setTimeout(()=>el.remove(),3300)
}
