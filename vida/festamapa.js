// Os grandes eventos vivos no mapa: obra, urna, jogo, corrida, show, tocha, aviões e festa do campeão.
const calmo101=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
const ponto101=(e,nome)=>{
 if(e.sede!=null&&e.sede!=='br')return capitals[e.sede]
 const c=CID100.find(c=>c[0]===(nome||e.cid?.[0]))||CID100[2];return seats[provinces.indexOf(c[1])]
}
const fogos101=n=>Array.from({length:n},(_,k)=>'<i class="fogo101" style="--x:'+[-30,28,0,-14,40][k]+'px;--y:'+[-58,-66,-84,-96,-44][k]+'px;--t:'+k*.55+'s;--c:'+['#ffd23f','#5fe09a','#ff7ab0','#7ac8ff','#fff'][k]+'"></i>').join('')
const ARTE101={
 bola:'<g class="feixe101 a"><path d="M14 26L-8 -20H22Z" fill="#fff6c9" opacity=".35"/></g><g class="feixe101 b"><path d="M66 26L58 -20H88Z" fill="#fff6c9" opacity=".35"/></g><ellipse cx="40" cy="46" rx="38" ry="19" fill="#dfe7f5"/><ellipse cx="40" cy="43" rx="35" ry="16" fill="#3a4c80"/><g class="pisca101" fill="#ffd23f"><circle cx="12" cy="40" r="1.700"/><circle cx="24" cy="31" r="1.700"/><circle cx="56" cy="31" r="1.700"/><circle cx="68" cy="41" r="1.700"/></g><g class="pisca101 d" fill="#fff"><circle cx="17" cy="35" r="1.700"/><circle cx="40" cy="28.500" r="1.700"/><circle cx="63" cy="35" r="1.700"/></g><ellipse cx="40" cy="47" rx="24" ry="9.500" fill="#33a35a"/><path d="M40 37.500V56.500M34 47a6 2.500 0 1 0 12 0a6 2.500 0 1 0 -12 0" stroke="#eaffee" fill="none"/><g class="quica101"><circle cx="40" cy="41" r="4.500" fill="#fff" stroke="#1b2552"/><path d="M40 38.500l2 1.500 -.8 2.300h-2.400l-.8 -2.300Z" fill="#1b2552"/></g>',
 pista:'<path id="P" d="M16 48C2 34 20 20 34 28S50 40 60 30S82 32 70 48S30 62 16 48Z" fill="#3f9a55" stroke="#22272f" stroke-width="10"/><path d="M16 48C2 34 20 20 34 28S50 40 60 30S82 32 70 48S30 62 16 48Z" fill="none" stroke="#fff" stroke-width=".8" stroke-dasharray="4 4"/><path d="M26 52l3 8M30 53l3 8" stroke="#fff" stroke-width="2"/>'+[['#ffd23f',0],['#ff5a5a',-.5],['#5fd0ff',-1.1]].map(([c,b])=>'<g><path d="M-6 -2.500H3L7 0L3 2.500H-6Z" fill="'+c+'" stroke="#10131a" stroke-width=".8"/><animateMotion dur="3.6s" begin="'+b+'s" repeatCount="indefinite" rotate="auto" path="M16 48C2 34 20 20 34 28S50 40 60 30S82 32 70 48S30 62 16 48Z"/></g>').join(''),
 show:'<g class="feixe101 a"><path d="M22 34L2 -16H28Z" fill="#ff4fa3" opacity=".5"/></g><g class="feixe101 b"><path d="M58 34L52 -16H78Z" fill="#45d0ff" opacity=".5"/></g><path d="M8 34H72V52H8Z" fill="#4b2c86"/><path d="M14 14H66V34H14Z" fill="#231244" stroke="#ffd23f"/><g class="canta101" fill="#ffd23f"><circle cx="40" cy="22" r="4"/><path d="M34 27h12v12H34Z"/></g><g class="pula101" fill="#120828"><circle cx="14" cy="55" r="4"/><circle cx="28" cy="57" r="4"/><circle cx="42" cy="55" r="4"/><circle cx="56" cy="57" r="4"/><circle cx="68" cy="55" r="4"/><path d="M8 58H74V64H8Z"/></g><g fill="#fff" font-size="13"><text class="nota101" x="4" y="26">♪</text><text class="nota101 d" x="68" y="24">♫</text></g>',
 tocha:'<g class="raio101" stroke="#ffd23f" stroke-width="2" opacity=".7"><path d="M40 -10V-18M58 -4L64 -10M22 -4L16 -10M66 14H74M14 14H6"/></g><g class="chama101"><path d="M40 -8C52 4 56 14 50 24Q46 32 40 32T30 24C24 14 36 8 40 -8Z" fill="#ff8a2a"/><path d="M40 6C46 13 48 20 45 26Q43 30 40 30T35 26C32 20 38 14 40 6Z" fill="#ffe27a"/></g><path d="M28 32H52L49 40H31Z" fill="#e8c25a"/><path d="M34 40H46L43 58H37Z" fill="#c9d2e6"/><path d="M18 58H62V64H18Z" fill="#3056c9"/>',
 urna:'<g class="voto101"><path d="M31 4H49V26H31Z" fill="#fff"/><path d="M35 13l4 4 7 -8" stroke="#2f9e5b" stroke-width="2.500" fill="none"/></g><path d="M14 26H66V60H14Z" fill="#3056c9"/><path d="M10 22H70V30H10Z" fill="#4c74ea"/><path d="M28 24.500H52V27.500H28Z" fill="#0d1433"/><path d="M40 36l2.600 5.300 5.800 .8 -4.200 4.100 1 5.800 -5.200 -2.700 -5.200 2.700 1 -5.800 -4.200 -4.100 5.800 -.8Z" fill="#ffd23f"/>',
 obra:'<path d="M20 60V8H26V60ZM12 60H34V64H12Z" fill="#ffb52e"/><g class="gira101"><path d="M6 6H68V11H6Z" fill="#ffb52e"/><path d="M6 11h10v7H6Z" fill="#6b7690"/><g class="gancho101"><path d="M58 11V32" stroke="#e9eefc" stroke-width="1.500"/><path d="M50 32H66V40H50Z" fill="#c9d2e6"/></g></g>'}
