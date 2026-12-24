// Grandes Eventos: candidatura, campanha, votação ao vivo, preparação, o evento e o que sobra dele.
const GIGA100=['copa','copaf','olimp']
const TIPOS100={
 copa:{n:'Copa do Mundo masculina',curto:'Copa masculina',e:'🏆',c:24,prep:14,cid:[4,8],obras:[['Estádios','🏟️',10],['Aeroportos','🛫',5],['Metrô e corredores','🚇',6],['Segurança','🚓',3]],quem:'a Federação',cena:'estadio'},
 copaf:{n:'Copa do Mundo feminina',curto:'Copa feminina',e:'⚽',c:14,prep:12,cid:[3,8],obras:[['Estádios','🏟️',6],['Centros de treino','🥅',3],['Transporte','🚌',3],['Segurança','🚓',2]],quem:'a Federação',cena:'estadio'},
 olimp:{n:'Olimpíadas e Paralimpíadas',curto:'Olimpíadas',e:'🏅',c:32,prep:18,cid:[1,1],obras:[['Parque olímpico','🏟️',13],['Vila dos atletas','🏘️',7],['Metrô e acessibilidade','🚇',8],['Segurança','🚓',4]],quem:'o Comitê',cena:'estadio'},
 f1:{n:'Etapa da Fórmula 1',curto:'Fórmula 1',e:'🏎️',c:5,prep:4,cid:[1,1],obras:[['Autódromo','🏁',3],['Boxes e arquibancada','🔧',2]],quem:'Lorenzo Baldacci',cena:'pista'},
 festival:{n:'Festival de música',curto:'Festival',e:'🎸',c:3,prep:3,cid:[1,1],obras:[['Palcos e som','🔊',2],['Transporte e segurança','🚌',1]],quem:'Tarsila Montenegro',cena:'show'},
 show:{n:'Show gigante na praia',curto:'Show na praia',e:'🎤',c:1,prep:1,cid:[1,1],obras:[],quem:'a produção',cena:'show'}}
const CID100=[['Rio de Janeiro','RJ',1],['São Paulo','SP'],['Brasília','DF'],['Salvador','BA',1],['Fortaleza','CE',1],['Recife','PE',1],['Porto Alegre','RS'],['Belo Horizonte','MG'],['Curitiba','PR'],['Manaus','AM'],['Belém','PA'],['Florianópolis','SC',1],['Natal','RN',1],['Cuiabá','MT']]
const LEMA100={povo:['Festa do povo','Ingresso barato e telão em todo lugar'],verde:['Verde de verdade','Estádio reformado, energia limpa'],espetaculo:['O maior de todos os tempos','Tudo novo, tudo enorme'],uniao:['Todos os povos','Convite até para quem não se fala'],legado:['O que fica para a cidade','Metrô e moradia antes de arquibancada']}
const QUER100=[['Comprar mais produtos deles',2],['Dinheiro para uma obra lá',3],['Bolsas para os estudantes deles',1],['Teu apoio na próxima briga da Cúpula',0],['Treino para a polícia deles',2],['Um amistoso da seleção na capital deles',1],['Remédio e vacina mais baratos',2],['Que você pare de elogiar o rival deles',0]]
const ARTISTAS100=[['Solange Brava','rainha do pop de arena',2,95],['Os Filhos do Trovão','rock de estádio, já sexagenários',2,80],['MC Relâmpago','funk, fala o que pensa no microfone',1,88,1],['Aurora Vex','diva internacional cheia de exigências',3,100],['Trio Maresia','axé que faz todo mundo pular',1,78],['Dona Iracema e Orquestra','samba, 82 anos, unanimidade',1,72],['DJ Kasimir','eletrônico, some com a voz do governo',2,82],['Bento & Valentim','sertanejo, lota até em dia de chuva',1,86]]
const CRAQUES100={copa:['Juninho Paraíba','Darlan','Léo Capixaba','Ruan Vitor','Edinho Sá','Cauã Lima','Matheus Brito'],copaf:['Tamires Rocha','Bia Fontana','Ludmila Reis','Duda Sampaio','Kelly Cristina','Ana Bela','Gio Prates']}
const PILOTOS100=['Caio Ferrante','Nils Haugen','Luca Moretti','Adrien Colbert','Tom Whitlock','Kenji Morita','Diego Lanza','Jonas Reuter','Pavel Orlik','Omar Rashid']
const ATLETAS100=['Rayane Souza','Wesley Prado','Ingrid Telles','Marcão Dias','Yuri Nakamura','Jéssica Leal','Davi Potiguar','Luana Braga','Isaque Moura','Teca Vilela','Renan Bispo','Kauane Lopes']
const MODAL100=['vôlei de praia','judô','skate','surfe','natação','ginástica','boxe','vela','salto triplo','vôlei','futebol','canoagem','maratona','taekwondo'],PARA100=['natação paralímpica','futebol de cegos','atletismo paralímpico','bocha','goalball','judô paralímpico','halterofilismo','canoagem paralímpica']
const FASES100=['Primeiro jogo do grupo','Segundo jogo do grupo','Terceiro jogo do grupo','Oitavas de final','Quartas de final','Semifinal','FINAL']
const BOLA100={copa:{ARG:90,FRA:91,ESP:90,GBR:88,DEU:86,PRT:87,NLD:85,ITA:83,URY:82,HRV:80,BEL:81,MAR:80,COL:80,JPN:78,SEN:77,USA:75,MEX:75,CHE:76},copaf:{USA:91,ESP:91,DEU:86,GBR:88,FRA:85,SWE:85,JPN:85,CAN:83,AUS:81,NLD:83,NOR:79,CHN:76,COL:78}}
Object.assign(CENAS72,{
 estadio:'<path d="M0 0H320V150H0Z" fill="#0f2140"/><g class="brilha72" fill="#fff6cf"><path d="M20 10h40v10H20ZM260 10h40v10h-40Z"/><path d="M40 20L0 96H110ZM280 20L210 96H320Z" opacity=".16"/></g><path d="M0 74Q160 30 320 74V112H0Z" fill="#33466e"/><g fill="#ffd23f" class="gente72"><circle cx="30" cy="80" r="3"/><circle cx="62" cy="72" r="3"/><circle cx="96" cy="66" r="3"/><circle cx="132" cy="62" r="3"/><circle cx="190" cy="62" r="3"/><circle cx="226" cy="66" r="3"/><circle cx="262" cy="73" r="3"/><circle cx="296" cy="82" r="3"/></g><g fill="#35b36b" class="gente72"><circle cx="46" cy="86" r="3"/><circle cx="80" cy="78" r="3"/><circle cx="114" cy="74" r="3"/><circle cx="160" cy="70" r="3"/><circle cx="208" cy="74" r="3"/><circle cx="244" cy="80" r="3"/><circle cx="280" cy="90" r="3"/></g><path d="M0 104Q160 82 320 104V150H0Z" fill="#2f8f4e"/><path d="M160 92V150M126 122a34 12 0 1 0 68 0a34 12 0 1 0 -68 0" stroke="#e8ffe9" stroke-width="2" fill="none"/>',
 show:'<path d="M0 0H320V150H0Z" fill="#1a0d33"/><g class="brilha72"><path d="M70 0L10 110H100Z" fill="#ff4fa3" opacity=".3"/><path d="M160 0L110 110H210Z" fill="#ffd23f" opacity=".28"/><path d="M250 0L220 110H310Z" fill="#45d0ff" opacity=".3"/></g><path d="M50 74H270V108H50Z" fill="#37225c"/><path d="M66 30h188v44H66Z" fill="var(--pais)" opacity=".55"/><g fill="#0b0618"><circle cx="160" cy="54" r="8"/><path d="M148 64h24v26h-24Z"/><path d="M172 66l16 -16 4 4 -16 18Z"/></g><g class="gente72" fill="#0b0618"><path d="M0 150V128q10 -14 20 0q10 -16 20 0q10 -14 20 0q10 -16 20 0q10 -14 20 0q10 -16 20 0q10 -14 20 0q10 -16 20 0q10 -14 20 0q10 -16 20 0q10 -14 20 0q10 -16 20 0q10 -14 20 0q10 -16 20 0q10 -14 20 0q10 -16 20 0V150Z"/></g>',
 pista:'<path d="M0 0H320V80H0Z" fill="#8cc8e8"/><path d="M0 60H320V100H0Z" fill="#4f9a55"/><path d="M190 34h110v34H190Z" fill="#40506a"/><g class="gente72" fill="#ffd23f"><circle cx="204" cy="44" r="3"/><circle cx="222" cy="50" r="3"/><circle cx="240" cy="44" r="3"/><circle cx="258" cy="50" r="3"/><circle cx="276" cy="44" r="3"/></g><path d="M0 92H320V150H0Z" fill="#3a3f47"/><path d="M0 92H320" stroke="#e44" stroke-width="7" stroke-dasharray="18 18"/><path d="M0 122H320" stroke="#fff" stroke-width="2" stroke-dasharray="22 16"/><g class="voa72"><path d="M70 126h18l14 -10h30l12 10h44v8H70Z" fill="var(--pais)"/><path d="M64 112h12v16H64ZM180 128h22v6h-22Z" fill="#151a21"/><circle cx="92" cy="134" r="9" fill="#111"/><circle cx="168" cy="134" r="9" fill="#111"/><circle cx="118" cy="114" r="6" fill="#ffd23f"/></g>'})
