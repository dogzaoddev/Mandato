// O gabinete é um lugar: mesa, telefone, janela. A sala muda com o governo e com o tempo lá fora.
const urlRosto103=h=>h.match(/src="([^"]+)"/)?.[1]||''
function sala103(){
 const v=vida(),n=s.inbox.length,urg=s.inbox.filter(e=>urgente61(e)||e[0]==='STF').length,zap=expansion().unread,ap=approval(),rico=unlimited()||/Rei|Rainha|Imperador|Imperatriz/.test(tituloDe(s)),cans=pessoal95().energia<35,df=tempo103().DF,rua=ap<38||uf84(provinces.indexOf('DF')).pop<38,festa=ap>=72,guerra=!!defense().war,taca=v.ev?.hist?.some(x=>/campeão:/.test(x.x)&&/O Brasil foi/.test(x.x)),crises=world().wars.filter(c=>c.stage).length
 const [P1,P2,rod]=rico?['#6e4a1f','#4d3113','#e2bd62']:guerra?['#3b3f34','#262a23','#7d8a62']:['#24525a','#173a43','#c9a65b']
 const toca=(f,rot,g,z)=>'<g class="toca103" role="button" tabindex="0" aria-label="'+rot+'" onclick="'+f+'" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();'+f.replaceAll('"',"'")+'}">'+(z?'<rect x="'+z[0]+'" y="'+z[1]+'" width="'+z[2]+'" height="'+z[3]+'" fill="transparent"/>':'')+g+'</g>',selo=(x,y,t,c='#c8402f')=>t?'<g transform="translate('+x+' '+y+')"><rect x="-10" y="-9" width="'+(12+String(t).length*8)+'" height="18" rx="9" fill="'+c+'"/><text x="'+(-4+String(t).length*4)+'" y="4.500" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">'+t+'</text></g>':'',leg=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" class="leg103">'+t+'</text>'
 const gente=(y,placa)=>'<g class="pula101">'+[92,106,120,134,148,162].map((x,k)=>'<circle cx="'+x+'" cy="'+(y+k%2*3)+'" r="4" fill="#0b1c22"/><path d="M'+(x-6)+' '+(y+16)+'q0 -10 6 -10t6 10Z" fill="#0b1c22"/>').join('')+(placa?'<path d="M98 '+(y-16)+'h20v11h-20ZM138 '+(y-19)+'h20v11h-20Z" fill="'+placa+'"/>':'')+'</g>'
 return '<div class="sala103"><svg viewBox="0 0 360 262" role="group" aria-label="Tua sala no palácio"><defs><linearGradient id="par103" x2="0" y2="1"><stop stop-color="'+P1+'"/><stop offset="1" stop-color="'+P2+'"/></linearGradient><linearGradient id="ceu103" x2="0" y2="1"><stop stop-color="#7cc4e8"/><stop offset="1" stop-color="#d9eef2"/></linearGradient><clipPath id="jan103"><rect x="82" y="22" width="92" height="104" rx="4"/></clipPath></defs>'+
 '<rect width="360" height="262" fill="url(#par103)"/><path d="M0 150H360V156H0Z" fill="'+rod+'" opacity=".55"/><path d="M0 156H360V262H0Z" fill="#0f2229" opacity=".45"/>'+
 // Janela: céu, palácio, chuva e quem está na praça.
 '<g clip-path="url(#jan103)"><rect x="82" y="22" width="92" height="104" fill="url(#ceu103)"/><circle cx="152" cy="42" r="9" fill="#ffe27a"/><g class="noite103"><rect x="82" y="22" width="92" height="104" fill="#0a1b3a"/><circle cx="150" cy="42" r="8" fill="#f3efd8"/><circle cx="154" cy="39.500" r="7" fill="#0a1b3a"/><g fill="#fff"><circle cx="98" cy="36" r="1"/><circle cx="116" cy="50" r="1"/><circle cx="128" cy="32" r="1"/></g></g>'+(df==='chuva'?'<rect x="82" y="22" width="92" height="104" fill="#4c6274" opacity=".55"/>':'')+'<path d="M82 96H174V126H82Z" fill="#5d9a63"/><path d="M92 84H164V88H92ZM96 88L102 99H105L99 88ZM112 88L118 99H121L115 88ZM138 88L132 99H129L135 88ZM154 88L148 99H145L151 88Z" fill="#fff"/><path d="M96 99H160V102H96Z" fill="#e8ecec"/>'+(rua?gente(104,'#fff'):festa?gente(104,'#ffd23f'):'')+(df==='chuva'?'<g class="pinga103" stroke="#cfeaff" stroke-width="1.500">'+Array.from({length:12},(_,k)=>'<path d="M'+(86+k*8)+' '+(28+k*37%60)+'l-3 9"/>').join('')+'</g>':'')+(guerra?'<path d="M82 60Q110 46 134 58T174 52V22H82Z" fill="#7a3a2a" opacity=".5"/>':'')+'</g>'+
 '<path d="M82 22H174V126H82ZM128 22V126M82 70H174" fill="none" stroke="'+rod+'" stroke-width="5"/><path d="M70 14H86V134Q74 130 70 118ZM186 14H170V134Q182 130 186 118Z" fill="'+(rico?'#8d2437':'#2c7a5c')+'"/><path d="M64 11H192V17H64Z" fill="'+rod+'"/>'+
 // Bandeira, porta e quadro.
 '<path d="M26 34V150" stroke="'+rod+'" stroke-width="4"/><path d="M28 38Q50 34 52 52L50 118Q38 108 28 112Z" fill="#1d8a4e"/><path d="M30 74L40 62 50 76 40 90Z" fill="#f1cf55"/><circle cx="40" cy="76" r="5" fill="#27558f"/>'+
 toca('meuRosto103()','Teu retrato','<rect x="205" y="22" width="56" height="68" fill="'+rod+'"/><image href="'+urlRosto103(eu89())+'" x="210" y="27" width="46" height="58" preserveAspectRatio="xMidYMid slice"/>')+
 toca('go(28)','Bastidores','<path d="M290 40H346V156H290Z" fill="#5c3b22"/><path d="M296 46H340V96H296ZM296 102H340V150H296Z" fill="#70492b"/><circle cx="298" cy="100" r="3.500" fill="'+rod+'"/><path d="M286 36H350V42H286Z" fill="'+rod+'"/>'+leg(318,76,'Bastidores'))+
 (rico?'<g transform="translate(233 8)"><path d="M0 -8V4M-22 10Q0 22 22 10" stroke="#e2bd62" stroke-width="2.500" fill="none"/><g class="pisca101" fill="#fff3bf"><circle cx="-22" cy="8" r="3"/><circle cx="0" cy="14" r="3"/><circle cx="22" cy="8" r="3"/></g></g>':'')+(taca?'<g transform="translate(276 138)"><path d="M-7 -14H7V-6A7 7 0 0 1 -7 -6ZM-2 1H2V8H-2ZM-6 8H6V12H-6Z" fill="#ffd23f"/></g>':'')+
 // Mesa.
 '<path d="M10 186H350L360 262H0Z" fill="#6d4526"/><path d="M10 180H350V192H10Z" fill="#8f5e35"/><path d="M10 180H350V183H10Z" fill="#b98350"/>'+
 toca("document.querySelector('#pautas103')?.scrollIntoView({behavior:'smooth'})",n+' pendências na mesa',Array.from({length:Math.max(1,Math.min(7,n))},(_,k)=>'<path d="M'+(22+k%2*3)+' '+(176-k*5)+'h58v5h-58Z" fill="'+(k%2?'#f4eee0':'#fffaf0')+'" stroke="#cabf9f" stroke-width=".7"/>').join('')+(n?'<path d="M30 '+(174-Math.min(7,n)*5+5)+'h34" stroke="#c8402f" stroke-width="1.500"/>':'')+selo(82,170-Math.min(7,n)*5,n,urg?'#c8402f':'#2f7a58')+leg(48,210,n?'Pautas':'Mesa limpa'),[14,134,80,84])+
 toca('hub37(1)','WhatsApp, '+zap+' mensagens','<g class="'+(zap?'toca103r':'')+'"><rect x="104" y="140" width="24" height="42" rx="5" fill="#0c1418" stroke="#93a7ad" stroke-width="1.500" transform="rotate(-8 116 160)"/><path d="M107 147h18v26h-18Z" fill="'+(zap?'#2bd06f':'#1f4a45')+'" transform="rotate(-8 116 160)"/></g>'+selo(130,142,zap)+leg(113,210,'WhatsApp'),[94,134,48,84])+
 toca('hub49()','Escritório','<path d="M150 142H206V176H150Z" fill="#151d22"/><path d="M154 146H202V172H154Z" fill="#3f8fb0"/><path d="M159 164l9 -9 8 5 13 -11" stroke="#d9f6ff" stroke-width="2" fill="none"/><path d="M142 178H214L208 184H148Z" fill="#39474d"/>'+leg(183,210,'Escritório'),[144,136,72,82])+
 toca('hub37(0)','Jornal da República','<path d="M222 166L268 160L274 180L228 186Z" fill="#f2ead6" stroke="#b9ad8c"/><path d="M229 170l34 -4.500M230 175l16 -2M231 180l16 -2" stroke="#4b4636" stroke-width="1.800"/><path d="M250 172l15 -2 2 8 -15 2Z" fill="#8a8169"/>'+leg(249,210,'Jornal'),[218,152,60,66])+
 toca('go(22)','Mundo Vivo, '+crises+' crises','<path d="M302 180h26v5h-26ZM313 172h4v9h-4Z" fill="'+rod+'"/><circle cx="315" cy="156" r="18" fill="#2f7fb0"/><path d="M304 146q9 -5 13 2t-6 9 -9 -3ZM320 160q8 -3 10 2t-8 9Z" fill="#59b06f"/><path d="M300 143A21 21 0 0 0 326 175" stroke="'+rod+'" stroke-width="2.500" fill="none"/>'+selo(333,142,crises)+leg(318,210,'Mundo'),[284,132,66,86])+
 (cans?'<g fill="#fff"><path d="M88 172h10v10h-10ZM136 172h8v9h-8ZM216 173h8v9h-8Z"/></g><g class="nota101" fill="none" stroke="#ffffffaa"><path d="M91 168q3 -4 0 -8"/></g>':'')+
 '</svg><p>'+frase103({n,urg,zap,ap,rua,cans,guerra,df})+'</p></div>'
}
function frase103(x){
 if(x.guerra)return 'O mapa de guerra não sai da parede. Ninguém dorme direito aqui.'
 if(x.urg)return 'Tem '+x.urg+(x.urg>1?' papéis que não podem':' papel que não pode')+' esperar o fim do mês.'
 if(x.rua)return 'Dá para ouvir o coro lá fora. Não é elogio.'
 if(x.cans)return 'Três xícaras vazias e nenhuma hora de sono.'
 if(x.ap>=72)return 'Tem gente cantando teu nome na praça.'
 if(x.df==='chuva')return 'Chove em Brasília. A janela range.'
 if(x.zap>4)return 'O celular não para de vibrar em cima da mesa.'
 return x.n?'Um café, um silêncio raro e '+x.n+(x.n>1?' pautas':' pauta')+' na mesa.':'Mesa limpa. Desconfie.'
}
function meuRosto103(){show(escapeText(tituloDe(s)+' '+s.name),'<div class="retrato103">'+eu89()+'</div><p>'+({cansado:'Você está exausto, e o país já reparou.',triste:'Os números pesam no teu rosto.',feliz:'O país está contigo, e aparece no sorriso.'}[minhaCara103()]||'Sereno, por enquanto.')+(s.m>=36?' Os cabelos brancos vieram com o cargo.':'')+'</p><p>Energia '+pessoal95().energia+'% · Aprovação '+approval()+'%</p>'+btn('Minha vida','telaClique(2)','gold wide'))}
// ---- Grandes momentos ----
Object.assign(CENAS72,{
 guerra:'<path d="M0 0H320V150H0Z" fill="#2a0f12"/><path d="M0 0H320V96H0Z" fill="#7c2a1c"/><circle cx="230" cy="70" r="34" fill="#ff8a2a" opacity=".7"/><path d="M0 104L50 78 92 100 150 70 204 102 262 80 320 104V150H0Z" fill="#190a0c"/><g class="voa103" fill="#0c0506"><path d="M40 30l26 5 -6 -12 14 12 22 4 -22 4 -14 12 6 -12 -26 5 6 -9ZM100 52l20 4 -5 -9 11 9 17 3 -17 3 -11 9 5 -9 -20 4 5 -7Z"/></g><g><g transform="translate(70 116)"><g class="bum103"><circle r="16" fill="#ff8a2a"/><circle r="8" fill="#ffe27a"/></g></g><g transform="translate(236 112)"><g class="bum103" style="animation-delay:.7s"><circle r="20" fill="#ff8a2a"/><circle r="10" fill="#ffe27a"/></g></g></g><path d="M110 138H190L182 150H118ZM126 124H168V138H126ZM166 127H206V131H166Z" fill="#0c0506"/>',
 paz:'<path d="M0 0H320V150H0Z" fill="#f7c98b"/><circle cx="160" cy="98" r="40" fill="#fff0b8"/><path d="M0 104Q80 84 160 104T320 100V150H0Z" fill="#4f8a5c"/><g class="voa103" fill="#fff"><path d="M60 50q14 -14 24 0q12 -12 22 2q-14 2 -20 12q-12 2 -26 -14ZM180 34q12 -12 20 0q10 -10 18 2q-12 2 -16 10q-10 2 -22 -12Z"/></g><g fill="#23384a"><circle cx="138" cy="88" r="9"/><path d="M122 132q0 -32 16 -32t16 32Z"/><circle cx="184" cy="88" r="9"/><path d="M168 132q0 -32 16 -32t16 32Z"/><path d="M148 108l12 7 14 -7" stroke="#23384a" stroke-width="6" fill="none"/></g>',
 queda:'<path d="M0 0H320V150H0Z" fill="#141c2b"/><g stroke="#7f9ab5" stroke-width="1.500" class="pinga103"><path d="M30 10l-6 18M80 26l-6 18M130 6l-6 18M190 22l-6 18M240 8l-6 18M290 28l-6 18"/></g><path d="M40 60H280V68H40ZM52 68L66 108H74L60 68ZM104 68L118 108H126L112 68ZM216 68L202 108H194L208 68ZM268 68L254 108H246L260 68Z" fill="#3c4d66"/><path d="M40 108H280V114H40Z" fill="#4a5d78"/><path d="M0 114H320V150H0Z" fill="#0d131e"/><g fill="#e8c987"><circle cx="160" cy="112" r="6"/><path d="M149 144q0 -24 11 -24t11 24Z"/><path d="M172 132h13v11h-13Z"/></g>',
 altar:'<path d="M0 0H320V150H0Z" fill="#f6dfd3"/><path d="M96 150V70Q160 10 224 70V150Z" fill="#fff"/><path d="M96 150V70Q160 10 224 70V150" fill="none" stroke="#7fae86" stroke-width="10"/><g class="pisca101" fill="#e98aa4"><circle cx="100" cy="90" r="6"/><circle cx="112" cy="58" r="6"/><circle cx="140" cy="38" r="6"/><circle cx="180" cy="38" r="6"/><circle cx="208" cy="58" r="6"/><circle cx="220" cy="90" r="6"/></g><g><circle cx="144" cy="86" r="9" fill="#a66d45"/><path d="M128 142q0 -44 16 -44t16 44Z" fill="#22314a"/><circle cx="176" cy="86" r="9" fill="#dba37a"/><path d="M156 142q4 -44 20 -44t20 44Z" fill="#fff" stroke="#e6cfc4"/></g>'})
