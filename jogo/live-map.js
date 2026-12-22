// A câmera é local à tela. Notícias nunca deslocam o mapa automaticamente.
let watching='', previousView=null
const keyOf=c=>c.a+'-'+c.b
const phaseColor=['#29877c','#c47a15','#c53936','#087766']
const frontColor=['#c1e2d5','#f6d090','#ea9883','#8acdb3']
function liveFronts(){
 const w=world()
 return w.wars.filter(c=>c.stage||w.seconds-(c.updated??-100)<60)
}
function advanceFronts(){
 const w=world()
 const active=w.wars.filter(c=>c.stage)
 if(!w.intense&&!active.length){
  tryCrisis()
 }else if(!active.length||w.intense&&active.length<2&&w.round%4===3){
  w.wars=w.wars.filter(c=>c.stage)
  startConflict()
 }else{
  const c=active.reduce((a,b)=>(a.updated??-1)<=(b.updated??-1)?a:b)
  changeFront(c)
 }
}
function mapTicker(){
 if(defense().war&&!watching)return campaignBanner()
 const fronts=liveFronts()
 const c=fronts.find(c=>keyOf(c)===watching)||fronts.slice().sort((a,b)=>(b.updated||0)-(a.updated||0))[0]
 if(!c)return btn('Mundo Vivo · Sem conflitos ativos','go(22)','worldLink')
 const index=world().wars.indexOf(c),selected=watching===keyOf(c)
 const detail=c.stage===2?'Rotas afetadas':c.stage===3?'Cessar-fogo em debate':c.stage===1?c.cause:'Combates encerrados'
 return `<div class="liveStrip" style="--phase:${phaseColor[c.stage]}">
 <button class="focusFront" onclick="focusFront(${index})">
 <span class="phase">${stages[c.stage]} · ${c.heat}% ${c.delta?signed(c.delta)+' p.p.':''}</span>
 <strong>${crisisName(c)}</strong><small>${selected?detail:'Localizar no mapa ↗'}</small></button>
 <div>${btn('Detalhes','frontDetail('+index+')','frontInfo')}${fronts.length>1?btn('Próxima ›','nextFront('+index+')','nextFront'):''}</div></div>`
}
function nextFront(index){
 const fronts=liveFronts(),c=fronts[(fronts.indexOf(world().wars[index])+1)%fronts.length]
 if(c)focusFront(world().wars.indexOf(c))
}
function focusFront(i){
 const c=world().wars[i]
 if(!c)return
 if(!previousView)previousView={x,y,zoom,area,layer}
 watching=keyOf(c);Globo61.fechar()
 const [a,b]=capitals[c.a],[u,v]=capitals[c.b]
 area=regionOf(c.a);layer=0
 zoom=Math.max(.42,Math.min(2.05,330/Math.max(1,Math.abs(a-u),Math.abs(b-v))))
 x=(centers[area][0]-(a+u)/2)*zoom
 y=(centers[area][1]-(b+v)/2)*zoom+36
 map()
}
function leaveFocus(){
 if(previousView)({x,y,zoom,area,layer}=previousView)
 clearFocus();map()
}
function clearFocus(){previousView=null;watching=''}
function frontDetail(i){
 const c=world().wars[i]
 if(!c)return
 const pair=[c.a,c.b].map(n=>meter(cn(n)+' · estabilidade',world().stability[n])).join('')
 const notes=['Delegações assinaram uma trégua.','Os governos trocam alertas diplomáticos.','O conflito encarece energia e alimentos. Contratos de exportação podem sofrer interrupções.','As delegações negociam uma trégua.']
 show(crisisName(c),'<p>Simulação · '+c.cause+'</p>'+meter(stages[c.stage],c.heat)+'<p>'+notes[c.stage]+'</p>'+pair+'<p>Brasil · '+(c.position||'Sem posição oficial')+'</p>'+actions(btn('Localizar','modal.close();focusFront('+i+')'),btn('Posição do Brasil','modal.close();go(22)','gold')))
}
function focusScale(){return Math.min(3,Math.max(.35,1.15/zoom))}
function frontArt(c,i){
 const [a,b]=capitals[c.a],[u,v]=capitals[c.b]
 const dx=u-a,dy=v-b,dist=Math.max(1,Math.hypot(dx,dy))
 const cx=(a+u)/2,cy=(b+v)/2,scale=focusScale()
 const color=phaseColor[c.stage],hot=c.stage===2
 const arc=(h)=>'M'+a+' '+b+' Q'+(cx-dy/dist*h)+' '+(cy+dx/dist*h)+' '+u+' '+v
 const route=arc(0)
 const vehicle=hot?'<path fill="#583c3b" stroke="white" stroke-width="2" d="M-17 -8H6L16 1V8H-17Z"/><circle cx="-10" cy="9" r="4"/><circle cx="10" cy="9" r="4"/>':'<path d="M17 0L-12 -10L-7 0L-12 10Z" stroke="white" stroke-width="2" fill="'+color+'"/>'
 const travel=(path,offset)=>moving()?`<g><animateMotion path="${path}" dur="${hot?5:8}s" begin="-${offset}s" repeatCount="indefinite" rotate="auto"/><g transform="scale(${scale})">${vehicle}</g></g>`:''
 const ring=(x,y)=>`<g transform="translate(${x} ${y}) scale(${scale})"><circle r="13" class="ripple" stroke="${color}" stroke-width="3" fill="none"/><circle r="8" fill="${color}" stroke="white" stroke-width="3"/></g>`
 const smoke=hot?[-14,0,12].map((n,j)=>`<circle class="frontSmoke" cx="${n}" cy="-16" r="11" fill="#573f41" style="animation-delay:-${j*.8}s"/>`).join(''):''
 return `<g class="conflict" data-phase="${c.stage}" style="--phase:${color}">
 <g pointer-events="none"><path d="${route}" stroke="white" stroke-width="5" vector-effect="non-scaling-stroke" opacity=".75" fill="none"/><path class="frontLine" d="${route}" stroke="${color}" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-dasharray="7 5" fill="none"/>
 ${ring(a,b)+ring(u,v)+travel(route,1)}${hot?travel('M'+u+' '+v+' Q'+(cx+dy*.24)+' '+(cy-dx*.24)+' '+a+' '+b,3):''}</g>
 <g transform="translate(${cx} ${cy}) scale(${scale})" class="frontDecor" pointer-events="none"><title>${crisisName(c)}</title>${smoke}<circle class="ripple" stroke="${color}" stroke-width="3" r="24" fill="none"/></g><g transform="translate(${cx} ${cy}) scale(${scale})" role="button" class="country" tabindex="0" aria-label="${crisisName(c)}" onclick="frontDetail(${i})" onkeydown="if(event.key==='Enter')frontDetail(${i})"><title>${crisisName(c)} · ${stages[c.stage]}</title>
 <circle r="36" fill="transparent"/><circle r="21" fill="${color}" stroke="white" stroke-width="3"/><text text-anchor="middle" y="9" style="fill:white;stroke:none;font:bold 26px Arial">${['✓','!','×','↔'][c.stage]}</text></g></g>`
}
function frontTickerUpdate(){
 const el=$('#worldNews')
 if(el)el.innerHTML=mapTicker()
}
function newsDetail(){
 const w=world(),n=w.bulletin.i
 show(cn(n),meter('Estabilidade',w.stability[n])+'<p>'+escapeText(w.events.find(e=>e.title.includes(cn(n)))?.text||'Atualização regional')+'</p>'+btn('Relações bilaterais','partner('+n+')','gold'))
}