const ev100=()=>{const v=vida();if(!v.ev)abrirMundo100();return v.ev}
const acha100=id=>ev100().l.find(e=>e.id===id)
const sede100=e=>e.sede==='br'?'Brasil'+(e.co!=null?' e '+cn(e.co):''):cn(e.sede)
const casa100=e=>e.sede==='br'
const hash100=t=>semente89('ev'+t)%100
const zonaBoa100=()=>neighbors.map((_,i)=>i).filter(i=>!annexed(i)&&!enemy(i)&&(s.countries[i]?.[0]!=null)&&['ARG','USA','FRA','ESP','DEU','GBR','ITA','JPN','CHN','MEX','ZAF','MAR','AUS','CAN','KOR','PRT','TUR','IND','COL','CHL','QAT','SAU','EGY','NLD','SWE','NZL','IDN','NGA'].includes(neighbors[i][0]))
function abrirMundo100(){
 const v=vida();v.ev={seq:0,l:[],hist:[],esporte:0,novo:1,conf:{}}
 const z=zonaBoa100().sort(()=>Math.random()-.5)
 // O mundo já tem festa marcada, e as próximas sedes estão em disputa.
 ;[['copaf',3],['olimp',6],['copa',9]].forEach(([t,m],k)=>edicao100(t,{fase:'prep',sede:z[k]??0,data:s.m+m}))
 ;[['copa',5],['olimp',7],['copaf',9]].forEach(([t,m])=>disputa100(t,m))
}
function edicao100(tipo,o){const E=vida().ev,e={id:++E.seq,tipo,...o};E.l.unshift(e);return e}
function disputa100(tipo,meses){
 const fora=ev100().l.filter(e=>e.tipo===tipo&&e.sede!=null).map(e=>e.sede),c=zonaBoa100().filter(i=>!fora.includes(i)).sort(()=>Math.random()-.5).slice(0,3)
 return edicao100(tipo,{fase:'disputa',cand:c.map(i=>({i,f:Math.floor(Math.random()*14)})),prazo:s.m+meses,data:s.m+meses+TIPOS100[tipo].prep})
}
// ---- Quem vota e o que cada um quer ----
function eleitores100(e){
 if(!e.voto){const c=e.cand.map(x=>x.i),perto=neighbors.map((_,i)=>i).filter(i=>!annexed(i)&&!enemy(i)&&!c.includes(i)&&i!==e.co);const fama=zonaBoa100().filter(i=>perto.includes(i));e.voto=[...new Set([...fama.sort(()=>Math.random()-.5).slice(0,13),...perto.sort(()=>Math.random()-.5)])].slice(0,21)}
 return e.voto.filter(i=>!annexed(i)&&!enemy(i))
}
const quer100=(e,i)=>QUER100[(semente89('quer'+e.id+'-'+i))%QUER100.length]
const gosta100=(e,i)=>Object.keys(LEMA100)[semente89('lema'+e.id+'-'+i)%5]
function forca100(e,i,c){
 if(c==='br')return s.countries[i][1]*.6-tension(i)*.22+(allied(i)?14:0)+(e.trato?.[i]?26:0)+(e.prop?.[i]?34:0)+(gosta100(e,i)===e.lema?10:0)+({enxuto:-4,padrao:3,grande:9}[e.orc]||0)+((e.reuniao??50)-50)*.4+(e.co!=null?5:0)+(e.camp||0)
 const x=e.cand.find(x=>x.i===c);return 27+hash100(e.id+'-'+i+'-'+c)*.24+(x?.f||0)+(regionOf(i)===regionOf(c)?11:0)+(e.apoio===c?6:0)+(e.lobby?.[i]===c?14:0)
}
function tende100(e,i,cand=[...(e.br?['br']:[]),...e.cand.map(x=>x.i)]){const l=cand.map(c=>[c,forca100(e,i,c)]).sort((a,b)=>b[1]-a[1]);return {c:l[0][0],d:l[0][1]-(l[1]?.[1]??0)}}
const conta100=e=>eleitores100(e).reduce((n,i)=>{const t=tende100(e,i);if(t.d<5)n.ind++;else if(t.c==='br')n.br++;else n.fora++;return n},{br:0,ind:0,fora:0})
const nomeC100=c=>c==='br'?'Brasil':cn(c)
const min100=t=>t[0].toLowerCase()+t.slice(1)
// ---- Tela ----
let aba100=0,foco100=null
const meu100=e=>casa100(e)||e.br&&e.fase==='disputa'
function telaEventos100(aba=aba100,foco=null){
 aba100=aba;foco100=foco;ev100().novo=0
 phoneFrame('<div class="topo68 topo100">'+btn('‹',foco!=null?'telaEventos100('+aba+')':'phoneHome()')+'<div><strong>'+(aba===4?TEMAS102[tema102k].n:'Grandes Eventos')+'</strong><small>'+(aba===4?TEMAS102[tema102k].x:'Do lance à festa')+'</small></div></div><div class="abas100">'+abas102(aba)+'</div><div id="ev100"></div>','eventos100')
 pintar100();modal.querySelector('.abas100 [aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest'})
}
function pintar100(){
 const el=$('#ev100');if(!el)return
 const y=el.scrollTop,e=foco100!=null&&acha100(foco100)
 el.innerHTML=e?ficha100(e):[agenda100,catalogo100,mundo100,historia100,tema102][aba100]();el.scrollTop=y
}
const faltam100=m=>{const n=m-s.m;return n<=0?'agora':n===1?'mês que vem':'em '+n+' meses'}
const estado100=e=>e.fase==='disputa'?(e.br?(e.chamada?'🗳️ Votação aberta':'Campanha · votação '+faltam100(e.prazo)):'Escolha da sede '+faltam100(e.prazo)):e.fase==='prep'?(casa100(e)?'Obras em '+pronto100(e)+'% · começa '+faltam100(e.data):'Começa '+faltam100(e.data)):e.fase==='agora'?'🔴 Acontecendo agora':'Encerrado'
const cartao100=e=>{const t=TIPOS100[e.tipo];return '<button class="ev100c '+(e.fase==='agora'?'vivo100':'')+'" onclick="telaEventos100(aba100,'+e.id+')"><i>'+t.e+'</i><span><strong>'+(e.nome||t.n)+'</strong><small>'+(e.sede!=null?escapeText(sede100(e))+(e.cid?.length?' · '+e.cid.slice(0,2).join(', ')+(e.cid.length>2?' e mais '+(e.cid.length-2):''):''):'Sede em disputa')+'</small><em>'+estado100(e)+'</em></span></button>'}
function agenda100(){
 const l=ev100().l,v=l.filter(e=>e.fase==='agora'),m=l.filter(e=>e.fase!=='agora'&&meu100(e)),p=l.filter(e=>e.fase==='prep'&&!meu100(e)).sort((a,b)=>a.data-b.data)
 return (v.length?'<h3>Acontecendo</h3>'+v.map(cartao100).join(''):'')+(m.length?'<h3>Teus eventos</h3>'+m.map(cartao100).join(''):'<div class="vazio100"><b>O Brasil não tem nenhum evento marcado.</b><p>Um show sai em um mês. Uma Copa começa com uma candidatura.</p>'+btn('Trazer um evento','telaEventos100(1)')+'</div>')+(p.length?'<h3>Vem aí no mundo</h3>'+p.map(cartao100).join(''):'')+esporte100()
}
const esporte100=()=>'<div class="bloco100"><b>Esporte brasileiro</b><p>Investir deixa a seleção e os atletas mais fortes. Nível '+ev100().esporte+' de 5.</p>'+(ev100().esporte<5?btn('Investir · 2 bi','investir100()'):'<p>Já está no máximo.</p>')+'</div>'
function investir100(){if(!canPay(2))return toast('Falta dinheiro no Tesouro.');transfer(-2);ev100().esporte++;mexer92({estudantes:1});persist();pintar100();toast('Mais força para a seleção e os atletas')}
function catalogo100(so=null){
 return Object.entries(TIPOS100).filter(([k])=>!Array.isArray(so)||so.includes(k)).reverse().map(([k,t])=>{
  const g=GIGA100.includes(k),d=g&&ev100().l.find(e=>e.tipo===k&&e.fase==='disputa'),meu=ev100().l.find(e=>e.tipo===k&&meu100(e)&&e.fase!=='fim')
  const frase={show:'Você escolhe o artista e a praia. Acontece no mês seguinte.',festival:'Negocie com a produtora. Três meses até abrir os portões.',f1:'Convença o dono da categoria. Contrato de três temporadas.',copa:'Vence quem conquistar mais votos entre 21 países.',copaf:'Votação entre países. A seleção feminina joga em casa.',olimp:'Uma cidade, o planeta inteiro. Paralimpíadas logo depois.'}[k]
  return '<article class="cat100"><i>'+t.e+'</i><div><strong>'+t.n+'</strong><p>'+frase+'</p><small>'+(g?'Obras: cerca de '+t.c+' bi ao longo de '+t.prep+' meses':'A partir de '+t.c+' bi')+'</small>'+(meu?btn('Ver o meu','telaEventos100(0,'+meu.id+')'):g?d?btn('Lançar candidatura · 1 bi','lancar100('+d.id+')'):'<small>A próxima disputa ainda não abriu.</small>':btn(k==='show'?'Escolher artista':'Marcar reunião','montar100(\''+k+'\')'))+'</div></article>'
 }).join('')
}
const mundo100=()=>{const l=ev100().l.filter(e=>!meu100(e));return '<p class="dica100">Apoie a candidatura de um aliado e ele fica te devendo. Ou mande recado: boicote.</p>'+(l.filter(e=>e.fase==='disputa').map(cartao100).join('')||'')+l.filter(e=>e.fase!=='disputa').map(cartao100).join('')}
function historia100(){
 const E=ev100(),h=E.hist
 return h.length?h.map(x=>'<div class="hist100"><i>'+TIPOS100[x.tipo].e+'</i><span><strong>'+escapeText(x.t)+'</strong><small>'+x.d+(x.nota!=null?' · nota '+x.nota:'')+'</small><p>'+escapeText(x.x)+'</p></span></div>').join(''):'<div class="vazio100"><b>Nenhuma história ainda.</b><p>Títulos, medalhas e vexames ficam guardados aqui.</p></div>'
}
// ---- Ficha de um evento ----
const linha100=(n,v)=>'<div class="lin100"><span>'+n+'</span><b>'+v+'</b></div>'
function ficha100(e){
 const t=TIPOS100[e.tipo];let h='<div class="capa100">'+cena72(t.cena,'#3056c9')+'<h2>'+t.e+' '+escapeText(e.nome||t.n)+'</h2><p>'+(e.sede!=null?escapeText(sede100(e)):'Sede em disputa')+' · '+estado100(e)+'</p></div>'
 if(e.fase!=='disputa'||e.br)h+=btn('📍 Ver no mapa','verNoMapa101('+e.id+')','volta100')
 if(e.fase==='disputa')h+=e.br?campanha100(e):disputaFora100(e)
 else if(e.fase==='prep')h+=casa100(e)?obras100(e):antes100(e)
 else if(e.fase==='agora')h+=agora100(e)
 return h
}
function disputaFora100(e){
 return '<div class="bloco100"><b>Candidatos</b>'+e.cand.map(x=>'<div class="cand100">'+bandeira89(x.i)+'<span><strong>'+escapeText(cn(x.i))+'</strong><small>'+opiniao70(x.i)+'</small></span>'+(e.apoio===x.i?'<em>Você apoia</em>':e.apoio==null?btn('Apoiar','apoiar100('+e.id+','+x.i+')'):'')+'</div>').join('')+'<p>Quem você apoiar ganha força e fica devendo um favor. Os outros não esquecem.</p></div>'+btn('Entrar na disputa · 1 bi','lancar100('+e.id+')','ouro100')
}
function apoiar100(id,i){
 const e=acha100(id);if(!e||e.apoio!=null)return
 e.apoio=i;s.countries[i][1]=clamp(s.countries[i][1]+7);remember37(i,2,'O Brasil apoiou a candidatura para a '+TIPOS100[e.tipo].curto)
 for(const x of e.cand)if(x.i!==i){s.countries[x.i][1]=clamp(s.countries[x.i][1]-3)}
 semear(cn(i)+' deve um favor ao Brasil pelo apoio na disputa da '+TIPOS100[e.tipo].curto,6,cn(i))
 Diretor.notar('O Brasil apoiou publicamente '+cn(i)+' como sede: '+TIPOS100[e.tipo].n+'. Os concorrentes '+e.cand.filter(x=>x.i!==i).map(x=>cn(x.i)).join(' e ')+' ficaram para trás.',true);persist();pintar100()
 reagir61(i,'O Brasil está com a gente nessa disputa. Amigo a gente reconhece antes do resultado.',7,-3,'Recebeu o apoio do Brasil para sediar: '+TIPOS100[e.tipo].curto)
}
// ---- Montar proposta ----
let prop100=null
function lancar100(id){const e=acha100(id);if(!e||e.fase!=='disputa')return;if(ev100().l.some(x=>x.tipo===e.tipo&&casa100(x)&&x.fase!=='fim'))return toast('O Brasil já vai sediar a edição anterior.');tema102k=temaDe102(e.tipo);prop100={id,tipo:e.tipo,cid:[],lema:'povo',orc:'padrao',co:null};telaProposta100()}
function montar100(tipo){tema102k=temaDe102(tipo);prop100={tipo,cid:[],art:null};tipo==='show'?telaShow100():telaProposta100()}
const chipCid100=l=>'<div class="chips100">'+l.map(([n,u])=>'<button aria-pressed="'+prop100.cid.includes(n)+'" onclick="cidade100(\''+n+'\')">'+n+'<small>'+u+'</small></button>').join('')+'</div>'
function cidade100(n){const p=prop100,max=TIPOS100[p.tipo].cid[1],k=p.cid.indexOf(n);if(k>=0)p.cid.splice(k,1);else{if(max===1)p.cid=[];else if(p.cid.length>=max)return toast('No máximo '+max+' cidades.');p.cid.push(n)}p.tipo==='show'?telaShow100():telaProposta100()}
const opcao100=(k,v,t,x)=>'<button aria-pressed="'+(prop100[k]===v)+'" onclick="prop100.'+k+'='+(v==null?'null':"'"+v+"'")+';telaProposta100()"><strong>'+t+'</strong><small>'+x+'</small></button>'
function moldura100(h){if(!$('#ev100')||aba100!==4||foco100!=null)telaEventos100(4);const y=$('#ev100').scrollTop;$('#ev100').innerHTML=h;$('#ev100').scrollTop=y}
function telaProposta100(){
 const p=prop100,t=TIPOS100[p.tipo],g=GIGA100.includes(p.tipo),viz=neighbors.map((_,i)=>i).filter(i=>regionOf(i)===regionOf(paisDe('ARG'))&&!annexed(i)&&!enemy(i)&&s.countries[i][1]>=50&&!acha100(p.id)?.cand.some(x=>x.i===i)).sort((a,b)=>s.countries[b][1]-s.countries[a][1]).slice(0,4)
 moldura100('<h3>'+t.e+' '+t.n+'</h3><div class="bloco100"><b>'+(t.cid[1]>1?'Cidades-sede · de '+t.cid[0]+' a '+t.cid[1]:'Cidade')+'</b>'+chipCid100(CID100)+'</div>'+(g?'<div class="bloco100"><b>A promessa central</b><div class="ops100">'+Object.entries(LEMA100).map(([k,[n,x]])=>opcao100('lema',k,n,x)).join('')+'</div></div><div class="bloco100"><b>Tamanho do orçamento</b><div class="ops100">'+opcao100('orc','enxuto','Enxuto','Obras 30% mais baratas, menos votos')+opcao100('orc','padrao','Padrão','Cerca de '+t.c+' bi')+opcao100('orc','grande','Grandioso','40% mais caro, impressiona')+'</div></div>'+(viz.length&&p.tipo!=='olimp'?'<div class="bloco100"><b>Dividir com um vizinho?</b><div class="ops100">'+opcao100('co',null,'Só o Brasil','A glória e a conta são nossas')+viz.map(i=>'<button aria-pressed="'+(p.co===i)+'" onclick="prop100.co='+i+';telaProposta100()"><strong>'+escapeText(cn(i))+'</strong><small>Divide a conta e soma votos</small></button>').join('')+'</div></div>':''):'')+btn(g?'Registrar candidatura · 1 bi':'Ir para a reunião','confirmar100()','ouro100')+btn('Voltar','telaEventos100(4)','volta100'))
}
function confirmar100(){
 const p=prop100,t=TIPOS100[p.tipo];if(p.cid.length<t.cid[0])return toast(t.cid[0]>1?'Escolha pelo menos '+t.cid[0]+' cidades.':'Escolha a cidade.')
 if(!GIGA100.includes(p.tipo))return contrato100(p)
 const e=acha100(p.id);if(!e||e.fase!=='disputa')return telaEventos100(4)
 if(!canPay(1))return toast('Falta dinheiro no Tesouro.')
 transfer(-1);Object.assign(e,{br:1,cid:[...p.cid],lema:p.lema,orc:p.orc,co:p.co,trato:{},prop:{},lobby:{},camp:0});if(e.prazo-s.m<3){e.prazo=s.m+3;e.data=e.prazo+t.prep}
 delete e.apoio;const v=eleitores100(e)
 if(e.co!=null){s.countries[e.co][1]=clamp(s.countries[e.co][1]+6);reagir61(e.co,'Vamos juntos. Dois países, uma festa só.',6,-3,'Entrou com o Brasil na disputa da '+t.curto)}
 recordNews('Brasil quer sediar: '+t.n,'Candidatura com '+e.cid.join(', ')+'. O lema é “'+LEMA100[e.lema][0]+'”. Concorrentes: '+e.cand.map(x=>cn(x.i)).join(', ')+'.',null,'Esporte')
 fato('O Brasil se candidatou a sediar: '+t.n);Diretor.notar('O Brasil lançou candidatura para sediar '+t.n+' em '+e.cid.join(', ')+', com o lema “'+LEMA100[e.lema][0]+'”. Concorre com '+e.cand.map(x=>cn(x.i)).join(', ')+'. Os países vão querer algo em troca do voto.',true)
 const ind=v.filter(i=>tende100(e,i).d<9&&!muted49(i))[0];if(ind!=null)setTimeout(()=>{if(s.vida.ev?.l.includes(e)&&e.fase==='disputa')puxarAssunto(ind,['Vi que o Brasil entrou na disputa pela '+t.curto+'.','Meu voto ainda não tem dono.','Eu pensava em algo assim: '+min100(quer100(e,ind)[0])+'.'],null,'urgente')},15000)
 Som.tocar('vitoria');persist();telaEventos100(0,e.id)
}
// ---- Campanha por votos ----
function campanha100(e){
 const n=conta100(e),T=n.br+n.ind+n.fora
 return '<div class="bloco100"><b>Placar de hoje</b><div class="placar100"><i style="flex:'+n.br+'"></i><i style="flex:'+n.ind+'"></i><i style="flex:'+n.fora+'"></i></div><p>🟢 '+n.br+' com o Brasil · 🟡 '+n.ind+' em cima do muro · 🔴 '+n.fora+' com os outros</p><p>Contra: '+e.cand.map(x=>escapeText(cn(x.i))).join(', ')+'. Lema: '+LEMA100[e.lema][0]+'.</p></div>'+(e.chamada?btn('🗳️ Ir para a reunião final','final100('+e.id+')','ouro100'):btn('Turnê de campanha · 2 bi','turne100('+e.id+')','ouro100')+btn('Antecipar a votação','final100('+e.id+')','volta100'))+'<h3>'+T+' votos</h3>'+eleitores100(e).map(i=>[i,tende100(e,i)]).sort((a,b)=>(a[1].c==='br'?a[1].d:-a[1].d)-(b[1].c==='br'?b[1].d:-b[1].d)).sort((a,b)=>Math.abs(a[1].d)-Math.abs(b[1].d)).map(([i,x])=>'<button class="cand100 voto100" onclick="eleitor100('+e.id+','+i+')">'+bandeira89(i)+'<span><strong>'+escapeText(cn(i))+'</strong><small>Quer: '+min100(quer100(e,i)[0])+'</small></span><em class="'+(x.d<5?'muro100':x.c==='br'?'sim100':'nao100')+'">'+(x.d<5?'No muro':x.c==='br'?'Conosco':'Com '+escapeText(cn(x.c)))+'</em></button>').join('')
}
function turne100(id){const e=acha100(id);if(!e?.br)return;if((e.turne??-9)===s.m)return toast('A equipe já viajou neste mês.');if(!canPay(2))return toast('Falta dinheiro no Tesouro.');transfer(-2);e.turne=s.m;e.camp=Math.min(12,e.camp+4);persist();pintar100();toast('A campanha rodou o mundo. Todos os votos ficaram mais perto.')}
function eleitor100(id,i){
 const e=acha100(id),[q,c]=quer100(e,i),x=tende100(e,i)
 show(escapeText(cn(i)),'<div class="chama96">'+avatar38(i)+'<p><b>'+escapeText(who37(i))+'</b>'+(x.d<5?'Ainda não decidiu.':x.c==='br'?'Diz que está com o Brasil.':'Prefere '+escapeText(cn(x.c))+'.')+' Quer: '+min100(q)+'. '+(gosta100(e,i)===e.lema?'Gostou do teu lema.':'Preferia o lema “'+LEMA100[gosta100(e,i)][0]+'”.')+'</p></div>'+(e.trato[i]?'<p>🤝 Vocês têm um trato.</p>':btn('🤝 Dar o que ele quer'+(c?' · '+c+' bi':''),'trato100('+id+','+i+')','gold wide'))+btn('💬 Conversar no WhatsApp','chat37('+i+')','wide')+btn('✈️ Ir até lá','telaViagem('+i+')','wide')+(e.prop[i]?'<p>💼 A mala já foi entregue.</p>':btn('💼 Mala por baixo da mesa · 2 bi','propina100('+id+','+i+')','danger wide'))+btn('Voltar','telaEventos100(0,'+id+')','link wide'))
}
function trato100(id,i){
 const e=acha100(id),[q,c]=quer100(e,i);if(!e||e.trato[i])return;if(!canPay(c))return toast('Falta dinheiro no Tesouro.')
 transfer(-c);e.trato[i]=s.m;s.countries[i][1]=clamp(s.countries[i][1]+3);remember37(i,2,'Trocou o voto na '+TIPOS100[e.tipo].curto+' por: '+q)
 ;(vida().memoria[i]??=[]).unshift('Prometeu votar no Brasil para sediar '+TIPOS100[e.tipo].n+' em troca de: '+q);vida().memoria[i].length=Math.min(30,vida().memoria[i].length)
 if(!c)semear('O Brasil prometeu a '+cn(i)+': '+q,4,cn(i))
 Som.tocar('msg');persist();telaEventos100(0,id);toast('Trato feito com '+cn(i))
}
function propina100(id,i){
 show('💼 Tem certeza?','<p>O voto de '+escapeText(cn(i))+' fica quase garantido. Se alguém descobrir, vira escândalo mundial e a tua candidatura sangra.</p>'+btn('Entregar a mala','mala100('+id+','+i+')','danger wide')+btn('Melhor não','eleitor100('+id+','+i+')','gold wide'))
}
function mala100(id,i){const e=acha100(id);if(!e||e.prop[i])return;if(!canPay(2))return toast('Falta dinheiro no Tesouro.');transfer(-2);e.prop[i]=s.m;persist();telaEventos100(0,id);toast('Ninguém viu. Por enquanto.')}
function escandalo100(e){
 const l=Object.keys(e.prop||{});if(!l.length||e.escandalo)return false
 e.escandalo=1;const i=+pick(l);delete e.prop[i];e.camp=(e.camp||0)-8;e.corr=clamp((e.corr||10)+25);const ef=mexer92({instituicoes:-5,trabalhadores:-3})
 recordNews('Mala de dinheiro na disputa da '+TIPOS100[e.tipo].curto,'Investigadores ligam o governo brasileiro ao voto de '+cn(i)+'.',null,'Esporte');Diretor.notar('ESCÂNDALO MUNDIAL: descobriram que o Brasil pagou propina a '+cn(i)+' para sediar '+TIPOS100[e.tipo].n+'. Concorrentes pedem punição.',true)
 const r=e.cand?.[0]?.i;if(r!=null)reagir61(r,'Uma sede se conquista em público, não em garagem de hotel. Exigimos investigação.',-6,5,'Pediu punição ao Brasil por compra de votos');toast('💥 A mala apareceu'+(ef?' · '+ef:''));return true
}
// ---- Ao vivo: contrato, reunião final e abertura ----
const MOM100={
 contrato:[['O escritório é um hangar com vista para a cidade. Tem alguém ao telefone que não desliga.','Presidente, sendo direto: três países me ligaram hoje. Por que aqui?',['Porque aqui o público canta mais alto que a caixa de som.','Diga quem ligou que eu cubro a oferta.','Porque eu vim pessoalmente. Os outros mandaram e-mail.']],['Chegam papéis com exigências: isenção de imposto, segurança e helicóptero.','Isto é o mínimo. Meus sócios nem queriam que eu mostrasse.',['Aceito a segurança. Imposto, metade.','Dou tudo, mas quero ingresso popular.','Risco a página inteira e devolvo.']],['O celular dele toca: um concorrente dobrou a oferta.','Que situação, hein? O que eu respondo para eles?',['Responda que o senhor já está em reunião.','Me passa o telefone, eu mesmo falo.','Pode ir. A gente faz outro maior.']],['A caneta está na mesa. Ele não solta.','Último ponto: quem paga se chover e ninguém vier?',['A gente divide o risco no meio.','O Brasil paga. Chuva aqui é bênção.','Quem tem medo de chuva vende guarda-chuva.']],'E então?'],
 final:[['O salão está em silêncio. Vinte e um delegados olham para você, e o telão mostra o mapa do Brasil.','O Brasil tem a palavra.',['Falo de um menino que joga descalço e sonha em ver isso de perto.','Mostro obra, prazo e conta, sem poesia.','Largo o papel e canto um pedaço de samba.']],['Uma delegada ajeita os óculos e abre uma pasta.','E se as obras atrasarem, como já aconteceu em outros lugares? O senhor garante com o quê?',['Com fiscalização aberta e multa para nós mesmos.','Com a minha palavra. Ela vale.','Pergunte ao concorrente quanto ele já atrasou.']],['Faltam dois minutos. Um concorrente cochicha e ri.','Últimas palavras, presidente?',['Vocês não vão escolher um país, vão escolher uma lembrança.','Quem votar na gente não vai se arrepender. Nem esquecer.','Olho para quem riu e agradeço a audiência.']],'Obrigada. Vamos às urnas.'],
 abertura:[['Você entra na tribuna. Metade do lugar aplaude, metade procura motivo para vaiar.','Eles chegaram, presidente. Quem o senhor cumprimenta primeiro?',['Os trabalhadores que ergueram tudo isto.','Os líderes convidados, na ordem do protocolo.','O rival de sempre, com um abraço diante das câmeras.']],['O microfone é teu. O mundo inteiro está assistindo.','Declare aberto, com as tuas palavras.',['Curto: hoje o Brasil abre a casa. Entrem!','Peço um minuto de silêncio por quem não está aqui.','Conto uma piada para quebrar o gelo.']],['As luzes piscam e um pedaço do cenário trava no alto. O público percebe.','Improvise!',['Puxo uma palma ritmada com o público.','Mando a bateria entrar antes da hora.','Digo ao microfone que isso também é Brasil.']],'Está aberto!']}
