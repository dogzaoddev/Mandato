// Sentinela no modo volta ao mundo: passa por cima de todos os países, coleta o que vê e avisa do que importa.
const noMundo130=()=>!!orbit().observer?.mundo
const ronda130=()=>{const o=orbit();return o.ronda??={m:s.m,vistos:[],c:{},achados:[],feed:[],avisos:0}}
const paises130=()=>neighbors.map((_,i)=>i).filter(i=>!annexed(i))
// O que dá para ver de cima. A primeira marca é a mais séria.
function marcas130(i){
 const w=world(),c=strategy46().countries[i],l=[],g=w.wars.find(x=>x.stage===2&&[x.a,x.b].includes(i))
 if(c.phase>=2&&c.phase<=4)l.push(['☢',c.phase===4?'Silos de mísseis prontos':'Obra em instalação nuclear',c.phase===4?4:3])
 if(g)l.push(['✹','Combates e fumaça na fronteira com '+cn(g.a===i?g.b:g.a),3])
 if(enemy(i)||tension(i)>=60)l.push(['▲','Blindados reunidos perto da base',3])
 if(w.stability[i]<35)l.push(['●','Multidão nas ruas da capital',2])
 return l
}
function calmo130(i){
 const w=world(),a=s.countries[i][1],l=['Obras civis na capital','Estradas cheias, vida normal','Base aérea com pouca atividade']
 if(a>=65)l.push('Navios com carga do Brasil no porto');if(w.stability[i]>=70)l.push('Cidades iluminadas, economia girando');if(w.stability[i]<50)l.push('Filas longas em mercados e postos')
 return pick(l)
}
function brasil130(){
 const t=tempo103(),f=k=>Object.entries(t).filter(([,v])=>v===k).map(([u])=>u),se=f('seca'),ch=f('chuva')
 return se.length||ch.length?[se.length&&'seca em '+se.slice(0,4).join(', '),ch.length&&'chuva forte em '+ch.slice(0,4).join(', ')].filter(Boolean).join(' e '):'céu limpo, nada fora do normal'
}
function coleta130(i,quieto=false){
 const r=ronda130();if(r.vistos.includes(i))return
 const l=marcas130(i),t=l.length?l.map(m=>m[1]).join('. '):calmo130(i),antes=r.c[i]
 r.vistos.push(i);r.c[i]={m:s.m,t,n:l[0]?.[2]||0,k:l.map(m=>m[0]).join('')}
 if(!quieto){r.feed.unshift([l[0]?.[0]||'·',i,t]);r.feed.length=Math.min(5,r.feed.length)}
 if(!l.length)return
 // Só é achado novo quando o que ela vê mudou desde a última passagem.
 const novo=antes?.k!==r.c[i].k;r.achados=r.achados.filter(a=>a.i!==i);r.achados.unshift({i,m:s.m,n:l[0][2],novo})
 r.achados.sort((a,b)=>b.m-a.m||b.novo-a.novo||b.n-a.n);r.achados.length=Math.min(20,r.achados.length)
 if(novo&&!quieto&&l[0][2]>=3&&r.avisos<2){r.avisos++;toast('🛰 Sentinela em '+cn(i)+': '+l[0][1].toLowerCase());persist()}
}
function passa130(){
 if(!s?.vida||s.fora||document.hidden||!noMundo130()||!spaceReady(5)||!spaceReady(6)||document.body.classList.contains('opening'))return
 const r=ronda130();if(r.m!==s.m)Object.assign(r,{m:s.m,vistos:[],avisos:0})
 const a=sats80().find(a=>a.id==='s');if(!a)return
 const [lon,lat]=posSat80(a,Date.now()/1000),d=(x,y)=>Math.hypot(Math.abs(((x-lon+540)%360)-180)*Math.cos(lat*RAD80),y-lat),n=r.vistos.length
 for(const [i,k] of paises130().filter(i=>!r.vistos.includes(i)).map(i=>[i,d(...onde80(i))]).filter(x=>x[1]<15).sort((a,b)=>a[1]-b[1]).slice(0,3))coleta130(i)
 const br=d(-52,-11)<15;if(br&&r.br!==s.m){r.br=s.m;r.feed.unshift(['🇧🇷',-1,brasil130()]);r.feed.length=Math.min(5,r.feed.length)}
 if(n!==r.vistos.length||br)pinta130()
}
setInterval(passa130,1500)
// ---- Fim do mês ----
function mesRonda130(){
 const o=orbit(),r=ronda130(),P=paises130();o.observer.arrived=true
 // Mês passado depressa: a Sentinela completa a varredura sozinha.
 for(const i of P)coleta130(i,true)
 const l=r.achados.filter(a=>r.c[a.i]?.n&&r.vistos.includes(a.i)),N=l.filter(a=>a.novo),top=(N.length?N:l).slice(0,5)
 const text='A Sentinela passou por '+P.length+' países. '+(l.length?l.length+(l.length>1?' têm sinais de alerta':' tem sinal de alerta')+(N.length?', '+N.length+(N.length>1?' novos':' novo'):', nenhum novo')+'. '+top.map(a=>cn(a.i)+': '+r.c[a.i].t.toLowerCase()).join('; ')+'.':'Nada fora do normal.')+' Brasil: '+brasil130()+'.'
 o.reports.unshift({name:'Volta ao mundo',text,when:date(s.m)});o.reports=o.reports.slice(0,12)
 classified('Sentinela · Volta ao mundo',text)
 if(N[0]?.n>=3){fato('A Sentinela viu em '+cn(N[0].i)+': '+r.c[N[0].i].t);Diretor.notar('O satélite brasileiro Sentinela viu em '+cn(N[0].i)+': '+r.c[N[0].i].t+'. Só o governo sabe.',false)}
 Object.assign(r,{m:s.m,vistos:[],avisos:0})
}
// ---- Comandos ----
function mundo130(){
 const o=orbit();if(noMundo130()||!spaceReady(5)||!spaceReady(6)||!paySimple(o.observer?1:5))return
 if(!o.observer){s.launchMonth=s.m;setTimeout(()=>scene40(3,'Alcântara'),60)}
 // A primeira volta começa em cima da América do Sul.
 const t=Date.now()/1000,P=70,g=27;o.observer={mundo:1,arrived:true,f:-2*Math.PI*(t%P)/P-.35,lon:-52+g*(t%(P*360/g))/P};tiro80=null;delete o.ronda;ronda130();fato('Sentinela em volta ao mundo');foco80='s';persist();ir80(SAT80);toast('🌍 A Sentinela começou a volta ao mundo')
}
function foto130(i){
 const o=extras80(),r=ronda130();let k=o.fotos.findIndex(f=>f.i===i&&f.m===r.c[i]?.m)
 if(k<0){const m=marcas130(i);o.fotos.unshift({i,m:r.c[i]?.m??s.m,marcas:m.length?m.map(x=>x.slice(0,2)):[['▬',r.c[i]?.t||calmo130(i)]],seed:Math.floor(Math.random()*999)});o.fotos.length=Math.min(o.fotos.length,12);k=0;persist()}
 verFoto80(k)
}
// ---- Tela ----
const linhas130=()=>{const r=ronda130();return '<b>'+r.vistos.length+' de '+paises130().length+' países neste mês</b><div class="barra130"><i style="width:'+Math.round(r.vistos.length*100/Math.max(1,paises130().length))+'%"></i></div>'+(r.feed.map(([e,i,t])=>'<p><span>'+e+'</span><b>'+escapeText(i<0?'Brasil':cn(i))+'</b> '+escapeText(t)+'</p>').join('')||'<p>Esperando passar pelo primeiro país…</p>')}
const achados130=()=>{const r=ronda130(),l=r.achados.filter(a=>s.m-a.m<=1&&r.c[a.i]?.n&&!annexed(a.i));return l.length?l.slice(0,6).map(a=>'<button class="card achado130" onclick="foto130('+a.i+')"><strong>'+r.c[a.i].k[0]+' '+escapeText(cn(a.i))+(a.novo?' <em>novo</em>':'')+'</strong><br><small>'+escapeText(r.c[a.i].t)+'</small></button>').join(''):'<p>Nada preocupante até agora.</p>'}
function pinta130(){const a=$('#feed130'),b=$('#achados130');if(a)a.innerHTML=linhas130();if(b){const h=achados130();if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}}}
function painel130(){
 const o=orbit();if(!o.observer)return ''
 const M=noMundo130();return '<div class="par61 modo130" role="group" aria-label="O que a Sentinela observa">'+btn('🌍 Mundo todo',M?'0':'mundo130()',M?'on130':'')+btn('🎯 Um país',M?'chooseOrbit()':'0',M?'':'on130')+'</div>'+
 (M?'<section class="ronda130"><small>COLETANDO AO VIVO</small><div id="feed130">'+linhas130()+'</div></section><h3>O que chamou atenção</h3><div id="achados130">'+achados130()+'</div>'+btn('Ver país por país','telaRonda130()','wide'):'')
}
const busca130=t=>{const q=normalize(t).trim();document.querySelectorAll('.lista130 button').forEach(b=>b.hidden=!b.dataset.n.includes(q))}
function telaRonda130(){
 const r=ronda130(),l=paises130().filter(i=>r.c[i]).sort((a,b)=>r.c[b].n-r.c[a].n||cn(a).localeCompare(cn(b)))
 show('Volta ao mundo','<input id="busca130" type="search" placeholder="Procurar país" aria-label="Procurar país" oninput="busca130(this.value)"><div class="lista130">'+(l.map(i=>'<button data-n="'+normalize(cn(i)).replace(/"/g,'')+'" onclick="foto130('+i+')"><b>'+(r.c[i].k[0]||'')+' '+escapeText(cn(i))+'</b><small>'+escapeText(r.c[i].t)+' · '+date(r.c[i].m)+'</small></button>').join('')||'<p>Ela ainda não passou por nenhum país.</p>')+'</div>'+btn('Fechar','modal.close()','wide'))
}
// Pontos no mapa: verde é visto, vermelho é alerta. O círculo é o que a câmera pega agora.
function desenha130(c,t,tela){
 if(!noMundo130())return
 const r=ronda130();for(const i of r.vistos){if(annexed(i))continue;const [x,y]=tela(...onde80(i)),n=r.c[i]?.n;c.fillStyle=n>=3?'#ff6b5e':n?'#ffb84d':'#7dffb0';c.beginPath();c.arc(x,y,n?3.4:2,0,7);c.fill()}
 const a=sats80().find(a=>a.id==='s');if(a){const [x,y]=tela(...posSat80(a,t));c.fillStyle='#ffd35c22';c.strokeStyle='#ffd35c88';c.lineWidth=1;c.beginPath();c.arc(x,y,20+Math.sin(t*2)*2,0,7);c.fill();c.stroke()}
}
function arte130(){
 const p='M-1600 160C-1120 -900 -640 -900 -160 160S800 1220 1280 160S2240 -900 2720 160S3680 1220 4160 160'
 return '<path pointer-events="none" fill="none" stroke="#305b81" stroke-width="2" stroke-dasharray="6 8" d="'+p+'"/>'+orbitalSprite(p,1280,160,60)
}
