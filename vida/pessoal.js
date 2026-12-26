// A vida do presidente fora do gabinete: perfil, família, energia, folgas e namoro.
const REL95={mae:['Mãe','Mãe'],pai:['Pai','Pai'],irma:['Irmã','Irmão'],conjuge:['Esposa','Marido'],namoro:['Namorada','Namorado'],pretendente:['Conhecendo','Conhecendo'],filho:['Filha','Filho'],neto:['Neta','Neto'],ex:['Ex-esposa','Ex-marido'],exn:['Ex-namorada','Ex-namorado'],cunhado:['Cunhada','Cunhado'],amigo:['Amiga de infância','Amigo de infância']}
// Nos nomes em par, o primeiro vale se o presidente é homem e o segundo se é mulher.
const PERFIS95=[
 {id:'solteirao',nome:'O solteirão',idade:35,e:'🕺',sit:'solteiro',rosto:2,frase:'35 anos, solteiro, vive de show, praia e academia. O país torce, julga e quer saber com quem ele sai.',estilo:'jovem, brincalhão, vaidoso, fala gíria e posta demais',gosta:['show','praia','boteco','academia'],a:[1,0,4,0,-1,1,-2],pet:null,
  fam:[['mae','Lourdes',61,70,'preocupada, manda áudio longo, reza por ele'],['irma','Bia',31,72,'debochada, sincera, melhor amiga dele'],['amigo','Juninho',36,68,'amigo de infância, folgado, vive pedindo favor'],['exn',['Nathália Prado','Rodrigo Prado'],33,34,'ex mal resolvida, elegante, sabe demais']]},
 {id:'paizao',nome:'O paizão',idade:46,e:'👨‍👩‍👧',sit:'casado',rosto:7,frase:'Casado, dois filhos, churrasco no domingo. O povo se vê nele, e a família cobra a presença que o cargo rouba.',estilo:'caloroso, piadista de tiozão, emotivo, coloca a família em primeiro lugar',gosta:['churrasco','futebol','parque','igreja'],a:[4,0,0,0,0,0,0],pet:['Thor','🐕','vira-lata grandão'],
  fam:[['conjuge',['Camila','Marcelo'],43,70,'parceira, firme, segura a casa e torce por ele'],['filho','Pedro',15,58,'adolescente, responde seco, finge que não liga, mas tem orgulho'],['filho','Laura',9,82,'falante, carinhosa, pergunta coisas difíceis'],['pai','Antônio',74,66,'aposentado, teimoso, comenta tudo que vê na TV'],['cunhado','Wagner',45,48,'empresário enrolado, usa o nome dele para abrir portas']]},
 {id:'estadista',nome:'A cabeça do Estado',idade:57,e:'📚',sit:'divorciado',rosto:9,frase:'Divórcio nas costas, filha adulta e um neto. Trabalha até meia-noite, dorme pouco e ninguém sabe o que sente.',estilo:'sério, culto, irônico, reservado, workaholic',gosta:['cinema','cozinhar','caminhada','livros'],a:[-1,3,1,0,1,2,3],pet:['Ministro','🐈','gato preto que não gosta de ninguém'],
  fam:[['filho','Isadora',28,46,'médica, sente saudade e tem orgulho dele, muito parecida com ele'],['neto','Téo',5,80,'curioso, acha que o avô manda na lua'],['ex',['Sílvia','Renato'],55,38,'inteligente, sem paciência, já deu entrevista uma vez'],['amigo',['Osvaldo','Márcia'],58,70,'amigo de faculdade, professor, fala verdades duras']]},
 {id:'raiz',nome:'O raiz do interior',idade:52,e:'🤠',sit:'casado',rosto:4,frase:'Veio da roça, casado há 27 anos, três filhos e um cavalo. Prefere pescar a discursar.',estilo:'simples, direto, contador de causo, desconfiado de Brasília',gosta:['pescaria','fazenda','viola','igreja'],a:[2,3,-1,0,0,-1,-2],pet:['Trovão','🐎','cavalo baio'],
  fam:[['conjuge',['Rosângela','Geraldo'],50,76,'calma, religiosa, é quem manda de verdade'],['filho','Tiago',24,60,'toca a fazenda, quer entrar na política'],['filho','Mateus',20,54,'faz faculdade, festeiro, dá trabalho'],['filho','Ana Clara',13,74,'esperta, faz vídeo de tudo'],['mae','Zefa',78,84,'braba e engraçada, não liga para cargo'],['cunhado','Valdir',49,46,'prefeito de cidade pequena, pede verba']]}]