function palco100(modo,e,o){
 const etapas={contrato:['Primeira conversa','As exigências','A concorrência','O contrato'],final:['O discurso','A pergunta difícil','Último apelo'],abertura:['A tribuna','O discurso','O imprevisto']}[modo],t=TIPOS100[e.tipo],M=MOM100[modo]
 const alvo={contrato:'convencer '+o.quem+' a trazer '+t.n+' para '+e.cid[0]+' em boas condições',final:'convencer os delegados a escolher o Brasil como sede: '+t.n,abertura:'abrir '+t.n+' no Brasil diante do público e do mundo'}[modo]
 abrirPalco72({tipo:'evento100',titulo:o.titulo,quem:o.quem,etapas,cor:'#3056c9',rotulo:modo==='abertura'?'Público':'Clima',clima:o.clima,cena:()=>o.cena||t.cena,livre:'Ou diga do teu jeito',aviso:'Sair agora? Vai pegar mal.',
  pedido:(p,texto,tom)=>{const k=p.turno+(texto?1:0),fim=k>=etapas.length;return `Você dirige uma cena AO VIVO em um jogo. O presidente do Brasil quer ${alvo}. ${REGRAS}
QUEM ESTÁ DO OUTRO LADO: ${o.quem}. ${o.sobre||''}
${GIGA100.includes(e.tipo)?'CIDADES: '+e.cid.join(', ')+'. LEMA: '+LEMA100[e.lema]?.[0]+'.'+(e.cand?' CONCORRENTES: '+e.cand.map(x=>cn(x.i)).join(', ')+'.':''):''}
GOVERNO: aprovação ${approval()}%. FATOS: ${JSON.stringify(semRombo(vida().fatos.slice(0,8)))}
CLIMA (0 a 100): ${p.clima}. ATÉ AQUI: ${JSON.stringify(p.falas.slice(-10))}
${texto?'O PRESIDENTE ACABOU DE DIZER OU FAZER: '+JSON.stringify(texto)+'. Reaja a isso de verdade antes de seguir.':''}
${fim?'É O FIM DA CENA. Feche com a última reação.':'AGORA: '+etapas[k]+'. '+M[k][0]}
Concreto, vivo, com humor. Só pessoas inventadas. Responda só com JSON: {"narracao":"1 ou 2 frases","nome":"quem fala","fala":"1 a 3 frases","clima":0${fim?'':',"opcoes":[{"texto":"o que o presidente diz ou faz, em 1ª pessoa, até 16 palavras","tom":"seguro|ousado|arriscado"}]'}}
clima é a mudança causada pela última atitude, de -16 a 16.${fim?'':' 3 opções bem diferentes.'}`},
  ler:(r,p)=>{const x={narracao:limpo(r.narracao,420),fala:limpo(r.fala,480),quem:limpo(r.nome,40),clima:entre(r.clima,-16,16),opcoes:opcoesLer72(r.opcoes)};if(!x.fala&&!x.narracao)throw {code:'formato'};if(x.opcoes.length<2)x.opcoes=ops100(M,Math.min(etapas.length-1,p.turno+(p.falas.at(-1)?.[0]==='jogador'?1:0)));return x},
  reserva:(p,texto,tom)=>{const k=p.turno+(texto?1:0),c=texto?sorteTom72(tom):0,re=!texto?'':c>5?'O salão se anima. ':c>0?'Funcionou. ':'Um silêncio desconfortável. ';return k>=etapas.length?{clima:c,narracao:re,fala:M.at(-1),opcoes:[]}:{clima:c,narracao:re+M[k][0],fala:M[k][1],opcoes:ops100(M,k)}},
  acabar:o.acabar,cancelar:o.cancelar})
 falaPalco72('narra72',o.entrada);turnoPalco72('')
}
const ops100=(M,k)=>M[k][2].map((t,j)=>({texto:t,tom:['seguro','ousado','arriscado'][j]}))
function contrato100(p){
 const t=TIPOS100[p.tipo],e={tipo:p.tipo,cid:[...p.cid]}
 palco100('contrato',e,{titulo:t.curto+' · '+p.cid[0],quem:t.quem,sobre:p.tipo==='f1'?'Dono da categoria, italiano, elegante, só fala de números e de atraso.':'Produtora de festivais, pernambucana, rápida, já viu presidente tentar furar fila.',clima:clamp(42+approval()*.15),cena:'sala',entrada:'Reunião a portas fechadas. '+t.quem+' chegou antes de você, o que já é um recado.',
  acabar:(q)=>{
   q.pronto=true;const custo=Math.max(1,Math.round(t.c*(q.clima>=75?.6:q.clima>=55?.9:1.35))),ok=q.clima>=38&&!q.cedo;q.custo100=custo
   if(!ok){finalPalco72('<h3>Não fechou</h3><p>'+escapeText(t.quem)+' apertou a tua mão e foi embora com o contrato no bolso. Dá para tentar de novo no mês que vem.</p>'+btn('Voltar','fecharPalco72();telaEventos100(4)','gold wide'));ev100().conf[p.tipo]=s.m;persist();return}
   finalPalco72('<h3>Contrato na mesa</h3><p>'+t.n+' em '+escapeText(p.cid[0])+' '+(p.tipo==='f1'?'por três temporadas ':'')+'por <b>'+custo+' bi</b>. '+(q.clima>=75?'Você arrancou um desconto.':q.clima>=55?'Preço justo.':'Saiu mais caro do que devia.')+'</p>'+btn('Assinar','assinar100('+custo+')','gold wide')+btn('Desistir','fecharPalco72();telaEventos100(4)','link wide'))
  }})
}
function assinar100(c){
 if(!canPay(c))return toast('Falta dinheiro no Tesouro.')
 const p=prop100,t=TIPOS100[p.tipo],cl=palco72?.clima??55;transfer(-c);fecharPalco72()
 const e=edicao100(p.tipo,{fase:'prep',sede:'br',cid:[...p.cid],data:s.m+t.prep,obras:novasObras100(p.tipo,1),corr:10,clima:cl,...(p.tipo==='f1'?{anos:3}:{})})
 recordNews(t.n+' vem para '+p.cid[0],'O contrato foi assinado. Começa '+faltam100(e.data)+'.',null,'Esporte');fato(t.n+' confirmada em '+p.cid[0]);Diretor.notar('O governo fechou contrato e traz para '+p.cid[0]+': '+t.n+'. Tem gente comemorando e gente perguntando quem paga.',true);mexer92({estudantes:2,empresarios:1});Som.tocar('vitoria');persist();telaEventos100(0,e.id)
}
function telaShow100(){
 const p=prop100;moldura100('<h3>🎤 Show gigante na praia</h3><div class="bloco100"><b>Artista</b><div class="ops100">'+ARTISTAS100.map(([n,x,c],k)=>'<button aria-pressed="'+(p.art===k)+'" onclick="prop100.art='+k+';telaShow100()"><strong>'+n+' · '+c+' bi</strong><small>'+x+'</small></button>').join('')+'</div></div><div class="bloco100"><b>Praia</b>'+chipCid100(CID100.filter(c=>c[2]))+'</div>'+btn('Fechar o show'+(p.art!=null?' · '+ARTISTAS100[p.art][2]+' bi':''),'show100()','ouro100')+btn('Voltar','telaEventos100(4)','volta100'))
}
function show100(){
 const p=prop100,a=ARTISTAS100[p.art];if(!a)return toast('Escolha o artista.');if(!p.cid.length)return toast('Escolha a praia.')
 if(ev100().l.some(e=>e.tipo==='show'&&e.fase!=='fim'))return toast('Já tem um show marcado.')
 if(!canPay(a[2]))return toast('Falta dinheiro no Tesouro.')
 transfer(-a[2]);const e=edicao100('show',{fase:'prep',sede:'br',nome:a[0]+' na praia',art:p.art,cid:[...p.cid],data:s.m+1,obras:[],corr:5,clima:60})
 recordNews(a[0]+' vai cantar em '+p.cid[0],'Show de graça na areia no mês que vem.',null,'Cultura');Diretor.notar('O governo anunciou show gratuito de '+a[0]+' ('+a[1]+') na praia, em '+p.cid[0]+'.',true);mexer92({estudantes:2});Som.tocar('vitoria');persist();telaEventos100(0,e.id)
}
// ---- Votação ----
function final100(id){
 const e=acha100(id);if(!e?.br||e.fase!=='disputa')return
 palco100('final',e,{titulo:'Escolha da sede',quem:'A mesa de votação',sobre:'Delegados de 21 países. Alguns já prometeram o voto, outros estão à venda, outros só querem ser ouvidos.',clima:52,cena:'coletiva',entrada:'O auditório está lotado. As delegações de '+e.cand.map(x=>cn(x.i)).join(', ')+' já falaram. Falta o Brasil.',
  acabar:p=>{p.pronto=true;e.reuniao=p.cedo?Math.min(40,p.clima):p.clima;persist();finalPalco72('<h3>Hora da urna</h3><p>Os votos estão sendo contados.</p>'+btn('Acompanhar a votação','urna100('+id+')','gold wide'))}})
}
// Rodadas: quem tem menos votos sai, até sobrar um.
function rodadas100(e){
 let cand=['br',...e.cand.map(x=>x.i)].filter(c=>c!=='br'||e.br);const V=eleitores100(e),rs=[],traiu=[]
 const sorte={};for(const i of V){sorte[i]=Math.random()*8-4;if(e.trato?.[i]&&!e.prop?.[i]&&Math.random()<.05+tension(i)*.003+(s.countries[i][1]<45?.08:0))traiu.push(i)}
 for(;;){
  const n=Object.fromEntries(cand.map(c=>[c,0])),q={}
  for(const i of V){const c=cand.map(c=>[c,forca100(e,i,c)+(c==='br'?(traiu.includes(i)?-60:sorte[i]):0)]).sort((a,b)=>b[1]-a[1])[0][0];n[c]++;q[i]=c}
  const l=Object.entries(n).map(([c,v])=>[c==='br'?c:+c,v]).sort((a,b)=>b[1]-a[1]||(a[0]==='br'?-1:1));rs.push({l,q});if(cand.length<=2||l[0][1]>V.length/2)return {rs,v:l[0][0],traiu,q}
  cand=cand.filter(c=>c!==l.at(-1)[0])
 }
}
async function urna100(id){
 const e=acha100(id),jogo=s;if(!e||e.fase!=='disputa')return fecharPalco72()
 const r=rodadas100(e);aplicarVoto100(e,r);if($('#palco72'))fecharPalco72()
 show('🗳️ Votação','<div id="urna100"></div>');const el=$('#urna100')
 for(const [k,x] of r.rs.entries()){
  if(!el?.isConnected||s!==jogo)return
  el.insertAdjacentHTML('beforeend','<h3>'+(k===r.rs.length-1?'Rodada final':'Rodada '+(k+1))+'</h3>');Som.tocar('mes')
  for(const [c,v] of [...x.l].reverse()){await new Promise(k=>setTimeout(k,900));if(!el.isConnected||s!==jogo)return;el.insertAdjacentHTML('beforeend','<div class="urna100"><span>'+(c==='br'?'🇧🇷 Brasil':escapeText(cn(c)))+'</span><i><b style="width:'+v/eleitores100(e).length*100+'%"></b></i><em>'+v+'</em></div>');modal.scrollTop=1e6}
  await new Promise(k=>setTimeout(k,900))
 }
 if(!el.isConnected||s!==jogo)return
 el.insertAdjacentHTML('beforeend','<div class="venceu100"><strong>'+(r.v==='br'?'É DO BRASIL!':'A sede será '+escapeText(cn(r.v)))+'</strong><p>'+(r.traiu.length?'🐍 Prometeu e não votou na gente: '+r.traiu.map(i=>escapeText(cn(i))).join(', ')+'.':r.v==='br'?'Todo mundo que prometeu cumpriu.':'Ninguém que prometeu te traiu. Faltou voto mesmo.')+'</p></div>'+(r.traiu.length?btn('Cobrar '+escapeText(cn(r.traiu[0]))+' no WhatsApp','chat37('+r.traiu[0]+')','wide'):'')+btn(r.v==='br'?'Começar as obras':'Seguir','telaEventos100(0'+(r.v==='br'?','+id:'')+')','gold wide'));modal.scrollTop=1e6;Som.tocar(r.v==='br'?'vitoria':'alerta')
}
const novasObras100=(tipo,m)=>TIPOS100[tipo].obras.map(([n,e,c])=>({n,e,c:Math.max(1,Math.round(c*m)),p:0}))
function aplicarVoto100(e,r){
 const t=TIPOS100[e.tipo],br=r.v==='br',v=vida();e.fase='prep';e.sede=br?'br':r.v;delete e.chamada;v.ev.prox??={};v.ev.prox[e.tipo]=s.m+8
 if(br||e.br||e.apoio===r.v)comemorar101(r.v,br?'É DO BRASIL!':'Sede da '+t.curto)
 if(br){e.obras=novasObras100(e.tipo,({enxuto:.7,padrao:1,grande:1.4}[e.orc]||1)*(e.co!=null?.65:1));e.corr=12+Object.keys(e.prop||{}).length*8;mexer92({trabalhadores:5,estudantes:4,empresarios:3});recordNews('É DO BRASIL: '+t.n,'O país venceu a votação e será sede em '+date(e.data)+'.',null,'Esporte')}
 else{if(e.br)mexer92({trabalhadores:-2,estudantes:-1});recordNews(cn(r.v)+' vai sediar: '+t.n,(e.br?'O Brasil perdeu na votação. ':'')+'O evento será em '+date(e.data)+'.',null,'Esporte')}
 fato((br?'O Brasil venceu a disputa e vai sediar ':cn(r.v)+' venceu a disputa para sediar ')+t.n)
 for(const i of r.traiu){remember37(i,-2,'Prometeu voto ao Brasil na '+t.curto+' e votou em outro');(v.memoria[i]??=[]).unshift('Prometeu votar no Brasil para '+t.n+' e traiu. Votou em '+nomeC100(r.q[i])+'. Se ele cobrar, inventa desculpa ou assume.')}
 if(e.br||!br)Diretor.notar((br?'O BRASIL GANHOU a votação e vai sediar ':cn(r.v)+' ganhou a votação para sediar ')+t.n+' em '+date(e.data)+'.'+(r.traiu.length?' Prometeram voto ao Brasil e traíram: '+r.traiu.map(cn).join(', ')+'.':''),e.br||false)
 const l=br?e.cand[0]?.i:r.v;if(l!=null&&(e.br||e.apoio===l))reagir61(l,br?'Perdemos no voto. Parabéns ao Brasil. Vamos cobrar cada prazo.':'O mundo vem para a nossa casa. '+(e.apoio===l?'Obrigado, Brasil, pelo apoio desde o começo.':'O Brasil fez uma bela campanha.'),e.apoio===l?6:0,0,br?'Perdeu a disputa para o Brasil':'Foi escolhido como sede: '+t.curto)
 persist()
}
// ---- Preparação ----
const pronto100=e=>e.obras?.length?Math.round(e.obras.reduce((n,o)=>n+o.p*o.c,0)/e.obras.reduce((n,o)=>n+o.c,0)):100
function obras100(e){
 return '<div class="bloco100"><b>Preparação · '+pronto100(e)+'%</b>'+(e.obras.map((o,k)=>'<div class="ob100"><span>'+o.e+' '+o.n+'</span><i><b style="width:'+o.p+'%"></b></i><em>'+Math.round(o.p)+'%</em>'+(o.p<100?btn('Acelerar · '+Math.max(1,Math.round(o.c*.2))+' bi','acelera100('+e.id+','+k+')'):'<small>✓ Entregue</small>')+'</div>').join('')||'<p>O palco sobe na véspera. Só falta a data.</p>')+'</div>'+(e.obras.length?'<div class="bloco100"><b>Suspeita de desvio · '+(e.corr<25?'baixa':e.corr<50?'média':'alta')+'</b><p>Obra acelerada custa mais e abre espaço para esquema.</p>'+btn('Fiscalizar · 1 bi','fiscal100('+e.id+')')+'</div>':'')+(GIGA100.includes(e.tipo)?'<div class="bloco100"><b>Mascote</b>'+(e.masc?'<p>'+escapeText(e.masc)+'</p>':'<p>O povo quer votar. Escolha um caminho.</p><div class="chips100">'+['🦫 Capivara Nina','🦜 Arara Zeca','🐆 Onça Pintadinha','🥭 Manga Manoel'].map(m=>'<button onclick="mascote100('+e.id+',\''+m+'\')">'+m+'</button>').join('')+'</div>')+'</div>':'')
}
function acelera100(id,k){const e=acha100(id),o=e?.obras[k],c=o&&Math.max(1,Math.round(o.c*.2));if(!o||o.p>=100)return;if((e.acel??={})[k]===s.m)return toast('Essa obra já ganhou turno extra neste mês.');if(!canPay(c))return toast('Falta dinheiro no Tesouro.');transfer(-c);e.acel[k]=s.m;o.p=Math.min(100,o.p+14);e.corr=clamp(e.corr+4);persist();pintar100()}
function fiscal100(id){const e=acha100(id);if(!e||e.fisc===s.m)return toast('Já teve fiscalização neste mês.');if(!canPay(1))return toast('Falta dinheiro no Tesouro.');transfer(-1);e.fisc=s.m;e.corr=clamp(e.corr-15);mexer92({instituicoes:1});persist();pintar100();toast('Os fiscais entraram nas obras')}
function mascote100(id,m){const e=acha100(id);e.masc=m;mexer92({estudantes:1});Diretor.notar('O mascote escolhido para '+TIPOS100[e.tipo].n+' no Brasil é '+m+'. A internet já faz meme.');persist();pintar100()}
function antes100(e){
 const h=e.sede,t=TIPOS100[e.tipo];return '<div class="bloco100">'+linha100('Começa',date(e.data))+linha100('Relação com a sede',opiniao70(h))+'<p>'+(e.tipo==='olimp'?'O Brasil vai com atletas em dezenas de provas.':'O Brasil está classificado.')+'</p>'+(e.boi?'<p>🚫 O Brasil anunciou boicote.</p>'+btn('Voltar atrás','boicote100('+e.id+')'):btn('Anunciar boicote','boicote100('+e.id+')'))+'</div>'+esporte100()
}
function boicote100(id){
 const e=acha100(id),h=e.sede;e.boi=!e.boi;const n=e.boi?-1:1;s.countries[h][1]=clamp(s.countries[h][1]+12*n);s.safety.tension[h]=clamp(tension(h)-10*n);mexer92({estudantes:3*n,trabalhadores:2*n})
 Diretor.notar('O Brasil '+(e.boi?'anunciou BOICOTE':'desistiu do boicote')+' a '+TIPOS100[e.tipo].n+' em '+cn(h)+'.',true);if(e.boi)reagir61(h,'Quem usa o esporte como arma perde duas vezes. A cadeira do Brasil vai ficar vazia, e o mundo vai ver.',-12,10,'Respondeu ao boicote do Brasil');persist();pintar100()
}
// Crises de obra usam o mesmo relógio das surpresas. O quinto item da opção mexe no evento.
const CRISE100=[
 ['Operários param os guindastes','Os trabalhadores de {o} cruzaram os braços. Querem aumento e refeitório decente.',[['Pagar o aumento',2,{trabalhadores:3},'Voltaram no mesmo dia, cantando.',{p:2}],['Negociar até cansar',0,{trabalhadores:-1},'Dez dias parados e um acordo morno.',{p:-6}],['Trocar a empreiteira',1,{trabalhadores:-3,empresarios:-1},'A nova chegou rápido e cobra por hora.',{p:3,corr:10}]],[{trabalhadores:-2},'A greve se espalhou pelas outras obras.',{p:-10}]],
 ['A conta estourou','{o} já custa quase o dobro. O construtor diz que o projeto “evoluiu”.',[['Auditar tudo agora',0,{instituicoes:3},'Acharam nota fiscal de churrascaria.',{corr:-18,p:-4}],['Pagar e seguir',3,{instituicoes:-2},'A obra anda. A pergunta também.',{p:6,corr:12}],['Cortar o que é enfeite',0,{empresarios:-1},'Ficou mais feio, mais simples e no prazo.',{p:3}]],[{instituicoes:-3},'A imprensa achou a planilha antes de você.',{corr:12}]],
 ['Moradores não querem sair','Trinta famílias estão no caminho de {o}. A mais velha mora ali há 61 anos.',[['Mudar o traçado',2,{trabalhadores:4},'A obra faz uma curva. A curva virou ponto turístico.',{p:-5}],['Casa nova, melhor e perto',2,{trabalhadores:3},'Dona Zulmira ganhou varanda e inaugurou com bolo.',{p:0}],['Cumprir a ordem de despejo',0,{trabalhadores:-5,instituicoes:-1},'O vídeo rodou o mundo.',{p:5}]],[{trabalhadores:-3},'Ninguém decidiu e as famílias acamparam na obra.',{p:-7}]],
 ['Ingresso custa um salário','A tabela vazou. O mais barato custa o que muita gente ganha no mês.',[['Metade dos lugares a preço popular',2,{trabalhadores:5,empresarios:-1},'A fila deu três voltas no quarteirão, feliz.',{}],['Telão grátis nas praças',1,{trabalhadores:3},'A festa vai ser do lado de fora.',{}],['Quem quer, paga',0,{trabalhadores:-4,empresarios:2},'Viraram meme: “estádio de dentista”.',{}]],[{trabalhadores:-3},'A internet batizou o evento de “Copa dos ricos”.',{}]],
 ['Inspetores chegam sem avisar','A comissão internacional está no portão, e {o} tem goteira.',[['Mostrar tudo, até a goteira',0,{instituicoes:2},'Gostaram da franqueza. Deram dois meses.',{p:2}],['Levar primeiro para almoçar',1,{},'Depois da feijoada, ninguém viu a goteira.',{p:1,corr:5}],['Dizer que é uma cascata artística',0,{estudantes:2,instituicoes:-1},'Um deles anotou como “instalação”.',{}]],[{instituicoes:-2},'O relatório saiu com a palavra “preocupante” quatro vezes.',{p:-4}]]]