const qualArte101=e=>e.fase==='disputa'?'urna':e.fase==='prep'?'obra':e.tipo==='olimp'?'tocha':e.tipo==='f1'?'pista':['copa','copaf'].includes(e.tipo)?'bola':'show'
// Lista do que aparece: [x, y, arte, rótulo, evento, tamanho, progresso]
function noMapa101(){
 const E=s?.vida?.ev;if(!E||s.fora)return []
 const l=[]
 for(const e of E.l){
  const t=TIPOS100[e.tipo],meu=e.sede==='br'
  if(e.fase==='agora'){const c=e.sede==='br'?e.cid:[''];c.forEach((n,k)=>l.push([...ponto101(e,n),k?'bola':qualArte101(e),k?'':'🔴 '+t.curto,e,k?.55:1]))}
  else if(e.fase==='prep'&&meu)e.cid.forEach((n,k)=>l.push([...ponto101(e,n),'obra',k?'':t.e+' '+(e.obras?.length?pronto100(e)+'%':'em breve'),e,k?.5:.72,pronto100(e)]))
  else if(e.fase==='disputa'&&e.br)l.push([...seats[provinces.indexOf('DF')],'urna',e.chamada?'Votação aberta':t.curto+' · '+conta100(e).br+' votos',e,.8])
  else if(e.fase==='prep'&&e.data-s.m<4)l.push([...ponto101(e),'obra',t.e+' '+faltam100(e.data),e,.55])
 }
 return l.sort((a,b)=>b[5]-a[5])
}
const festa101=()=>{const f=s?.vida?.ev?.festa;return f&&!s.fora&&Date.now()-f.em<480000?f:null}
function comemorar101(quem,texto){const E=ev100();E.festa={i:quem,t:limpo(texto,60),em:Date.now()};if(quem==='br')marco115('festa',texto,3)}
// Devolve o HTML dos marcadores e reserva o espaço deles.
function marcas101(usados){
 let h='';const postos=[]
 for(const [x,y,arte,rot,e,tam,pr] of noMapa101()){
  // Dois eventos principais vizinhos: o segundo encolhe em vez de sumir.
  const [a,b,v]=naTela61(x,y),bate=w=>v&&postos.some(p=>Math.abs(p[0]-a)<(p[2]+w)*.42&&Math.abs(p[1]-b)<(p[2]+w)*.4);let w=84*tam
  if(bate(w)){if(!rot||postos.some(p=>Math.hypot(p[0]-a,p[1]-b)<30))continue;w=46}
  if(v){postos.push([a,b,w]);usados.push([a,b-w*.4,w,w*.9])}
  const vivo=e.fase==='agora'
  h+='<button class="mev101 '+(vivo?'vivo101':'')+'" data-x="'+x+'" data-y="'+y+'" style="--w:'+w+'px" aria-label="'+escapeText((e.nome||TIPOS100[e.tipo].n)+', '+estado100(e)).replaceAll('"','')+'" onclick="telaEventos100(0,'+e.id+')"><span class="corpo101">'+(vivo?'<i class="onda101"></i>'+(tam===1?fogos101(4):''):'')+'<svg viewBox="-4 -22 88 90">'+ARTE101[arte]+'</svg>'+(pr!=null&&e.obras?.length?'<i class="prog101"><b style="width:'+pr+'%"></b></i>':'')+(rot?'<em>'+escapeText(rot)+'</em>':'')+'</span></button>'
 }
 const f=festa101()
 if(f&&(f.i==='br'||!annexed(f.i))){
  const [x,y]=f.i==='br'?[465,350]:capitals[f.i],cor=f.i==='br'?['#ffd23f','#2fae5e','#3f7bff','#fff']:['#ffd23f','#ff7ab0','#7ac8ff','#fff']
  h+='<span class="festa101" data-x="'+x+'" data-y="'+y+'"><span class="corpo101">'+Array.from({length:22},(_,k)=>'<i class="conf101" style="--x:'+(k*47%150-75)+'px;--t:'+(k*.37%2.6).toFixed(2)+'s;--g:'+(k*83%360)+'deg;--c:'+cor[k%4]+'"></i>').join('')+fogos101(5)+'<strong>'+escapeText(f.t)+'</strong></span></span>'
 }
 return h
}
// No mapa plano: votos chegando em campanha e aviões das delegações na abertura.
function linhas101(){
 const E=s?.vida?.ev;if(!E||s.fora||layer||Globo61.ligado)return ''
 let h='';const k=1/(k61*zoom),curva=(a,b,c,d)=>'M'+a+' '+b+'Q'+(a+c)/2+' '+(Math.min(b,d)-Math.hypot(a-c,b-d)*.2)+' '+c+' '+d
 const d=E.l.find(e=>e.fase==='disputa'&&e.br),v=E.l.find(e=>e.fase==='agora'&&GIGA100.includes(e.tipo)&&!e.boi)
 if(d){const [u,w]=seats[provinces.indexOf('DF')];eleitores100(d).map(i=>[i,tende100(d,i)]).filter(([,x])=>x.d>=5).slice(0,12).forEach(([i,x])=>{h+='<path vector-effect="non-scaling-stroke" class="voto101l" stroke="'+(x.c==='br'?'#5fe09a':'#ff7d72')+'" d="'+curva(...capitals[i],u,w)+'"/>'})}
 if(v&&!calmo101()){const [u,w]=ponto101(v);zonaBoa100().filter(i=>i!==v.sede).filter((_,n)=>n%3===v.id%3).slice(0,7).forEach((i,n)=>{const c=curva(...capitals[i],u,w);h+='<path vector-effect="non-scaling-stroke" class="rota101" d="'+c+'"/><g><g transform="scale('+(k*.9).toFixed(4)+')"><path d="M11 0L4 -2.200L-2 -10H-5L-2 -2.200H-7L-10 -5H-12L-10.500 0L-12 5H-10L-7 2.200H-2L-5 10H-2L4 2.200Z" fill="#fff" stroke="#18214b" stroke-width=".8"/></g><animateMotion dur="'+(7+n*1.3)+'s" begin="-'+n*1.9+'s" repeatCount="indefinite" rotate="auto" path="'+c+'"/></g>'})}
 return h
}
function verNoMapa101(id){
 const e=acha100(id);if(!e)return;const [x,y]=e.fase==='disputa'?seats[provinces.indexOf('DF')]:ponto101(e)
 modal.close();exit52(false);layer=0;go(0);setTimeout(()=>voarPara61(x,y,e.sede!=null&&e.sede!=='br'?1.4:1.7),120)
}
let assina101=''
setInterval(()=>{
 if(document.hidden||modal.open||tab!==0||layer||!s?.vida?.ev||!$('#sobre61'))return
 const f=festa101(),k=s.vida.ev.l.map(e=>e.id+e.fase+(e.chamada||'')+(e.obras?.length&&e.sede==='br'?pronto100(e):'')+(e.br&&e.fase==='disputa'?conta100(e).br:'')).join()+(f?f.em:'')
 if(k!==assina101){assina101=k;pintarPontos61()}
},2500)
// Dentro do app, cada evento tem a própria aba, com tudo dele em uma tela.
const TEMAS102={copa:{n:'Copa do Mundo',a:'🏆 Copa',x:'Masculina e feminina',t:['copa','copaf']},olimp:{n:'Olimpíadas',a:'🏅 Olimpíadas',x:'E Paralimpíadas',t:['olimp']},f1:{n:'Fórmula 1',a:'🏎️ Fórmula 1',x:'Etapa do Brasil',t:['f1']},shows:{n:'Shows e festivais',a:'🎤 Shows',x:'Música no país inteiro',t:['festival','show']}}
let tema102k='copa'
const temaDe102=tipo=>Object.keys(TEMAS102).find(k=>TEMAS102[k].t.includes(tipo))||'copa'
const telaTema102=k=>{tema102k=k;telaEventos100(4)}
function abas102(aba){
 const b=(n,on,f)=>'<button aria-pressed="'+on+'" onclick="'+f+'">'+n+'</button>'
 return b('📅 Agenda',aba===0,'telaEventos100(0)')+Object.entries(TEMAS102).map(([k,T])=>b(T.a+(ev100().l.some(e=>T.t.includes(e.tipo)&&(e.fase==='agora'&&!e.boi||e.chamada))?' 🔴':''),aba===4&&tema102k===k,"telaTema102('"+k+"')")).join('')+b('🌍 No mundo',aba===2,'telaEventos100(2)')+b('📖 História',aba===3,'telaEventos100(3)')
}
function tema102(){
 const T=TEMAS102[tema102k].t,E=ev100(),l=E.l.filter(e=>T.includes(e.tipo)),o=e=>e.fase==='agora'?0:meu100(e)?1:e.fase==='disputa'?2:3,h=E.hist.filter(x=>T.includes(x.tipo))
 l.sort((a,b)=>o(a)-o(b));const ja=l.filter(e=>o(e)<2),resto=l.filter(e=>o(e)>1)
 return (ja.length?'<h3>Agora</h3>'+ja.map(cartao100).join(''):'')+'<h3>Trazer para o Brasil</h3>'+catalogo100(T)+(resto.length?'<h3>No mundo</h3>'+resto.map(cartao100).join(''):'')+(tema102k==='shows'?'':esporte100())+(h.length?'<h3>O que já passou</h3>'+h.map(x=>'<div class="hist100"><i>'+TIPOS100[x.tipo].e+'</i><span><strong>'+escapeText(x.t)+'</strong><small>'+x.d+(x.nota!=null?' · nota '+x.nota:'')+'</small><p>'+escapeText(x.x)+'</p></span></div>').join(''):'')
}
