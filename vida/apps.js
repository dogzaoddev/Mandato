// Aplicativos com cara própria. Cada assunto mora em um lugar só e os atalhos antigos levam para ele.
const SAT80=0,ESP80=1,NUC80=2,ONU80=3,LAB80=4,MEGA80=5,EST80=6,CON80=7
const APPS80=[9,8,18,19,20,21,22,23]
apps51[9]=['Satélites','#3a3f9e','M8 3L12 7L8 11L4 7ZM16 11L20 15L16 19L12 15ZM10 9L14 13M5 15A5 5 0 0 0 9 19M3 17A7 7 0 0 0 7 21',()=>ir80(SAT80)]
apps51[8]=['Espionagem','#141c1b','M3 11H21M6 11L8 5H16L18 11M4 16A3 3 0 1 0 10 16A3 3 0 1 0 4 16M14 16A3 3 0 1 0 20 16A3 3 0 1 0 14 16M10 16H14',()=>ir80(ESP80)]
apps51.push(
 ['Nuclear','#b8930c','M12 10A2 2 0 1 0 12 14A2 2 0 1 0 12 10M12 3A9 9 0 0 1 19.8 7.5L15 10.3M4.2 7.5A9 9 0 0 1 12 3M9 10.3L4.2 7.5M9 17.2L12 21L15 17.2M4.2 16.5L9 13.7M19.8 16.5L15 13.7',()=>ir80(NUC80)],
 ['Assembleia','#2f78b7','M3 19A9 9 0 0 1 21 19M7 19A5 5 0 0 1 17 19M12 4V7M5 8L7 10M19 8L17 10M2 21H22',()=>ir80(ONU80)],
 ['Laboratório','#0d8f86','M9 3H15M10 3V9L4 19Q3 21 6 21H18Q21 21 20 19L14 9V3M7 15H17',()=>ir80(LAB80)],
 ['Megaobras','#1f5fa8','M3 21H21M6 21V8L18 4V21M6 12H18M6 16H18M10 7V21M14 6V21',()=>abrirObras88('mega')],
 ['Estúdio','#c02f4b','M4 7H15V17H4ZM15 11L21 7V17L15 13M7 10H8',()=>ir80(EST80)],
 ['Constituição','#7b5a2b','M6 3H17Q19 3 19 5V21H8Q6 21 6 19ZM6 19Q6 17 8 17H19M10 7H15M10 11H15',()=>ir80(CON80)])
apps51[24]=['Clique','#c2418a','M4 7H8L10 4H14L16 7H20V19H4ZM12 9.500A3.500 3.500 0 1 0 12 16.500A3.500 3.500 0 1 0 12 9.500',()=>telaClique()]
apps51[25]=['Sussurro','#3b3450','M12 4C7 4 3 7 3 11C3 13 4 15 6 16V20L10 17.500C16 18.500 21 15.500 21 11C21 7 17 4 12 4ZM8 10H9.500V12H8ZM14.500 10H16V12H14.500Z',()=>telaForum98()]
apps51[26]=['Eventos','#3056c9','M7 4H17V9A5 5 0 0 1 7 9ZM7 5H4V7A3 3 0 0 0 7 10M17 5H20V7A3 3 0 0 1 17 10M12 14V18M8 20H16M9 18H15',()=>telaEventos100()]
schemes52[28]=['#2a1512','#ff9c86'];schemes52[27]=['#15131c','#ff7a90'];schemes52[8]=['#050d0b','#4dffa6'];schemes52[9]=['#070a1f','#9fb4ff']
schemes52[16]=['#0c1a2e','#e8c987'];schemes52[17]=['#1c1a2b','#ffd98a']
schemes52[18]=['#15130a','#ffd21f'];schemes52[19]=['#0d2740','#8fd0ff'];schemes52[20]=['#03201f','#3ff0d8'];schemes52[21]=['#0c3466','#bfe0ff'];schemes52[22]=['#170b12','#ff5f7d'];schemes52[23]=['#efe2c4','#7a3b12']
const PASTAS80=[['Principais',[0,1,28,26,24,27,25,16]],['Poder no mundo',[17,13,19,18]],['Defesa e agências',[4,8,10,5]],['Obras e ciência',[11,15,9,20]],['Governo',[12,14,23,6,7]],['Público e ajustes',[2,22,3]]]
let modo80=null
function ir80(k,modo=0){modal.close();tab=34;filter=k;modo80=modo;render();$('aside').scrollTop=0}
// Endereços antigos: [aba, filtro] → [app, parte].
function desviar80(){
 const f=filter,a={15:[SAT80,1],25:[SAT80,0],20:[ESP80,0],14:[NUC80,1]}[tab]||
  (tab===23&&f===3?[ESP80,2]:tab===30&&f===2?[NUC80,0]:tab===31?{2:[ONU80,0],3:[ESP80,1],4:[LAB80,0],5:[EST80,0]}[f]:tab===27?{3:[MEGA80,0],4:[SAT80,1],6:[CON80,0]}[f]:null)
 if(a){tab=34;filter=a[0];modo80=a[1]}
}
const pagina80=()=>'<div class="tela80 t80'+filter+'">'+[paginaSat80,paginaEsp81,paginaNuc82,paginaOnu82,paginaLab82,()=>'',paginaEst82,paginaCon82][filter]()+'</div>'
const sede80=i=>btn('Verba e sede · '+agencyName(i),'agencyTab('+agencySections.findIndex(a=>a[1]===i)+')','link wide')
function pastas80(){
 const e=phoneState()
 return PASTAS80.map(([nome,l])=>'<section class="pasta80"><h3>'+nome+'</h3><div class="apps38">'+l.map(j=>{
  const a=apps51[j],n=j===0?e.unread:j===1?s.unread:j===16?novas68():j===24?(clique95().visto||0)+novas97():j===25?novos98():j===28?hoje127().length:j===26?s.vida?.ev?.novo||0:j===17?imperio74().rebeldes.length:j===8?Number(!!state49().intruder):j===11?vida().prontasNovas||0:j===15?eco87().ped.length:0
  return btn(appIcon51(a)+(n?'<em>'+n+'</em>':'')+'<span>'+a[0]+'</span>','launch51('+j+')','app51')
 }).join('')+'</div></section>').join('')
}

