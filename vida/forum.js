// Sussurro: fórum anônimo. Servidor, vizinho e desafeto contam o que viram, ou inventam.
const SALAS98=['Palácio','Esplanada','Vizinhança','Desabafo'],APELIDOS98=['Garçom_do_3º_andar','crachá.vencido','xerox_quebrada','motorista_calado','tia_do_café','estagiário13','porteiro_noturno','ex_assessora','vizinha_da_quadra','gaveta_funda','terno_emprestado','quem_viu_viu','copo_descartável','ramal_7702','sapato_novo','jardineiro.b']
const forum98=()=>vida().forum??={seq:0,posts:[],inv:0,mes:s.m,visto:0,cheio:0}
const novos98=()=>s?.vida?.forum?.visto||0
const investigar98=()=>{const f=forum98();if(f.mes!==s.m){f.mes=s.m;f.inv=0}return 3-f.inv}
function sussurro98(o){
 const f=forum98(),p={id:++f.seq,ap:o.ap||pick(APELIDOS98),sala:SALAS98.includes(o.sala)?o.sala:pick(SALAS98),t:limpo(o.t,600),v:o.v||3+Math.floor(Math.random()*60),com:o.com||[],at:Date.now(),m:s.m,...(o.boato?{boato:1,real:!!o.real,prova:limpo(o.prova,260)}:{}),...(o.meu?{meu:1}:{})}
 f.posts.unshift(p);if(f.posts.length>40)f.posts.length=40
 if(!$('#forum98'))f.visto=(f.visto||0)+1
 pintarForum98();return p
}
// [sala, texto, é boato, é verdade, o que a apuração mostra, comentários]
const BANCO98=[
 ['Palácio','Trabalho na cozinha. Ele come miojo de madrugada, de pé, olhando para a geladeira aberta. Dá dó.',1,1,'É verdade. A cozinha tem até o sabor preferido separado.',['me identifiquei com um presidente pela primeira vez','galinha ou carne? é importante']],
 ['Esplanada','Tem ministro que marca “reunião externa” toda sexta às 14h. A reunião é no clube.',1,1,'É verdade. O carro oficial foi visto no clube quatro sextas seguidas.',['todo mundo aqui sabe quem é','o motorista até se bronzeou']],
 ['Palácio','Vão trocar metade dos ministros na semana que vem. Vi a lista impressa.',1,0,'É falso. A lista era da festa de amigo secreto.',['meu chefe já está empacotando a planta','fonte: xerox']],
 ['Vizinhança','Moro perto. De madrugada entra um caminhão sem placa no palácio. Toda terça.',1,0,'É falso. O caminhão é do gás e a placa estava suja.',['aliens','é o gás, gente','é o que eles querem que você pense']],
 ['Esplanada','Compraram 300 cadeiras para um prédio que tem 80 funcionários.',1,1,'É verdade. As cadeiras estão em um galpão, ainda no plástico.',['a minha cadeira aqui tem três pés','tem foto?']],
 ['Palácio','A Maya manda mais que ministro. Se ela levanta a sobrancelha, a reunião acaba.',1,1,'É verdade. Ela não nega.',['Maya presidenta','ela me deu bom dia uma vez e eu tremi']],
 ['Desabafo','Passei no concurso há dois anos e ainda não me chamaram. Vou virar meme antes de virar servidor.',0,0,'',['força','três anos aqui']],
 ['Vizinhança','O cachorro da segurança fugiu e passou a tarde no bar da esquina. Foi muito bem tratado.',0,0,'',['ele pagou?','cliente exemplar']],
 ['Palácio','Ele ensaia discurso no banheiro, com voz de galã. A gente escuta tudo.',1,1,'É verdade. O exaustor leva o som para o corredor inteiro.',['queria um áudio','melhor parte do meu turno']],
 ['Esplanada','Dizem que o governo já tem pronto um plano para acabar com o feriado de carnaval.',1,0,'É falso. O documento era um trabalho de faculdade.',['mexeu no carnaval, mexeu comigo','isso derruba qualquer um']],
 ['Desabafo','Meu chefe pediu “sinergia” cinco vezes hoje. Eu contei. Pedi demissão por dentro.',0,0,'',['aqui foi “alinhar”','sinergia 😭']],
 ['Palácio','O gerador do palácio não funciona. Se faltar luz, acabou governo.',1,1,'É verdade. A manutenção estava vencida havia onze meses.',['agora o inimigo sabe também','parabéns pelo segredo, campeão']]]
