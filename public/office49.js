const hubs49=['Gabinete','Sala de guerra','Organização Mundial','Inteligência','Tecnologia','Redes','Cidades']
function hub49(j=0){
 modal.close();tab=31;filter=j;render();$('aside').scrollTop=0
}
function page49(){
 return (filter?btn('‹ Gabinete presidencial','hub49()','link'):'')+[office49,room49,assembly49,intel49,science49,studio49,cities49][filter]()
}
function office49(){
 const g=state49(),r=risks49()[0],rain=g.rain
 return '<h2>Gabinete presidencial</h2><div class="office49">'+
 '<svg viewBox="0 0 400 288" aria-label="Escritório em Brasília"><defs>'+
 '<linearGradient id="wall49" x2="0" y2="1"><stop stop-color="#493229"/><stop offset="1" stop-color="#936348"/></linearGradient>'+
 '<linearGradient id="day49" x2="0" y2="1"><stop stop-color="#5ba5ca"/><stop offset="1" stop-color="#ffdfac"/></linearGradient></defs>'+
 '<path fill="url(#wall49)" d="M0 0H400V288H0Z"/><rect x="87" y="0" width="224" height="173" fill="url(#day49)"/>'+
 '<rect class="sky49" x="87" width="224" height="173" fill="#0f2044"/><circle cx="267" cy="34" r="13" fill="#fff6ba"/>'+
 '<path fill="#496478" d="M87 124H124V108H142V125H170V98H184V125H294V114H311V173H87Z"/>'+
 '<path fill="#f4e5c9" d="M115 133H288V142H115ZM192 56H202V131H192ZM205 56H215V131H205ZM136 128Q154 92 174 128ZM227 106Q250 152 274 106Z"/>'+
 (rain?'<g class="rain49" stroke="#e0f0ff" opacity=".65">'+Array.from({length:85},(_,j)=>'<path d="M'+(95+j*31%210)+' '+(j*53%145)+'l-4 10"/>').join('')+'</g>':'')+
 '<path stroke="#302b25" stroke-width="7" d="M87 0V173M311 0V173M159 0V161M244 0V161M87 16H311"/>'+
 '<path fill="#503a33" d="M0 166H400V288H0Z"/><path fill="#083f36" d="M49 30L69 42 87 182 46 163 19 185Z"/><path fill="#ffd45e" d="M54 54L74 100 50 142 30 111Z"/><circle cx="52" cy="100" r="15" fill="#16395c"/>'+
 '<rect x="141" y="140" width="121" height="96" rx="24" fill="#12232c" stroke="#c0905e" stroke-width="4"/>'+
 '<path fill="#a97549" stroke="#4e3027" stroke-width="4" d="M42 189H363L407 262H-7Z"/><path fill="#42291e" d="M0 262H400V288H0Z"/>'+
 '<g fill="#0c1821" stroke="#dab887" stroke-width="2"><rect x="252" y="133" width="96" height="64" rx="6"/><rect x="312" y="39" width="81" height="57" rx="4"/><rect x="48" y="189" width="40" height="54" rx="6" transform="rotate(17 68 216)"/></g>'+
 '<path fill="#255165" d="M259 140H341V188H259ZM318 45H387V90H318Z"/><path fill="none" stroke="#5de0b6" stroke-width="3" d="M268 178L286 157 301 164 333 146"/>'+
 '<path fill="#eee7cf" d="M137 207L197 199 226 237 160 250Z"/><path d="M157 215L191 210M162 222L197 216M167 229L201 223" stroke="#756653" stroke-width="2"/>'+
 '<path fill="#171e24" d="M252 196H348L363 210H241Z"/><circle cx="66" cy="212" r="10" fill="#27b88b"/></svg>'+
 [['TV','hub37(0)',87,23],['Celular','phoneHome()',16,81],['Documentos','go(2)',46,85],['Relatórios','panel46()',76,73],['Cofre','vault49()',90,42],['Janela','clockMap43()',50,12]].map(([n,op,x,y])=>'<button style="left:'+x+'%;top:'+y+'%" onclick="'+op+'">'+n+'</button>').join('')+'</div>'+
 '<small>Brasília · '+timeText43(lightMinutes43())+(rain?' · Chuva':' · Céu aberto')+'</small>'+
 '<article class="focus46"><small>MAYA · BRIEFING</small><h3>'+escapeText(r.title)+'</h3><p>'+escapeText(r.action)+'</p>'+actions(btn('Ouvir Maya','chat37(-5)'),btn('Reunir equipe','chat37(-42)'))+'</article>'+
 (republic().news[0]?btn('TV · '+escapeText(republic().news[0].title),'desk(0)','worldLink'):'')+
 hubs49.slice(1).map((n,i)=>btn(n,'hub49('+(i+1)+')','worldLink')).join('')+
 btn('Chamadas recentes','calls49()','wide')
}
function vault49(){
 show('Cofre presidencial','<p>'+escapeText(wallet48())+'</p>'+btn('Falar com Lívia','chat37(-34)','wide'))
}
function calls49(){
 show('Chamadas recentes',state49().calls.map(c=>btn(date(c.m)+' · '+escapeText(who37(c.i)),'chat37('+c.i+')','card')).join('')||'<p>Nenhuma chamada atendida.</p>')
}
const districts49=['Centro tecnológico','Ferrovia e rodovia','Parque solar','Base e hangar','Terminal comercial','Universidade']
function cities49(){
 const g=state49()
 return '<h2>Cidades em transformação</h2><p>4 bi por obra · entrega em dois meses. As obras aparecem na camada Estados. Risco de corrupção acima de 70% pode paralisar a obra.</p>'+
 '<label>Estado<select id="uf49">'+provinces.map((u,i)=>'<option value="'+i+'">'+u+'</option>').join('')+'</select></label>'+
 districts49.map((d,j)=>btn(d+' · '+['Ciência +4','Empregos +8','Energia +4','Prontidão aérea +5','Empregos +10','Educação +12'][j],'district49('+j+')','card')).join('')+
 Object.entries(g.cities).map(([k,p])=>'<article><b>'+provinces[p.i]+' · '+districts49[p.j]+'</b><p>'+(p.abandoned?'Obra abandonada':p.done?'Em operação':'Entrega em '+date(p.end))+'</p>'+btn('Localizar','focusRegion('+p.i+')','link')+(p.abandoned?btn('Retomar · 1 bi','restart49('+k+')','wide'):'')+'</article>').join('')
}
function district49(j){
 const i=+$('#uf49').value,k=i*10+j,g=state49()
 if(g.cities[k])return toast('Projeto já registrado neste estado.')
 if(!paySimple(4))return
 g.cities[k]={i,j,end:s.m+2};persist();focusRegion(i)
}
function restart49(k){
 const p=state49().cities[k]
 if(!p.abandoned||!paySimple(1))return
 p.abandoned=false;p.checked=true;p.end=s.m+1;persist();render()
}
function cityArt49(){
 if(![0,3,13].includes(layer))return ''
 const paths=['M-10 7V-5H-3V7M0 7V-11H9V7','M-6 -10L-10 9M6 -10L10 9M0 -10V-4M0 1V7','M-11 4L-8 -6H10L7 4ZM0 4V9M0 -6V4M-10 -1H8','M-10 8V-3L0 -10L10 -3V8ZM-4 8V0H4V8','M-11 -1H11L6 6H-6ZM0 -1V-10L7 -4H0','M-10 7H10M-7 3V-3M0 3V-3M7 3V-3M-10 -6L0 -11L10 -6Z']
 return Object.values(state49().cities).map(p=>{
  const [a,b]=seats[p.i],x=a+(p.j%3-1)*32,y=b+31+Math.floor(p.j/3)*32
  const route=p.done&&p.j===1?'<g transform="translate('+a+' '+b+')" pointer-events="none"><path d="M-40 6Q0 22 40 -8" stroke="#575359" stroke-width="6" fill="none"/><path d="M-40 6Q0 22 40 -8" stroke="#fff" stroke-dasharray="3 3" fill="none"/>'+movingEvent('M-40 6Q0 22 40 -8','<rect x="-6" y="-3" width="12" height="6" rx="2" fill="#f7ba33"/>',7,'auto')+'</g>':''
  return route+'<g transform="translate('+x+' '+y+')" class="country" onclick="hub49(6)"><title>'+districts49[p.j]+'</title><rect x="-14" y="-14" width="28" height="28" rx="6" fill="'+(p.abandoned?'#9e4144':p.done?'#17665d':'#ba812f')+'"/><path d="'+(p.abandoned?'M-8 -8L8 8M-8 8L8 -8':paths[p.j])+'" fill="none" stroke="white" stroke-width="2"/></g>'
 }).join('')
}
function national49(){
 const g=state49()
 fleetMonth49()
 g.rain=Math.random()<.28
 for(const p of Object.values(g.cities)){
  if(p.done||p.abandoned||s.m<p.end)continue
  const u=republic().regions[p.i]
  if(s.dev.risk>70&&!p.checked&&Math.random()<.5){p.abandoned=true;incoming38(-7,u.uf+' · '+districts49[p.j]+' paralisada. Precisamos retomar a obra.');continue}
  p.done=true;u.growth++
  if(!p.j)s.science=clamp(s.science+4)
  if(p.j===1||p.j===4)u.jobs=clamp(u.jobs+(p.j===1?8:10))
  if(p.j===3)s.dev.readiness[2]=clamp(s.dev.readiness[2]+5)
  if(p.j===5)u.edu=clamp(u.edu+12)
  recordNews('Inauguração em '+u.uf,districts49[p.j],p.i)
 }
 for(const [j,p] of Object.entries(g.tech)){
  if(p.done||p.end>s.m)continue
  p.done=true
  if(+j===2)s.a[1]=clamp(s.a[1]+6)
  else s.science=clamp(s.science+[6,4,0,12,0][j])
  if(+j===4)for(const c of council44().sites)if(c.existing)c.exports=true
  headline(tech49[j][0],tech49[j][3])
 }
 const n=s.m-g.start
 if(n%5===2)report49(pick(neighbors.map((_,i)=>i)),true)
 if(n%9===3&&done(6)){g.intruder=true;incoming38(-4,'Identificamos um agente estrangeiro. A Central de inteligência aguarda sua decisão.')}
 const h=g.briefs.find(h=>!h.leak)
 if(g.intruder&&h&&Math.random()<.35){h.leak=true;post(6,'Documento vazado',h.claim+' A fonte ainda está sob investigação.');s.a[5]=clamp(s.a[5]-3)}
 if(n%4===2){
  const u=republic().regions.reduce((a,b)=>a.pop<b.pop?a:b)
  g.tag='#OlhaPro'+u.uf
  post(voices49,g.tag,'Apoio em '+u.pop+'% aqui. '+(u.protest?'Vamos à praça hoje!':'Qual será a próxima obra?'))
  if(u.pop<35&&!u.protest){u.protest=true;incoming38(-7,u.gov+' · Mobilização nas redes virou protesto em '+u.uf+'.')}
 }
 if(n%6===3)post(voices49+1,'#MemeDoPlanalto',balance()<0?'Eu abrindo o extrato do Tesouro e fechando antes de ver o saldo 🙈':'O Tesouro fechou no azul e o grupo da família já pediu uma ferrovia 😂')
 if(n%8===4){
  const i=pick(firms44.map((_,i)=>i).filter(i=>site44(i).existing||site44(i).stage==='built'))
  g.boycott={i,end:s.m+2};g.tag='#Boicote'+firms44[i][0].replaceAll(' ','')
  post(voices49,g.tag,'Movimento local exige mais contratações em '+provinces[site44(i).r]+'.')
 }
 if(g.boycott){
  if(g.boycott.end<=s.m)delete g.boycott
  else s.a[1]=clamp(s.a[1]-2)
 }
 messages49()
}