// ---- Planisfério: arrasta para os lados, toca em país e desenha por cima ----
const Plano80=(()=>{
 const K=1.72,LARG=360*K,ALT=138*K
 let c,ctx,o,w=0,dpr=1,off=null,formas=null,meio=-40,ultimo=0
 const xy=(lon,lat)=>[(lon+180)*K,(80-lat)*K]
 const geo=(mx,my)=>[mx/16-80,10-my/16]
 function base(){
  formas??=terras94().map(([id,d])=>({id,i:pais94(id),p:new Path2D(d)}))
  off=document.createElement('canvas');off.width=LARG*dpr;off.height=ALT*dpr
  const x=off.getContext('2d');x.scale(dpr,dpr)
  x.strokeStyle=o.grade;x.lineWidth=.5
  for(let a=0;a<=360;a+=30){x.beginPath();x.moveTo(a*K,0);x.lineTo(a*K,ALT);x.stroke()}
  for(let b=-10;b<138;b+=30){x.beginPath();x.moveTo(0,b*K);x.lineTo(LARG,b*K);x.stroke()}
  x.setTransform(dpr*K/16,0,0,dpr*K/16,dpr*100*K,dpr*70*K);x.lineWidth=5;x.strokeStyle=o.borda
  for(const f of formas){x.fillStyle=o.cor(f.id==='BRA'?-1:f.i>=0?f.i:null);x.fill(f.p);x.stroke(f.p)}
 }
 const tela=(lon,lat)=>{const [a,b]=xy(lon,lat);let d=a-(meio+180)*K;d=((d+LARG/2)%LARG+LARG)%LARG-LARG/2;return [w/2+d,b]}
 function quadro(t){
  if(!c?.isConnected){c=null;return}
  requestAnimationFrame(quadro)
  if(document.hidden||modal.open||t-ultimo<(moving()?70:900))return
  ultimo=t
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=o.mar;ctx.fillRect(0,0,w,ALT)
  const x0=w/2-(meio+180)*K
  for(let k=-1;k<=1;k++)if(x0+k*LARG<w&&x0+(k+1)*LARG>0)ctx.drawImage(off,x0+k*LARG,0,LARG,ALT)
  o.desenhar(ctx,Date.now()/1000,tela,w,ALT)
 }
 function em(lon,lat){const mx=(lon+80)*16,my=(10-lat)*16;ctx.save();ctx.setTransform(1,0,0,1,0,0);const f=formas.find(f=>ctx.isPointInPath(f.p,mx,my));ctx.restore();return f}
 return {geo,em,centrar(lon){meio=lon},get vivo(){return !!c?.isConnected},
  montar(el,op){
   o=op;w=el.clientWidth||330;dpr=Math.min(2,devicePixelRatio||1);el.width=w*dpr;el.height=ALT*dpr;el.style.height=ALT+'px';ctx=el.getContext('2d')
   const antes=c?.isConnected;c=el;base();ultimo=0;if(!antes)requestAnimationFrame(quadro);else ultimo=0
   let p=null
   el.onpointerdown=e=>{p={x:e.clientX,m:meio,andou:false};try{el.setPointerCapture(e.pointerId)}catch{}}
   el.onpointermove=e=>{if(!p)return;const d=e.clientX-p.x;if(Math.abs(d)>5)p.andou=true;meio=((p.m-d/K+540)%360)-180;ultimo=0}
   el.onpointerup=e=>{if(p&&!p.andou){const r=el.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;if(!o.tocar(px,py,tela)){const lon=((px-w/2)/K+meio+540)%360-180,f=em(lon,80-py/K);if(f)o.pais?.(f.id==='BRA'?-1:f.i)}}p=null}
   el.onpointercancel=()=>p=null
  }}
})()
const onde80=i=>Plano80.geo(...(i<0?seats[9]:capitals[i]))
function montar80(){
 const el=$('#plano80');if(!el||tab!==34)return
 if(filter===SAT80)montarSat80(el);else if(filter===ESP80)montarEsp81(el)
}