function crise100(e){
 const q=estado96();if(q.aberta||!e.obras.length)return
 const c=pick(CRISE100.filter(c=>c[0]!==e.ult)),o=pick(e.obras.filter(o=>o.p<100&&!o.n.includes('egurança')))||e.obras[0],f=x=>x.replace('{o}',o.n.toLowerCase());e.ult=c[0]
 q.aberta={tipo:'publica',t:c[0],d:TIPOS100[e.tipo].e+' '+f(c[1]),q:-1,op:c[2].map(([t,k,g,r,x])=>[t,k,g,r,{id:e.id,...x}]),ig:[c[3][0],c[3][1],{id:e.id,...c[3][2]}],resta:150,total:150};Som.tocar('alerta')
}
function efeito100(x){const e=x&&s.vida?.ev&&acha100(x.id);if(!e)return;for(const o of e.obras||[])if(o.p<100)o.p=Math.max(0,Math.min(100,o.p+(x.p||0)));e.corr=clamp((e.corr||0)+(x.corr||0))}
// ---- O evento ----
function agora100(e){
 const cop=e.tipo==='copa'||e.tipo==='copaf';let h=''
 if(casa100(e)&&!e.aberto)return '<div class="bloco100"><b>É hoje.</b><p>'+(pronto100(e)<75?'Tem tinta fresca e gente martelando nos bastidores. ':'Está tudo pronto. ')+'O país espera você.</p>'+btn('🎙️ Fazer a abertura','abrir100('+e.id+')','ouro100')+btn('Mandar o vice','pular100('+e.id+')','volta100')+'</div>'
 if(!casa100(e)&&!e.foi&&!e.boi)h+=btn('✈️ Ir à abertura · 1 bi','visitar100('+e.id+')','volta100')
 if(e.boi)return h+'<div class="bloco100"><p>O Brasil não participa por decisão tua. As provas seguem sem a gente.</p>'+btn('Encerrar o assunto','encerrar100('+e.id+')')+'</div>'
 if(cop){
  const c=e.cam??={f:0,pts:0,res:[]};h+='<div class="bloco100"><b>Caminho do Brasil</b>'+(c.res.map(r=>'<div class="jogo100l '+(r.v>0?'ganhou100':r.v<0?'perdeu100':'')+'"><small>'+FASES100[r.f].replace(' do grupo','')+'</small><span>Brasil '+r.a+' x '+r.b+' '+escapeText(cn(r.i))+(r.pen?' ('+r.pen+')':'')+'</span></div>').join('')||'<p>A bola ainda não rolou.</p>')+'</div>'+btn('📺 Assistir: '+FASES100[c.f],'jogo100('+e.id+')','ouro100')
 }else if(e.tipo==='olimp'){
  const m=e.med??={dia:0,t:{}};h+='<div class="bloco100"><b>'+(m.dia<5?'Olimpíadas · dia '+(m.dia*3+1):'Paralimpíadas · dia '+((m.dia-5)*3+1))+'</b>'+quadro100(m)+'</div>'+btn('🏅 Acompanhar o dia','dia100('+e.id+')','ouro100')
 }else if(e.tipo==='f1')h+=btn('🏁 Ver a corrida','corrida100('+e.id+')','ouro100')
 else h+='<div class="bloco100"><p>O público já está cantando. Como você aparece?</p></div>'+btn('🎤 Subir no palco','festa100('+e.id+',0)','ouro100')+btn('Ficar na pista, no meio do povo','festa100('+e.id+',1)','ouro100')+btn('Camarote discreto','festa100('+e.id+',2)','volta100')
 return h
}
function abrir100(id){
 const e=acha100(id),t=TIPOS100[e.tipo];if(!e||e.aberto)return;const pr=pronto100(e)
 palco100('abertura',e,{titulo:'Abertura · '+t.curto,quem:'Mestre de cerimônias',sobre:'Obras em '+pr+'%. Suspeita de desvio: '+Math.round(e.corr)+' de 100. O público julga o governo com aplauso ou vaia.',clima:clamp(approval()*.55+pr*.3-e.corr*.2+8),entrada:'Fogos. Câmeras de duzentos países. O teu nome é anunciado.',
  acabar:p=>{p.pronto=true;e.aberto=1;e.clima=p.clima;const ef=mexer92({trabalhadores:p.clima>=70?4:p.clima>=48?1:-3,estudantes:p.clima>=70?2:0});const fr=p.falas.filter(f=>f[0]==='jogador').map(f=>f[1]).sort((a,b)=>b.length-a.length)[0]||'';Diretor.notar('Abertura no Brasil: '+t.n+'. Reação do público ao presidente: '+(p.clima>=70?'aplauso de pé':p.clima>=48?'morna':'vaia ouvida no mundo inteiro')+'. Ele disse: “'+fr.slice(0,200)+'”.',true);persist();Som.tocar(p.clima>=48?'vitoria':'multidao')
   finalPalco72('<h3>'+(p.clima>=70?'O estádio veio abaixo':p.clima>=48?'Aplausos educados':'Vaia histórica')+'</h3><p>'+(ef||'')+'</p>'+btn('Começar o evento','fecharPalco72();telaEventos100(0,'+id+')','gold wide'))}})
}
function pular100(id){const e=acha100(id);e.aberto=1;e.clima=45;mexer92({trabalhadores:-1});persist();pintar100();toast('O vice discursou. Pouca gente notou, e esse é o problema.')}
function visitar100(id){const e=acha100(id),h=e.sede;if(e.foi)return;if(!canPay(1))return toast('Falta dinheiro no Tesouro.');transfer(-1);e.foi=1;s.countries[h][1]=clamp(s.countries[h][1]+6);s.safety.tension[h]=clamp(tension(h)-5);remember37(h,1,'Foi à abertura da '+TIPOS100[e.tipo].curto);reagir61(h,'Recebemos o presidente do Brasil na abertura. A tribuna ficou mais animada.',6,-5,'Recebeu o presidente do Brasil na abertura');persist();pintar100();toast('Você apareceu na tribuna ao lado do anfitrião')}
// ---- Futebol ao vivo ----
let partida100=null
const forcaTime100=(e,i)=>BOLA100[e.tipo][neighbors[i][0]]??58+hash100('bola'+neighbors[i][0])*.17
function rival100(e){
 const c=e.cam,ja=c.res.map(r=>r.i),l=neighbors.map((_,i)=>i).filter(i=>!ja.includes(i)&&!annexed(i)).sort((a,b)=>forcaTime100(e,b)-forcaTime100(e,a))
 const z=c.f<3?[[24,60],[12,30],[5,16]][c.f]:c.f===3?[8,22]:c.f===4?[3,12]:c.f===5?[1,8]:[0,4];return pick(l.slice(z[0],z[1]))
}
function novaPartida100(e){return {e:e.id,i:rival100(e),f:e.cam.f,a:0,b:0,min:0,fb:(e.tipo==='copa'?85:84)+ev100().esporte*1.5+(casa100(e)?4:0),bonus:0,l:[],parou:false}}
function lance100(p,e){
 p.min=Math.min(90,p.min+6);const d=(p.fb+p.bonus-forcaTime100(e,p.i))/26,x=Math.random(),pa=.095*Math.exp(d),pb=.095*Math.exp(-d),n=pick(CRAQUES100[e.tipo]),adv=cn(p.i)
 if(x<pa){p.a++;return '⚽ GOOOL DO BRASIL! '+n+' '+pick(['de cabeça, no ângulo.','de fora da área.','depois de tabela linda.','no rebote, do jeito que deu.','de pênalti, com paradinha.'])}
 if(x<pa+pb){p.b++;return '😖 Gol de '+adv+'. '+pick(['Falha na saída de bola.','Contra-ataque mortal.','Bola parada, ninguém subiu.'])}
 const l=[n+' chuta e a bola tira tinta da trave.','Falta dura em '+n+'. O estádio inteiro reclama.','O goleiro do Brasil faz milagre.','Jogo truncado no meio de campo.','O juiz vai ao vídeo e manda seguir.',n+' dribla dois e perde o ângulo.','A torcida puxa o hino de novo.',adv+' prende a bola e ganha tempo.','Escanteio para o Brasil. Confusão na área, e nada.'].filter(t=>!p.l.includes(t.slice(-16))),t=pick(l);p.l.push(t.slice(-16));if(p.l.length>6)p.l.shift();return t
}
function jogo100(id){
 const e=acha100(id);if(!e?.cam)return
 const p=partida100=novaPartida100(e),elim=p.f>2
 show(TIPOS100[e.tipo].e+' '+FASES100[p.f],'<div class="jogo100"><div class="tela100">'+cena72('estadio','#3056c9')+'<div class="plac100"><span>🇧🇷</span><b id="gol100">0 x 0</b><span class="ban100">'+bandeira89(p.i)+'</span></div><small id="min100">Brasil x '+escapeText(cn(p.i))+'</small></div><div id="lan100" aria-live="polite"></div><div id="ac100"></div></div>')
 const jogo=s,tic=()=>{
  if(partida100!==p||s!==jogo)return
  // Fechou a tela: o jogo termina sozinho.
  if(!modal.open||!modal.querySelector('.jogo100')){while(p.min<90)lance100(p,e);return fimJogo100(e,p,true)}
  if(p.min===42&&!p.parou){p.parou=true;$('#min100').textContent='Intervalo';$('#ac100').innerHTML='<p>Intervalo. O que o presidente faz?</p>'+btn('Descer ao vestiário e falar com o time','meio100(0)','wide')+btn('Mandar mensagem no telão','meio100(1)','wide')+btn('Pegar um pastel e torcer','meio100(2)','wide');return}
  const t=lance100(p,e);$('#gol100').textContent=p.a+' x '+p.b;$('#min100').textContent=p.min+"' · Brasil x "+cn(p.i);$('#lan100').insertAdjacentHTML('afterbegin','<p class="'+(t.startsWith('⚽')?'golb100':t.startsWith('😖')?'golc100':'')+'"><b>'+p.min+"'</b> "+escapeText(t)+'</p>');if(t.startsWith('⚽'))Som.tocar('vitoria');else if(t.startsWith('😖'))Som.tocar('alerta')
  if(p.min>=90)return setTimeout(()=>partida100===p&&fimJogo100(e,p),1100)
  setTimeout(tic,t.startsWith('⚽')||t.startsWith('😖')?2100:1150)
 };p.tic=tic;setTimeout(tic,900)
}
function meio100(k){
 const p=partida100;if(!p)return;let t
 if(k===0){const ok=Math.random()<.58;p.bonus+=ok?9:-8;t=ok?'O papo no vestiário acendeu o time.':'O técnico não gostou da visita. O time voltou nervoso.'}
 else if(k===1){p.bonus+=3;t='Tua mensagem no telão arrancou aplauso.'}else{p.bonus+=Math.random()*4-1;t='O pastel queimou tua língua. O Brasil inteiro viu.'}
 $('#ac100').innerHTML='';$('#lan100').insertAdjacentHTML('afterbegin','<p><b>Intervalo</b> '+t+'</p>');p.meio=t;setTimeout(p.tic,700)
}
function fimJogo100(e,p,quieto=false){
 partida100=null;const c=e.cam,elim=p.f>2,adv=cn(p.i);let v=Math.sign(p.a-p.b),pen=''
 if(elim&&!v){let x=0,y=0,k=0;while(k<5||x===y){x+=Math.random()<.76;y+=Math.random()<.73;k++}v=x>y?1:-1;pen=x+' a '+y+' nos pênaltis'}
 c.res.push({f:p.f,i:p.i,a:p.a,b:p.b,v,pen});if(!elim)c.pts+=v>0?3:v===0?1:0;c.f++
 const fora=elim?v<0:p.f===2&&c.pts<4,tit=p.f===6&&v>0;let g=tit?{trabalhadores:7,estudantes:6,empresarios:2,instituicoes:1}:fora?{trabalhadores:-2,estudantes:-1}:v>0?{trabalhadores:1}:{}
 const ef=mexer92(g),pl='Brasil '+p.a+' x '+p.b+' '+adv+(pen?', '+pen:''),frase=tit?'🏆 O BRASIL É CAMPEÃO DO MUNDO!':fora?'Fim da linha. O Brasil está fora.':v>0?'Vitória! '+(elim||p.f===2?'O Brasil avança.':''):v<0?'Derrota, mas ainda dá.':'Empate.'
 Diretor.notar(TIPOS100[e.tipo].n+', '+FASES100[p.f].toLowerCase()+': '+pl+'. '+frase+(p.meio?' No intervalo, o presidente: '+p.meio:''),tit||fora||p.f>4);recordNews(frase,pl+'.',null,'Esporte')
 if(!elim&&!fora||elim&&!fora&&!tit){persist()}
 if(tit||fora){const camp=tit?'br':pick(neighbors.map((_,i)=>i).filter(i=>!annexed(i)).sort((a,b)=>forcaTime100(e,b)-forcaTime100(e,a)).slice(0,6).concat(p.f>4?[p.i,p.i,p.i,p.i]:[]));e.camp1=camp;comemorar101(camp,'🏆 '+(tit?'BRASIL CAMPEÃO!':'Campeão do mundo'));encerrar100(e.id,true,tit?'O Brasil foi campeão: '+pl+'.':'O Brasil caiu: '+FASES100[p.f].toLowerCase()+', '+pl+'. Campeão: '+cn(camp)+'.')}
 if(!quieto&&modal.querySelector('.jogo100')){$('#ac100').innerHTML='<div class="venceu100"><strong>'+frase+'</strong><p>'+escapeText(pl)+(ef?' · '+ef:'')+'</p></div>'+(tit?btn('🎉 Decretar feriado nacional','feriado100()','gold wide')+btn('📸 Postar com a taça',"postar95('futebol')",'wide'):'')+btn('Continuar','telaEventos100(0'+(tit||fora?'':','+e.id)+')','gold wide');modal.scrollTop=1e6}
 else toast(pl+' · '+frase)
}
function feriado100(){const ef=mexer92({trabalhadores:4,estudantes:2,empresarios:-2});Diretor.notar('O presidente decretou FERIADO NACIONAL pelo título mundial. O país não dorme.',true);persist();telaEventos100(3);toast('🎉 Feriado! '+ef)}
// ---- Olimpíadas ----
const POT100=['USA','CHN','JPN','GBR','AUS','FRA','DEU','ITA','KOR','NLD','CAN','CUB']
const peso100=x=>x[0]*10000+x[1]*100+x[2]
function quadro100(m){
 const l=Object.entries(m.t).sort((a,b)=>peso100(b[1])-peso100(a[1])),k=l.findIndex(x=>x[0]==='br'),v=l.slice(0,6);if(k>5)v.push(l[k])
 return l.length?'<div class="quadro100"><small></small><small>País</small><small>🥇</small><small>🥈</small><small>🥉</small>'+v.map(([c,x])=>'<b>'+(l.findIndex(y=>y[0]===c)+1)+'º</b><span class="'+(c==='br'?'eu100':'')+'">'+escapeText(nomeC100(c==='br'?c:+c))+'</span><i>'+x.join('</i><i>')+'</i>').join('')+'</div>':'<p>Ninguém subiu ao pódio ainda.</p>'
}
async function dia100(id){
 const e=acha100(id),m=e?.med;if(!m||m.dia>8)return
 const para=m.dia>4,jogo=s,mods=(para?PARA100:MODAL100).slice().sort(()=>Math.random()-.5).slice(0,4),at=ATLETAS100.slice().sort(()=>Math.random()-.5),br=m.t.br??=[0,0,0],lin=[];let ouro=''
 for(const [k,x] of mods.entries()){const q=Math.random(),m1=1+(para?.6:0)+ev100().esporte*.11+(casa100(e)?.2:0),r=q<.13*m1?0:q<.27*m1?1:q<.43*m1?2:-1;if(r>=0)br[r]++;if(!r)ouro=at[k];lin.push([r,['🥇 OURO! ','🥈 Prata. ','🥉 Bronze. '][r]!=null?['🥇 OURO! ','🥈 Prata. ','🥉 Bronze. '][r]+at[k]+', '+x+'.':at[k]+', '+x+': '+pick(['quarto lugar por um triz.','caiu, levantou e terminou aplaudido.','parou na semifinal.','não achou o ritmo hoje.'])])}
 POT100.map(c=>paisDe(c)).filter(i=>i>=0).forEach((i,k)=>{const x=m.t[i]??=[0,0,0];for(let n=0;n<3;n++)x[n]+=Math.floor(Math.random()*(6.5-k*.42))})
 m.dia++;const fim=m.dia>8,ef=mexer92(lin.some(l=>!l[0])?{trabalhadores:1,estudantes:1}:{});persist()
 show('🏅 '+(para?'Paralimpíadas':'Olimpíadas'),'<div class="jogo100"><div class="tela100">'+cena72('estadio','#3056c9')+'</div><div id="lan100"></div><div id="ac100"></div></div>');const el=$('#lan100')
 for(const [r,t] of lin){await new Promise(k=>setTimeout(k,1100));if(s!==jogo)return;if(el.isConnected){el.insertAdjacentHTML('beforeend','<p class="'+(r===0?'golb100':'')+'">'+escapeText(t)+'</p>');if(!r)Som.tocar('vitoria')}}
 const pos=Object.entries(m.t).sort((a,b)=>peso100(b[1])-peso100(a[1])).findIndex(x=>x[0]==='br')+1
 if(lin.some(l=>l[0]>=0))Diretor.notar((para?'Paralimpíadas':'Olimpíadas')+': '+lin.filter(l=>l[0]>=0).map(l=>l[1]).join(' ')+' O Brasil está em '+pos+'º no quadro.')
 if(fim){comemorar101('br','🏅 '+(br[0]+br[1]+br[2])+' medalhas');encerrar100(id,true,'O Brasil terminou em '+pos+'º no quadro, com '+br[0]+' ouros, '+br[1]+' pratas e '+br[2]+' bronzes.')}
 if(el.isConnected)$('#ac100').innerHTML='<div class="bloco100">'+quadro100(m)+'</div>'+(ef?'<p><b>'+ef+'</b></p>':'')+(ouro?btn('📞 Ligar para '+ouro,'parabens100(this,\''+ouro+'\')','wide'):'')+(m.dia===5?'<p>A chama das Olimpíadas se apaga. Agora começam as Paralimpíadas.</p>':'')+btn('Continuar','telaEventos100(0'+(fim?'':','+id)+')','gold wide')
}
function parabens100(b,n){b.disabled=true;mexer92({trabalhadores:1});b.textContent='“'+pick(['Presidente? Minha mãe não vai acreditar!','Posso pedir uma pista de treino nova?','Tô com a medalha no pescoço comendo miojo!'])+'”';Diretor.notar('O presidente ligou para '+n+' logo depois do ouro. O vídeo da ligação circula.')}
// ---- Fórmula 1 ----
async function corrida100(id){
 const e=acha100(id),jogo=s;if(!e||e.correu)return;e.correu=1
 let g=PILOTOS100.slice().sort(()=>Math.random()-.5);const br=PILOTOS100[0],k0=g.indexOf(br);if(k0>5){g.splice(k0,1);g.splice(3+Math.floor(Math.random()*3),0,br)}
 show('🏎️ '+escapeText(e.cid[0]),'<div class="jogo100"><div class="tela100">'+cena72('pista','#1f9d55')+'<small id="min100">Volta de apresentação</small></div><div id="gr100"></div><div id="lan100"></div><div id="ac100"></div></div>')
 const el=$('#lan100'),pinta=()=>{if($('#gr100'))$('#gr100').innerHTML=g.slice(0,6).map((n,k)=>'<div class="'+(n===br?'eu100':'')+'"><b>'+(k+1)+'</b>'+n+'</div>').join('')};pinta()
 for(let v=1;v<=9;v++){
  await new Promise(k=>setTimeout(k,1000));if(s!==jogo)return
  const k=Math.floor(Math.random()*5)+1,sobe=g[k],p=.5+(sobe===br?.12+ev100().esporte*.03:0);let t=pick(['Pneus no limite e ninguém cede.','Parada nos boxes em 2,3 segundos.','Bandeira amarela na curva quatro.'])
  if(Math.random()<p){g[k]=g[k-1];g[k-1]=sobe;t=sobe+' passa '+g[k]+' por fora!'}
  if(el.isConnected){$('#min100').textContent='Volta '+v*7+' de 63';el.insertAdjacentHTML('afterbegin','<p class="'+(sobe===br&&t.includes('passa')?'golb100':'')+'">'+t+'</p>');pinta()}
 }
 const pos=g.indexOf(br)+1,ef=mexer92(pos===1?{trabalhadores:3,estudantes:2,empresarios:2}:pos<4?{trabalhadores:2,empresarios:1}:{empresarios:1})
 encerrar100(id,true,br+' terminou em '+pos+'º. Vitória de '+g[0]+'.');Som.tocar(pos<4?'vitoria':'mes')
 if(el.isConnected)$('#ac100').innerHTML='<div class="venceu100"><strong>'+(pos===1?'VITÓRIA BRASILEIRA EM CASA!':pos<4?br+' no pódio!':'Vitória de '+g[0])+'</strong><p>'+(ef||'')+'</p></div>'+btn('Continuar','telaEventos100(0)','gold wide')
}
// ---- Música ----
function festa100(id,k){
 const e=acha100(id);if(!e)return;const a=ARTISTAS100[e.art],ap=approval(),ousado=a?.[4]&&Math.random()<.55;let t,g
 if(k===0){const ok=Math.random()*100<ap+8;g=ok?{estudantes:4,trabalhadores:3}:{estudantes:-3,trabalhadores:-3};t=ok?'Você pegou o microfone, errou a letra e o público cantou por você.':'A vaia começou no fundo e chegou no palco antes do refrão.'}
 else if(k===1){g={trabalhadores:3,estudantes:3};t='Você saiu sem voz, com a camisa molhada e 400 fotos com desconhecidos.'}
 else{g={empresarios:2};t='Do camarote o som é ótimo. Alguém filmou você olhando o celular na música mais famosa.'}
 if(ousado){g.instituicoes=(g.instituicoes||0)-1;t+=' No meio do show, '+a[0]+' criticou o governo no microfone, e a praia gritou junto.'}
 const pub=(a?a[3]*12:640)+Math.floor(Math.random()*200),ef=mexer92(g);e.clima=k===0?(g.estudantes>0?92:30):k===1?85:60;encerrar100(id,true,t);show('🎶 '+escapeText(e.nome||TIPOS100[e.tipo].n),'<div class="jogo100"><div class="tela100">'+cena72('show','#c2418a')+'<small>'+(pub<1000?pub+' mil pessoas':(pub/1000).toFixed(1).replace('.',',')+(pub<2000?' milhão':' milhões')+' de pessoas')+' em '+escapeText(e.cid[0])+'</small></div><p>'+escapeText(t)+'</p><p><b>'+(ef||'')+'</b></p>'+btn('📸 Postar no Clique',"postar95('show')",'wide')+btn('Continuar','telaEventos100(0)','gold wide')+'</div>');Som.tocar(k===0&&g.estudantes<0?'multidao':'vitoria')
}
// ---- Encerramento e legado ----
function encerrar100(id,calado=false,texto=''){
 const e=acha100(id);if(!e||e.fase==='fim')return;const t=TIPOS100[e.tipo],E=ev100(),br=casa100(e);e.fase='fim';let nota=null
 if(br){
  const pr=pronto100(e);nota=clamp(Math.round(pr*.5+(e.clima||50)*.3+(100-e.corr)*.2));const g=GIGA100.includes(e.tipo),x=nota>=75?1:nota>=55?.4:-.4
  s.gdp=round(Math.min(12,s.gdp+(g?.5:.1)*x));mexer92({empresarios:Math.round((g?4:1)*x),trabalhadores:Math.round((g?3:1)*x)})
  if(g){for(const i of e.voto||[])if(!annexed(i))s.countries[i][1]=clamp(s.countries[i][1]+(nota>=75?4:nota<55?-3:1));const leg=nota>=75?'O metrô e os parques ficaram para a cidade. O turismo dobrou.':nota>=55?'Festa bonita, conta salgada. Metade das obras tem uso.':'Ficaram estádio vazio e placa de “em breve”.';texto+=' '+leg;semear(nota>=65?'O legado de '+t.n+' virou exemplo e atrai turista':'As obras de '+t.n+' estão abandonadas e viraram símbolo de desperdício',6)}
  recordNews('Balanço: '+t.n+' no Brasil',texto+' Nota do público: '+nota+'.',null,'Esporte');Diretor.notar('Terminou no Brasil: '+t.n+'. '+texto+' Nota: '+nota+' de 100.',true)
  if(e.tipo==='f1'&&e.anos>1)edicao100('f1',{fase:'prep',sede:'br',cid:e.cid,data:s.m+11,obras:[{n:'Reforma do autódromo',e:'🏁',c:1,p:40}],corr:8,clima:55,anos:e.anos-1})
 }else{Diretor.notar('Terminou em '+cn(e.sede)+': '+t.n+'. '+texto);const w=e.camp1!=null&&e.camp1!=='br'?e.camp1:null;if(w!=null)reagir61(w,'Campeões do mundo! Hoje ninguém trabalha aqui. Brasil, foi uma honra dividir o campo.',1,-1,'Comemorou o título da '+t.curto)}
 E.hist.unshift({tipo:e.tipo,t:(e.nome||t.curto)+' · '+sede100(e),d:date(s.m),nota,x:limpo(texto||'O evento aconteceu sem o Brasil.',300)});E.hist.length=Math.min(20,E.hist.length);E.l=E.l.filter(x=>x!==e);fato(t.n+' em '+sede100(e)+'. '+texto);persist();if(!calado)telaEventos100(0)
}
// ---- Virada do mês ----
function mesEventos100(){
 if(s.fora){return}
 const E=ev100();let aviso=''
 for(const e of [...E.l]){
  const t=TIPOS100[e.tipo]
  if(e.fase==='disputa'){
   // Os rivais também fazem campanha, prometem e compram gente.
   const r=pick(e.cand);if(r&&Math.random()<.6)r.f+=1+Math.floor(Math.random()*3)
   if(e.br){const V=eleitores100(e),i=pick(V.filter(i=>!e.trato[i]&&!e.prop[i]));if(i!=null&&r&&Math.random()<.5){e.lobby={...e.lobby,[i]:r.i};recordNews(cn(r.i)+' corteja '+cn(i),'Jantar, promessa de investimento e muita foto. O voto para '+t.curto+' está em jogo.',null,'Esporte');Diretor.notar(cn(r.i)+' está fazendo lobby sobre '+cn(i)+' para tirar o voto do Brasil na disputa: '+t.n+'.')}
    if(Object.keys(e.prop).length&&Math.random()<.1+.05*Object.keys(e.prop).length)escandalo100(e)}
   if(s.m>=e.prazo){if(e.br&&!e.chamada&&s.m===e.prazo){e.chamada=1;aviso='🗳️ A votação para '+t.curto+' é agora'}else{if(e.br)e.reuniao??=38;const x=rodadas100(e);aplicarVoto100(e,x);if(e.br)aviso=(x.v==='br'?'É do Brasil! ':cn(x.v)+' levou ')+t.curto}}
  }else if(e.fase==='prep'){
   if(casa100(e)){
    for(const o of e.obras)if(o.p<100){const passo=100/Math.max(2,t.prep)*(.72+Math.random()*.42),c=o.c*passo/100;e.deve=(e.deve||0)+c;o.p=Math.min(100,o.p+passo)}
    const pg=Math.floor(e.deve||0);if(GIGA100.includes(e.tipo)&&pg){if(canPay(pg)){transfer(-pg);e.deve-=pg}else for(const o of e.obras)if(o.p<100)o.p=Math.max(0,o.p-4)}
    if(e.obras.length&&s.m<e.data&&Math.random()<(GIGA100.includes(e.tipo)?.28:.15))crise100(e)
    if(e.corr>45&&!e.esc&&Math.random()<.12){e.esc=1;mexer92({instituicoes:-4,trabalhadores:-2});recordNews('Desvio nas obras da '+t.curto,'Notas falsas, material barato e um iate chamado “Legado”.',null,'Esporte');Diretor.notar('ESCÂNDALO: descobriram desvio de dinheiro nas obras de '+t.n+'.',true);aviso='💥 Desvio nas obras da '+t.curto}
    if(e.prop&&Object.keys(e.prop).length&&Math.random()<.07)escandalo100(e)
   }
   if(s.m>=e.data){e.fase='agora';e.em=s.m;aviso='🔴 Começou: '+t.curto+' em '+(casa100(e)?e.cid[0]:cn(e.sede));Diretor.notar('Começa '+(casa100(e)?'no Brasil':'em '+cn(e.sede))+': '+t.n+'. Todo mundo só fala disso.',true);novoAssunto96('Começou: '+t.curto+'!','O Brasil '+(casa100(e)?'abre as portas para o mundo.':'está na torcida.'))
    if(casa100(e)&&!muted49(-5))setTimeout(()=>{if(E.l.includes(e))puxarAssunto(-5,['É hoje!!','Tão te esperando em Grandes Eventos.','E ajeita essa roupa, o mundo todo vai ver.'],null,'urgente')},4000)}
  }else if(e.fase==='agora'&&s.m-e.em>=2){
   // O mundo não espera: o que faltava acontece sem você.
   if(casa100(e)&&!e.aberto){e.aberto=1;e.clima=40}
   if((e.tipo==='copa'||e.tipo==='copaf')&&!e.boi){e.cam??={f:0,pts:0,res:[]};let g=0;while(E.l.includes(e)&&g++<8){const p=novaPartida100(e);while(p.min<90)lance100(p,e);fimJogo100(e,p,true)}}
   else if(e.tipo==='olimp'&&!e.boi)encerrar100(e.id,true,'O Brasil competiu enquanto o presidente cuidava de outros assuntos.')
   else encerrar100(e.id,true,'Aconteceu sem a presença do presidente.')
  }
 }
 for(const k of GIGA100)if((E.prox?.[k]??1e9)<=s.m&&!E.l.some(e=>e.tipo===k&&e.fase==='disputa')){delete E.prox[k];disputa100(k,6);aviso||='Abriu a disputa: '+TIPOS100[k].curto}
 if(aviso){E.novo=(E.novo||0)+1;toast(aviso)}
}
// O que as outras IAs precisam saber.
const resumo100=()=>s.vida?.ev?ev100().l.filter(e=>meu100(e)||e.fase==='agora').slice(0,4).map(e=>TIPOS100[e.tipo].n+', '+(e.sede!=null?sede100(e):'Brasil candidato contra '+e.cand.map(x=>cn(x.i)).join(' e '))+': '+estado100(e).replace(/[^\p{L}\p{N} %·,.]/gu,'').trim()):[]
function falaEvento100(i){
 const e=s.vida?.ev?.l.find(e=>e.fase==='disputa'&&e.br&&(e.voto?.includes(i)||e.cand.some(x=>x.i===i)));if(!e)return ''
 if(e.cand.some(x=>x.i===i))return ' SEU PAÍS DISPUTA COM O BRASIL a sede: '+TIPOS100[e.tipo].n+'. Provoque, blefe, proponha desistência em troca de algo.'
 const x=tende100(e,i);return ' O BRASIL QUER O TEU VOTO para sediar '+TIPOS100[e.tipo].n+' contra '+e.cand.map(x=>cn(x.i)).join(' e ')+'. Você '+(e.trato[i]?'já prometeu votar nele em troca de: '+quer100(e,i)[0]:x.d<5?'está indeciso':x.c==='br'?'tende ao Brasil':'prefere '+cn(x.c))+'. O que você quer em troca: '+quer100(e,i)[0]+'. Negocie se ele tocar no assunto.'
}
