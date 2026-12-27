// Satélites: órbitas ao vivo sobre o planisfério, fotos do alvo e a caminhada até Marte.
// Uma volta dura pouco mais de um minuto para dar para ver passar.
let foco80=null,tiro80=null,relogio80=0
const RAD80=Math.PI/180
function extras80(){const o=orbit();o.fotos??=[];o.pesquisa??=s.operations?.[5]?.j===3?1:0;o.ambiente??=s.operations?.[5]?.j===4?1:0;return o}
function sats80(){
 const o=extras80(),l=[],w=world()
 for(let k=0;k<Math.ceil(o.covered.length/9);k++)for(let n=0;n<3;n++)l.push({id:'c'+k+n,nome:'Cruzeiro '+(k*3+n+1),dono:'Brasil',cor:'#7fe0ff',P:84,inc:34+k*4,lon0:-120*k-20,fase:n*2.09+k*.7,giro:22,alt:550,papel:'Leva internet a '+o.covered.length+' estados. Cada ponto representa 12 satélites.'})
 if(o.observer?.mundo)l.push({id:'s',nome:'Sentinela',dono:'Brasil',cor:'#ffd35c',P:70,inc:74,lon0:o.observer.lon??-60,fase:o.observer.f||0,giro:27,alt:480,papel:'Dá a volta ao mundo e coleta o que vê em cada país.'})
 else if(o.observer){const i=o.observer.i,[lo,la]=onde80(i),inc=Math.max(Math.abs(la)+7,32),u=Math.asin(Math.sin(la*RAD80)/Math.sin(inc*RAD80));l.push({id:'s',nome:'Sentinela',dono:'Brasil',cor:'#ffd35c',P:70,inc,lon0:lo-Math.atan2(Math.cos(inc*RAD80)*Math.sin(u),Math.cos(u))/RAD80,fase:0,giro:0,alt:480,alvo:i,u,papel:'Vigia '+cn(i)+' e passa por cima a cada volta.'})}
 for(let k=0;k<Math.min(3,o.pesquisa);k++)l.push({id:'p'+k,nome:'Tamoio '+(k+1),dono:'Brasil',cor:'#a7f5b5',P:96,inc:62,lon0:40+k*70,fase:k*2,giro:22,alt:700,papel:'Satélite de pesquisa científica.'})
 if(o.ambiente)l.push({id:'a',nome:'Olho da Mata',dono:'Brasil',cor:'#5fe08d',P:90,inc:80,lon0:-75,fase:1,giro:16,alt:750,papel:'Monitora florestas, rios e queimadas.'})
 if(built37(9))l.push({id:'e',nome:'Estação orbital brasileira',dono:'Brasil',cor:'#ffffff',P:78,inc:51,lon0:10,fase:3,giro:22,alt:410,grande:1,papel:'Tripulada. Faz experiências e recebe missões para a Lua.'})
 for(const [c,n,inc,f] of [['USA','Argos 7',66,.4],['CHN','Lótus 12',43,2.2],['RUS','Boreal 3',70,4]]){const i=paisDe(c);if(i>=0&&!annexed(i))l.push({id:'x'+c,nome:n,dono:cn(i),i,cor:enemy(i)||tension(i)>=60?'#ff6b5e':'#9aa3c7',P:92,inc,lon0:inc*2,fase:f,giro:22,alt:620,papel:tension(i)>=60||enemy(i)?'Está fotografando o Brasil quando passa por cima.':'Satélite de observação estrangeiro.'})}
 const h=neighbors.map((_,i)=>i).filter(i=>!annexed(i)&&!['USA','CHN','RUS'].includes(neighbors[i][0])&&tension(i)>=60).sort((a,b)=>tension(b)-tension(a))[0]
 if(h!=null)l.push({id:'h',nome:'Satélite não declarado',dono:cn(h),i:h,cor:'#ff6b5e',P:88,inc:58,lon0:-50,fase:5,giro:10,alt:390,papel:'Órbita baixa e silenciosa. A ABIN acha que espiona o Brasil.'})
 return l
}
function posSat80(a,t){
 const u=2*Math.PI*t/a.P+a.fase,i=a.inc*RAD80,lat=Math.asin(Math.sin(i)*Math.sin(u))/RAD80
 return [((a.lon0+Math.atan2(Math.cos(i)*Math.sin(u),Math.cos(u))/RAD80-(a.giro?a.giro*(t%(a.P*360/a.giro))/a.P:0)+540)%360+360)%360-180,lat]
}
// Segundos até passar perto do ponto. Procura nas próximas doze voltas.
function passa80(a,lon,lat,raio){
 const t0=Date.now()/1000
 for(let d=0;d<a.P*12;d+=.6){const [x,y]=posSat80(a,t0+d),dx=Math.abs(((x-lon+540)%360)-180)*Math.cos(lat*RAD80);if(Math.hypot(dx,y-lat)<raio)return d}
 return null
}
const tempo80=d=>d==null?'não passa nesta fase':d<1.5?'agora':'em '+(d>=60?Math.floor(d/60)+' min ':'')+Math.round(d%60)+' s'
const alvo80=()=>sats80().find(a=>a.id===foco80)||sats80().find(a=>a.id==='s')||sats80()[0]
function paginaSat80(){
 const o=extras80(),l=sats80(),nosso=l.filter(a=>a.dono==='Brasil').length,m=device52?.mode||0
 return tabs52(['Ao vivo','Missões','Internet'])+[()=>
  '<div class="mapa80"><canvas id="plano80" aria-label="Mapa com as órbitas"></canvas><small>Arraste para girar · toque em um satélite</small></div><div class="ficha80" id="ficha80"></div>'+
  '<div class="chips80">'+l.map(a=>'<button data-id="'+a.id+'" onclick="focarSat80(\''+a.id+'\')"><i style="background:'+a.cor+'"></i>'+a.nome+'</button>').join('')+'</div>'+
  (nosso?'':'<p>O Brasil ainda não tem satélites. Estes são de outros países.</p>')+
  (!spaceReady(5)||!spaceReady(6)?'<h3>Para lançar a Sentinela</h3>'+spaceAccess(5)+spaceAccess(6):painel130()+(noMundo130()?'':btn(o.observer?'Trocar o país observado · 1 bi':'Lançar a Sentinela · 5 bi','chooseOrbit()',o.observer?'wide':'gold wide')))+
  (o.observer?btn('Encerrar a observação','endOrbit()','link wide'):'')+
  '<h3>Fotos tiradas</h3>'+(o.fotos.length?'<div class="fotos80">'+o.fotos.map((f,k)=>'<button onclick="verFoto80('+k+')" aria-label="Foto de '+escapeText(cn(f.i))+'">'+arteFoto80(f)+'<span>'+escapeText(cn(f.i))+' · '+date(f.m)+'</span></button>').join('')+'</div>':'<p>Nenhuma foto ainda. '+(noMundo130()?'Toque em um achado para ver a foto.':'A Sentinela fotografa quando passa em cima do alvo.')+'</p>'),
 ()=>rota80()+(done(5)?'<h3>Missões da '+agencies[5][0]+'</h3>'+operations(5):'')+works37(true)+sede80(5),
 ()=>geo52('space')+networkPanel()][m]()
}
function rota80(){
 const p=[['Base',4],['Equipe',8],['Estação',9],['Lua',10],['Marte',11]],n=p.filter(([,i])=>built37(i)).length
 return '<section class="rota80"><small>CAMINHO ATÉ MARTE</small><div>'+p.map(([t,i],k)=>'<span class="'+(built37(i)?'feito80':expansion().works[i]||legacy37(i)?.left?'indo80':'')+'"><i></i>'+t+'</span>').join('')+'</div><p>'+(n===5?'O Brasil chegou a Marte.':n+' de 5 etapas concluídas.')+'</p></section>'
}
function focarSat80(id){foco80=id;const a=alvo80();if(a&&Plano80.vivo)Plano80.centrar(posSat80(a,Date.now()/1000)[0]);relogio80=0}
function montarSat80(el){
 const obs=orbit().observer?.i;let l=sats80()
 Plano80.montar(el,{mar:'#070b22',grade:'#ffffff12',borda:'#0a1030',cor:i=>i===-1?'#2f9b6a':i===obs?'#8a6a1c':i==null?'#262c55':enemy(i)?'#6b2a3c':allied(i)?'#2c5a6b':'#2b3264',
  desenhar(c,t,tela,w,h){
   const f=alvo80()
   // Lado da noite, só para dar vida ao mapa.
   const sol=(t*3)%360-180;c.fillStyle='#00000055';for(const k of [-360,0,360]){const x=tela(((sol+180+540)%360)-180,0)[0]+k*1.72;c.fillRect(x-155,0,310,h)}
   if(f){
    c.lineWidth=1.6;c.strokeStyle=f.cor;c.setLineDash([5,4]);c.beginPath();let ant=null
    for(let d=-f.P*.35;d<f.P*.9;d+=f.P/70){const [x,y]=tela(...posSat80(f,t+d));if(!ant||Math.abs(x-ant)>w*.4)c.moveTo(x,y);else c.lineTo(x,y);ant=x}
    c.stroke();c.setLineDash([])
   }
   if(obs!=null){const [x,y]=tela(...onde80(obs)),r=9+Math.sin(t*3)*3;c.strokeStyle='#ffd35c';c.lineWidth=1.5;c.beginPath();c.arc(x,y,r,0,7);c.moveTo(x-14,y);c.lineTo(x+14,y);c.moveTo(x,y-14);c.lineTo(x,y+14);c.stroke()}
   desenha130(c,t,tela)
   for(const a of l){
    const [x,y]=tela(...posSat80(a,t)),on=a.id===f?.id
    if(on){const g=c.createRadialGradient(x,y,2,x,y,28);g.addColorStop(0,a.cor+'88');g.addColorStop(1,a.cor+'00');c.fillStyle=g;c.beginPath();c.arc(x,y,28,0,7);c.fill()}
    c.fillStyle=a.cor;const k=a.grande||on?1.5:1;c.fillRect(x-2.5*k,y-2.5*k,5*k,5*k);c.fillRect(x-9*k,y-1.6*k,5*k,3.2*k);c.fillRect(x+4*k,y-1.6*k,5*k,3.2*k)
    if(on){c.font='600 12px system-ui';c.textAlign=x>w-90?'right':x<90?'left':'center';c.fillStyle='#fff';c.fillText(a.nome,x,y-14<12?y+24:y-14)}
   }
   if(tiro80)conferirTiro80(t)
   if(t-relogio80>1){relogio80=t;fichaSat80(f,t)}
  },
  tocar(px,py,tela){const t=Date.now()/1000,p=l.map(a=>[a,Math.hypot(...tela(...posSat80(a,t)).map((v,k)=>v-[px,py][k]))]).sort((a,b)=>a[1]-b[1])[0];if(p&&p[1]<26){foco80=p[0].id;relogio80=0;return true}},
  pais(i){if(i>=0)partner(i)}})
}
function fichaSat80(a,t){
 const el=$('#ficha80');if(!el||!a)return
 document.querySelectorAll('.chips80 button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===a.id))
 const [lon,lat]=posSat80(a,t),f=Plano80.em(lon,lat),sobre=f?(f.id==='BRA'?'Brasil':f.i>=0?cn(f.i):'terra firme'):'oceano',[bl,ba]=[-52,-11]
 const proxima=a.alvo!=null?['Passa em '+cn(a.alvo),(d=>d<0?0:d)((((a.u-2*Math.PI*t/a.P-a.fase)/(2*Math.PI)%1+1)%1)*a.P)]:['Passa no Brasil',passa80(a,bl,ba,15)],o=extras80()
 const chave=a.id+(o.observer?.mundo?'m':'')+(tiro80?'t':'')+o.fotos.length
 if(el.dataset.k!==chave){el.dataset.k=chave
  el.innerHTML='<div class="row"><strong>'+a.nome+'</strong><small>'+escapeText(a.dono)+'</small></div><p>'+escapeText(a.papel)+'</p><dl><div><dt>Sobre</dt><dd id="s80a"></dd></div><div><dt>'+proxima[0]+'</dt><dd id="s80b"></dd></div><div><dt>Altitude</dt><dd>'+a.alt+' km</dd></div></dl>'+
  (a.id==='s'?o.observer?.mundo?'<p class="mira80">📡 Coletando dados de cada país por onde passa.</p>':!o.observer?.arrived?'<p>Em trânsito. As fotos começam em '+date(s.m+1)+'.</p>':tiro80?'<p class="mira80">📷 Câmera pronta. Esperando passar em cima…</p>':fotosMes80()>=3?'<p>As 3 fotos deste mês já foram tiradas.</p>':btn('📷 Fotografar na próxima passagem','armar80()','gold wide'):a.i!=null&&a.cor==='#ff6b5e'?btn('Protestar contra '+escapeText(a.dono),'protestar80('+a.i+')','wide'):'')}
 $('#s80a').textContent=sobre;$('#s80b').textContent=tempo80(proxima[1])
}
const fotosMes80=()=>extras80().fotos.filter(f=>f.m===s.m).length
function armar80(){const a=sats80().find(a=>a.id==='s');if(!a||!orbit().observer.arrived||fotosMes80()>=3)return;tiro80={i:a.alvo,jogo:s,ant:null};relogio80=0;Som.tocar('post')}
function conferirTiro80(t){
 const a=sats80().find(a=>a.id==='s');if(!a||tiro80.jogo!==s||a.alvo!==tiro80.i){tiro80=null;return}
 const volta=(2*Math.PI*t/a.P+a.fase-a.u)/(2*Math.PI),n=Math.floor(volta)
 if(tiro80.ant!=null&&n>tiro80.ant){tiro80=null;return fotografar80(a.alvo)}
 tiro80.ant=n
}
function fotografar80(i){
 const w=world(),c=strategy46().countries[i],marcas=[],crise=w.wars.find(x=>x.stage===2&&[x.a,x.b].includes(i)),o=extras80()
 if(c.phase>=2&&c.phase<=4)marcas.push(['☢',c.phase===4?'Silos de mísseis prontos':'Obra em instalação nuclear'])
 if(crise)marcas.push(['✹','Combates e fumaça na fronteira'])
 if(enemy(i)||tension(i)>=60)marcas.push(['▲','Blindados reunidos perto da base'])
 if(w.stability[i]<35)marcas.push(['●','Multidão nas ruas da capital'])
 if(!marcas.length)marcas.push([pick(['▬','▬','◆']),pick(['Porto movimentado, nada fora do normal','Base aérea com pouca atividade','Obras civis na capital'])])
 o.fotos.unshift({i,m:s.m,marcas,seed:Math.floor(Math.random()*999)});o.fotos.length=Math.min(o.fotos.length,12)
 fato('A Sentinela fotografou '+cn(i)+': '+marcas.map(m=>m[1]).join('; ')+'.')
 Som.tocar('msg');persist();const el=$('aside'),y=el.scrollTop;render();el.scrollTop=y;verFoto80(0)
}
function arteFoto80(f){
 const nums=(land[neighbors[f.i][0]]||'').split('M').filter(Boolean).map(r=>(r.match(/-?[\d.]+,-?[\d.]+/g)||[]).map(p=>p.split(',').map(Number))),anel=nums.sort((a,b)=>b.length-a.length)[0]||[[0,0],[9,9]]
 const X=anel.map(p=>p[0]),Y=anel.map(p=>p[1]),x=Math.min(...X),y=Math.min(...Y),L=Math.max(Math.max(...X)-x,Math.max(...Y)-y,6),k=170/L,ox=(200-(Math.max(...X)-x)*k)/2,oy=(200-(Math.max(...Y)-y)*k)/2
 const pt=(a,b)=>[(ox+(a-x)*k).toFixed(1),(oy+(b-y)*k).toFixed(1)],[cx,cy]=pt(...capitals[f.i]).map(Number),px=Math.max(24,Math.min(176,cx)),py=Math.max(24,Math.min(176,cy)),r=n=>((f.seed*(n*37+11))%97)/97
 return '<svg viewBox="0 0 200 200" class="foto80" aria-hidden="true"><rect width="200" height="200" fill="#0a1a22"/><path d="M'+anel.map(p=>pt(...p).join(' ')).join('L')+'Z" fill="#4c5b3a" stroke="#87936a" stroke-width="1.5"/>'+Array.from({length:14},(_,n)=>'<ellipse cx="'+(r(n)*200).toFixed(0)+'" cy="'+(r(n+20)*200).toFixed(0)+'" rx="'+(8+r(n+5)*22).toFixed(0)+'" ry="'+(4+r(n+9)*9).toFixed(0)+'" fill="'+(n%3?'#ffffff1c':'#0000002e')+'"/>').join('')+'<path d="M0 100H200M100 0V200" stroke="#ffd35c40"/>'+f.marcas.map(([m],n)=>{const a=px+(n?(n%2?26:-26):0),b=py+(n>1?24:n?-14:0);return '<rect x="'+(a-12)+'" y="'+(b-12)+'" width="24" height="24" fill="#ff3b2f22" stroke="#ff6b5e" stroke-width="1.5"/><text x="'+a+'" y="'+(b+5)+'" text-anchor="middle" font-size="14" fill="#fff">'+m+'</text>'}).join('')+'<path d="M8 24V8H24M176 8H192V24M192 176V192H176M24 192H8V176" stroke="#ffd35c" fill="none" stroke-width="2"/></svg>'
}
function verFoto80(k){
 const f=extras80().fotos[k];if(!f)return
 const forte=f.marcas.some(m=>'☢▲✹'.includes(m[0]))
 show('Foto da Sentinela','<div class="papelfoto80">'+arteFoto80(f)+'<strong>'+escapeText(cn(f.i))+' · '+date(f.m)+'</strong>'+f.marcas.map(m=>'<p>'+m[0]+' '+m[1]+'</p>').join('')+'</div>'+(f.uso?'<p>'+escapeText(f.uso)+'</p>':forte?btn('Mostrar ao mundo na Cúpula','usarFoto80('+k+',true)','gold wide')+btn('Avisar '+escapeText(cn(f.i))+' em particular','usarFoto80('+k+',false)','wide'):'')+btn('Guardar','modal.close()','link wide'))
}
function usarFoto80(k,publico){
 const f=extras80().fotos[k],i=f.i;if(f.uso)return
 const t=f.marcas.map(m=>m[1].toLowerCase()).join(' e ')
 if(publico){f.uso='Você divulgou esta foto.';s.countries[i][1]=clamp(s.countries[i][1]-7);s.safety.tension[i]=clamp(tension(i)+9);s.a[5]=clamp(s.a[5]+2);publicar68(i,pick(['Espionar vizinho e ainda posar de vítima. Que coragem.','A imagem está fora de contexto. O Brasil sabe disso.','Tirem o satélite daí. É um aviso.']),-7,9,'Foi exposto por uma foto de satélite do Brasil');Diretor.notar('O Brasil divulgou uma foto de satélite de '+cn(i)+': '+t+'.',true)}
 else{const bom=Math.random()<.6;f.uso=bom?cn(i)+' recuou depois do aviso.':cn(i)+' negou tudo.';s.safety.tension[i]=clamp(tension(i)+(bom?-10:4));remember37(i,bom?1:-1,'Aviso reservado com foto de satélite');Diretor.notar('O Brasil mostrou em particular a '+cn(i)+' uma foto de satélite: '+t+'. '+f.uso,true)}
 persist();verFoto80(k)
}
function protestar80(i){
 const o=extras80();if(o.protesto===s.m)return toast('Você já protestou neste mês.')
 o.protesto=s.m;const cede=Math.random()*100<s.countries[i][1]+15;s.safety.tension[i]=clamp(tension(i)+(cede?-6:5))
 publicar68(i,cede?'Vamos rever a rota do satélite. Assunto encerrado.':'O espaço é de todos. Olhem para baixo e sigam a vida.',0,cede?-6:5,'Respondeu ao protesto do Brasil contra um satélite');Diretor.notar('O Brasil protestou contra um satélite espião de '+cn(i)+'.',true);persist();toast(cede?cn(i)+' prometeu mudar a rota.':cn(i)+' não gostou do protesto.')
}
