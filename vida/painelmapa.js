// Informações do mapa em um painel lateral próprio. Embaixo ficam só Criar lei e Avançar mês.
// O painel só é redesenhado quando algo dele muda, e guarda a rolagem.
let aberto86=false
const ICO86='M12 3L21 8L12 13L3 8ZM3 12L12 17L21 12M3 16L12 21L21 16'
const svg86=(n=22)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+ICO86+'"/></svg>'
const nav86=()=>'<button class="nav86 '+(aberto86?'active':'')+'" aria-expanded="'+aberto86+'" onclick="alternar86()">'+svg86(24)+'Camadas</button>'
const largo86=()=>!compact50.matches
function alternar86(v=!aberto86){
 aberto86=v
 const p=$('#painel86');if(p)p.hidden=!v
 document.querySelectorAll('.nav86').forEach(b=>{b.classList.toggle('active',v);b.classList.toggle('on61',v);b.setAttribute('aria-expanded',v)})
 if(v){pintar86();p.scrollTop=0}
}
function pintar86(){
 const p=$('#painel86');if(!p||!s?.vida)return
 p.hidden=!aberto86;const y=p.scrollTop;paint50('painel86',html86());p.scrollTop=y
}
function html86(){
 const n=republic().news[0],a=expansion().alert&&!expansion().alert.help?expansion().alert:null,obj=linhaObjetivo(),w=defense().war
 const linha=w?btn('<b>Guerra</b> Brasil × '+escapeText(cn(w.i)),'forceDetail('+w.i+')'):a?btn('<b>Alerta</b> '+weather37[a.i][0],'hub37(6)'):btn('<b>Agora</b> '+(n?escapeText(n.title):'Central da República'),'desk()')
 const op=(t,on,f)=>'<button aria-pressed="'+on+'" onclick="'+f+'">'+t+'</button>'
 return '<div class="topo86"><h2>Informações do mapa</h2><button aria-label="Fechar informações do mapa" onclick="alternar86(false)">✕</button></div>'+
 '<div class="linha61">'+linha+(obj&&!w?obj:'')+'</div>'+
 '<h3>O que o mapa mostra</h3><div class="lista86">'+CAMADAS61.map((t,i)=>op(t,layer===i,'camada86('+i+')')).join('')+'</div>'+
 '<h3>Cores</h3>'+legend44()+(layer===14?troopSummary():'')+
 '<h3>Região</h3><div class="lista86">'+areas.map((t,i)=>op(t,i===9?Globo61.ligado:!Globo61.ligado&&area===i,'regiao86('+i+')')).join('')+'</div>'+
 '<h3>Mais</h3><div class="lista86"><button class="time43" aria-label="Horário e iluminação do mapa" onclick="clockMap43()"></button>'+(reduced.matches?'':btn(motion?'Pausar animação':'Animar mapa','toggleMotion()'))+btn('Países','tradeDirectory()')+btn(joint()?'Ação conjunta':'Polícia','go(19)')+'</div>'
}
// No celular o painel fecha depois da escolha para o mapa aparecer. No computador ele fica ao lado.
function camada86(i){if(!largo86())alternar86(false);trocarCamada61(i)}
function regiao86(i){if(!largo86())alternar86(false);flyTo(i)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&aberto86&&!modal.open&&!device52)alternar86(false)})
document.addEventListener('pointerdown',e=>{if(aberto86&&!largo86()&&e.target.closest?.('#mapa61'))alternar86(false)},true)
