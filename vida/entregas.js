// Avisa no celular quando qualquer obra ou projeto fica pronto e leva direto para começar outro.
const ICONE85={base:'🪖',local:'🏥',bairro:'🏙',turma:'🎓',cidade:'🏗',nacional:'🏭',mega:'🌉',espaco:'🚀',tec:'🧪',rede:'🛰',empresa:'🏢',agencia:'🏛',compra:'📦',producao:'🌾'}
// Tudo o que está em andamento agora. pronto() diz se a obra terminou, parada() se foi abandonada.
function vivas85(){
 const l=[],e=expansion(),r=republic(),g=state49(),o=orbit(),add=(tipo,j,t,lugar,fim,pronto,parada)=>l.push({tipo,j,t,lugar,fim,pronto,parada})
 r.regions.forEach((u,i)=>{
  if(u.work!=null){const j=u.work;add('local',j,localWorks[j],provinces[i],s.m+1,()=>u.work==null)}
  if(u.training51!=null)add('turma',null,'Turma de formação',provinces[i],u.training51,()=>u.training51==null)})
 for(const b of service().works)add('base',null,'Base militar',provinces[b.i],b.end,()=>r.bases.includes(b.i))
 for(const p of Object.values(g.cities))if(!p.done&&!p.abandoned)add('bairro',p.j,districts49[p.j],provinces[p.i],p.end,()=>p.done,()=>p.abandoned)
 for(const b of s.dev.build)if(b.left)add(b.id<4?'cidade':b.id>=9?'espaco':'nacional',b.id,plans[b.id][0],b.id<4?hubs[b.city][0]:'',s.m+b.left,()=>!b.left)
 for(const [i,p] of Object.entries(e.works))if(!p.done)add(+i===4||i>=8&&i<14?'espaco':'mega',+i,builds37[i][0],'',p.end,()=>p.done)
 for(const [j,p] of Object.entries(g.tech))if(!p.done)add('tec',+j,tech49[j][0],'',p.end,()=>p.done)
 for(const [i,f] of council44().sites.entries())if(f.stage==='building')add('empresa',i,'Fábrica · '+firms44[i][0],provinces[f.r],f.end,()=>f.stage==='built')
 for(const i of s.running)if(!done(i)){const v=Math.floor(s.budget[i]/projects[i][3]);add('agencia',i,agencies[i][0]+' implantada','',v?s.m+Math.ceil((projects[i][2]-s.progress[i])/v):null,()=>done(i))}
 for(const z of eco87().obras){const x=setor87(z.i,z.j);add('producao',z.j+x.n,x.n,provinces[z.i],z.fim,()=>!eco87().obras.includes(z))}
 if(o.launch){const n=o.covered.length;add('rede',null,'Internet por satélite','9 estados',o.launch,()=>o.covered.length>n)}
 for(const p of s.safety.orders)add('compra',p.i,'Entrega · '+supplies[p.i][0],'',p.due,()=>!s.safety.orders.includes(p))
 return l
}
const juntar85=l=>{const g=new Map();for(const x of l){const k=x.tipo+'|'+x.j+'|'+(x.fim??'');if(!g.has(k))g.set(k,{...x,lugares:[]});if(x.lugar)g.get(k).lugares.push(x.lugar)}return [...g.values()]}
const lugares85=(l,n=6)=>l.length>n?l.slice(0,n).join(', ')+' e mais '+(l.length-n):l.join(', ')
function conferir85(antes){
 const v=vida(),limpa=x=>({m:s.m,tipo:x.tipo,j:x.j,t:x.t,l:x.lugares}),p=juntar85(antes.filter(x=>x.pronto()).map(x=>({...x,fim:0}))).map(limpa),q=juntar85(antes.filter(x=>x.parada?.()).map(x=>({...x,fim:0}))).map(x=>({...limpa(x),parou:1}))
 if(!p.length&&!q.length||s.fora)return
 v.prontas=[...q,...p,...(v.prontas||[])].slice(0,40);v.prontasNovas=(v.prontasNovas||0)+p.length+q.length
 avisar85([...q,...p])
}
let espera85=null
function avisar85(l){
 if(l)espera85={l:[...(espera85?.jogo===s?espera85.l:[]),...l],jogo:s}
 if(!espera85||espera85.jogo!==s){espera85=null;return}
 // Cenas ao vivo não são interrompidas. O aviso sai logo depois.
 if($('#palco72')||live82||document.body.classList.contains('opening'))return
 const x=espera85.l,soma=l=>l.reduce((a,o)=>a+Math.max(1,o.l.length),0),n=soma(x.filter(o=>!o.parou)),q=soma(x.filter(o=>o.parou));espera85=null
 const box=document.createElement('div');box.id='aviso85';box.setAttribute('role','status')
 box.innerHTML=btn('<small>🏗 Obras · agora</small><strong>'+[n&&n+(n>1?' obras concluídas':' obra concluída'),q&&q+(q>1?' obras pararam':' obra parou')].filter(Boolean).join(' · ')+'</strong><span>'+escapeText(x.slice(0,3).map(o=>o.t.replace('Entrega · ','')+(o.l.length?' em '+lugares85(o.l,3):'')).join(' · ')+(x.length>3?' e mais '+(x.length-3):''))+'</span><em>Toque para ver e começar outra</em>','abrir85()')+'<button aria-label="Dispensar aviso">×</button>'
 box.lastElementChild.onclick=tirar85
 tirar85();caixa85=box;ate85=Date.now()+12000;Som.tocar('lei');setTimeout(manter85,250)
}
// O aviso acompanha a janela que estiver na frente, até alguém tocar ou o tempo acabar.
let caixa85=null,ate85=0
function tirar85(){caixa85?.remove();caixa85=null}
function manter85(){
 if(!caixa85)return
 if(Date.now()>ate85||$('#palco72')||document.body.classList.contains('opening'))return tirar85()
 // Janela aberta para ler ou decidir não é coberta. O aviso espera ela fechar.
 if(modal.open&&!modal.querySelector('.handset')){caixa85.remove();ate85=Date.now()+12000;return}
 const h=modal.open?modal:device52?.host||document.body;if(caixa85.parentNode!==h)h.append(caixa85)
}
setInterval(()=>{if(espera85)avisar85();manter85()},700)
function abrir85(){tirar85();launch51(11);choose52('mode',2)}
// Botão para começar outra igual ou abrir o app certo.
function outra85(o){
 const lote={local:1,turma:1,base:1,bairro:1,cidade:1}[o.tipo]
 if(o.parou)return btn('Retomar a obra','abrirObras88(\'tudo\',1)','wide')
 if(lote){const n=livres84(obra84(o.tipo,o.j)).length;return n?btn('Construir em outros lugares · '+n+' livres',"escolher84('"+o.tipo+"',"+(o.j??'null')+')','gold wide'):'<small>Já existe em todos os lugares.</small>'}
 const [t,f]={mega:['Ver outras megaobras','abrirObras88(\'mega\')'],espaco:['Próxima missão espacial','ir80(0,1)'],tec:['Próximo projeto','ir80(4)'],rede:['Lançar mais satélites','ir80(0,2)'],empresa:['Negociar outra empresa','go(29)'],agencia:['Abrir a agência','agencyTab('+agencySections.findIndex(a=>a[1]===o.j)+')'],compra:['Comprar mais','go(21)'],producao:['Ver a produção dos estados','launch51(15)'],nacional:o.j>=7?['Ver energia','ir80(2,1)']:['Ver indústria','abrirObras88(\'nacional\')']}[o.tipo]
 return btn(t,f,'gold wide')
}
function prontas85(){
 const v=vida(),l=v.prontas||[],novas=v.prontasNovas||0;if(novas){v.prontasNovas=0;persist()}
 tirar85()
 return btn('＋ Começar uma obra nova','abrirObras88()','wide')+(l.map((o,k)=>'<article class="pronta85 '+(k<novas?'nova85':'')+'"><i>'+(o.parou?'⚠️':emoji85(o))+'</i><div><small>'+(k<novas?'NOVO · ':'')+date(o.m)+'</small><h3>'+escapeText(o.t)+(o.parou?' · parada':'')+'</h3>'+(o.l.length?'<p>'+(o.l.length>1?o.l.length+' lugares: ':'')+escapeText(lugares85(o.l,8))+'</p>':'')+(k<Math.max(novas,8)?outra85(o):'')+'</div></article>').join('')||'<p>Quando uma obra terminar, ela aparece aqui e o celular te avisa.</p>')
}
function andamento85(){
 const l=juntar85(vivas85()).sort((a,b)=>(a.fim??999)-(b.fim??999))
 return l.map(o=>'<article class="pronta85"><i>'+emoji85(o)+'</i><div><small>'+(o.fim==null?'PARADA POR FALTA DE VERBA':'PRONTA EM '+date(o.fim).toUpperCase()+' · '+(o.fim-s.m<=1?'MÊS QUE VEM':'FALTAM '+(o.fim-s.m)+' MESES'))+'</small><h3>'+escapeText(o.t)+'</h3>'+(o.lugares.length?'<p>'+escapeText(lugares85(o.lugares,8))+'</p>':'')+'</div></article>').join('')||'<p>Nada em andamento.</p>'
}