const PROGS95={praia:['Praia','🏖️',18,6],show:['Show','🎤',14,-2],boteco:['Boteco com amigos','🍻',12,-4],academia:['Academia','🏋️',8,12],churrasco:['Churrasco em casa','🍖',18,-2],futebol:['Jogo no estádio','⚽',14,0],pelada:['Pelada com os amigos','🥅',10,8],parque:['Parque com a criançada','🎡',14,5],igreja:['Missa ou culto','⛪',12,2],cinema:['Filme em casa','🍿',22,2],cozinhar:['Cozinhar','🍝',14,4],caminhada:['Caminhada sem segurança','🚶',12,10],livros:['Livraria e café','📖',14,2],pescaria:['Pescaria','🎣',24,6],fazenda:['Fim de semana na fazenda','🌾',26,6],viola:['Roda de viola','🎸',16,0],pet:['Passear com o bicho','🐾',12,6],jantar:['Jantar a dois','🕯️',14,0],dormir:['Dormir 12 horas','😴',30,10]}
const CENAS95={
 praia:'<path fill="#8fd6f2" d="M0 0H320V170H0Z"/><circle cx="256" cy="56" r="26" fill="#ffe08a"/><path fill="#2f9cc0" d="M0 142H320V200H0Z"/><path fill="#f3dca2" d="M0 188Q160 172 320 192V320H0Z"/>|🏖️ 40 176 54|⛵ 150 146 34',
 show:'<path fill="#1b1033" d="M0 0H320V320H0Z"/><path fill="#ff4fa355" d="M40 0L0 230H120Z"/><path fill="#5fd0ff55" d="M280 0L200 230H320Z"/><path fill="#ffd34d44" d="M160 0L100 230H220Z"/>|🎤 30 90 44|🎸 250 100 46|✨ 150 60 34',
 boteco:'<path fill="#8a3f22" d="M0 0H320V320H0Z"/><path fill="#a9552f" d="M0 0H320V60H0Z"/><path fill="#f3e2b4" d="M20 78H130V150H20Z"/><path fill="#5d2a17" d="M0 250H320V320H0Z"/>|🍻 210 130 58|🍢 60 128 40|💡 160 48 34',
 academia:'<path fill="#33424c" d="M0 0H320V320H0Z"/><path fill="#46606e" d="M18 30H302V180H18Z"/><path fill="#20292f" d="M0 230H320V320H0Z"/>|🏋️ 40 160 66|💪 246 110 46',
 churrasco:'<path fill="#a9d9ef" d="M0 0H320V180H0Z"/><path fill="#6fae58" d="M0 160Q160 140 320 165V320H0Z"/>|🍖 40 200 52|🔥 246 190 48|🌳 250 130 70|🌳 6 130 60',
 futebol:'<path fill="#9fd0ea" d="M0 0H320V90H0Z"/><path fill="#7c8b99" d="M0 60H320V150H0Z"/><path fill="#3f9a4a" d="M0 150H320V320H0Z"/><path fill="none" stroke="#fff" stroke-width="4" d="M0 190H320M160 150V320"/>|⚽ 40 200 40|🏟️ 220 110 64|🎉 50 100 40',
 pelada:'<path fill="#8fc7e8" d="M0 0H320V140H0Z"/><path fill="#c69a5b" d="M0 130H320V320H0Z"/><path fill="none" stroke="#fff" stroke-width="5" d="M30 150V60H140V150"/>|⚽ 236 190 44|👟 250 130 38',
 parque:'<path fill="#b7e3f4" d="M0 0H320V170H0Z"/><path fill="#7cc06a" d="M0 160H320V320H0Z"/>|🎡 26 150 90|🎈 250 90 48|🍦 240 180 40',
 igreja:'<path fill="#d7c7a4" d="M0 0H320V320H0Z"/><path fill="#8c6b43" d="M90 180V70Q160 0 230 70V180Z"/><path fill="#f6dd8f" d="M108 176V78Q160 24 212 78V176Z"/>|🕯️ 40 160 44|🕊️ 246 100 44',
 cinema:'<path fill="#232038" d="M0 0H320V320H0Z"/><path fill="#7fb6e6" d="M60 34H260V140H60Z"/><path fill="#6b3f4d" d="M0 220Q160 180 320 220V320H0Z"/>|🍿 40 210 50|🎬 130 104 48',
 cozinhar:'<path fill="#f0dcc0" d="M0 0H320V320H0Z"/><path fill="#c98d5b" d="M0 30H320V74H0Z"/><path fill="#8c5c3a" d="M0 236H320V320H0Z"/>|🍝 40 190 50|🍅 250 190 40|🧄 200 60 30|🍳 60 62 34',
 caminhada:'<path fill="#f4cf9c" d="M0 0H320V180H0Z"/><path fill="#7d9b62" d="M0 150Q160 120 320 160V320H0Z"/><path fill="#d9c9a5" d="M120 320L150 160H176L230 320Z"/>|🌳 20 170 70|🌅 240 90 48',
 livros:'<path fill="#6a4a33" d="M0 0H320V320H0Z"/><path fill="#8a6346" d="M14 20H306V70H14ZM14 84H306V134H14Z"/>|📚 30 62 44|📚 120 126 44|📚 230 62 44|☕ 250 200 44',
 pescaria:'<path fill="#f7c98b" d="M0 0H320V120H0Z"/><path fill="#5f8f93" d="M0 110H320V220H0Z"/><path fill="#7a5a36" d="M0 206H320V320H0Z"/>|🎣 30 180 60|🐟 230 176 46|🌄 200 90 60',
 fazenda:'<path fill="#a8dbf0" d="M0 0H320V160H0Z"/><path fill="#c9b45b" d="M0 150Q160 120 320 160V320H0Z"/>|🐄 20 200 58|🌾 250 200 54|🏡 230 130 60',
 viola:'<path fill="#2a1e33" d="M0 0H320V320H0Z"/><path fill="#5b3a26" d="M0 230H320V320H0Z"/>|🎸 30 190 64|🔥 240 200 58|🌙 240 70 40|⭐ 70 60 24',
 pet:'<path fill="#b5e2f2" d="M0 0H320V170H0Z"/><path fill="#86bf72" d="M0 160H320V320H0Z"/>|🌳 236 150 74|🐾 60 90 34',
 jantar:'<path fill="#2d1626" d="M0 0H320V320H0Z"/><path fill="#5b1f35" d="M0 0Q40 120 0 220V0ZM320 0Q280 120 320 220V0Z"/>|🕯️ 142 110 50|🍷 40 210 44|🌹 246 210 42',
 dormir:'<path fill="#1d2747" d="M0 0H320V320H0Z"/><path fill="#3d4f86" d="M0 200H320V320H0Z"/>|🌙 230 90 50|💤 60 110 54',
 gabinete:'<path fill="#e8dcc0" d="M0 0H320V320H0Z"/><path fill="#a9854f" d="M40 20H150V170H40Z"/><path fill="#cfe7f2" d="M50 30H140V160H50Z"/><path fill="#5c3b22" d="M0 246H320V320H0Z"/>|🇧🇷 220 120 60|📜 240 190 40',
 selfie:'<path fill="#f2b8a0" d="M0 0H320V320H0Z"/><path fill="#ffffff44" d="M0 0L320 180V0Z"/>|🤳 246 120 50',
 festa:'<path fill="#5a2a7a" d="M0 0H320V320H0Z"/>|🎂 30 200 58|🎈 240 100 52|🎉 40 90 50|🎈 150 60 36',
 viagem:'<path fill="#9fd4ef" d="M0 0H320V200H0Z"/><path fill="#7aa35c" d="M0 190H320V320H0Z"/>|✈️ 220 80 54|🗺️ 40 90 48|🧳 246 210 46',
 treta:'<path fill="#3a1116" d="M0 0H320V320H0Z"/>|💥 40 110 64|📣 236 110 56|🔥 140 70 44',
 comida:'<path fill="#f6e3b7" d="M0 0H320V320H0Z"/>|🍲 110 200 110|🥖 30 90 50|🧀 240 90 50'}
