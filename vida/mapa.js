// Mapa: relação com cada país em cor, pontos agrupados, balões de reação, gestos e globo.
const RELACOES61={guerra:['#b8332f','Guerra'],hostil:['#d9695b','Hostil'],tenso:['#e8b264','Tenso'],neutro:['#d9d5c3','Neutro'],amigo:['#9fcfae','Amigo'],aliado:['#4fa886','Aliado']}
charts44[0]=Object.values(RELACOES61)
function relacao61(i){
 const a=s.countries[i][1],t=tension(i)
 return enemy(i)?'guerra':allied(i)?'aliado':t>=65||a<32||blocked(i)?'hostil':t>=42||a<45?'tenso':a>=64?'amigo':'neutro'
}
const ICONE61={alerta:'M12 4L21 19H3ZM12 10V14M12 16.5V17',protesto:'M4 10V14H8L16 19V5L8 10ZM19 9Q21 12 19 15',obra:'M4 20H20M7 20V5H18M7 9L11 5M15 5V10M12 10H18V14H12Z',base:'M12 3L20 6V12Q20 18 12 21Q4 18 4 12V6Z',tropa:'M4 14Q4 6 12 6Q20 6 20 14ZM3 17H21',empresa:'M3 20V10L9 13V10L15 13V5H20V20Z',guerra:'M5 5L19 19M19 5L5 19',missao:'M3 12L21 4L15 20L11 14Z',lei:'M12 4V20M7 20H17M5 7H19M5 7L2 14H8ZM19 7L16 14H22Z',pedido:'M4 5H20V16H11L6 20V16H4Z',clima:'M7 16H17A4 4 0 0 0 17 8A6 6 0 0 0 6 9A3.5 3.5 0 0 0 7 16ZM9 19V21M14 19V21',visita:'M4 13L9 8L12 11L15 8L20 13L14 18Z'}
const COR61={alerta:'#c8452f',protesto:'#c8452f',clima:'#b9641c',guerra:'#9d2b2b',pedido:'#a97412',lei:'#a97412',obra:'#ad6a1f',empresa:'#514292',base:'#1a5b50',tropa:'#1a5b50',missao:'#24568c',visita:'#24568c'}
const CAPITAIS61={AC:'Rio Branco',AL:'Maceió',AP:'Macapá',AM:'Manaus',BA:'Salvador',CE:'Fortaleza',DF:'Brasília',ES:'Vitória',GO:'Goiânia',MA:'São Luís',MT:'Cuiabá',MS:'Campo Grande',MG:'Belo Horizonte',PA:'Belém',PB:'João Pessoa',PR:'Curitiba',PE:'Recife',PI:'Teresina',RJ:'Rio de Janeiro',RN:'Natal',RS:'Porto Alegre',RO:'Porto Velho',RR:'Boa Vista',SC:'Florianópolis',SP:'São Paulo',SE:'Aracaju',TO:'Palmas'}
const GRANDES61=['USA','CAN','MEX','ARG','RUS','CHN','IND','AUS','ZAF','EGY','FRA','JPN','SAU','NGA','COL','PER','GBR','IDN']
let gaveta61=false,pontos61=[],grupos61=[],caixa61=null,k61=.5,offX61=0,offY61=0,larg61=0,alt61=0
const caminho61=(t,n=18)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(ICONE61[t]||ICONE61.pedido)+'"/></svg>'

