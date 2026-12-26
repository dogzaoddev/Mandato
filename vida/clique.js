// Clique: a rede de fotos. Aqui o presidente é uma pessoa, e o país reage a ela.
function clique95(){return vida().clique??={seq:0,posts:[],fila:[],seg:0,segue:{},bio:'',visto:0,encheu:0}}
const seguidores95=()=>{const c=clique95();return c.seg||(c.seg=1400000+approval()*52000)}
const nomeQ95=q=>q.eu?s.name:q.i!=null?nome89(q.i):q.n
const bioQ95=q=>q.eu?'Perfil pessoal':q.i!=null?papel89(q.i):q.bio||''
const rostoQ95=q=>'<span class="face38">'+(q.eu?eu89():q.i!=null?rosto89(q.i):q.n==='Flagra Brasil'?glifo89('jornal','#a8443c'):retrato89(q.n,{roupa:'casual'}))+'</span>'
function novoPost95(q,cena,leg,gente=[],bicho='',pol=0){
 const c=clique95(),p={id:++c.seq,q,cena:CENAS95[cena]?cena:'selfie',leg:limpo(leg,1500),g:gente,b:bicho,at:Date.now(),d:date(s.m),cur:20+Math.floor(Math.random()*4000),com:[],...(pol?{pol:1}:{})}
 c.posts.unshift(p);if(c.posts.length>60)c.posts.length=60
 if(!$('#clique95'))c.visto=(c.visto||0)+1
 pintarClique95();return p
}
const acharQ95=n=>{const t=normalize(String(n||''));if(!t||t===normalize(s.name))return null;const f=idPorNomeFam95(n);if(f!=null)return {i:f};const k=voices53.findIndex((_,k)=>normalize(voiceName53(k))===t);if(k>=0)return {i:contact53(k)};if(t==='maya')return {i:-5};const l=neighbors.findIndex((_,i)=>normalize(nome89(i))===t);return l>=0?{i:l}:null}
let aba95=0,foto95ab=null
function telaClique(aba=0){
 aba95=aba;foto95ab=null;const c=clique95();pessoal95();c.visto=0
 phoneFrame('<div class="topo68 topo95">'+btn('‹','phoneHome()')+'<div><strong>Clique</strong><small>Fotos e vida pessoal</small></div>'+(aba===0?'<button id="dm97" aria-label="Mensagens diretas" onclick="telaDm97()">💌</button>':'')+'</div><div id="clique95"></div><div class="abas95" role="navigation">'+['🏠 Início','👤 Meu perfil','❤️ Minha vida'].map((n,k)=>'<button '+(k===aba?'aria-current="page"':'')+' onclick="telaClique('+k+')">'+n+'</button>').join('')+'</div>'+(aba<2?'<button class="nova95" aria-label="Nova foto" onclick="postar95()">＋</button>':''),'clique95')
 pintarClique95();pintar97();encher95()
}
function pintarClique95(){
 // Direct e criação de foto usam a mesma moldura: só o feed se redesenha.
 const el=modal.querySelector('.abas95')&&$('#clique95');if(!el)return
 if($('#coment95')?.value.trim())return
 const y=el.scrollTop,c=clique95()
 el.innerHTML=foto95ab?umaFoto95(c.posts.find(p=>p.id===foto95ab)):aba95===2?minhaVida95():aba95===1?meuPerfil95():assunto96()+'<div class="histo95">'+[{eu:1},...vivos95().filter(([f])=>f.id>12).map(([,i])=>({i})),...voices53.slice(0,5).map((_,k)=>({i:contact53(k)}))].map(q=>'<button onclick="'+(q.eu?'postar95()':'chat37('+q.i+')')+'">'+rostoQ95(q)+'<small>'+(q.eu?'Você':escapeText(nomeQ95(q).split(' ')[0]))+'</small></button>').join('')+'</div>'+(c.posts.map(cartao95).join('')||'<p class="vazio95">As primeiras fotos estão chegando…</p>')
 el.scrollTop=y
}
function cartao95(p){
 return '<article class="pub95" data-id="'+p.id+'"><div class="dono95">'+rostoQ95(p.q)+'<div><strong>'+escapeText(nomeQ95(p.q))+'</strong><small>'+escapeText(bioQ95(p.q))+' · '+(Date.now()-p.at<864e5?faz60(p.at):p.d)+'</small></div>'+(p.q.eu?'<button aria-label="Apagar foto" onclick="apagar95('+p.id+')">🗑</button>':'')+'</div><button class="abre95" aria-label="Abrir foto" onclick="abrirFoto95('+p.id+')">'+foto95(p.cena,p.g,p.b)+'</button><div class="acao95"><button aria-pressed="'+!!p.meu+'" aria-label="Curtir" onclick="curtir95('+p.id+')">'+(p.meu?'❤️':'🤍')+'</button><button aria-label="Comentar" onclick="abrirFoto95('+p.id+')">💬 '+(p.com.length||'')+'</button><span>'+conta60(p.cur)+' curtidas</span></div><p><b>'+escapeText(nomeQ95(p.q))+'</b> '+escapeText(p.leg)+'</p>'+p.com.slice(-2).map(c=>'<p class="mini95"><b>'+escapeText(nomeQ95(c.q))+'</b> '+escapeText(c.t.slice(0,140))+'</p>').join('')+'</article>'
}
function umaFoto95(p){
 if(!p)return '<p class="vazio95">Essa foto foi apagada.</p>'
 return btn('‹ Voltar','foto95ab=null;pintarClique95()','volta95')+cartao95({...p,com:[]})+'<div class="coms95">'+p.com.map(c=>'<div>'+rostoQ95(c.q)+'<p><b>'+escapeText(nomeQ95(c.q))+'</b> '+escapeText(c.t)+'</p></div>').join('')+(p.esp?'<p class="vazio95">Estão comentando…</p>':p.com.length?'':'<p class="vazio95">Ninguém comentou ainda.</p>')+'</div><form class="livre92" onsubmit="event.preventDefault();comentar95('+p.id+')"><textarea id="coment95" rows="1" maxlength="1000" placeholder="Comentar como '+escapeText(s.name.split(' ')[0])+'" aria-label="Comentar"></textarea><button aria-label="Enviar">➤</button></form>'
}
function abrirFoto95(id){const q=clique95().posts.find(p=>p.id===id);if(q?.esp&&Date.now()-q.at>90000)delete q.esp;foto95ab=id;pintarClique95();$('#clique95').scrollTop=0}
function meuPerfil95(){
 const p=pessoal95(),c=clique95(),m=c.posts.filter(x=>x.q.eu)
 return '<div class="ficha95">'+rostoQ95({eu:1})+'<h2>'+escapeText(s.name)+'</h2><p>'+p.idade+' anos · '+p.sit+' · '+escapeText(p.nomePerfil)+'</p><p class="bio95">'+escapeText(c.bio||'Nas horas vagas, eu mesmo.')+'</p><div class="nums95"><span><b>'+m.length+'</b>fotos</span><span><b>'+mil92(seguidores95())+'</b>seguidores</span></div><div class="par95">'+btn('Editar bio','bio95()')+btn('Trocar rosto',"irAba89('voce');trocarRosto89()")+'</div></div><div class="grade95">'+m.map(x=>'<button aria-label="Abrir foto" onclick="abrirFoto95('+x.id+')">'+foto95(x.cena,x.g,x.b)+'</button>').join('')+'</div>'+(m.length?'':'<p class="vazio95">Você ainda não postou nada. O país está curioso.</p>')
}
function bio95(){show('Tua bio','<textarea id="bio95t" rows="3" maxlength="150">'+escapeText(clique95().bio)+'</textarea>'+btn('Salvar',"clique95().bio=limpo($('#bio95t').value,150);persist();telaClique(1)",'gold wide'))}
const barra95=(n,v,c)=>'<div class="barra95"><span>'+n+'</span><i><b style="width:'+v+'%;background:'+c+'"></b></i><em>'+v+'%</em></div>'
function minhaVida95(){
 const p=pessoal95(),r=podeFolga95(),par=par95(),pr=par&&{pretendente:'💛 Pedir em namoro',namoro:'💍 Pedir em casamento',conjuge:p.bebe?'🍼 Bebê chega em '+date(p.bebe):'🍼 Planejar um filho'}[par[0].rel]
 return '<div class="cartao95"><h3>'+escapeText(p.nomePerfil)+'</h3><p>'+p.idade+' anos, '+p.sit+'. '+escapeText(p.estilo[0].toUpperCase()+p.estilo.slice(1))+'.</p>'+barra95('Energia',p.energia,p.energia<25?'#e0564a':'#36b37e')+barra95('Saúde',p.saude,p.saude<35?'#e0564a':'#4c9be8')+(p.energia<25?'<p class="alerta95">Exausto. Entrevistas e lives começam com clima pior.</p>':'')+'</div>'+
 '<div class="cartao95"><h3>Folga · '+r+(r===1?' restante':' restantes')+' neste mês</h3><div class="progs95">'+progsDele95().map(k=>'<button '+(r?'':'disabled')+' onclick="telaFolga95(\''+k+'\')"><b>'+PROGS95[k][1]+'</b><span>'+PROGS95[k][0]+'</span>'+(p.gosta.includes(k)?'<em>favorito</em>':'')+'</button>').join('')+'</div></div>'+
 '<div class="cartao95"><h3>Família e gente próxima</h3>'+vivos95().map(([f,i])=>'<button class="fam95" onclick="chat37('+i+')">'+avatar38(i)+'<span><strong>'+escapeText(f.n)+'</strong><small>'+rotulo95(f)+' · '+(f.id?f.id+(f.id>1?' anos':' ano'):'bebê')+'</small><i><b style="width:'+f.af+'%"></b></i></span></button>').join('')+(p.pet?'<p>'+p.pet.e+' <b>'+escapeText(p.pet.n)+'</b>, '+p.pet.d+'</p>':'')+
 (vida().caso?.aberto?btn('💣 Explicar o caso com '+escapeText(vida().caso.n),'telaCaso98()','wide'):'')+(par?btn(pr,'passoPar95()','wide')+btn('Terminar com '+escapeText(par[0].n.split(' ')[0]),'terminar95()','link wide'):btn('💘 Conhecer alguém','telaPar95()','wide'))+'</div>'+btn('Trocar de perfil','trocarPerfil95()','link wide')
}
// ---- Publicar ----
let nova95={cena:'selfie',com:[]}
function postar95(cena='selfie',com=[],leg=''){
 nova95={cena,com:[...com]}
 const l=vivos95().filter(([f])=>!['ex','exn'].includes(f.rel))
 phoneFrame('<div class="topo68 topo95">'+btn('‹','telaClique(aba95)')+'<div><strong>Nova foto</strong><small>Perfil pessoal</small></div></div><div id="clique95" class="criar95"><div id="previa95"></div><div class="cenas95">'+Object.keys(CENAS95).filter(k=>k!=='treta').map(k=>'<button data-c="'+k+'" onclick="cena95(\''+k+'\')">'+(PROGS95[k]?.[1]||{gabinete:'🏛️',selfie:'🤳',festa:'🎂',viagem:'✈️',comida:'🍲'}[k])+'<small>'+(PROGS95[k]?.[0].split(' ')[0]||{gabinete:'Gabinete',selfie:'Selfie',festa:'Festa',viagem:'Viagem',comida:'Comida'}[k])+'</small></button>').join('')+'</div><div class="quem95">'+l.map(([f,i])=>'<button data-i="'+i+'" aria-pressed="false" onclick="marcar95('+i+')">'+avatar38(i)+'<span>'+escapeText(f.n.split(' ')[0])+'</span></button>').join('')+'</div><textarea id="leg95" rows="4" maxlength="1500" placeholder="Escreva a legenda" aria-label="Legenda">'+escapeText(leg)+'</textarea>'+btn('Publicar foto','publicar95()','gold wide')+'</div>','clique95')
 previa95()
}
function previa95(){const el=$('#previa95');if(!el)return;el.innerHTML=foto95(nova95.cena,nova95.cena==='comida'?[]:[{eu:1},...nova95.com.map(i=>({i}))],nova95.cena==='pet'?pessoal95().pet?.e||'':'');for(const b of modal.querySelectorAll('.cenas95 button'))b.setAttribute('aria-pressed',b.dataset.c===nova95.cena);for(const b of modal.querySelectorAll('.criar95 .quem95 button'))b.setAttribute('aria-pressed',nova95.com.includes(+b.dataset.i))}
function cena95(k){nova95.cena=k;previa95()}
function marcar95(i){const l=nova95.com,k=l.indexOf(i);if(k>=0)l.splice(k,1);else if(l.length<3)l.push(i);else return toast('Até três pessoas na foto.');previa95()}
function publicar95(){
 const t=limpo($('#leg95').value,1500);if(!t){toast('Escreva a legenda.');return $('#leg95').focus()}
 const c=nova95.cena,g=c==='comida'?[]:[{eu:1},...nova95.com.map(i=>({i}))],p=novoPost95({eu:1},c,t,g,c==='pet'?pessoal95().pet?.e||'':'')
 p.cur=Math.round(seguidores95()*.01);if(gosto97()<3)clique95().dmProx=Date.now()+(livre97()?12000:35000);for(const i of nova95.com)mudarAf95(i,4)
 Som.tocar('enviar');persist();telaClique(0);clique95().visto=0;abrirFoto95(p.id)
 repercutir95(p,t,'publicou no perfil pessoal uma foto ('+(PROGS95[c]?.[0]||c)+(nova95.com.length?', com '+nova95.com.map(nomeFam95).join(', '):'')+') com a legenda')
}
function comentar95(id){
 const p=clique95().posts.find(x=>x.id===id),t=limpo($('#coment95')?.value,1000);if(!p||!t)return
 $('#coment95').value='';p.com.push({q:{eu:1},t});if(p.com.length>24)p.com.shift();Som.tocar('enviar');persist();pintarClique95()
 repercutir95(p,t,'comentou, pelo perfil pessoal, na foto de '+nomeQ95(p.q)+' (“'+p.leg.slice(0,140)+'”)')
}
const OFENSA95=/idiota|burr[oa]s?\b|imbecil|lixo|merda|canalha|vagabund|ladr[aã]o|nojo|odeio|inferior|invadir|bomba|destruir|acabar com|matar|guerra/
// O alcance depende da gravidade: 0 é papo, 1 vira comentário, 2 vira notícia, 3 chega a outros países.
async function repercutir95(p,texto,acao){
 const jogo=s,c=clique95(),crise=crise95();p.esp=1;pintarClique95()
 let r=null
 if(IA.viva())try{r=await IA.json(`Rede de fotos dentro de um jogo. O presidente ${acao}: ${JSON.stringify(texto)}
QUEM ELE É: ${JSON.stringify(texto95())}. APROVAÇÃO: ${approval()}%. ${crise?'O PAÍS ESTÁ EM CRISE AGORA: postar lazer pega mal.':''} ${REGRAS}
CONVERSA NA FOTO: ${JSON.stringify(p.com.slice(-8).map(x=>[nomeQ95(x.q),x.t.slice(0,200)]))}
FATOS RECENTES: ${JSON.stringify(semRombo(vida().fatos.slice(0,6)))}
Aqui ele é visto como pessoa: fã, hater, tia, meme, cantada boba, gente comovida. Família pode aparecer. Ninguém fala de imposto a troco de nada.
Meça a gravidade: 0 = papo normal; 1 = dá o que falar; 2 = vira notícia no Brasil; 3 = só se ofendeu ou ameaçou outro país, povo ou líder, ou fez algo que choca o mundo.
Responda só com JSON: {"comentarios":[{"nome":"","bio":"ocupação · cidade","texto":"até 160 caracteres"}],"gravidade":0,"manchete":"só se 2 ou 3","grupos":{"trabalhadores":0,"empresarios":0,"estudantes":0,"instituicoes":0},"mundo":[{"pais":"código de 3 letras","fala":"o que esse governo diz","apoio":-5}],"seguidores":"cresce|igual|cai"}
4 a 6 comentários. grupos de -3 a 3, quase sempre 0 ou 1. "mundo" vazio se a gravidade for menor que 3.`,35000,null,undefined,false,'conversa')}catch{}
 if(s!==jogo)return
 delete p.esp
 const t=normalize(texto),ofende=OFENSA95.test(t),alvo=ofende?citado94(texto):-1
 let grave=r?entre(r.gravidade,0,3):alvo>=0?3:ofende?2:crise&&p.q.eu?1:0
 const nomes=['Tati Moura','Seu Jorge','Bruninho RJ','Dona Cida','Léo Tavares','Karol Dias','Everton Luz','Vó Nair']
 const coms=(Array.isArray(r?.comentarios)?r.comentarios:[]).filter(x=>limpo(x?.texto)&&!falaDeRombo(x.texto)).slice(0,6).map(x=>({q:acharQ95(x.nome)||{n:limpo(x.nome,30)||pick(nomes),bio:limpo(x.bio,40)},t:limpo(x.texto,220)}))
 if(!coms.length)for(const x of (grave>1?['Apaga isso, pelo amor.','Print já está rodando.','Eu votei nisso?','Pior que ele falou o que muita gente pensa.']:crise&&p.q.eu?['Bonito. E o pessoal que está sofrendo?','Todo mundo tem direito de descansar, gente.','Momento péssimo, presidente.']:['Gente como a gente 😂','Que foto boa!','Chama eu na próxima','Descansa, que amanhã tem cobrança.','Minha mãe é tua fã']).sort(()=>Math.random()-.5).slice(0,4))coms.push({q:{n:pick(nomes),bio:'Seguidor'},t:x})
 let q=0;for(const x of coms)c.fila.push({com:p.id,x,due:Date.now()+(q+=900+Math.random()*2200)})
 const g=r?.grupos||{},e=k=>entre(g[k],-3,3),ef=mexer92(r?{trabalhadores:e('trabalhadores'),empresarios:e('empresarios'),estudantes:e('estudantes'),instituicoes:e('instituicoes')}:grave>1?{trabalhadores:-2,instituicoes:-2}:crise&&p.q.eu?{trabalhadores:-2}:{trabalhadores:Math.random()<.5?1:0})
 const sg=r?.seguidores||(grave>1?'cresce':'igual');c.seg=Math.round(seguidores95()*(sg==='cai'?.985:sg==='cresce'?1.03:1.006))
 if(grave>1){
  const man=limpo(r?.manchete,100)||'Post pessoal do presidente provoca polêmica';p.grave=grave
  recordNews(man,'“'+texto.slice(0,200)+'”',null,'Sociedade')
  naFila92({author:pessoa('Flagra Brasil','Página de flagras','Imprensa'),topic:'Perfil pessoal',text:man+': “'+texto.slice(0,180)+'”',when:date(s.m),ia:1,viral:true},2500)
  toast('Teu post virou notícia')
 }
 if(grave===3){
  const l=(Array.isArray(r?.mundo)?r.mundo:[]).map(x=>[paisDe(x?.pais),limpo(x?.fala,400),entre(x?.apoio,-10,2)]).filter(([i,f])=>i>=0&&f&&!annexed(i)).slice(0,3)
  if(!l.length&&alvo>=0)l.push([alvo,'Um presidente não tem hora de folga para respeitar outro povo. Esperamos uma retratação pública.',-8])
  for(const [i,f,n] of l){s.countries[i][1]=clamp(s.countries[i][1]+n);s.safety.tension[i]=clamp(tension(i)-n);remember37(i,-1,'Ofensa em post pessoal do presidente');reagir61(i,f,n,-n,'Reagiu a uma postagem pessoal do presidente do Brasil')}
 }
 Diretor.notar('No perfil pessoal, o presidente '+acao+': “'+texto.slice(0,400)+'”.',grave>1);persist();pintarClique95()
 if(ef&&$('#clique95'))toast(ef)
}
function curtir95(id){
 const p=clique95().posts.find(x=>x.id===id);if(!p)return
 p.meu=!p.meu;p.cur+=p.meu?1:-1;persist();pintarClique95()
 // Curtida errada: seis segundos para se arrepender.
 if(p.meu&&p.pol&&!p.pego){const jogo=s;toast('Você curtiu um post polêmico…');setTimeout(()=>{
  if(s!==jogo||!p.meu||p.pego)return
  p.pego=1;const quem=nomeQ95(p.q),ef=mexer92({trabalhadores:-1,instituicoes:-1})
  naFila92({author:pessoa('Flagra Brasil','Página de flagras','Imprensa'),topic:'Curtida do presidente',text:'Ele curtiu. O presidente deu like no post de '+quem+': “'+p.leg.slice(0,150)+'”. Print feito. #CurtidaDoPresidente',when:date(s.m),ia:1,viral:true},600)
  recordNews('A curtida do presidente','Um like no post de '+quem+' virou assunto nacional.',null,'Sociedade');Diretor.notar('O presidente curtiu, no perfil pessoal, um post polêmico de '+quem+': “'+p.leg.slice(0,200)+'”. Viram na hora.',true);persist();toast('Viram a tua curtida'+(ef?' · '+ef:''))
 },6000)}
}
function apagar95(id){
 const c=clique95(),p=c.posts.find(x=>x.id===id);if(!p)return
 c.posts=c.posts.filter(x=>x!==p);c.fila=c.fila.filter(q=>q.com!==id);foto95ab=null
 if((p.grave||p.com.length>3)&&Math.random()<(p.grave?.8:.3)){naFila92({author:pessoa('Flagra Brasil','Página de flagras','Imprensa'),topic:'Post apagado',text:'O presidente apagou, mas a gente tem o print: “'+p.leg.slice(0,180)+'”',when:date(s.m),ia:1,viral:true},1500);toast('Apagada. Mas alguém tinha o print.')}
 else toast('Foto apagada')
 persist();pintarClique95()
}
// ---- O que os outros postam ----
const BANCO95=[[-60,'cozinhar','Café passado e conversa boa com a vizinhança.'],[-61,'gabinete','Li o Diário Oficial inteiro para vocês não precisarem.'],[-63,'treta','Tenho um áudio. Solto ou não solto?',1],[-64,'fazenda','Aqui o dia já acabou e em Brasília nem começou.'],[-65,'selfie','Ensaiando a imitação nova. O homenageado vai odiar.'],[-66,'livros','Quem entende de juros dorme mal.'],[-67,'igreja','Domingo de agradecer.'],[-68,'cinema','Virei a noite na fase final. Sem arrependimentos.'],[-69,'caminhada','A floresta acordou assim.'],
 [{n:'Dr. Plínio Costa',bio:'Deputado de oposição'},'churrasco','Churrasco dos que ainda têm coragem de criticar.',1],[{n:'Mel Andrade',bio:'Atriz'},'praia','Folga merecida. Beijo para quem trabalha.'],[{n:'Zé do Trombone',bio:'Músico'},'show','Casa cheia ontem! Obrigado, Recife.'],[{n:'Bruno Fagá',bio:'Jogador de futebol'},'futebol','Três pontos. Agora é gelo no joelho.'],[{n:'Verdade Nua',bio:'Página de polêmica'},'treta','Se você paga imposto e sorri, você é o problema.',1],[{n:'Lena Torres',bio:'Confeiteira · Pelotas'},'festa','Fiz o bolo do presidente em tamanho real. Ficou parecido?']]