async function encher98(){
 const f=forum98(),jogo=s;if(Date.now()-(f.cheio||0)<(f.posts.length<3?15000:300000))return
 f.cheio=Date.now();let l=[]
 if(IA.viva()&&f.posts.length)try{
  const par=par95(),r=await IA.json(`Escreva 3 posts de um fórum ANÔNIMO dentro de um jogo sobre a presidência do Brasil. ${REGRAS}
QUEM POSTA: servidor cansado, garçom do palácio, motorista, vizinha, estagiário, ex-assessor ressentido, segurança, gente comum desabafando. Cada um tem apelido engraçado e voz própria.
O PRESIDENTE: ${JSON.stringify(texto95())}
FATOS: ${JSON.stringify(semRombo(vida().fatos.slice(0,10)))}
EQUIPE: ${JSON.stringify(Object.values(s.dev?.staff||{}).slice(0,7).map(p=>p.name))}
${dm97().some(d=>d.m.some(m=>m.eu))?'BASTIDOR: ele anda trocando mensagens no direct com '+dm97().filter(d=>d.m.some(m=>m.eu)).slice(0,2).map(d=>d.n).join(' e ')+(par?', e está com '+par[0].n:'')+'. Alguém pode ter visto.':''}
JÁ APARECEU: ${JSON.stringify(f.posts.slice(0,8).map(p=>p.t.slice(0,70)))}
Pelo menos dois são fofoca que dá para apurar (boato true), e diga se é verdade. Humor, detalhe concreto, exagero de internet. Nada sexual, nenhuma acusação de crime violento, nada constrangedor sobre crianças.
Responda só com JSON: {"posts":[{"apelido":"","sala":"${SALAS98.join('|')}","texto":"até 280 caracteres","boato":true,"verdade":false,"apuracao":"o que se descobre ao investigar, com um detalhe","comentarios":["2 ou 3 respostas anônimas curtas"]}]}`,35000,null,undefined,false,'conversa')
  l=(Array.isArray(r.posts)?r.posts:[]).filter(p=>limpo(p?.texto)&&!falaDeRombo(p.texto)).slice(0,3).map(p=>({ap:limpo(p.apelido,24),sala:p.sala,t:p.texto,boato:p.boato===true&&!!limpo(p.apuracao),real:p.verdade===true,prova:p.apuracao,com:(Array.isArray(p.comentarios)?p.comentarios:[]).map(c=>limpo(c,180)).filter(Boolean).slice(0,3).map(t=>({ap:pick(APELIDOS98),t}))}))
 }catch{}
 if(s!==jogo)return
 if(!l.length){
  const livre=BANCO98.filter(b=>!f.posts.some(p=>p.t===b[1])&&!(f.usados||[]).includes(b[1]));if(!livre.length)f.usados=[]
  l=(livre.length?livre:BANCO98).sort(()=>Math.random()-.5).slice(0,f.posts.length?2:4).map(([sala,t,boato,real,prova,c])=>({sala,t,boato,real,prova,com:c.map(t=>({ap:pick(APELIDOS98),t}))}))
  f.usados=[...(f.usados||[]),...l.map(p=>p.t)].slice(-9)
 }
 for(const p of l)sussurro98(p)
 persist()
}
let sala98=-1,post98=null
function telaForum98(){
 post98=null;forum98().visto=0
 phoneFrame('<div class="topo68 topo98">'+btn('‹','phoneHome()')+'<div><strong>Sussurro</strong><small>Ninguém sabe quem você é. Em tese.</small></div></div><div class="salas98"></div><div id="forum98"></div>'+btn('＋ Sussurrar','escrever98()','novo98'),'forum98')
 pintarForum98(true);encher98()
}
function pintarForum98(forcar=false){
 const el=$('#forum98');if(!el||!forcar&&$('#txt98')?.value.trim())return
 const f=forum98(),y=el.scrollTop,p=post98&&f.posts.find(p=>p.id===post98)
 modal.querySelector('.salas98').innerHTML=['Tudo',...SALAS98].map((n,k)=>'<button aria-pressed="'+(k-1===sala98)+'" onclick="sala98='+(k-1)+';post98=null;pintarForum98(true)">'+n+'</button>').join('')
 el.innerHTML=p?aberto98(p):f.posts.filter(p=>sala98<0||p.sala===SALAS98[sala98]).map(p=>cartao98(p)).join('')||'<p class="vazio98">Silêncio no corredor. Por enquanto.</p>'
 el.scrollTop=y
}
const selo98=p=>p.st==='real'?'<em class="real98">Apurado: verdade</em>':p.st==='falso'?'<em class="falso98">Apurado: mentira</em>':p.boato?'<em>Boato</em>':''
const cartao98=(p,abre=true)=>'<article class="sus98"><div class="quem98"><b>'+escapeText(p.ap)+(p.meu?' (você)':'')+'</b><small>'+p.sala+' · '+faz60(p.at)+'</small>'+selo98(p)+'</div><p '+(abre?'role="button" tabindex="0" onclick="abrir98('+p.id+')"':'')+'>'+escapeText(p.t)+'</p><div class="pe98"><button aria-pressed="'+(p.voto===1)+'" aria-label="Votar a favor" onclick="votar98('+p.id+',1)">▲</button><span>'+p.v+'</span><button aria-pressed="'+(p.voto===-1)+'" aria-label="Votar contra" onclick="votar98('+p.id+',-1)">▼</button>'+(abre?'<button onclick="abrir98('+p.id+')">💬 '+p.com.length+'</button>':'')+(p.boato&&!p.st&&!s.fora?'<button class="apura98" onclick="apurar98('+p.id+')">🔎 É verdade?</button>':'')+'</div></article>'
function aberto98(p){
 return btn('‹ Voltar','post98=null;pintarForum98(true)','volta98')+cartao98(p,false)+(p.st&&p.prova?'<p class="prova98">'+escapeText(p.prova)+'</p>':'')+(p.st&&!p.feito&&!s.fora?'<div class="faz98">'+(p.st==='real'?btn('Assumir e consertar','agir98('+p.id+',0)')+btn('Abafar o caso','agir98('+p.id+',1)'):btn('Desmentir em público','agir98('+p.id+',2)')+btn('Rir e deixar rolar','agir98('+p.id+',3)'))+btn('Descobrir quem escreveu','agir98('+p.id+',4)')+'</div>':'')+(p.fim?'<p class="prova98">'+escapeText(p.fim)+'</p>':'')+'<div class="coms98">'+p.com.map(c=>'<p class="'+(c.eu?'eu98':'')+'"><b>'+escapeText(c.ap)+'</b>'+escapeText(c.t)+'</p>').join('')+(p.esp?'<p>Alguém está digitando…</p>':'')+'</div><form class="livre92" onsubmit="event.preventDefault();comentar98('+p.id+')"><textarea id="txt98" rows="1" maxlength="1000" placeholder="Comentar sem dizer quem é" aria-label="Comentar"></textarea><button aria-label="Enviar">➤</button></form>'
}
function abrir98(id){post98=id;const p=achar98(id);if(p?.esp&&Date.now()-p.esp>60000)delete p.esp;pintarForum98(true);$('#forum98').scrollTop=0}
const achar98=id=>forum98().posts.find(p=>p.id===id)
function votar98(id,n){const p=achar98(id);if(!p)return;p.v+=p.voto===n?-n:n-(p.voto||0);p.voto=p.voto===n?0:n;persist();pintarForum98()}
function apurar98(id){
 const p=achar98(id);if(!p||p.st)return
 if(investigar98()<1)return toast('A ABIN já apurou três boatos neste mês. Ela tem mais o que fazer.')
 forum98().inv++;p.st=p.real?'real':'falso';post98=id;Som.tocar('msg');persist();pintarForum98(true);toast(p.real?'É verdade.':'É mentira.')
}
function agir98(id,k){
 const p=achar98(id);if(!p||p.feito)return;p.feito=1;let g={},t=''
 if(k===0){g={instituicoes:3,trabalhadores:1,congresso:-1};t='Você assumiu e mandou consertar. O fórum ficou sem reação.'}
 else if(k===1){if(Math.random()<.45){g={instituicoes:-4,trabalhadores:-2};t='Tentaram apagar o post. Alguém já tinha salvado, e agora a história é o abafamento.';p.v+=900}else{g={instituicoes:-1};t='O post perdeu força. Quem escreveu parou de aparecer.'}}
 else if(k===2){g={instituicoes:2};t='O desmentido convenceu, com documento e tudo.'}
 else if(k===3){g={estudantes:2};t='Você deixou virar piada. A piada durou mais que o boato.'}
 else if(Math.random()<.5){g={instituicoes:-3};t='A caça ao autor vazou. Viraram camiseta: “quem_viu_viu”.'}
 else{g={congresso:1};t='Era '+pick(['o garçom do terceiro andar','um estagiário entediado','uma ex-assessora magoada','o motorista do turno da noite'])+'. '+pick(['Pediu desculpas e pediu aumento.','Disse que só queria ser ouvido.','Contou mais três histórias, todas boas.'])}
 const ef=mexer92(g);p.fim=t+(ef?' '+ef+'.':'');recordNews('Boato do Sussurro ganha resposta',p.t.slice(0,140)+' '+t,null,'Brasil');Diretor.notar('No fórum anônimo Sussurro circulou: “'+p.t.slice(0,220)+'” ('+(p.real?'verdade':'mentira')+'). '+t);persist();pintarForum98(true)
}
function escrever98(){
 post98=null
 $('#forum98').innerHTML='<div class="novo98f"><p>Sai com apelido inventado. Mas se você escrever do teu jeito, alguém pode reconhecer.</p><select id="sala98s" aria-label="Sala">'+SALAS98.map(n=>'<option>'+n+'</option>').join('')+'</select><textarea id="txt98" rows="6" maxlength="1500" placeholder="Plante uma fofoca, desabafe ou defenda o governo disfarçado" aria-label="Texto"></textarea>'+btn('Publicar sem nome','publicar98()','manda98')+btn('Cancelar',"$('#txt98').value='';pintarForum98(true)",'volta98')+'</div>';$('#forum98').scrollTop=0
}
function publicar98(){
 const t=limpo($('#txt98').value,1500);if(!t)return $('#txt98').focus()
 const f=forum98();f.eu??=pick(APELIDOS98)+Math.floor(Math.random()*90+10)
 const p=sussurro98({ap:f.eu,sala:$('#sala98s').value,t,v:1,meu:1});p.t=t;$('#txt98').value='';Som.tocar('enviar');persist();post98=p.id;pintarForum98(true);reagir98(p,t,true)
}
function comentar98(id){
 const p=achar98(id),t=limpo($('#txt98')?.value,1000),f=forum98();if(!p||!t)return
 f.eu??=pick(APELIDOS98)+Math.floor(Math.random()*90+10);$('#txt98').value='';p.com.push({ap:f.eu+' (você)',t,eu:1});if(p.com.length>24)p.com.shift();Som.tocar('enviar');persist();pintarForum98(true);reagir98(p,t)
}
async function reagir98(p,t,novo=false){
 const jogo=s,f=forum98();p.esp=Date.now();pintarForum98()
 let r=null
 if(IA.viva())try{r=await IA.json(`Fórum anônimo dentro de um jogo. O presidente entrou DISFARÇADO, com apelido, e ${novo?'criou o post':'comentou no post “'+p.t.slice(0,300)+'”'}: ${JSON.stringify(t)}
${REGRAS}
QUEM ELE É DE VERDADE: ${JSON.stringify({nome:s.name,...texto95(),familia:undefined})}
CONVERSA: ${JSON.stringify(p.com.slice(-8).map(c=>[c.ap,c.t.slice(0,200)]))}
Os outros não sabem quem ele é: respondem como anônimos de internet, com ironia, apoio, dúvida ou história parecida. Se o texto entregar que é ele (defende demais o governo, conta detalhe que só ele saberia, fala na primeira pessoa como presidente), alguém desconfia.
Responda só com JSON: {"respostas":["2 a 4 respostas curtas"],"pista":0,"efeito":{"trabalhadores":0,"congresso":0,"instituicoes":0},"votos":0}
pista de 0 a 100: o quanto o texto denuncia quem escreveu. efeito de -2 a 2: só se a fofoca pega. votos de -40 a 300.`,30000,null,undefined,false,'conversa')}catch{}
 if(s!==jogo)return
 const pista=r?entre(r.pista,0,100):/eu (sou|como) (o |a )?president|meu governo|meu mandato|quando eu assumi/.test(normalize(t))?90:/president|governo/.test(normalize(t))?25:8
 let l=(Array.isArray(r?.respostas)?r.respostas:[]).map(x=>limpo(x,220)).filter(x=>x&&!falaDeRombo(x)).slice(0,4)
 if(!l.length)l=[variar('forum',['fonte: arial 12','isso explica muita coisa','trabalho lá e confirmo','trabalho lá e nego','conta mais','esse aí tem cara de assessor','print feito por garantia']),variar('forum2',['subindo','duvido','eu sabia!','alguém chama a tia do café, ela sabe tudo'])]
 for(const x of l){await new Promise(k=>setTimeout(k,900+Math.random()*1300));if(s!==jogo)return;p.com.push({ap:pick(APELIDOS98.filter(a=>a!==f.eu)),t:x});pintarForum98()}
 delete p.esp;p.v+=r?entre(r.votos,-40,300):Math.floor(Math.random()*60)
 const ef=r?mexer92(Object.fromEntries(['trabalhadores','congresso','instituicoes'].map(k=>[k,entre(r.efeito?.[k],-2,2)]))):''
 if(Math.random()*100<pista*.6)desmascarado98(p,t)
 else if(ef)toast('O sussurro correu: '+ef)
 persist();pintarForum98()
}
function desmascarado98(p,t){
 const f=forum98(),velho=f.eu;delete f.eu;p.com.push({ap:'quem_viu_viu',t:'gente… esse '+velho+' é o PRESIDENTE. olha o jeito de escrever'})
 const ef=mexer92({estudantes:2,instituicoes:-3,trabalhadores:-1});recordNews('Presidente usava perfil anônimo','No fórum Sussurro, ele escreveu: “'+t.slice(0,200)+'”.',null,'Brasil')
 naFila92({author:pessoa('Flagra Brasil','Página de flagras','Imprensa'),topic:'Perfil secreto',text:'O perfil anônimo “'+velho+'” era do PRESIDENTE. Olha o que ele escreveu: “'+t.slice(0,170)+'”',when:date(s.m),ia:1,viral:true},900)
 Diretor.notar('Descobriram que o presidente usava um perfil anônimo no fórum Sussurro, onde escreveu: “'+t.slice(0,240)+'”. O país se divide entre rir e se indignar.',true);toast('🎭 Descobriram o teu perfil anônimo'+(ef?' · '+ef:''))
}
// Boato verdadeiro que ninguém tratou cresce e chega ao jornal.
function mesForum98(){
 const f=s.vida.forum;if(!f||s.fora)return
 for(const p of f.posts)if(p.boato&&!p.feito&&s.m-p.m<4)p.v+=40+Math.floor(Math.random()*160)
 const x=f.posts.filter(p=>p.boato&&p.real&&!p.feito&&!p.saiu&&s.m-p.m>=2).sort((a,b)=>b.v-a.v)[0]
 if(x&&Math.random()<.5){x.saiu=1;x.feito=1;const ef=mexer92({instituicoes:-2,trabalhadores:-1});x.fim='Saiu no jornal antes de você agir.';recordNews('O que era sussurro virou manchete',x.t.slice(0,200),null,'Brasil');Diretor.notar('Um boato do fórum anônimo foi confirmado pela imprensa: “'+x.t.slice(0,220)+'”.',true);toast('👂 Um boato do Sussurro saiu no jornal'+(ef?' · '+ef:''))}
}
setInterval(()=>{if(livre96()&&s.vida.pessoal&&forum98().visto<4&&Date.now()-(forum98().cheio||0)>420000)encher98()},9000)