const filaM103=[];let momento103em=false
function momento103(cena,titulo,sub='',cor='#3056c9'){filaM103.push({cena,titulo,sub,cor,em:Date.now()});passarMomento103()}
function passarMomento103(){
 while(filaM103.length&&Date.now()-filaM103[0].em>90000)filaM103.shift()
 if(momento103em||!filaM103.length||document.hidden||modal.open||$('#palco72')||document.body.classList.contains('opening'))return
 const m=filaM103.shift(),d=document.createElement('div');momento103em=true;d.className='momento103';d.setAttribute('role','status')
 d.innerHTML='<div class="cine103">'+cena72(m.cena,m.cor)+'</div><small>'+date(s.m)+'</small><strong>'+escapeText(m.titulo)+'</strong><p>'+escapeText(m.sub)+'</p><em>Toque para seguir</em>'
 let feito=false;const fim=()=>{if(feito)return;feito=true;d.classList.add('sai103');setTimeout(()=>{d.remove();momento103em=false;passarMomento103()},350)};d.onclick=fim;setTimeout(fim,5200)
 document.body.append(d);Som.tocar(['guerra','queda'].includes(m.cena)?'alerta':'vitoria')
}
let antes103=null
function vigia103(){
 if(!s?.vida){antes103=null;return}
 const f=s.vida.ev?.festa,a={s,g:defense().war?.i??null,f:!!s.fora,c:s.vida.pessoal?.sit,e:f?.em||0,ap:approval(),pib:s.gdp,t:s.cash},b=antes103;antes103=a
 if(!b||b.s!==s)return
 if(a.g!=null&&b.g==null)marco115('guerra','Brasil entra em guerra com '+cn(a.g),3);if(a.g==null&&b.g!=null&&!a.f)marco115('paz','Termina a guerra com '+cn(b.g),3)
 if(a.g!=null&&b.g==null)momento103('guerra','GUERRA','Brasil e '+cn(a.g)+' estão em guerra. O país acorda com sirene.')
 if(a.g==null&&b.g!=null&&!a.f)momento103('paz','ACABOU A GUERRA','As armas se calaram entre Brasil e '+cn(b.g)+'.')
 if(a.f&&!b.f)momento103('queda','O FIM DE UM GOVERNO',(s.fora.motivo||'Você deixou o palácio')+'. '+(s.fora.titulo||'')+' '+s.name+' sai pela porta dos fundos.')
 if(a.c==='casado'&&b.c==='namorando')momento103('altar','CASAMENTO NO PALÁCIO',s.name+' e '+(par95()?.[0].n||'')+' disseram sim.')
 if(a.e>b.e&&f.i==='br')momento103('estadio',f.t,'O Brasil inteiro está na rua.')
 // Números que mudam aparecem subindo ou descendo.
 const st=document.querySelectorAll('header .stats strong');if(st.length===3&&!modal.open&&!document.body.classList.contains('opening'))[[a.ap-b.ap,'%'],[round(a.pib-b.pib),'%'],[unlimited()?0:Math.round(a.t-b.t),' bi']].forEach(([n,u],k)=>{if(!n)return;const r=st[k].getBoundingClientRect();if(!r.width)return;const e=document.createElement('span');e.className='voa103n '+(n>0?'sobe103':'desce103');e.textContent=signed(n)+u;e.style.left=r.right-4+'px';e.style.top=r.top+'px';document.body.append(e);setTimeout(()=>e.remove(),1900)})
}
setInterval(()=>{vigia103();passarMomento103()},800)
// ---- Capa do mês ----
function capa103(){
 const l=republic().news.filter(n=>n.when===date(s.m)||n.when===date(s.m-1)),m=l.find(n=>n.text?.length>70)||l[0];if(!m)return ''
 const c=defense().war?'guerra':/copa|estádio|esporte|olimp|campe/i.test(m.kind+m.title)?'estadio':/show|festival|cultura/i.test(m.kind+m.title)?'show':/acordo|trat|visita|paz/i.test(m.title)?'assinatura':/protest|greve|rua|queda|crise|escând/i.test(m.title+m.text)?'rua':'coletiva'
 return '<div class="capa103"><small>'+date(s.m)+' · Edição '+(s.m+1)+' · R$ 4,00</small><h2>Jornal da República</h2><h3>'+escapeText(m.title)+'</h3><div class="foto103">'+cena72(c,'#3f7fae')+eu89()+'</div><p>'+escapeText(m.text.slice(0,230))+'</p>'+(l.length>1?'<ul>'+l.filter(n=>n!==m).slice(0,3).map(n=>'<li>'+escapeText(n.title)+'</li>').join('')+'</ul>':'')+'</div>'
}