const pessoal95=()=>{const v=vida();if(!v.pessoal)criarPessoal95(0);return v.pessoal}
const souEla95=()=>meuRosto89().ela
function criarPessoal95(k,o={}){
 const v=vida(),base=PERFIS95[k]||PERFIS95[0]
 if(o.ela!=null)v.rosto={n:o.rosto??base.rosto,ela:!!o.ela}
 const ela=v.rosto?v.rosto.ela:/^(Rainha|Imperatriz|Presidenta|Primeira-ministra)$/.test(tituloDe(s)),fam=(o.fam||base.fam).map(([rel,n,id,af,j])=>({rel,n:Array.isArray(n)?n[+ela]:n,id,af,j}))
 // Quem já tem conversa não pode trocar de número: a família nova entra depois da antiga.
 const velha=(v.pessoal?.fam||[]).map(f=>({...f,fora:1}))
 v.pessoal={perfil:base.id,nomePerfil:base.nome,idade:o.idade||base.idade,sit:o.sit||base.sit,estilo:base.estilo,gosta:base.gosta,pet:o.pet===undefined?base.pet&&{n:base.pet[0],e:base.pet[1],d:base.pet[2]}:o.pet,energia:72,saude:80,fam:[...velha,...fam].slice(-19),folgas:0,mesFolga:s.m,ini:s.m}
 return v.pessoal
}
const idFam95=k=>-70-k
const familia95=i=>i<=-70&&i>=-88&&!!s?.vida?.pessoal?.fam?.[-70-i]
const parente95=i=>vida().pessoal?.fam?.[-70-i]
const vivos95=()=>pessoal95().fam.map((f,k)=>[f,idFam95(k)]).filter(([f])=>!f.fora)
const contatosFam95=()=>s?.vida?vivos95().map(([,i])=>i):[]
const rotulo95=f=>REL95[f.rel][ela89(f.n)?0:1]
const nomeFam95=i=>{const f=parente95(i);return f.n+' · '+rotulo95(f)}
const idPorNomeFam95=n=>{const t=normalize(String(n||'')).split(' · ')[0].trim();return t?vivos95().find(([f])=>normalize(f.n)===t||normalize(f.n).split(' ')[0]===t)?.[1]:undefined}
const opRosto95=f=>({roupa:'casual',idade:f.id<18?0:f.id<35?.2:f.id<52?.5:f.id<62?.65:.85,...(f.id<18?{crianca:1}:{}),...(['mae','pai','irma','filho','neto'].includes(f.rel)?pele95():{})})
// Quem é de sangue puxa a pele do presidente.
function pele95(){
 const m=meuRosto89();if(pele95.k!==m.n+''+m.ela){pele95.k=m.n+''+m.ela;const d=desenhar89('jogador '+m.n,{ela:m.ela,fundo:'#e2c878'});pele95.v=PELES89.findIndex(c=>d.includes('"'+c+'"'))}
 return pele95.v<0?{}:{pele:[pele95.v,Math.min(6,pele95.v+1)]}
}
const par95=()=>vivos95().find(([f])=>['conjuge','namoro','pretendente'].includes(f.rel))
const texto95=()=>{const p=pessoal95();return {perfil:p.nomePerfil,idade:p.idade,situacao:p.sit,estilo:p.estilo,energia:p.energia,saude:p.saude,familia:semEx95().map(([f])=>f.n+' ('+rotulo95(f).toLowerCase()+', '+f.id+' anos, relação '+f.af+'/100)'),ultimas_fotos:clique95().posts.filter(x=>x.q.eu).slice(0,3).map(x=>PROGS95[x.cena]?.[0]+': '+x.leg.slice(0,120))}}
function papelFam95(i){
 const f=parente95(i),p=pessoal95(),menor=f.id<18
 return {quem:nomeFam95(i),papel:rotulo95(f)+' do presidente, '+f.id+' anos. Jeito: '+f.j+'. Trata ele pelo nome, "'+s.name.split(' ')[0]+'", ou por apelido de família, nunca como presidente. Fala da vida: casa, saudade, saúde, comida, fofoca, planos. Política só entra se mexer com a família.'+(['ex','exn','pretendente'].includes(f.rel)?'':TRATO106)+(menor?' É menor de idade: escreve como criança ou adolescente dessa idade, e a conversa é sempre de família.':['pretendente','namoro','conjuge'].includes(f.rel)?' Carinho e ciúme na medida, sem nada sexual.':'')+(f.fora?' Hoje estão afastados.':''),dados:{carinho_por_ele:f.af,energia_dele:p.energia,situacao:p.sit,familia:texto95().familia,ultima_folga:p.ultima||'nenhuma'}}
}
function reservaFam95(i,texto){
 if(!familia95(i))return null
 const f=parente95(i),t=normalize(texto),n=s.name.split(' ')[0],menor=f.id<18
 if(amor97(i)&&!/desculp|perdao|errei/.test(t))return reservaAmor97(i,texto,f.n)
 if(/desculp|perdao|errei/.test(t))return [f.af>45?'Tá tudo bem. Só aparece mais.':'Para com isso, tá tudo certo entre a gente.']
 if(/saudade|te amo|amo (voce|vc)/.test(t))return [menor?'Também te amo! Vem logo pra casa 💛':f.af>40?'Também, '+n+'. Come direito, viu?':'Também te amo, bobo. Se cuida.']
 if(/nao posso|nao vou|ocupad|reuniao|trabalh/.test(t))return [menor?'Tá bom! Depois me conta como foi?':'Eu sei, tua vida é corrida. Faz o que precisa e come alguma coisa, tá?']
 if(/vamos|vou ai|jantar|almoc|folga|fim de semana/.test(t))return [menor?'Ebaaa! Promete?':'Aí sim. Vou acreditar quando você chegar.']
 return [variar(i+'fam',menor?['Você viu o desenho que eu fiz?','O pessoal da escola perguntou de você hoje.','Que horas você chega?']:['Tá dormindo direito? Te vi na TV com uma cara…','O grupo da família só fala de você. Bem, viu? kkk','Lembra de quem gosta de você de graça, tá?','Te vi na TV e fiquei todo orgulho aqui. Come direito, viu?'])]
}
const mudarAf95=(i,n)=>{const f=parente95(i);if(f)f.af=clamp(f.af+n)}
const crise95=()=>!!defense().war||!!expansion().alert||s.inbox.some(e=>e[0]==='Defesa Civil')||vida().surp?.aberta?.tipo==='publica'
// ---- Fotos ----
const semFundo95=t=>t.replace(/<rect width="100" height="100"[^>]*\/>/,'').replace(/<circle cx="50" cy="44" r="44"[^>]*\/>/,'').replace(/<svg [^>]*>/,'').replace(/<\/svg>$/,'')
function corpo95(q){
 if(q.eu){const m=meuRosto89();return desenhar89('jogador '+m.n,{ela:m.ela,fundo:'#e2c878',roupa:'casual'})}
 if(q.i!=null&&familia95(q.i)){const f=parente95(q.i);return desenhar89(nomeLimpo89(f.n),{ela:ela89(f.n),...opRosto95(f)})}
 const n=q.i!=null?nome89(q.i):q.n
 return desenhar89(nomeLimpo89(n),{ela:ela89(n),roupa:'casual',...(q.i!=null&&creator53(q.i)?{idade:.2}:{})})
}
function foto95(cena,gente=[],bicho=''){
 const m=meuRosto89(),k='foto'+cena+JSON.stringify(gente)+bicho+(gente.some(g=>g.eu)?m.n+''+m.ela:'')
 if(!guarda89.has(k)){
  const [fundo,...coisas]=(CENAS95[cena]||CENAS95.selfie).split('|'),l=gente.slice(0,4),lado=l.length>2?122:l.length>1?150:186,passo=l.length>1?(320-lado)/(l.length-1):0
  guarda89.set(k,svgUrl89('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">'+fundo+coisas.map(c=>{const [e,x,y,z]=c.trim().split(' ');return '<text x="'+x+'" y="'+y+'" font-size="'+z+'">'+e+'</text>'}).join('')+l.map((g,j)=>'<svg x="'+(l.length>1?passo*j:67)+'" y="'+(320-lado)+'" width="'+lado+'" height="'+lado+'" viewBox="0 0 100 100">'+semFundo95(corpo95(g))+'</svg>').join('')+(bicho?'<text x="236" y="308" font-size="76">'+bicho+'</text>':'')+'</svg>'))
 }
 return '<img class="foto95" src="'+guarda89.get(k)+'" alt="Foto: '+(PROGS95[cena]?.[0]||cena)+'" draggable="false">'
}
// ---- Folgas ----
const podeFolga95=()=>{const p=pessoal95();if(p.mesFolga!==s.m){p.mesFolga=s.m;p.folgas=0}return 3-p.folgas}
function progsDele95(){
 const p=pessoal95(),filhos=vivos95().some(([f])=>['filho','neto'].includes(f.rel)&&f.id<14)
 return Object.keys(PROGS95).filter(k=>k==='jantar'?!!par95():k==='pet'?!!p.pet:k==='parque'?filhos:true).sort((a,b)=>p.gosta.includes(b)-p.gosta.includes(a))
}
let folga95=null
function telaFolga95(k){
 if(s.fora&&!s.fora.tipo)return
 if(podeFolga95()<1)return toast('Você já tirou três folgas neste mês. A agenda não deixa mais.')
 const [n,e]=PROGS95[k],par=par95(),l=k==='jantar'?[[par[0],par[1]]]:['dormir'].includes(k)?[]:vivos95().filter(([f])=>!['ex','exn'].includes(f.rel)&&!(f.id<18&&['boteco','show'].includes(k)))
 folga95={k,com:k==='jantar'?[par[1]]:[]}
 show(e+' '+n,foto95(k,[{eu:1}],k==='pet'?pessoal95().pet.e:'')+(crise95()?'<p class="alerta95">⚠️ O país está no meio de uma crise. Se te virem de folga, vai pegar mal.</p>':'')+(l.length&&k!=='jantar'?'<h3>Quem vai junto?</h3><div class="quem95">'+l.map(([f,i])=>'<button aria-pressed="false" onclick="levar95(this,'+i+')">'+avatar38(i)+'<span>'+escapeText(f.n.split(' ')[0])+'</span></button>').join('')+'</div>':'')+btn('Ir agora','fazerFolga95()','gold wide')+btn('Voltar','telaClique(2)','link wide'))
}
function levar95(b,i){const l=folga95.com,k=l.indexOf(i);if(k>=0)l.splice(k,1);else if(l.length<3)l.push(i);else return toast('Até três pessoas por vez.');b.setAttribute('aria-pressed',l.includes(i))}
const HIST95={praia:'O mar estava calmo. Por duas horas ninguém te chamou de presidente.',show:'Você cantou alto demais. Metade da plateia virou o celular para você.',boteco:'Risada, porção de calabresa e um garçom que não aceitou o teu dinheiro.',academia:'Treino pesado. O instrutor pediu selfie antes de corrigir a tua postura.',churrasco:'Carne no ponto, música ruim e gente boa. Alguém queimou o pão de alho.',futebol:'O telão te mostrou no intervalo. Metade aplaudiu, metade nem tanto.',pelada:'Você fez um gol de canela e vai falar disso por seis meses.',parque:'Algodão-doce, roda-gigante e nenhuma ligação atendida.',igreja:'Uma hora de silêncio por dentro. Fazia falta.',cinema:'Você dormiu na metade do filme e acordou descansado.',cozinhar:'O molho passou do ponto, mas todo mundo repetiu.',caminhada:'Uma senhora te parou para reclamar do ônibus e te deu um abraço.',livros:'Você folheou três livros e comprou cinco.',pescaria:'Um peixe só, e pequeno. A história já está aumentando.',fazenda:'Café passado na hora, cheiro de terra e celular sem sinal.',viola:'Cantaram até de madrugada. Você errou a letra com convicção.',pet:'Fez mais sucesso que você na rua.',jantar:'Luz baixa e conversa boa. Só o segurança na mesa ao lado estragou o clima.',dormir:'Doze horas. Você nem lembrava como era.'}
async function fazerFolga95(){
 const f=folga95,jogo=s;if(!f||podeFolga95()<1)return
 const p=pessoal95(),[n,e,en,sa]=PROGS95[f.k],fav=p.gosta.includes(f.k),ruim=crise95()
 p.folgas++;p.energia=clamp(p.energia+Math.round(en*(fav?1.4:1)));p.saude=clamp(p.saude+sa);p.ultima=n+' em '+date(s.m)
 for(const i of f.com)mudarAf95(i,f.k==='jantar'?14:10)
 const nomes=f.com.map(i=>parente95(i).n.split(' ')[0]),junto=nomes.length?' com '+nomes.join(', '):''
 show(e+' '+n,'<div class="espera61"><i></i><p>Celular no silencioso…</p></div>');const marca=modal.querySelector('.espera61')
 let r=null
 if(IA.viva())try{r=await IA.json(`Em um jogo, o presidente tirou uma folga. Conte o que aconteceu, com um detalhe engraçado ou bonito e específico. ${REGRAS}
QUEM ELE É: ${JSON.stringify(texto95())}
PROGRAMA: ${n}${junto}. ${ruim?'O país está em crise e tem gente reclamando que ele saiu.':''} DATA: ${date(s.m)}. FATOS: ${JSON.stringify(semRombo(vida().fatos.slice(0,5)))}
Ambiente de família, nada sexual. Responda só com JSON: {"historia":"2 ou 3 frases, em segunda pessoa","legenda":"legenda de foto que ele postaria, no estilo dele, até 120 caracteres"}`,25000,null,undefined,false,'conversa')}catch{}
 if(s!==jogo)return
 const h=limpo(r?.historia,420)||HIST95[f.k],leg=limpo(r?.legenda,160)||{praia:'Recarregando.',churrasco:'Domingo é sagrado.',dormir:'Bom dia para quem dormiu.',jantar:'Boa companhia.'}[f.k]||n+junto+'. Era disso que eu precisava.'
 fato('Vida pessoal: '+n+junto);persist()
 // Página de flagras vive disso, e em crise ela procura mais.
 const viu=!['dormir','cinema','cozinhar'].includes(f.k)&&Math.random()<(ruim?.6:.22)
 if(viu)setTimeout(()=>{if(s===jogo)flagra95(f.k,f.com,ruim)},4000)
 f.leg=leg;if(!marca.isConnected||!modal.open)return
 const g=[{eu:1},...f.com.map(i=>({i}))]
 show(e+' '+n,foto95(f.k,g,f.k==='pet'?p.pet.e:'')+'<p>'+escapeText(h)+'</p><p class="ganho95">Energia '+p.energia+'% · Saúde '+p.saude+'%'+(nomes.length?' · '+escapeText(nomes.join(', '))+' mais perto de você':'')+(fav?' · Teu programa favorito':'')+'</p>'+btn('📸 Postar no Clique','postar95(folga95.k,folga95.com,folga95.leg)','gold wide')+btn('Guardar só para a família','telaClique(2)','wide'))
}
function flagra95(k,com,ruim){
 const n=PROGS95[k][0].toLowerCase(),g=[{eu:1},...com.map(i=>({i}))]
 const p=novoPost95({n:'Flagra Brasil',bio:'Página de flagras'},k,ruim?'ENQUANTO O PAÍS PEGA FOGO: presidente curte '+n+'. A foto fala sozinha.':'Gente como a gente? Presidente flagrado em '+n+(com.length?', e não estava sozinho':'')+'.',g,k==='pet'?pessoal95().pet.e:'')
 p.cur=40000+Math.floor(Math.random()*90000)
 naFila92({author:pessoa('Flagra Brasil','Página de flagras','Imprensa'),topic:'Vida do presidente',text:p.leg,when:date(s.m),ia:1,viral:ruim},800)
 const ef=mexer92(ruim?{trabalhadores:-3,estudantes:-2}:{trabalhadores:Math.random()<.6?1:-1})
 Diretor.notar('Uma página de flagras publicou foto do presidente em '+n+(ruim?' no meio de uma crise nacional. Muita gente ficou revoltada.':'.'),ruim);persist()
 toast('📸 Flagraram você: '+n+(ef?' · '+ef:''))
}
// ---- Relacionamento ----
const SOLT95=[[['Marina Leal','Veterinária',33,'solar, ri alto, não quer saber de política'],['Júlia Sampaio','Jornalista',36,'esperta e irônica, sabe guardar segredo, mas só até certo ponto'],['Renata Vilar','Arquiteta',38,'elegante, direta, já foi casada'],['Duda Castro','Chef de cozinha',31,'intensa, cozinha de madrugada, fala o que pensa'],['Patrícia Nóbrega','Professora',35,'doce e firme, dá aula em escola pública'],['Lívia Rangel','Surfista e bióloga',30,'livre, some no mar, odeia terno']],[['Gustavo Leal','Médico do SUS',36,'calmo, cansado, humor seco'],['Caetano Braga','Músico',34,'charmoso, romântico, péssimo com horário'],['Rafael Nunes','Bombeiro',35,'simples, protetor, tímido com câmera'],['Bruno Vilar','Arquiteto',39,'elegante, ciumento, bom de conversa'],['Diego Sampaio','Professor',33,'engajado, cobra as promessas dele'],['André Castro','Agrônomo',37,'do interior, pé no chão, cozinha bem']]]
let par95b=null
function telaPar95(g=null){
 if(par95())return toast('Você já está com alguém.')
 if(g==null)return show('Conhecer alguém','<p>Um amigo em comum pode apresentar. Quem você quer conhecer?</p>'+btn('Mulheres','telaPar95(0)','card')+btn('Homens','telaPar95(1)','card')+btn('Tanto faz','telaPar95(2)','card')+btn('Voltar','telaClique(2)','link wide'))
 const usados=pessoal95().fam.map(f=>f.n);par95b=(g===2?SOLT95.flat():SOLT95[g]).filter(p=>!usados.includes(p[0])).sort(()=>Math.random()-.5).slice(0,3)
 show('Conhecer alguém',par95b.map(([n,b,id,j],k)=>'<button class="card cand95" onclick="conhecer95('+k+')"><span class="face38">'+retrato89(n,{roupa:'casual',idade:.3})+'</span><span><strong>'+n+', '+id+'</strong><small>'+b+' · '+j+'</small></span></button>').join('')+btn('Ver outras pessoas','telaPar95('+g+')','wide')+btn('Voltar','telaClique(2)','link wide'))
}
function conhecer95(k){
 const [n,b,id,j]=par95b[k],p=pessoal95();if(par95()||p.fam.length>=19)return toast('Melhor não complicar mais.')
 p.fam.push({rel:'pretendente',n,id,af:40,j:b+'. '+j,m:s.m});const i=idFam95(p.fam.length-1);persist();modal.close()
 toast(n+' está nos teus contatos');puxarAssunto(i,['Oi… é estranho mandar mensagem para o presidente.','Me passaram teu número.','Você responde mesmo ou é um assessor?'],null,'urgente')
}
function passoPar95(){
 const [f,i]=par95()||[],p=pessoal95();if(!f)return
 const nome=f.n.split(' ')[0]
 if(f.rel==='pretendente'){if(f.af<65)return toast(nome+' ainda está te conhecendo. Converse e saiam mais.');f.rel='namoro';p.sit='namorando';f.m=s.m;anuncio95('Presidente assume namoro com '+f.n,2)}
 else if(f.rel==='namoro'){if(f.af<80||s.m-(f.m||0)<3)return toast('Ainda é cedo. '+(f.af<80?'Fiquem mais próximos primeiro.':'Esperem mais uns meses.'));f.rel='conjuge';p.sit='casado';f.m=s.m;anuncio95('Presidente se casa com '+f.n+' em cerimônia simples',4)}
 else if(f.rel==='conjuge'){if(p.bebe)return toast('O bebê chega em '+date(p.bebe)+'.');if(f.af<70)return toast('Primeiro cuidem um do outro.');if(p.fam.length>=18)return toast('A casa já está cheia.');p.bebe=s.m+9;anuncio95('A família presidencial vai crescer: bebê a caminho',3)}
 mudarAf95(i,8);persist();telaClique(2)
}
function terminar95(){
 const [f]=par95()||[];if(!f)return
 show('Terminar com '+escapeText(f.n)+'?','<p>O país vai comentar, e a pessoa pode dar a versão dela.</p>'+btn('Terminar','acabou95()','danger wide')+btn('Voltar','telaClique(2)','wide'))
}
function acabou95(){const [f,i]=par95(),p=pessoal95(),era=f.rel;f.rel=era==='conjuge'?'ex':'exn';f.af=clamp(f.af-35);p.sit=era==='conjuge'?'divorciado':'solteiro';vida().humor[i]=-5;if(era!=='pretendente')anuncio95('Fim do relacionamento do presidente com '+f.n,-2);persist();telaClique(2)}
function anuncio95(t,n){mexer92({trabalhadores:n,estudantes:Math.sign(n)});recordNews(t,'A vida pessoal do presidente virou o assunto do dia.',null,'Sociedade');fato(t);Diretor.notar(t+'. É assunto da vida pessoal: o povo comenta com carinho, fofoca ou deboche.',true);toast(t)}
// ---- Mês ----
function mesPessoal95(){
 const p=pessoal95(),g=vida().gravou||{}
 // Só a rotina não derruba ninguém abaixo de 40. O que esgota é acumular lives, podcasts e entrevistas.
 const extra=Object.values(g).filter(m=>m===s.m-1).length*4
 p.energia=clamp((p.energia>40?Math.max(40,p.energia-9):Math.min(40,p.energia+4))-extra)
 p.saude=clamp(p.saude+(p.energia<25?-6:p.energia>60?2:0))
 for(const [f] of vivos95()){if((s.m-p.ini)%12===0&&s.m>p.ini)f.id++;if(!['ex','exn'].includes(f.rel))if(f.af>50)f.af=clamp(f.af-1)}
 if((s.m-p.ini)%12===0&&s.m>p.ini)p.idade++
 if(p.bebe!=null&&s.m>=p.bebe){delete p.bebe;const n=pick(['Alice','Davi','Cecília','Bento','Helô','Noah','Maitê','Caio']);p.fam.push({rel:'filho',n,id:0,af:90,j:'bebê. Quem escreve por ele é a mãe ou o pai, brincando de falar pelo bebê'});anuncio95('Nasceu '+n+', bebê da família presidencial',4)}
 // Quem ficou de lado reclama, um de cada vez.
 const triste=vivos95().filter(([f,i])=>f.af<28&&!['ex','exn'].includes(f.rel)&&!muted49(i)).sort((a,b)=>a[0].af-b[0].af)[0]
 if(triste&&(p.queixa??-9)<s.m-7){p.queixa=s.m;puxarAssunto(triste[1],triste[0].id<14?['Oi! Tô com saudade.','Quando tiver folga, a gente faz alguma coisa?']:['Sei que tá corrido aí, não precisa responder agora.','Só passando pra dizer que a gente tá torcendo por você.','Quando sobrar um domingo, vem almoçar.'],null,'urgente')}
 if(p.energia<20&&(p.aviso??-9)<s.m-2){p.aviso=s.m;puxarAssunto(-5,['Você tá se arrastando.','Hoje te vi ler o mesmo papel três vezes.','Tira uma folga. É ordem, não conselho.'],null,'urgente')}
}
// ---- Escolha no começo ----
const camposPessoal95=()=>'<fieldset class="modos62 perfis95"><legend>Quem é você fora do gabinete?</legend><div class="sexo95"><label><input type="radio" name="sexo95" value="0" checked><span>Homem</span></label><label><input type="radio" name="sexo95" value="1"><span>Mulher</span></label></div>'+PERFIS95.map((p,k)=>'<label><input type="radio" name="perfil95" value="'+k+'" '+(k?'':'checked')+' onchange="montar95(false)"><span><strong>'+p.e+' '+p.nome+' · '+p.idade+' anos</strong><small>'+p.frase+'</small></span></label>').join('')+'<label><input type="radio" name="perfil95" value="m" onchange="montar95(true)"><span><strong>✏️ Montar do meu jeito</strong><small>Você escolhe idade, situação, filhos e bicho.</small></span></label><div id="montar95" hidden><label for="idade95">Idade</label><input id="idade95" type="number" min="25" max="90" value="40"><label for="sit95">Situação</label><select id="sit95"><option value="solteiro">Solteiro(a)</option><option value="casado">Casado(a)</option><option value="divorciado">Divorciado(a)</option><option value="viuvo">Viúvo(a)</option></select><label for="amor95">Nome de quem você casou (se casou)</label><input id="amor95" maxlength="24" placeholder="Ex.: Camila"><label for="filhos95">Nomes dos filhos, separados por vírgula</label><input id="filhos95" maxlength="90" placeholder="Ex.: Pedro, Laura"><label for="estilo95">Teu estilo</label><select id="estilo95">'+PERFIS95.map((p,k)=>'<option value="'+k+'">'+p.estilo.split(', ').slice(0,3).join(', ')+'</option>').join('')+'</select><label for="bicho95">Bicho de estimação</label><select id="bicho95"><option value="">Nenhum</option><option value="🐕">Cachorro</option><option value="🐈">Gato</option><option value="🐎">Cavalo</option><option value="🦜">Papagaio</option></select></div></fieldset>'
function montar95(on){$('#montar95').hidden=!on}
function lerPessoal95(){
 const v=document.querySelector('[name=perfil95]:checked')?.value||'0',ela=document.querySelector('[name=sexo95]:checked')?.value==='1'
 if(v!=='m')return [+v,{ela}]
 const id=entre($('#idade95').value,25,90)||40,sit=$('#sit95').value,k=+$('#estilo95').value,amor=limpo($('#amor95').value,24),b=$('#bicho95').value,fam=[]
 if(sit==='casado')fam.push(['conjuge',amor||(ela?'Marcelo':'Camila'),Math.max(24,id-2),70,'parceira de vida, sincera, protege a casa da política'])
 if(sit==='divorciado')fam.push(['ex',amor||(ela?'Renato':'Sílvia'),Math.max(24,id-1),36,'magoada, orgulhosa, conhece todos os defeitos dele'])
 limpo($('#filhos95').value,90).split(',').map(n=>limpo(n,18)).filter(Boolean).slice(0,6).forEach((n,j)=>{const ida=Math.max(1,Math.min(id-20,Math.round((id-22)*.6)-j*3));fam.push(['filho',n,ida,68-j*4,ida<12?'criança falante e curiosa':ida<18?'adolescente, responde curto, sente falta dele':'já é adulto e tem opinião sobre tudo'])})
 if(id<72)fam.push(['mae','Lourdes',Math.min(92,id+24),72,'preocupada, manda áudio longo, reza por ele'])
 fam.push(['amigo','Juninho',id,64,'amigo de infância, folgado e leal'])
 return [k,{ela,idade:id,sit,fam,pet:b?{n:{'🐕':'Bolota','🐈':'Ministro','🐎':'Trovão','🦜':'Louro'}[b],e:b,d:{'🐕':'cachorro caramelo','🐈':'gato','🐎':'cavalo','🦜':'papagaio'}[b]}:null}]
}
function aplicarPerfil95([k,o]){const p=criarPessoal95(k,o);PERFIS95[k].a.forEach((n,i)=>{s.a[i]=clamp(s.a[i]+n)});return p}
function trocarPerfil95(k){
 if(k==null)return show('Trocar de perfil','<p>A vida pessoal recomeça com outra família. O governo continua igual.</p>'+PERFIS95.map((p,j)=>'<button class="card cand95" onclick="trocarPerfil95('+j+')"><span class="emo95">'+p.e+'</span><span><strong>'+p.nome+' · '+p.idade+' anos</strong><small>'+p.frase+'</small></span></button>').join('')+btn('Voltar','telaClique(2)','link wide'))
 criarPessoal95(k,{ela:souEla95(),rosto:meuRosto89().n});persist();telaClique(2);toast('Perfil: '+PERFIS95[k].nome)
}
// O Farofa se mudou. Some da partida e de tudo o que as pessoas lembravam dele.
function semFarofa95(){
 const v=s?.vida;if(!v||v.semFarofa)return;v.semFarofa=1
 const tem=x=>/farofa/i.test(typeof x==='string'?x:JSON.stringify(x??'')),limpa=l=>{if(Array.isArray(l)&&l.some(tem))l.splice(0,l.length,...l.filter(x=>!tem(x)))}
 if(v.pessoal?.pet?.n==='Farofa')v.pessoal.pet=null
 for(const m of [v.memoria,expansion().threads])for(const l of Object.values(m||{}))limpa(l)
 for(const m of [v.fichas,v.relacao,v.semSinal,v.propostas])for(const k of Object.keys(m||{}))if(tem(m[k]))delete m[k]
 for(const p of [...(v.clique?.posts||[]),...(v.forum?.posts||[])])limpa(p.com)
 for(const d of v.clique?.dm||[])limpa(d.m)
 for(const l of [v.fatos,v.arquivo,v.sementes,v.acertos,v.fila,v.cupula,v.baloes,v.clique?.posts,v.clique?.fila,v.forum?.posts,v.surp?.usadas,republic().news,s.log])limpa(l)
 if(tem(v.rumo))v.rumo='';if(tem(v.assunto))delete v.assunto;if(tem(v.surp?.aberta))delete v.surp.aberta
 const fora=new Set((s.posts||[]).filter(p=>tem(p.text)).map(p=>p.id));if(fora.size)s.posts=s.posts.filter(p=>!fora.has(p.id)&&!fora.has(p.thread)&&!fora.has(p.repostId))
}
// Quem já foi embora aparece de vez em quando, não toda hora: uma janela curta a cada cinco meses.
const ehEx95=f=>['ex','exn'].includes(f?.rel)
function exLivre95(){
 const v=vida(),x=v.exVez??={m:s.m+5,ate:0}
 if(x.ate>Date.now())return true
 if(x.ate){x.ate=0;x.m=s.m+5;return false}
 if(s.m<x.m)return false
 x.ate=Date.now()+120000;return true
}
const gastaEx95=()=>{vida().exVez={m:s.m+5,ate:0}}
const semEx95=()=>vivos95().some(([f])=>ehEx95(f))&&!exLivre95()?vivos95().filter(([f])=>!ehEx95(f)):vivos95()
// Texto que fala da ex fica fora do que a IA lê enquanto não é a vez dela.
function calada95(x){
 const l=s?.vida?.pessoal?.fam?.filter(ehEx95);if(!l?.length)return false
 const t=typeof x==='string'?x:JSON.stringify(x??'');return (l.some(f=>t.includes(f.n.split(' ')[0]))||/\bex[- ](namorad|espos|marid|mulher)/i.test(t))&&!exLivre95()
}
