// O direct também é do povo: hater, cobrança, pedido, denúncia e fã. Muita gente é a mesma que posta no Pulso.
const TIPO114={hater:['😡','Hater'],cobra:['📢','Cobrança'],pede:['🙏','Pedido de ajuda'],denuncia:['🕵️','Denúncia'],fa:['👏','Apoio'],zoeira:['🤡','Zoeira']}
const ABAS114=[['tudo','Tudo'],['amor','💘 Paquera'],['bravo','😡 Críticas'],['pede','🙏 Pedidos'],['fa','👏 Apoio']]
const NIVEL114=['Todo mundo','Sem haters','Ninguém do povo']
for(const n of ['vo','kelly','tati','marlene'])ELAS89.add(n)
const povo114=()=>clique95().povo??=[]
const nivel114=()=>clique95().nivelPovo??0
const novosPovo114=()=>povo114().reduce((n,d)=>n+(d.novo?1:0),0)
const daAba114=(d,a)=>a==='tudo'||(d.povo?a==='bravo'?['hater','cobra','denuncia'].includes(d.povo):a==='pede'?d.povo==='pede':a==='fa'&&['fa','zoeira'].includes(d.povo):a==='amor')
const GENTE114=[['Cleiton Ramos','Motoboy'],['Dona Ivete','Aposentada'],['Jéssica Prado','Enfermeira'],['Seu Raimundo','Pescador'],['Tati Moreira','Manicure'],['Wellington Cruz','Pedreiro'],['Raíssa Lemos','Universitária'],['Adão Pereira','Caminhoneiro'],['Marlene Dias','Merendeira'],['Kaique Santos','Atendente de telemarketing'],['Professora Lena','Professora'],['Josué Barbosa','Agricultor'],['Bianca Faria','Dona de salão'],['Ozéias Lima','Porteiro'],['Luan Peixoto','Desempregado'],['Vó Neuza','Costureira'],['Rodrigo Sá','Dono de padaria'],['Kelly Nunes','Mãe de três'],['Tonho da Feira','Feirante'],['Débora Paz','Técnica de enfermagem']]
// Quem falou no Pulso há pouco pode bater no direct, com o mesmo nome e o mesmo assunto.
function doPulso114(){
 const v=new Set(povo114().map(d=>d.n)),l=[]
 for(const p of s.posts.slice(0,60)){const a=authors[p.author];if(!a||a[2]!=='Povo'||ehEu95(p.author)||p.repostId||!p.text||v.has(a[0])||/^(memes|flagra|observador|pagina|planalto|canal|#)/.test(normalize(a[0]))||exNome104(a[0])||calada95(p.text)||falaDeRombo(p.text)||daFamilia106(a[0]))continue;v.add(a[0]);l.push({n:a[0],b:a[1],p:p.text})}
 return l
}
function contexto114(){
 const R=republic().regions,k=pick(['saude','educacao','emprego','seguranca']),u=R.reduce((a,b)=>indice105(a,k)<indice105(b,k)?a:b),w=Math.random()<.6?u:pick(R),l=s.laws.filter(l=>l.status==='Em vigor').at(-1)
 return {k,u:w,c:cap105(w),n:TEMAS105[k].n,lei:l&&Math.random()<.5?l.title:''}
}
const FALAS114={
 hater:[c=>['Você é uma vergonha. Pronto, falei.','Em '+c.c+' a '+c.n+' tá um lixo e o senhor postando fotinha.'],c=>['Presidente de rede social!','Larga o celular e vai trabalhar, seu incompetente.'],c=>['Votei em você e me arrependo todo santo dia.','Todo. Santo. Dia.'],c=>c.lei?['Quem foi o gênio que inventou essa “'+c.lei+'”?','Só pode ser piada. E de mau gosto.']:['Eu não te suporto nem no mudo.','Quando você aparece na TV eu troco para o canal da missa.'],c=>['Mentiroso.','É só isso mesmo. Boa noite.']],
 cobra:[c=>['Presidente, cadê a melhora na '+c.n+' em '+c.c+'?','A gente ouviu promessa. Eu quero data.'],c=>['Boa tarde. Sem ofensa, mas quando é que as coisas vão andar aqui em '+c.c+'?','Pago imposto certinho e não vejo voltar nada.'],c=>c.lei?['Li a tal da “'+c.lei+'”.','E quem ganha pouco, como fica? O senhor pensou nisso?']:['Faz dois meses que ligo para tudo que é repartição.','Ninguém resolve. Sobrou o senhor.']],
 pede:[c=>({saude:['Presidente, desculpa incomodar.','Meu pai espera uma cirurgia há oito meses em '+c.c+'. Eu não sei mais para quem pedir.'],educacao:['Oi, presidente. Meu filho está sem vaga na escola em '+c.c+'.','Ele me pergunta todo dia quando vai estudar. Me ajuda?'],emprego:['Presidente, eu tô desempregad@ há um ano em '+c.c+'.','Não quero esmola. O senhor sabe de algum curso, alguma vaga?'],seguranca:['Presidente, minha rua em '+c.c+' não tem um poste aceso.','Minha filha volta da faculdade às onze da noite. Olha por nós.']})[c.k]],
 denuncia:[c=>['Não posso falar meu nome verdadeiro.','Tem obra aqui em '+c.c+' que só existe no papel. Eu trabalho lá e tenho foto.'],c=>['Presidente, tão vendendo vaga na fila em '+c.c+'.','Todo mundo sabe quem é. Se eu falar, perco o emprego.']],
 fa:[c=>['Presidente, só passei para dizer que o senhor tem meu respeito.','Aqui em casa todo mundo torce.'],c=>['Minha avó tem 84 anos e reza pelo senhor toda noite.','Manda um oi para ela? O nome dela é Zilda.'],c=>['Eu não concordo com tudo, mas dessa vez o senhor acertou.','Continua.']],
 zoeira:[c=>['Presidente, uma pergunta séria:','se eu te mandar um pix de 1 real o senhor me devolve em asfalto?'],c=>['Aposto com meu cunhado que o senhor não responde.','Tá valendo uma caixa de cerveja. Ajuda aí.'],c=>['Decreta feriado amanhã, por favor.','Não precisa de motivo. A gente inventa.']]}
const AF114={hater:[4,18],cobra:[24,38],pede:[45,60],denuncia:[36,50],fa:[72,88],zoeira:[50,65]}
function tipoSorte114(){
 const a=approval(),l={hater:nivel114()?0:a<35?5:a<55?3:1.5,cobra:a<50?4:2.5,pede:3.5,denuncia:1,fa:a>60?4:a>40?2:1,zoeira:1.5},t=povo114().slice(0,2).map(d=>d.povo)
 // Ninguém aguenta dois haters seguidos o dia inteiro.
 if(t.includes('hater'))l.hater*=.35
 let r=Math.random()*Object.values(l).reduce((x,y)=>x+y,0);for(const [k,n] of Object.entries(l))if((r-=n)<0)return k
 return 'cobra'
}
let escrevendo114=false
// Uma consulta à IA rende várias mensagens. Elas ficam guardadas e chegam aos poucos.
async function encher114(){
 const c=clique95();if(escrevendo114||!IA.viva()||(c.povoFila??=[]).length>1||Date.now()-(c.povoEm||0)<240000)return
 escrevendo114=true;c.povoEm=Date.now();const jogo=s,l=[0,1,2,3,4].map(tipoSorte114),x=contexto114()
 try{
  const r=await IA.json(`Escreva mensagens que cidadãos comuns mandam no DIRECT do presidente, em uma rede de fotos dentro de um jogo. ${REGRAS}
O PRESIDENTE: ${JSON.stringify({nome:s.name,tratamento:tituloDe(s),aprovacao:approval(),estilo:pessoal95().estilo})}
O QUE ACONTECEU: ${JSON.stringify(semRombo(vida().fatos.slice(0,8)))}
LEIS: ${JSON.stringify(s.laws.slice(-4).map(l=>[l.title,l.status,(l.ementa||'').slice(0,140)]))}
ESTADO COM PROBLEMA: ${JSON.stringify({estado:nomeEst87(provinces.indexOf(x.u.uf)),saude:x.u.health,educacao:x.u.edu,emprego:x.u.jobs,criminalidade:x.u.crime})}
GENTE QUE JÁ POSTOU NO PULSO (use 2 ou 3 delas, com o mesmo nome, jeito e opinião): ${JSON.stringify(doPulso114().slice(0,6))}
ÚLTIMA FOTO DELE: ${JSON.stringify(clique95().posts.find(p=>p.q.eu)?.leg?.slice(0,120)||'nenhuma')}
TIPOS, nesta ordem: ${JSON.stringify(l.map(k=>({hater:'hater xingando, com raiva e deboche',cobra:'cobrança direta de algo concreto',pede:'pedido de ajuda pessoal, com a história em um detalhe',denuncia:'denúncia com medo de se identificar',fa:'apoio sincero',zoeira:'zoeira, pedido absurdo'})[k]))}
Cada pessoa escreve de um jeito: idade, região, erro de digitação, caixa alta, emoji ou nenhum. Xingamento pode ser forte e engraçado, mas sem preconceito, sem ameaça e nada sexual.
Responda só com JSON: {"mensagens":[{"nome":"","bio":"ocupação · cidade","textos":["2 a 4 mensagens curtas em sequência, ou 1 se for seca"],"quer":"o que a pessoa quer de verdade, 1 frase"}]} com ${l.length} itens na ordem dos tipos.`,35000,null,1800,false,'conversa')
  if(s!==jogo)return
  ;(Array.isArray(r.mensagens)?r.mensagens:[]).slice(0,l.length).forEach((m,j)=>{const t=(Array.isArray(m?.textos)?m.textos:[]).map(t=>limpo(t,280)).filter(t=>t&&!falaDeRombo(t)).slice(0,3),n=limpo(m?.nome,30);if(t.length&&n&&!daFamilia106(n)&&!calada95(n+' '+t.join(' ')))c.povoFila.push({k:l[j],n,b:limpo(m.bio,40)||'Brasil',t,q:limpo(m.quer,160),tema:x.k,uf:x.u.uf})})
  persist()
 }catch{}finally{escrevendo114=false}
}
function chegaPovo114(tipo=null){
 const c=clique95(),l=povo114(),ja=new Set(l.map(d=>d.n));let m=null
 while(!tipo&&c.povoFila?.length&&!m){const q=c.povoFila.shift();if(!ja.has(q.n)&&!(nivel114()===1&&q.k==='hater'))m=q}
 if(!m){
  const k=tipo||tipoSorte114(),x=contexto114(),pul=['hater','cobra','fa'].includes(k)&&Math.random()<.5?doPulso114()[0]:null,g=pul?[pul.n,pul.b]:pick(GENTE114.filter(([n])=>!ja.has(n)))||GENTE114[0],usadas=c.povoUso??=[]
  const op=FALAS114[k].map(f=>f(x)),t=op.find(t=>!usadas.includes(t[0]))||pick(op);usadas.unshift(t[0]);usadas.length=Math.min(16,usadas.length)
  m={k,n:g[0],b:pul?g[1]:g[1]+' · '+x.c,t:pul?['Eu já falei no Pulso e vou falar aqui também: “'+pul.p.replace(/\s+/g,' ').slice(0,110)+'”',k==='fa'?'Conta comigo.':'Quero ver se aqui você responde.']:t,q:'',tema:x.k,uf:x.u.uf}
 }
 const [a,b]=AF114[m.k],post=c.posts.find(p=>p.q.eu&&Date.now()-p.at<1500000),ms=m.t.map(t=>({t:gen111(t,m.n)}));if(post&&['hater','fa','zoeira'].includes(m.k)&&Math.random()<.35)ms[0].post={leg:post.leg,cena:post.cena}
 const d={id:c.dmSeq=(c.dmSeq||0)+1,povo:m.k,n:m.n,b:m.b,q:m.q,tema:m.tema,uf:m.uf,af:a+Math.floor(Math.random()*(b-a)),m:ms,novo:1,at:Date.now(),mes:s.m}
 // Só guarda as mais recentes; quem está em conversa fica.
 l.unshift(d);if(l.length>18){const i=l.findLastIndex(d=>d.id!==aberta97&&!d.m.some(m=>m.eu));l.splice(i>8?i:l.length-1,1)}
 persist();pintar97();if($('#clique95'))Som.tocar('msg');return d
}
// ---- Conversa ----
const opcoes114=d=>(d.povo==='pede'||d.povo==='cobra'||d.povo==='denuncia')&&!d.feito?btn(d.povo==='denuncia'?'🕵️ Mandar investigar':'🤝 Resolver o caso','resolve114()'):''
const topoPovo114=d=>TIPO114[d.povo][0]+' '+(d.virou?'Mudou de ideia':TIPO114[d.povo][1])+' · '+(d.af<15?'com ódio de você':d.af<35?'irritação':d.af<60?'desconfiança':d.af<80?'simpatia':'do teu lado')
const calmo114=t=>/desculp|entendo|obrigad|vou (ver|resolver|olhar|cuidar|ajudar)|razao|me conta|sinto muito|abraco|respeito|conte comigo|prometo|vamos resolver|manda/.test(normalize(t))
const SEGUE114={bom:['Hmm. Isso eu não esperava ouvir.','Tá certo. Vou cobrar, mas com menos raiva.','Olha… obrigado por ler até o fim.','Se fizer metade disso, já ajuda.','Assim dá para conversar.'],meio:['Sei.','Vou esperar para ver.','E na prática, muda o quê?','Tá. Mas quando?','Hm.']}
const RES114={
 hater:{bom:['Ué. Você respondeu de verdade?','Continuo brav@. Mas esperava um robô.'],meio:['Blá blá blá. Quero ver fazer.','Resposta pronta de assessor.'],mau:['OLHA o jeito que o presidente fala com o povo!','Printei. Obrigado pelo conteúdo.']},
 cobra:{bom:['Tá. Vou acreditar desta vez.','Mas eu anoto data, viu.'],meio:['Isso eu já ouvi antes.','Quero saber quando.'],mau:['Então é assim que o senhor trata quem paga o teu salário?']},
 pede:{bom:['Nossa, eu tô tremendo aqui. Obrigad@.','Ninguém nunca tinha me respondido.'],meio:['Obrigad@ por responder.','Mas e o meu caso, o que eu faço?'],mau:['Eu só pedi ajuda.','Deixa pra lá.']},
 denuncia:{bom:['Confio no senhor. Vou mandar o que eu tenho.'],meio:['Promete que meu nome não aparece?'],mau:['Eu sabia que era melhor ficar quiet@.']},
 fa:{bom:['AAAA ele respondeu!!','Vou emoldurar essa conversa.'],meio:['Já ganhei meu dia.'],mau:['Poxa. Eu defendia o senhor.']},
 zoeira:{bom:['KKKKKK o homem é gente boa','Meu cunhado tá pagando a cerveja agora.'],meio:['Respondeu, mas sem graça kkk'],mau:['Credo, que mau humor.']}}
async function responder114(d,t,deNovo=false,extra={}){
 const jogo=s;if(!deNovo){d.m.push({t,eu:1,...extra});delete d.cob}if(d.m.length>40)d.m.splice(0,d.m.length-40);d.esp=1;d.at=Date.now();Som.tocar('enviar');falas97();persist()
 const grosso=OFENSA95.test(normalize(t)),bom=!grosso&&calmo114(t);let r=null
 if(IA.viva())try{r=await IA.json(`Direct de uma rede de fotos em um jogo. Um cidadão comum conversa com o presidente. Responda como essa pessoa. ${REGRAS}
QUEM VOCÊ É: ${d.n}, ${d.b}. ${({hater:'Você detesta o presidente e xinga com deboche.',cobra:'Você cobra uma coisa concreta.',pede:'Você precisa de ajuda e tem vergonha de pedir.',denuncia:'Você quer denunciar algo e tem medo.',fa:'Você gosta dele.',zoeira:'Você está de zoeira.'})[d.povo]} ${d.q?'O que quer de verdade: '+d.q:''} ${d.feito?'ELE JÁ RESOLVEU O TEU CASO.':''}
SIMPATIA POR ELE AGORA (0 a 100): ${d.af}. SITUAÇÃO: ${JSON.stringify({aprovacao:approval(),estado:d.uf&&nomeEst87(provinces.indexOf(d.uf)),fatos:semRombo(vida().fatos.slice(0,5))})}
CONVERSA: ${JSON.stringify(d.m.filter(m=>!m.s).slice(-12).map(m=>[m.eu?'presidente':'você',texto111(m)]))}
Reaja à ÚLTIMA mensagem dele como gente de verdade. Ninguém muda de opinião só com simpatia: precisa de respeito, resposta concreta ou humor certeiro. Se ele foi grosso, piora. Um hater pode continuar hater, ficar sem graça ou admitir um ponto. Sem preconceito, sem ameaça, nada sexual.
Responda só com JSON: {"mensagens":["1 a 3 mensagens curtas"],"simpatia":0,"publica":"o que essa pessoa posta no Pulso mostrando a resposta do presidente, só se a resposta foi marcante, boa ou péssima; senão vazio"}
simpatia: mudança de -20 a 15.`,30000,null,800,false,'conversa')}catch{}
 if(s!==jogo)return
 // Com IA ligada, ninguém responde frase pronta: espera o sinal voltar.
 if(!r&&IA.tem()){d.esp=0;d.pend=t||'[foto]';persist();if(aberta97===d.id)falas97();return}
 delete d.pend;let ms=(Array.isArray(r?.mensagens)?r.mensagens:[]).map(x=>limpo(x,280)).filter(x=>x&&!falaDeRombo(x)).slice(0,4)
 const repetiu=!r&&t&&d.m.filter(m=>m.eu&&normalize(m.t)===normalize(t)).length>1,dito=x=>d.m.some(m=>!m.eu&&m.t===x)
 if(!ms.length){ms=(repetiu?['O senhor já disse isso.']:RES114[d.povo][grosso?'mau':bom?'bom':'meio'].map(x=>gen111(x,d.n)));if(ms.some(dito))ms=[pick((bom?SEGUE114.bom:SEGUE114.meio).filter(x=>!dito(x)))||'Tá.']}
 const n=r&&Number.isFinite(+r.simpatia)?entre(r.simpatia,-20,15):grosso?-18:repetiu?-3:bom?11:2;d.af=clamp(d.af+n)
 await new Promise(k=>setTimeout(k,700+Math.random()*900));if(s!==jogo)return
 if(!await soltaDm122(d,ms,jogo))return;delete d.esp;d.at=Date.now()
 if(aberta97!==d.id||!$('#fala97')){d.novo=1;toast('💬 '+d.n+' respondeu no direct')}else Som.tocar('msg')
 const pub=limpo(r?.publica,260);if(!d.print&&(pub?n<=-8||n>=8||Math.random()<.25:grosso?Math.random()<.6:bom&&Math.random()<.2))print114(d,t,n,pub)
 if(!d.virou&&d.af>=55&&['hater','cobra'].includes(d.povo)){d.virou=1;d.m.push({t:d.n.split(' ')[0]+' mudou de ideia sobre você.',s:1});mexer92({trabalhadores:1});naFila92({author:pessoa(d.n,d.b,'Povo'),topic:'Direct do presidente',text:pick(['Eu xinguei o presidente e ele me respondeu com educação. Fiquei sem graça, confesso.','Continuo de olho, mas hoje ele me ouviu. Dou o braço a torcer.']),when:date(s.m),ia:1},9000)}
 if(d.af<=2&&n<0&&!d.fim){d.fim=1;d.m.push({t:d.n.split(' ')[0]+' te bloqueou.',s:1})}
 persist();pintar97();if(aberta97===d.id)falas97()
}
// A resposta do presidente pode virar print. O que ele escreve importa.
function print114(d,t,n,texto=''){
 d.print=1;const bom=n>=0,ef=mexer92(bom?{trabalhadores:2,estudantes:1}:{trabalhadores:-2,instituicoes:-2})
 naFila92({author:pessoa(d.n,d.b,'Povo'),topic:'Direct do presidente',text:texto||(bom?'Gente, o presidente ME RESPONDEU: “'+t.slice(0,130)+'”. Tô passad@.'.replace('@',ela89(d.n)?'a':'o'):'Olha como o presidente responde o povo no direct: “'+t.slice(0,130)+'”. Compartilha.'),when:date(s.m),ia:1,viral:true},3500)
 d.m.push({t:'Esta conversa foi parar no Pulso.',s:1});Diretor.notar('Vazou no Pulso a resposta do presidente no direct a '+d.n+' ('+d.b+'): “'+t.slice(0,180)+'”. '+(bom?'Pegou bem.':'Pegou muito mal.'),true);toast('📸 Tua resposta foi parar no Pulso'+(ef?' · '+ef:''))
}
const casos114=()=>{const c=clique95();if(c.casoMes!==s.m){c.casoMes=s.m;c.casos=0}return 3-c.casos}
function resolve114(){
 const d=achar97(aberta97);if(!d||d.esp||d.feito)return
 if(casos114()<1)return toast('A equipe já cuidou de três casos neste mês.')
 clique95().casos++;d.feito=1;const u=uf84(Math.max(0,provinces.indexOf(d.uf))),k={saude:'health',educacao:'edu',emprego:'jobs',seguranca:'crime'}[d.tema]||'pop',r={saude:'m4',educacao:'m2',emprego:'m3',seguranca:'m1'}[d.tema],m=s.dev?.staff?.[r]?.name
 d.m.push({t:d.povo==='denuncia'?'Você mandou investigar, sem revelar o nome.':(m||'A Maya')+' recebeu o caso e vai ligar hoje.',s:1})
 if(d.povo==='denuncia'){s.dev.risk=Math.max(0,(s.dev.risk||0)-6);s.a[6]=clamp(s.a[6]+1)}else{u[k]=clamp(u[k]+(k==='crime'?-2:2));u.pop=clamp(u.pop+2)}
 d.af=clamp(d.af+22);fato((d.povo==='denuncia'?'Mandou apurar uma denúncia recebida no direct em ':'Resolveu pelo direct o caso de '+d.n+' em ')+u.uf)
 d.m.push({t:gen111(d.povo==='denuncia'?'Obrigad@. Pela primeira vez alguém ouviu.':d.povo==='pede'?'Me ligaram AGORA. Eu tô chorando no meio da rua. Deus te pague.':'Me ligaram aqui. Retiro metade do que eu falei. Metade.',d.n)});d.at=Date.now()
 if(!d.print&&d.povo!=='denuncia'&&Math.random()<.4)print114(d,'caso resolvido',10,'Pedi ajuda no direct do presidente e hoje me ligaram para resolver. Ainda não acredito.')
 persist();falas97();Som.tocar('vitoria');abrirDm97(d.id)
}
// Quem foi lido e não teve resposta repara.
function mesPovo114(){
 if(s.fora||!s.vida.clique)return
 const c=clique95();c.povo=povo114().filter(d=>d.id===aberta97||s.m-d.mes<(d.m.some(m=>m.eu)?10:4))
 const d=c.povo.find(d=>d.visto&&!d.m.some(m=>m.eu)&&!d.cob&&!d.fim&&d.povo!=='zoeira');if(!d)return
 d.cob=1;d.novo=1;d.at=Date.now();d.af=clamp(d.af-6);d.m.push({t:{hater:'Visualizou e não respondeu. Típico.',cobra:'Apareceu “visto” aqui. Tô esperando.',pede:'Vi que o senhor leu. Se puder, me responde? Qualquer coisa já ajuda.',denuncia:'O senhor leu? Preciso saber se posso confiar.',fa:'Ele visualizou!!! Já valeu.'}[d.povo]})
}
setInterval(()=>{
 if(!livre96()||!s.vida.pessoal||nivel114()===2)return
 const c=clique95();c.povoProx??=Date.now()+120000
 if(!document.hidden&&Date.now()>c.povoProx-60000)encher114()
 const e=povo114().find(d=>d.pend&&!d.esp&&!d.fila);if(e&&IA.viva()&&Date.now()-e.at>15000)return void responder114(e,e.pend,true)
 if(Date.now()<c.povoProx||novosPovo114()>=5)return
 // Quem aparece mais nas redes recebe mais mensagem.
 const post=c.posts.find(p=>p.q.eu),quente=post&&Date.now()-post.at<600000
 c.povoProx=Date.now()+(quente?70+Math.random()*70:170+Math.random()*190)*1000;chegaPovo114()
},3000)