async function encher95(){
 const c=clique95(),jogo=s;if(Date.now()-(c.encheu||0)<(c.posts.length<4?20000:240000)||c.fila.some(q=>q.post))return
 c.encheu=Date.now();let l=[]
 if(IA.viva()&&c.posts.length)try{
  const r=await IA.json(`Escreva 4 posts de uma rede de fotos dentro de um jogo, de pessoas diferentes. ${REGRAS}
PODEM POSTAR: ${famLivre106()?'família e amigos dele, no máximo UM post, sempre com carinho e orgulho, sem indireta nem cobrança ('+texto95().familia.join('; ')+')':'ninguém da família dele desta vez'}, influenciadores (${voices53.map((_,k)=>voiceName53(k)).join(', ')}), líderes de outros países em momento pessoal (${[0,8,12,34,48].map(i=>nome89(i)+', de '+cn(i)).join('; ')}), artistas, atletas e gente comum inventada.
O PRESIDENTE: ${JSON.stringify(texto95())}. FATOS: ${JSON.stringify(semRombo(vida().fatos.slice(0,8)))}. JÁ APARECEU: ${JSON.stringify(c.posts.slice(0,8).map(p=>p.leg.slice(0,60)))}
Vida real: comida, viagem, treino, indireta, saudade, festa. Um deles pode ser polêmico, do tipo que o presidente não deveria curtir. Um pode citar o presidente.
"cena" é uma destas: ${Object.keys(CENAS95).join(', ')}.
Responda só com JSON: {"posts":[{"nome":"","bio":"","cena":"","legenda":"até 180 caracteres","polemico":false,"comentario":{"nome":"","texto":""}}]}`,35000,null,undefined,false,'conversa')
  l=(Array.isArray(r.posts)?r.posts:[]).filter(p=>limpo(p?.legenda)&&limpo(p?.nome)&&!falaDeRombo(p.legenda)&&!calada95(p.nome+' '+p.legenda)&&!famFora106(p.nome,p.legenda)&&normalize(p.nome)!==normalize(s.name)).slice(0,5).map(p=>({q:acharQ95(p.nome)||{n:limpo(p.nome,30),bio:limpo(p.bio,40)},cena:p.cena,leg:limpo(p.legenda,240),pol:p.polemico===true,c:limpo(p.comentario?.texto,160)?{q:acharQ95(p.comentario.nome)||{n:limpo(p.comentario.nome,30)||'Seguidor',bio:''},t:limpo(p.comentario.texto,160)}:null}))
 }catch{}
 if(s!==jogo)return
 if(!l.length){
  const fam=(famLivre106()?semEx95():[]).filter(([f])=>f.id>12&&!['pretendente'].includes(f.rel)).map(([f,i])=>[i,pick(['festa','cozinhar','parque','caminhada','comida']),pick(['Domingo em família. Orgulho desse time.','Aqui em casa a torcida é grande.','Hoje teve comida de verdade.','Guardamos um prato para quem está trabalhando pelo Brasil 💛'])])
  l=[...BANCO95,...fam].filter(b=>!c.posts.some(p=>p.leg===b[2])).sort(()=>Math.random()-.5).slice(0,4).map(([q,cena,leg,pol])=>({q:typeof q==='number'?{i:q}:q,cena,leg,pol}))
 }
 let t=c.posts.length?4000:0;for(const p of l){c.fila.push({post:p,due:Date.now()+t});t+=c.posts.length?26000+Math.random()*50000:500}
}
setInterval(()=>{
 const c=s?.vida?.clique;if(!c?.fila?.length||document.hidden||document.body.classList.contains('opening'))return
 const k=c.fila.findIndex(q=>q.due<=Date.now());if(k<0)return
 const [q]=c.fila.splice(k,1)
 if(q.post){const p=q.post,x=novoPost95(p.q,p.cena,p.leg,p.cena==='treta'||p.cena==='comida'?[]:[p.q],'',p.pol);if(p.c)x.com.push(p.c)}
 else{const p=c.posts.find(p=>p.id===q.com);if(p){p.com.push(q.x);if(p.com.length>24)p.com.shift();p.cur+=Math.round((p.q.eu?seguidores95()*.004:900)*Math.random());pintarClique95()}}
},900)
// ---- Pulso com duas contas ----
let conta95=0
function autorEu95(){
 const v=vida();if(v.autorEu!=null&&authors[v.autorEu]){authors[v.autorEu][0]=s.name;return v.autorEu}
 v.gente.push([s.name,'Perfil pessoal','Povo']);return v.autorEu=authors.push([...v.gente.at(-1)])-1
}
const ehEu95=a=>a===12||a===EU()||a===s.vida?.autorEu
const quemPublica95=()=>conta95&&!s.fora?.tipo?autorEu95():EU()
const quemFala95=()=>conta95&&!s.fora?.tipo?quemSou()+', pelo PERFIL PESSOAL, como pessoa e não como governo,':quemSou()
const contas95=()=>s.fora?.tipo?'':'<div class="contas95" role="group" aria-label="Conta">'+['🏛 Presidência','👤 '+escapeText(s.name.split(' ')[0])].map((n,k)=>'<button type="button" aria-pressed="'+(conta95===k)+'" onclick="conta95='+k+';for(const b of this.parentNode.children)b.setAttribute(\'aria-pressed\',b===this)">'+n+'</button>').join('')+'</div>'