// ---- Paquera com ele comprometido ----
const comprom98=()=>{const p=par95();return p&&['namoro','noivo','conjuge'].includes(p[0].rel)?p:null}
const ABRE98=[['Eu sei que você é casado.','E eu sei que não devia estar escrevendo isso.'],['Oi… essa mensagem se apaga sozinha?','Não? Que pena kkk'],['Só queria dizer que você fica bem de azul.','Pronto. Falei. Tchau.'],['Tua aliança apareceu na foto.','Eu reparei. E mesmo assim tô aqui.'],['Se alguém perguntar, eu errei de contato.','Mas já que você leu… oi.'],['Você parece sozinho naquela casa enorme.','Tô errada?']]
const fiel98=t=>/casad|namorand|comprometid|minha (esposa|mulher|namorada)|meu (marido|namorado)|respeit|nao posso|melhor nao|para de|parar por aqui|estou com alguem|tenho alguem/.test(normalize(t))
// flerte: a última mensagem dele entrou no jogo. Quanto mais conversa, maior o risco.
function risco98(d,t,flerte){
 const c=comprom98();if(!c)return
 const [f,i]=c
 if(!flerte){d.fiel=(d.fiel||0)+1;if(d.fiel===1&&Math.random()<.35)printFiel98(d,t);return}
 d.quente=(d.quente||0)+1;if(t.length>=(d.frase||'').length*.6)d.frase=t
 if(!d.viu&&Math.random()<.22){d.viu=1;mudarAf95(i,-16);puxarAssunto(i,pick([['Quem é '+d.n.split(' ')[0]+'?','Apareceu na tela do teu celular.'],['Teu celular vibrou três vezes no jantar.','Vai me contar ou eu pergunto?']]),null,'urgente')}
 if(!d.print&&Math.random()<Math.min(.5,.06+d.quente*.055))escandalo98(d)
}
function printFiel98(d,t){
 d.print=1;const ef=mexer92({trabalhadores:2,instituicoes:1});mudarAf95(comprom98()[1],8)
 naFila92({author:pessoa('Flagra Brasil','Página de flagras','Imprensa'),topic:'Direct do presidente',text:'Vazou o direct, e ele… foi fiel? Resposta do presidente para '+d.n+': “'+t.slice(0,170)+'”',when:date(s.m),ia:1,viral:true},900)
 d.m.push({t:'Um print desta conversa vazou. Pegou bem para você.',s:1});Diretor.notar('Vazou que o presidente, comprometido, cortou uma paquera no direct: “'+t.slice(0,160)+'”. O povo elogia ou duvida.',true);toast('📸 Vazou que você foi fiel'+(ef?' · '+ef:''))
}
function escandalo98(d,encontro=false){
 const c=comprom98();if(!c||vida().caso?.aberto)return
 const [f,i]=c,frase=encontro?'jantar escondido, fotografado pela janela':d.frase||d.m.findLast(m=>m.eu)?.t||'',casado=f.rel==='conjuge'
 marco115('escandalo','Vaza a paquera com '+d.n,2);d.print=1;const ef=mexer92({trabalhadores:casado?-4:-2,instituicoes:-2,estudantes:-1});mudarAf95(i,encontro?-38:-28)
 vida().caso={aberto:1,n:d.n,frase:limpo(frase,240),par:i,m:s.m,encontro};d.m.push({t:encontro?'O encontro foi fotografado.':'Um print desta conversa vazou.',s:1})
 recordNews('Presidente '+(casado?'casado':'comprometido')+' é flagrado com '+d.n,encontro?'As fotos do jantar rodam o país.':'“'+frase.slice(0,180)+'”, dizia uma das mensagens.',null,'Sociedade')
 naFila92({author:pessoa('Flagra Brasil','Página de flagras','Imprensa'),topic:'Direct do presidente',text:'💣 '+(casado?'CASADO':'COMPROMETIDO')+' e no direct de '+d.n+'. '+(encontro?'Temos as fotos do jantar.':'Olha isso: “'+frase.slice(0,150)+'”')+' #E'+(souEla95()?'OMarido':'AEsposa'),when:date(s.m),ia:1,viral:true},700)
 sussurro98({sala:'Palácio',t:'Eu avisei que aquele celular não parava. O clima no café da manhã hoje estava de cortar com faca.',boato:1,real:1,prova:'É verdade. '+f.n+' saiu da mesa sem tocar no café.'})
 fato('Vazou conversa do presidente, '+(casado?'casado':'comprometido')+' com '+f.n+', com '+d.n)
 Diretor.notar('ESCÂNDALO: vazou a paquera do presidente com '+d.n+', embora ele esteja com '+f.n+'. '+(encontro?'Há fotos de um jantar escondido.':'Uma das mensagens: “'+frase.slice(0,200)+'”.')+' O povo toma partido, faz meme e se indigna.',true)
 puxarAssunto(i,pick([['Eu vi no jornal.','No JORNAL.','Antes de você me contar.'],['Minha mãe me ligou chorando.','Não vem pra casa hoje sem uma explicação.']]),null,'urgente');persist()
 Som.tocar('alerta');toast('💣 Vazou tua conversa com '+d.n+(ef?' · '+ef:''));if(!$('#palco72'))setTimeout(()=>{if(vida().caso?.aberto&&!$('#palco72'))telaCaso98()},1800)
}
function telaCaso98(){
 const x=vida().caso;if(!x?.aberto)return;const f=parente95(x.par)
 show('💣 O país quer explicação','<div class="chama96">'+avatar38(x.par)+'<p><b>'+escapeText(f.n)+' · carinho '+f.af+'%</b>“O que você vai falar para eles? E para mim?”</p></div><p>'+(x.encontro?'As fotos do jantar com '+escapeText(x.n)+' estão em todo lugar.':'A frase que circula: “'+escapeText(x.frase)+'”')+'</p><div class="saidas92">'+btn('<strong>Assumir e pedir perdão</strong><small>Dói agora, cura depois</small>','caso98(0)')+btn('<strong>Dizer que é montagem</strong><small>Se provarem, piora</small>','caso98(1)')+btn('<strong>É assunto particular</strong><small>O país aceita, a casa não</small>','caso98(2)')+'</div>'+btn('Decidir depois','modal.close()','link wide'))
}
function caso98(k){
 const x=vida().caso;if(!x?.aberto)return;const f=parente95(x.par),i=x.par;delete x.aberto;let g,t
 if(k===0){g={trabalhadores:3,instituicoes:2};mudarAf95(i,14);t='Você falou sem papel na mão. Metade perdoou, e em casa pelo menos voltaram a conversar.'}
 else if(k===1&&Math.random()<.6){g={trabalhadores:-3,instituicoes:-4};mudarAf95(i,-15);t=x.n+' publicou o vídeo da tela inteira. Agora é traição e mentira.'}
 else if(k===1){g={trabalhadores:2,instituicoes:-1};mudarAf95(i,4);t='Colou. Quase todo mundo acreditou, menos uma pessoa que dorme no teu quarto.'}
 else{g={trabalhadores:-1,instituicoes:1};mudarAf95(i,-10);t='A imprensa mudou de assunto em três dias. Em casa, o silêncio durou mais.'}
 let fim='';if(!f.fora&&f.af<14){const era=f.rel;f.rel=era==='conjuge'?'ex':'exn';pessoal95().sit=era==='conjuge'?'divorciado':'solteiro';delete pessoal95().bebe;fim=f.n+' foi embora.';anuncio95('Fim: '+f.n+' deixa o presidente depois do escândalo',-2)}
 const ef=mexer92(g);recordNews('O presidente responde sobre '+x.n,t,null,'Sociedade');Diretor.notar('Sobre o caso com '+x.n+', o presidente '+['assumiu e pediu perdão','disse que era montagem','disse que é assunto particular'][k]+'. '+t+' '+fim,true);persist()
 show('Depois da tempestade','<p>'+escapeText(t)+'</p>'+(fim?'<p class="alerta95">'+escapeText(fim)+'</p>':'')+'<p><b>'+(ef||'')+'</b></p>'+btn('Falar com '+escapeText(f.n.split(' ')[0]),'chat37('+i+')','wide')+btn('Seguir','modal.close();render()','gold wide'))
}
// Jantar escondido: o risco é de quase metade.
function escondido98(d){
 if(podeFolga95()<1)return toast('Você já usou as três folgas do mês.')
 show('🤫 Encontro escondido','<p>Você está com '+escapeText(comprom98()[0].n)+'. Se alguém fotografar o jantar com '+escapeText(d.n)+', vira escândalo.</p>'+btn('Ir mesmo assim','lugares111({d:'+d.id+'})','danger wide')+btn('Melhor não','abrirDm97('+d.id+')','gold wide'))
}
function foi98(id){
 const d=achar97(id),p=pessoal95();if(!d||!comprom98()||podeFolga95()<1)return
 p.folgas++;p.energia=clamp(p.energia+8);d.af=clamp(d.af+12);d.quente=(d.quente||0)+2;const pego=!d.print&&Math.random()<.48
 d.m.push({t:'Vocês jantaram escondidos.',s:1},{t:pick(['Cheguei em casa rindo sozinha. Isso é errado, né?','Você é diferente quando ninguém tá olhando.'])});persist()
 show('🕯️ Jantar com '+escapeText(d.n.split(' ')[0]),foto95('jantar',[{eu:1},{n:d.n}])+'<p>'+(pego?'A conversa foi ótima. O flash na janela, nem tanto.':'Ninguém viu. Você voltou para casa ensaiando uma desculpa para o atraso.')+'</p>'+btn('Voltar','abrirDm97('+d.id+')','gold wide'))
 if(pego)setTimeout(()=>{if(s.vida.pessoal===p)escandalo98(d,true)},2500)
}
function cortar98(){
 const d=achar97(aberta97);if(!d||d.esp)return;const c=comprom98()
 responder97(d,'Eu estou com '+c[0].n.split(' ')[0]+'. Obrigado pelo carinho, mas vou parar por aqui.')
}