// ---------- o que aparece no mapa principal ----------
function coletar61(){
 const p=[],r=republic(),e=expansion(),w=world(),d=defense(),sede=seats[9]
 const add=(x,y,tipo,titulo,acao,peso)=>{if(Number.isFinite(x)&&Number.isFinite(y))p.push({x,y,tipo,titulo,acao,peso})}
 for(const c of liveFronts()){const [a,b]=capitals[c.a],[u,v]=capitals[c.b];add((a+u)/2,(b+v)/2,'guerra',crisisName(c)+' · '+stages[c.stage],'frontDetail('+w.wars.indexOf(c)+')',c.stage===2?5:4)}
 if(d.war)add(...capitals[d.war.i],'guerra','Brasil × '+cn(d.war.i),'forceDetail('+d.war.i+')',6)
 for(const b of d.sites)add(...capitals[b.i],'base','Base brasileira · '+cn(b.i),'forceDetail('+b.i+')',2)
 s.inbox.forEach((ev,n)=>{
  const [src,titulo,,,j]=ev,urg=urgente61(ev),lugar=j!=null?capitals[j]:places[titulo]?places[titulo].slice(1):sede
  add(lugar[0],lugar[1],src==='Ruas'||src==='Defesa Civil'||src==='STF'?'alerta':'pedido',titulo,'eventView('+n+')',urg||src==='STF'||src==='Defesa Civil'?4:src==='Ruas'?3:2)
 })
 if(e.alert){const [n,a,b]=weather37[e.alert.i];add(a,b,'clima',n,'hub37(6)',5)}
 r.regions.forEach((u,i)=>{
  if(u.protest)add(...seats[i],'protesto','Protesto em '+CAPITAIS61[u.uf],'regional('+i+')',3)
  if(u.work!=null)add(...seats[i],'obra',localWorks[u.work]+' · '+u.uf,'regional('+i+')',1)
  if(r.bases.includes(i))add(...seats[i],'base','Base militar · '+u.uf,'regional('+i+')',1)
 })
 for(const [i,us] of troopStations())add(...seats[i],'tropa',men(us.reduce((n,u)=>n+u.size,0))+' militares · '+provinces[i],'garrisonInfo('+i+')',2)
 builds37.forEach((b,i)=>{if(e.works[i]||built37(i))add(...place44(i),'obra',b[0]+(built37(i)?' · pronta':' · em obra'),'pinInfo44('+i+')',built37(i)?1:2)})
 firms44.forEach((f,i)=>{const t=site44(i);if(t.existing||t.deal)add(...seats[t.r],'empresa',f[0]+' · '+provinces[t.r],'pinInfo44('+i+',true)',1)})
 for(const b of service().works)add(...seats[b.i],'obra',bLabel(b.i),'regional('+b.i+')',1)
 for(const [i,z] of Object.entries(service().unrest))if(annexed(+i)&&z.level>=40)add(...capitals[i],'protesto','Revolta em '+cn(+i),'territoryTalk('+i+')',4)
 for(const o of [...service().orders,...(service().emergency?[service().emergency]:[])]){const [a,b]=eventPoint(o);add(a,b,o.drill?'tropa':'alerta',o.drill?'Exercício militar':o.id?'Resgate em andamento':dutyName(o),'go(26)',o.id?2:4)}
 for(const m of r.missions)if(!m.result)add(...(m.to>=0?capitals[m.to]:seats[-m.to-1]),'missao',m.title,'desk(2)',2)
 for(const q of state49().patrols){const [,a,b]=position49(q);add(a,b,'missao',q.qty+' × '+arsenal[q.kind]+' em patrulha','inspect49('+q.id+')',2)}
 for(const v of strategy46().visits)if(capitals[v.i])add(...capitals[v.i],'visita','Visita oficial · '+cn(v.i),'partner('+v.i+')',2)
 const leis=s.laws.filter(l=>l.start===s.m&&['Em vigor','Sob contestação'].includes(l.status))
 if(leis.length)add(...sede,'lei',leis.length+(leis.length>1?' medidas publicadas':' medida publicada')+' neste mês','go(1)',2)
 pontos61=p
}
// ---------- posição na tela ----------
function medir61(){
 larg61=caixa61.clientWidth;alt61=caixa61.clientHeight
 k61=Math.min(larg61/840,alt61/850);offX61=(larg61-840*k61)/2;offY61=(alt61-850*k61)/2
}
function naTela61(mx,my){
 if(Globo61.ligado)return Globo61.projetar(mx,my)
 return [offX61+k61*(x+420+zoom*(mx-centers[area][0])),offY61+k61*(y+420+zoom*(my-centers[area][1])),true]
}
const escala61=()=>Globo61.ligado?Globo61.escala():zoom*k61/.46
function agrupar61(){
 const z=escala61(),min=Globo61.ligado?(z>.45?2:3):z<.62?4:z<.9?3:z<1.75?2:1
 grupos61=[]
 for(const p of pontos61.filter(p=>p.peso>=min).sort((a,b)=>b.peso-a.peso)){
  const [a,b,v]=naTela61(p.x,p.y)
  if(!v)continue
  const g=grupos61.find(g=>Math.hypot(g.a-a,g.b-b)<40)
  if(g)g.itens.push(p)
  else grupos61.push({a,b,x:p.x,y:p.y,itens:[p]})
 }
}
function reagiram61(){return vida().baloes=(vida().baloes||[]).filter(b=>Date.now()-b.em<300000)}
function pintarPontos61(){
 const el=$('#sobre61')
 if(!el)return
 medir61()
 const usados=[],livre=(a,b,l,h)=>!usados.some(u=>Math.abs(u[0]-a)<(u[2]+l)/2&&Math.abs(u[1]-b)<(u[3]+h)/2)
 let h=''
 if(layer===0){
  agrupar61()
  h+=grupos61.map((g,n)=>{
   const p=g.itens[0],q=g.itens.length
   usados.push([g.a,g.b,36,36])
   return '<button class="pt61 p'+Math.min(6,p.peso)+'" data-x="'+g.x+'" data-y="'+g.y+'" style="--c:'+COR61[p.tipo]+'" aria-label="'+escapeText(p.titulo).replaceAll('"','')+(q>1?' e mais '+(q-1):'')+'" onclick="abrirGrupo61('+n+')">'+caminho61(p.tipo)+(q>1?'<b>'+q+'</b>':'')+'</button>'
  }).join('')
  const baloes=reagiram61()
  // O balão cobre pontos, mas nunca outro balão.
  const postos=[]
  h+=baloes.map((b,n)=>{
   const [mx,my]=capitals[b.i],[a,c,v]=naTela61(mx,my)
   if(!v||a<30||a>larg61-30||c<90||c>alt61-120||postos.length>1||postos.some(q=>Math.abs(q[0]-a)<200&&Math.abs(q[1]-c)<92))return ''
   postos.push([a,c]);usados.push([a,c-62,200,70])
   return '<button class="balao61 '+(b.a-b.n<0?'mau61':'bom61')+'" data-x="'+mx+'" data-y="'+my+'" style="--d:'+Math.max(-88,Math.min(88,larg61/2-a>0?Math.max(0,110-a):Math.min(0,larg61-110-a)))+'px" onclick="lerBalao68('+b.i+')"><b>'+escapeText(cn(b.i))+'</b>'+escapeText(b.t.length>86?b.t.slice(0,84)+'…':b.t)+'</button>'
  }).join('')
 }
 // Nomes: os maiores primeiro, e só onde cabem.
 const z=escala61(),nomes=[]
 const nome=(mx,my,t,c,dy=0)=>{const [a,b,v]=naTela61(mx,my);if(!v||a<-20||a>larg61+20||b<-10||b>alt61+10)return;const l=t.length*7+8;if(!livre(a,b+dy,l,17))return;usados.push([a,b+dy,l,17]);nomes.push('<span class="'+c+'" data-x="'+mx+'" data-y="'+my+'" style="--y:'+dy+'px">'+escapeText(t)+'</span>')}
 nome(465,350,country37().toUpperCase(),'n61 br61',0)
 const ordem=neighbors.map((_,i)=>i).sort((a,b)=>GRANDES61.includes(neighbors[b][0])-GRANDES61.includes(neighbors[a][0]))
 for(const i of ordem){
  const g=GRANDES61.includes(neighbors[i][0]),sul=i<southCount
  if(!(Globo61.ligado?g||z>.8:sul?z>.6:g?z>.18:z>1.25))continue
  nome(sul?neighbors[i][4]:capitals[i][0],sul?neighbors[i][5]:capitals[i][1],cn(i)+([1,2,8,10,11].includes(layer)?' '+metric44(i):''),'n61',sul?0:12)
 }
 if(!Globo61.ligado&&z>1.7)provinces.forEach((u,i)=>nome(...seats[i],CAPITAIS61[u],'n61 cid61',22))
 el.innerHTML=nomes.join('')+h
 for(const b of el.children){b.mx=+b.dataset.x;b.my=+b.dataset.y}
 posicionar61();arcos61()
}
function posicionar61(){
 const el=$('#sobre61')
 if(!el)return
 for(const n of el.children){
  const [a,b,v]=naTela61(n.mx,n.my)
  n.style.transform='translate('+a.toFixed(1)+'px,'+b.toFixed(1)+'px)';n.style.visibility=v?'':'hidden'
 }
}
// Linha entre quem reagiu e Brasília.
function arcos61(){
 const el=$('#arcos61')
 if(!el)return
 const [u,v]=seats[9]
 el.innerHTML=layer||Globo61.ligado?'':reagiram61().slice(0,4).map(b=>{
  const [a,c]=capitals[b.i]
  return '<path vector-effect="non-scaling-stroke" class="arco61" stroke="'+(b.a-b.n<0?'#ff8a75':'#8ff0c2')+'" d="M'+a+' '+c+'Q'+(a+u)/2+' '+(Math.min(c,v)-Math.hypot(a-u,c-v)*.22)+' '+u+' '+v+'"/>'
 }).join('')
}
function abrirGrupo61(n){
 const g=grupos61[n]
 if(!g)return
 if(g.itens.length===1)return (0,eval)(g.itens[0].acao)
 const juntos=g.itens.every(p=>Math.hypot(p.x-g.x,p.y-g.y)<9)
 if(!juntos&&!Globo61.ligado&&zoom<4)return voarPara61(g.x,g.y,Math.min(6,zoom*2.1))
 show(g.itens.length+' pontos aqui',g.itens.map(p=>'<button class="card item61" onclick="modal.close();'+p.acao+'"><i style="background:'+COR61[p.tipo]+'">'+caminho61(p.tipo,16)+'</i><span>'+escapeText(p.titulo)+'</span></button>').join(''))
}
// Tocar no balão continua a conversa a partir do que o país disse.
function falar61pais(i){
 const v=vida(),b=v.baloes.find(b=>b.i===i),q=expansion().threads[i]??=[]
 v.baloes=v.baloes.filter(b=>b.i!==i)
 if(b&&!q.slice(-6).some(m=>m.t===b.t)){deIA=true;note37(i,b.t);deIA=false}
 persist();chat37(i);pintarPontos61()
}
function reagir61(i,t,a,n,acao=''){
 publicar68(i,limpo(t,600),a,n,limpo(acao,300))
 const v=vida()
 v.baloes=[{i,t:limpo(t,200),a,n,em:Date.now()},...(v.baloes||[]).filter(b=>b.i!==i)].slice(0,6)
 const p=[...document.querySelectorAll('#land50 path')].find(p=>p.country50===i)
 if(p){p.classList.remove('reagiu61');void p.getBoundingClientRect();p.classList.add('reagiu61');setTimeout(()=>p.classList.remove('reagiu61'),20000)}
 if(visible50()&&!modal.open)map()
}
// Uma fala do povo aparece por instantes na cidade de quem publicou.
function vozNoMapa61(p){
 if(tab!==0||layer||modal.open||!visible50()||p.thread||!$('#sobre61')||authors[p.author]?.[2]!=='Povo')return
 const bio=normalize(authors[p.author][1]),j=provinces.findIndex(u=>bio.includes(normalize(CAPITAIS61[u])))
 if(j<0)return
 const [a,b,v]=naTela61(...seats[j])
 if(!v||a<90||a>larg61-90||b<110||b>alt61-120)return
 const el=document.createElement('button')
 el.className='balao61 povo61';el.mx=seats[j][0];el.my=seats[j][1];el.style.setProperty('--d','0px')
 el.textContent=p.text.length>64?p.text.slice(0,62)+'…':p.text
 el.onclick=()=>discussion(p.uid)
 $('#sobre61').querySelectorAll('.povo61').forEach(x=>x.remove())
 $('#sobre61').append(el);posicionar61();setTimeout(()=>el.remove(),8000)
}
// ---------- desenho ----------
function initMap50(){
 $('#atlas').innerHTML='<div id="mapa61"><svg id="world" viewBox="0 0 840 850" aria-label="Mapa mundial"><g id="terrain"><g id="land50"></g><g id="borders50"></g><g id="states50" class="states40" stroke="#6ea78d" stroke-width="1" fill="#a9d8b5" pointer-events="none"></g><g id="light50"></g><g id="air50"></g><g id="names50"></g><g id="signals50"></g><g id="effects50"></g><g id="arcos61" fill="none" pointer-events="none"></g></g></svg><canvas id="globo61" hidden aria-label="Globo. Arraste para girar"></canvas><div id="sobre61"></div></div><div id="tools50"></div>'
 caixa61=$('#mapa61')
 const base=$('#land50')
 Object.entries(land).forEach(([id,d])=>{
  const i=neighbors.findIndex(n=>n[0]===id),p=document.createElementNS('http://www.w3.org/2000/svg','path')
  p.setAttribute('d',d);p.setAttribute('stroke','#5f7f80');p.setAttribute('stroke-width','1.2')
  if(i>=0){p.setAttribute('class','country');p.setAttribute('onclick','partner('+i+')')}
  p.country50=i;p.code50=id;base.append(p)
 })
 gestos61(caixa61)
 new ResizeObserver(()=>{if(visible50()&&$('#world')){medir61();if(Globo61.ligado)Globo61.medir();pintarPontos61()}}).observe(caixa61)
}
function corPais61(i){
 return layer===0?RELACOES61[relacao61(i)][0]:layer>=6&&layer<13?worldColor(i):layer<3?shade44(i):'#d9d5c3'
}
function map(){
 clearTimeout(zoomTimer50)
 dirty50=!visible50()
 if(dirty50){motion50();return}
 if(!$('#world'))initMap50()
 medir61()
 for(const p of $('#land50').children){
  const i=p.country50,cor=p.code50==='BRA'?'#a9d8b5':i>=0?corPais61(i):'#b9b8aa'
  if(p.getAttribute('fill')!==cor)p.setAttribute('fill',cor)
 }
 $('#atlas').classList.toggle('animated40',moving())
 paint50('borders50',zonesArt()+occupationArt())
 paint50('states50',statePaths())
 const lights=$('#light50')
 if(lights.quality50!==quality40()||lights.capital50!==seats[9][0]){lights.quality50=quality40();lights.capital50=seats[9][0];paint50('light50',lighting43())}
 $('#effects50').classList.toggle('liveMap',moving())
 const perto=escala61()>1.5
 if(layer===0){
  coletar61()
  paint50('air50',air40());paint50('names50','')
  // No mapa principal os desenhos são cenário. O toque fica nos pontos.
  paint50('signals50','<g pointer-events="none" class="'+(moving()?'liveMap':'')+'">'+landscape(()=>{})+(perto?safetySprites()+traffic46():'')+'</g>')
  paint50('effects50','')
 }else{
  paint50('air50',air40())
  paint50('names50','')
  paint50('signals50',layer>=13?'':signals())
  paint50('effects50',`${[3,4,13].includes(layer)?domesticArt()+militaryArt():''}${troopsArt()}${layer===14?militaryArt():''}${[4,6,7,14].includes(layer)?battlefieldArt():''}${layer===4?orbitalArt():''}${serviceArt()}${expansionArt()}${cityArt49()}${routes49()}`)
 }
 paint50('tools50',ferramentas61())
 updateLight43();transform();pintarPontos61();Globo61.atualizar();motion50()
}
const CAMADAS61=['Relações com o Brasil','PIB regional','Apoio externo','Obras públicas','Bases e agências','Segurança',...worldLayers,'Aprovação por estado','Tropas']
function ferramentas61(){
 const novas=posts68().filter(p=>!p.lida&&!p.mundo),fora=novas[0]
 const n=republic().news[0],alerta=expansion().alert&&!expansion().alert.help?expansion().alert:null,obj=typeof linhaObjetivo==='function'?linhaObjetivo():''
 const linha=defense().war?btn('<b>Guerra</b> Brasil × '+escapeText(cn(defense().war.i)),'forceDetail('+defense().war.i+')'):
  fora?btn('<span><b>'+escapeText(fora.i<0?'Responderam ao Brasil':cn(fora.i))+'</b>'+(novas.length>1?' e mais '+(novas.length-1):'')+' na Cúpula</span><span class="trecho68">'+escapeText(fora.t||fora.q)+'</span><em>Ler ›</em>','telaCupula('+fora.id+')','cupulaMapa68'):
  alerta?btn('<b>Alerta</b> '+weather37[alerta.i][0],'hub37(6)'):obj||btn('<b>Agora</b> '+(n?escapeText(n.title):'Central da República'),'desk()')
 return (previousView?'<button class="volta61" onclick="leaveFocus()">‹ Voltar</button>':'')+
 '<div class="lado61"><button class="cell40" aria-label="Abrir celular" onclick="phoneHome()"><svg width="20" height="24" viewBox="0 0 20 25" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="1" width="14" height="23" rx="3"/><path d="M8 20h4"/></svg>'+(expansion().unread?'<em>'+Math.min(99,expansion().unread)+'</em>':'')+'</button>'+
 '<button aria-label="'+(Globo61.ligado?'Voltar ao mapa plano':'Ver o globo')+'" aria-pressed="'+Globo61.ligado+'" class="'+(Globo61.ligado?'on61':'')+'" onclick="Globo61.alternar()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12H21M12 3Q5 12 12 21Q19 12 12 3"/></svg></button>'+
 '<button aria-label="Centralizar no Brasil" onclick="centralizar61()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="6"/><path d="M12 2V6M12 18V22M2 12H6M18 12H22"/></svg></button></div>'+
 '<div class="gaveta61 '+(gaveta61?'aberta61':'')+'"><button class="puxa61" aria-label="'+(gaveta61?'Fechar':'Abrir')+' opções do mapa" aria-expanded="'+gaveta61+'" onclick="gaveta61=!gaveta61;map()"><i></i></button><div class="linha61">'+linha+'</div>'+
 '<div class="extra61"><label>O que o mapa mostra<select aria-label="Camada do mapa" onchange="trocarCamada61(+this.value)">'+CAMADAS61.map((n,i)=>'<option value="'+i+'" '+(layer===i?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>Região'+regionMenu()+'</label>'+legend44()+
 '<div class="par61"><button class="time43" aria-label="Horário e iluminação do mapa" onclick="clockMap43()"></button>'+(reduced.matches?'':btn(motion?'Pausar animação':'Animar mapa','toggleMotion()'))+btn('Países','tradeDirectory()')+btn(joint()?'Ação conjunta':'Polícia','go(19)')+'</div>'+(layer===14?troopSummary():newsBar())+'<div id="worldNews">'+mapTicker()+'</div></div>'+
 '<div class="acoes61">'+btn('＋ Criar lei','createLaw()','gold')+btn('Avançar mês ›','advance()')+'</div></div>'
}
function verReacao61(i){const [a,b]=capitals[i];Globo61.ligado?Globo61.olhar(a,b):voarPara61(a,b,1.1)}
function trocarCamada61(n){
 layer=n
 if(n===14)return troopMap()
 if(n===13||n>=3&&n<=5){Globo61.fechar();resetView()}
 map()
}
function centralizar61(){Globo61.fechar();clearFocus();area=0;voarPara61(420,425,1)}
// ---------- movimento ----------
let voo61=null
function transform(){
 $('#terrain').setAttribute('transform',`translate(${x+420} ${y+420}) scale(${zoom}) translate(${-centers[area][0]} ${-centers[area][1]})`)
 posicionar61()
}
function limitar61(){
 // Mantém o centro da tela dentro do mundo.
 const cx=centers[area][0]-x/zoom,cy=centers[area][1]-y/zoom,a=Math.max(-1700,Math.min(4300,cx)),b=Math.max(-1250,Math.min(1250,cy))
 x=(centers[area][0]-a)*zoom;y=(centers[area][1]-b)*zoom
}
function voarPara61(mx,my,z){
 cancelAnimationFrame(voo61)
 const x0=centers[area][0]-x/zoom,y0=centers[area][1]-y/zoom,z0=zoom,t0=performance.now(),dur=moving()?620:1
 const passo=t=>{
  const p=Math.min(1,(t-t0)/dur),e=1-(1-p)**3
  zoom=z0*(z/z0)**e
  const cx=x0+(mx-x0)*e,cy=y0+(my-y0)*e
  x=(centers[area][0]-cx)*zoom;y=(centers[area][1]-cy)*zoom;transform()
  if(p<1)voo61=requestAnimationFrame(passo);else map()
 }
 voo61=requestAnimationFrame(passo)
}
function zoomEm61(f,px,py){
 const antes=zoom
 zoom=Math.max(.13,Math.min(7,zoom*f))
 const r=zoom/antes,ux=(px-offX61)/k61-420,uy=(py-offY61)/k61-420
 x=ux-(ux-x)*r;y=uy-(uy-y)*r
 limitar61();transform()
 clearTimeout(zoomTimer50);zoomTimer50=setTimeout(()=>{if(zoom<.17){const cx=centers[area][0]-x/zoom,cy=centers[area][1]-y/zoom;Globo61.abrir(cx,cy)}else map()},150)
}
function scaleMap(f){medir61();zoomEm61(f,larg61/2,alt61/2)}
function gestos61(el){
 const dedos=new Map()
 let andou=false,dist=0,vx=0,vy=0,ult=0,inercia=0,toque=0
 const meio=()=>{const p=[...dedos.values()];return p.length>1?[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2,Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])]:[...p[0],0]}
 const local=e=>{const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 el.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button)return
  cancelAnimationFrame(inercia);cancelAnimationFrame(voo61)
  if(!dedos.size)andou=false
  dedos.set(e.pointerId,local(e));vx=vy=0
  if(dedos.size===2){dist=meio()[2];andou=true;for(const id of dedos.keys())try{el.setPointerCapture(id)}catch{}}
 })
 el.addEventListener('pointermove',e=>{
  if(!dedos.has(e.pointerId))return
  const antes=meio(),de=dedos.get(e.pointerId),ate=local(e)
  if(!andou){
   if(Math.hypot(ate[0]-de[0],ate[1]-de[1])<7)return
   andou=true;try{el.setPointerCapture(e.pointerId)}catch{}
  }
  dedos.set(e.pointerId,ate)
  const m=meio(),dx=m[0]-antes[0],dy=m[1]-antes[1],t=performance.now()
  vx=dx/Math.max(8,t-ult)*16;vy=dy/Math.max(8,t-ult)*16;ult=t
  if(Globo61.ligado){
   if(dedos.size>1&&dist){Globo61.zoom(m[2]/dist);dist=m[2]}
   return Globo61.girar(dx,dy)
  }
  x+=dx/k61;y+=dy/k61
  if(dedos.size>1&&dist){const f=m[2]/dist;dist=m[2];return zoomEm61(f,m[0],m[1])}
  limitar61()
  if(!panFrame50)panFrame50=requestAnimationFrame(()=>{panFrame50=0;transform()})
 })
 const solta=e=>{
  if(!dedos.delete(e.pointerId))return
  dist=dedos.size>1?meio()[2]:0
  if(dedos.size||!andou)return
  if(performance.now()-ult>70)vx=vy=0
  const desliza=()=>{
   vx*=.92;vy*=.92
   if(Math.hypot(vx,vy)<.4){if(!Globo61.ligado)map();else pintarPontos61();return}
   if(Globo61.ligado)Globo61.girar(vx,vy);else{x+=vx/k61;y+=vy/k61;limitar61();transform()}
   inercia=requestAnimationFrame(desliza)
  }
  if(moving())desliza();else if(Globo61.ligado)pintarPontos61();else map()
 }
 el.addEventListener('pointerup',solta);el.addEventListener('pointercancel',solta)
 // Arrastar em cima de um país ou ponto não pode abrir nada.
 el.addEventListener('click',e=>{
  if(andou&&e.detail){e.stopPropagation();e.preventDefault();return}
  if(e.target.closest('#sobre61 button'))return
  if(Globo61.ligado)Globo61.tocar(...local(e))
 },true)
 el.addEventListener('wheel',e=>{e.preventDefault();const f=Math.exp(-e.deltaY*.0016);Globo61.ligado?Globo61.zoom(f):zoomEm61(f,...local(e))},{passive:false})
}
