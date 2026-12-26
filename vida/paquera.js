// Direct do Clique: quem se interessa pelo presidente solteiro puxa conversa. Todos adultos, paquera leve.
const FAS97=[[['Bruna Falcão','Modelo e DJ',29,'provocadora, segura, debochada'],['Carol Menezes','Dentista',32,'direta, divertida, cansada de homem enrolado'],['Isabela Fontes','Atriz de novela',34,'charmosa, dramática, adora atenção'],['Tainá Rocha','Personal trainer',30,'competitiva, brincalhona, acorda às cinco'],['Priscila Amaral','Advogada',37,'afiada, irônica, ganha qualquer discussão'],['Yasmin Torres','Comissária de bordo',31,'viajada, leve, manda foto de aeroporto'],['Letícia Bastos','Cantora de forró',33,'calorosa, engraçada, faz verso na hora'],['Helena Duarte','Médica plantonista',36,'inteligente, sem tempo, humor de plantão'],['Rebeca Lins','Empresária da moda',39,'elegante, ambiciosa, gosta de mandar'],['Vitória Sena','Bombeira',32,'corajosa, prática, ri de tudo'],['Gabi Moreno','Streamer',28,'rápida, cheia de meme, sincera demais'],['Sofia Brandão','Historiadora',35,'culta, misteriosa, faz perguntas difíceis']],[['Felipe Falcão','Ator de novela',33,'charmoso, vaidoso, engraçado'],['Thiago Menezes','Dentista',35,'direto, divertido, bom ouvinte'],['Caio Fontes','Cozinheiro',32,'criativo, romântico, bagunceiro'],['Murilo Rocha','Personal trainer',31,'competitivo, brincalhão'],['Daniel Amaral','Advogado',38,'irônico, elegante, afiado'],['Leandro Torres','Piloto',40,'viajado, calmo, fala pouco'],['Vinícius Bastos','Cantor de forró',34,'caloroso, faz verso na hora'],['Otávio Duarte','Médico plantonista',37,'inteligente, sem tempo, humor seco']]]
const ABRE97=[['Eu jurei que não ia mandar mensagem.','Mandei.'],['Presidente, pergunta séria:','você sorri assim sempre ou só na foto?'],['Vi tua foto três vezes hoje.','Na quarta achei melhor mandar oi kkk'],['Você tem cara de quem não sabe dançar.','Me prova que eu estou errada?'],['Oi, tudo bem? Meio aleatório isso kkk','Só queria saber se você é legal mesmo.'],['Minhas amigas apostaram que você não responde.','Me ajuda a ganhar essa?'],['Te vi na TV hoje.','A gravata estava torta. Alguém precisa cuidar disso.'],['Solteiro, é?','O Brasil inteiro sabe. Eu só fui a mais corajosa.']]
const VOLTA97=['Hahaha gostei. E o que você faz quando ninguém está filmando?','Olha só, ele responde! Já tô contando pras minhas amigas kkk','Hmm, boa. Agora me conta algo que não tá na internet sobre você','Você é mais engraçado aqui do que na TV.','Tá, me convenceu um pouquinho. Só um pouquinho.','E se eu te chamasse para um café, o segurança senta junto?']
const dm97=()=>clique95().dm??=[]
const livre97=()=>['solteiro','divorciado','viuvo'].includes(pessoal95().sit)&&!par95()
const novasAmor97=()=>dm97().reduce((n,d)=>n+(d.novo?1:0),0),novas97=()=>novasAmor97()+novosPovo114()
// Quem procura: 0 mulheres, 1 homens, 2 todos. Muda em "Ajustar".
const gosto97=()=>clique95().gosto??(souEla95()?1:0)
function chega97(){
 const c=clique95(),l=dm97(),g=gosto97(),ja=new Set([...l.map(d=>d.n),...pessoal95().fam.map(f=>f.n),...(c.dmFora||[])])
 const q=(g===2?[...FAS97[0],...FAS97[1],...SOLT95[0],...SOLT95[1]]:[...FAS97[g],...SOLT95[g]]).filter(p=>!ja.has(p[0]))
 if(!q.length){c.dmFora=[];return}
 const [n,b,id,j]=pick(q),ela=ela89(n),usadas=l.map(d=>d.m[0]?.t),banco=comprom98()?ABRE98:ABRE97,sobra=banco.filter(a=>!usadas.includes(a[0])),ab=pick(sobra.length?sobra:banco)
 // De vez em quando a pessoa quer outra coisa. O jogador descobre conversando.
 const d={id:c.dmSeq=(c.dmSeq||0)+1,n,b,idade:id,j,af:30+Math.floor(Math.random()*15),x:Math.random()<.18?pick(['quer uma história exclusiva para vender para a imprensa','quer que ele ajude a empresa da família']):'',m:ab.map(t=>({t:ela?t:t.replace('errada','errado').replace('a mais corajosa','o mais corajoso')})),novo:1,at:Date.now()}
 l.unshift(d);while(l.length>9){const v=l.pop();(c.dmFora??=[]).push(v.n)}
 const p=c.posts.find(p=>p.q.eu);if(p&&p.com.length<20&&Math.random()<.6)p.com.push({q:{n,bio:b},t:pick(['😍','Solteiro por quê, gente?','Assim fica difícil não votar.','Que sorriso, presidente.','Responde o direct 👀'])})
 Som.tocar('msg');persist();toast('💌 '+n+' te mandou um direct no Clique');pintar97();return d
}
function pintar97(){const b=$('#dm97');if(b){const n=novas97();b.innerHTML='💌'+(n?'<i>'+n+'</i>':'')}if($('#lista97'))listaDm97();if($('#fala97'))falas97()}
let aberta97=null
const topo97=(t,x,volta)=>'<div class="topo68 topo95">'+btn('‹',volta)+'<div><strong>'+t+'</strong><small>'+x+'</small></div></div>'
function telaDm97(){aberta97=null;phoneFrame(topo97('Direct','Quem te mandou mensagem','telaClique(0)')+'<div id="clique95"><div id="lista97"></div></div>','clique95');listaDm97()}
let abaDm114='tudo'
function listaDm97(){
 const todas=[...dm97(),...povo114()].sort((a,b)=>b.at-a.at),l=todas.filter(d=>daAba114(d,abaDm114))
 $('#lista97').innerHTML='<div class="abas114">'+ABAS114.map(([k,t])=>{const n=todas.filter(d=>d.novo&&daAba114(d,k)).length;return '<button aria-pressed="'+(abaDm114===k)+'" onclick="abaDm114=\''+k+'\';listaDm97()">'+t+(n&&k!=='tudo'?' <em>'+n+'</em>':'')+'</button>'}).join('')+'</div>'+l.map(d=>'<button class="fam95 dm97" onclick="abrirDm97('+d.id+')">'+rosto97(d)+'<span><strong>'+escapeText(d.n)+(d.povo?' '+TIPO114[d.povo][0]:', '+d.idade)+(d.novo?'<em>nova</em>':'')+'</strong><small>'+escapeText((d.m.at(-1).eu?'Você: ':'')+resumo111(d.m.at(-1)).slice(0,70))+'</small></span></button>').join('')+(l.length?'':'<p class="vazio95">'+(abaDm114!=='tudo'&&abaDm114!=='amor'?'Ninguém por aqui ainda.':livre97()?'Nenhuma mensagem ainda. Poste uma foto e espere.':'Você está com alguém, mas isso não impede ninguém de tentar.')+'</p>')+'<details class="ajuste97"><summary>Ajustar quem te procura</summary><p>Paquera</p>'+['Mulheres','Homens','Todos','Ninguém'].map((n,k)=>btn((gosto97()===k?'✓ ':'')+n,'clique95().gosto='+k+';persist();listaDm97()')).join('')+'<p>População</p>'+NIVEL114.map((n,k)=>btn((nivel114()===k?'✓ ':'')+n,'clique95().nivelPovo='+k+';persist();listaDm97()')).join('')+'</details>'
}
const rosto97=d=>'<span class="face38">'+retrato89(d.n,{roupa:'casual',idade:d.povo?/aposent|vo |dona |seu |avo/.test(normalize(d.n+' '+d.b))?.85:semente89(d.n)%7/10:.25})+'</span>'
const achar97=id=>dm97().find(d=>d.id===id)||povo114().find(d=>d.id===id)
function abrirDm97(id){
 const d=achar97(id);if(!d)return telaDm97()
 // Se o jogo fechou no meio de uma resposta, a conversa não fica presa.
 if(d.esp&&Date.now()-d.at>45000)delete d.esp
 aberta97=id;delete d.novo;if(d.povo)d.visto=1;persist()
 phoneFrame(topo97(escapeText(/^(v[óo]|dona|seu|professora?|dr\.?a?)$/i.test(d.n.split(' ')[0])?d.n:d.n.split(' ')[0]),escapeText(d.b)+(d.povo?'':' · '+d.idade+' anos'),'telaDm97()')+'<div id="clique95" class="conversa97"><div id="fala97"></div></div><div class="op97">'+(d.povo?opcoes114(d):btn('🕯️ Chamar para sair','sair97()')+(comprom98()?btn('🙅 Cortar: tenho alguém','cortar98()'):btn('📱 Passar meu número','numero97()')))+btn('📷 Foto','mandaFoto111()')+btn('🎤 Áudio','mandaAudio111()')+btn('Bloquear','bloquear97()')+'</div><form class="livre92 manda97" onsubmit="event.preventDefault();mandar97()"><textarea id="txt97" rows="1" maxlength="1000" placeholder="Mensagem" aria-label="Mensagem"></textarea><button aria-label="Enviar">➤</button></form>','clique95')
 falas97()
}
function falas97(){
 const d=achar97(aberta97),el=$('#fala97');if(!d||!el)return
 el.innerHTML='<div class="quem97">'+rosto97(d)+'<b>'+escapeText(d.n)+'</b><small>'+escapeText(d.b)+'</small>'+(d.povo?'<span>'+topoPovo114(d)+'</span>':'<span title="Interesse">'+'❤️'.repeat(Math.max(1,Math.round(d.af/20)))+'</span>')+'</div>'+d.m.map((m,k)=>bolha111(m,k,d)).join('')+(d.esp?'<p class="esp97">digitando…</p>':d.pend?'<p class="sis97">sem sinal · responde quando voltar</p>':'')
 $('#clique95').scrollTop=1e6
}
function mandar97(){
 const d=achar97(aberta97),t=limpo($('#txt97')?.value,1000);if(!d||!t||d.esp&&modo122()<1)return
 $('#txt97').value='';if(modo122()<1)responder97(d,t);else esperaDm122(d,t)
}
async function responder97(d,t,deNovo=false,extra={}){
 delete d.fila;if(d.povo)return responder114(d,t,deNovo,extra)
 const jogo=s,par=par95();if(!deNovo){d.m.push({t,eu:1,...extra});d.cob=0}if(d.m.length>40)d.m.splice(0,d.m.length-40);d.esp=1;d.at=Date.now();Som.tocar('enviar');falas97()
 let r=null
 if(IA.viva())try{
  const f=fichaSeca99(d.n),txt=await IA.conversa({sistema:`Direct de uma rede de fotos dentro de um jogo. Seja esta pessoa por inteiro. ${FICCAO99}
VOCÊ É: ${d.n}, ${d.idade} anos, ${d.b}. Jeito: ${d.j}. ${f.passado} Mania: ${f.mania} Medo: ${f.medo}
Você se interessou por ele e puxou papo. ${d.x?'SEGREDO (não conte, mas deixe escapar pistas): '+d.x+'.':'Seu interesse é sincero.'} Interesse agora: ${d.af} de 100.${d.vp?' NA TUA VIDA AGORA: '+gen111(d.vp.t,d.n)+'.':''} Lugar que você adora (dê pista, não entregue): ${LUGARES111[adora111(d.n)][0].toLowerCase()}.
QUEM ELE É: ${JSON.stringify({...texto95(),familia:undefined,nome:s.name})}. ${comprom98()&&par[0].pub!==false?'ELE É '+(par[0].rel==='conjuge'?'CASADO':'COMPROMETIDO')+' COM '+par[0].n+', isso é público e você sabe. Mesmo assim ficou curiosa: mistura culpa, provocação e vontade de saber se ele é feliz. Se ele cortar, respeite ou fique sem graça.':''}
${d.enc?'Vocês já saíram '+d.enc+' vez(es).':'Vocês ainda não se conhecem pessoalmente.'} VOCÊ LEMBRA: ${JSON.stringify(d.lembra||[])}
O que aparece entre colchetes é foto, áudio ou reação: comente como quem viu ou ouviu.
${FLERTE97}
${FALA99}
Você pode perder o interesse se ele for chato, grosso ou convencido.
FORMATO: só o texto das mensagens, de 2 a 4 mensagens curtas, uma por linha, como quem vai digitando e mandando aos pedaços. Varie a quantidade. Uma só apenas quando a pessoa seria seca ou o papo é só um oi. Sem nome, sem aspas, sem narração.`,turnos:turnos99(d.m.filter(m=>!m.s).map(m=>({eu:m.eu,t:texto111(m)})))})
  if(/^\s*(```json\s*)?\{/.test(txt))r=IA.ler(txt)
  else{
   r={mensagens:linhas99(txt,d.n,false,d.m.filter(m=>!m.eu).map(m=>m.t)).map(m=>m.t)}
   const m=await IA.json(`Conversa de paquera em um jogo. Avalie só a ÚLTIMA mensagem dele: ${JSON.stringify(texto111({t,...extra}))}
CONVERSA: ${JSON.stringify(d.m.filter(m=>!m.s).slice(-6).map(m=>[m.eu?'ele':d.n,m.t]))}
Responda só com JSON: {"interesse":0,"flerte":false,"lembrar":"","foto":"","audio":false,"reage":""} com interesse de -20 (grosso, chato, desrespeitoso) a 12 (encantou). flerte é true se ele paquera de volta, dá corda ou esconde que tem alguém; false se é só educado ou corta. lembrar: um fato pessoal novo que ELE contou, ou vazio. foto: se combinar com a resposta dela mandar uma foto agora (no máximo 1 em cada 5), uma destas cenas: selfie, comida, praia, caminhada, cinema, festa, viagem, pet; senão vazio. audio: true só se a resposta soar como áudio (raro). reage: ${EMO111.join(' ')} se ela reagiria à mensagem dele, ou vazio.`,15000,null,400,true,'conversa').catch(()=>null)
   if(m)Object.assign(r,m)
  }
 }catch{}
 // Sem IA no momento: a mensagem fica entregue e a resposta vem quando o sinal voltar.
 if(s===jogo&&!r&&IA.tem()){d.esp=0;d.pend=t;persist();if(aberta97===d.id)falas97();return}
 delete d.pend
 if(s!==jogo)return
 const n=normalize(t),grosso=OFENSA95.test(n)||/nude|pelad|gostosa|transar|sexo/.test(n),ms=(Array.isArray(r?.mensagens)?r.mensagens:[]).map(x=>limpo(x,260)).filter(x=>x&&!falaDeRombo(x)).slice(0,4)
 if(!ms.length)ms.push(extra.foto?pick(FOTORES111):grosso?'Opa. Assim não. Achei que você era diferente.':d.m.filter(m=>m.eu).length<3?variar('dm'+d.id,VOLTA97):reservaAmor97('dm'+d.id,t,d.n)[0])
 d.af=clamp(d.af+(r&&r.interesse!=null?entre(r.interesse,-20,12):grosso?-20:5+Math.floor(Math.random()*4)))
 await new Promise(k=>setTimeout(k,700+Math.random()*900));if(s!==jogo)return
 if(!await soltaDm122(d,mimos111(d,r,ms),jogo))return;delete d.esp;d.at=Date.now()
 if(aberta97!==d.id||!$('#fala97')){d.novo=1;toast('💌 '+d.n+' respondeu')}else Som.tocar('msg')
 if(d.af<8){d.m.push({t:d.n.split(' ')[0]+' perdeu o interesse e parou de responder.',s:1});d.fim=1}
 // Comprometido, cada resposta que entra no jogo aumenta o risco.
 if(comprom98())risco98(d,t,!/vou parar por aqui/i.test(t)&&(r&&typeof r.flerte==='boolean'?r.flerte:!fiel98(t)))
 else if(par&&!d.viu){d.viu=1;mudarAf95(par[1],-10);puxarAssunto(par[1],['Fiquei sabendo que você anda conversando com a '+d.n.split(' ')[0]+'.','Tudo bem. Só achei que era só comigo.'],null,'urgente')}
 // Quem conversa com todo mundo ao mesmo tempo acaba em print.
 const papo=dm97().filter(q=>q.m.filter(m=>m.eu).length>2)
 if(!comprom98()&&(papo.length>2||d.x)&&!d.print&&d.m.filter(m=>m.eu).length>3&&Math.random()<(d.x?.16:.07))print97(d)
 persist();pintar97()
}
function print97(d){
 d.print=1;const f=d.m.filter(m=>m.eu).sort((a,b)=>b.t.length-a.t.length)[0]?.t||'',ef=mexer92({trabalhadores:-1,estudantes:1,instituicoes:-1})
 naFila92({author:pessoa('Flagra Brasil','Página de flagras','Imprensa'),topic:'Direct do presidente',text:'VAZOU o direct do presidente com '+d.n+': “'+f.slice(0,170)+'” #DirectPresidencial',when:date(s.m),ia:1,viral:true},900)
 recordNews('Vaza o direct do presidente','Conversa com '+d.n+' circula nas redes: “'+f.slice(0,160)+'”.',null,'Sociedade');Diretor.notar('Vazou um print da paquera do presidente com '+d.n+' no direct: “'+f.slice(0,200)+'”. O povo ri, torce ou critica.',true)
 d.m.push({t:'Um print desta conversa vazou.',s:1});toast('📸 Vazou print do teu direct'+(ef?' · '+ef:''))
}
const fala97=(d,t)=>{d.m.push({t});falas97();persist()}
function sair97(){
 const d=achar97(aberta97);if(!d||d.esp)return
 if(d.fim)return toast(d.n.split(' ')[0]+' não responde mais.')
 if(d.af<50){d.m.push({t:'Bora sair qualquer dia?',eu:1});return fala97(d,pick(['Calma, presidente. Me conta mais de você antes.','Ainda não. Quero ver se o papo aguenta mais um pouco.']))}
 if(comprom98())return escondido98(d)
 if(podeFolga95()<1)return toast('Você já usou as três folgas do mês.')
 if(!numero97(true))return
 return lugares111({i:par95()[1]})
}
// Passar o número leva a pessoa para o WhatsApp como alguém que ele está conhecendo.
function numero97(quieto=false){
 const d=achar97(aberta97),p=pessoal95();if(!d||d.esp)return false
 if(d.fim){toast(d.n.split(' ')[0]+' não responde mais.');return false}
 if(par95()){toast('Você já está com '+par95()[0].n.split(' ')[0]+'. Resolva isso antes.');return false}
 if(p.fam.length>=19){toast('Melhor não complicar mais.');return false}
 if(d.af<42){d.m.push({t:'Te passo meu número?',eu:1});fala97(d,'Vamos ficando por aqui mais um pouco? Gosto do mistério.');return false}
 p.fam.push({rel:'pretendente',n:d.n,id:d.idade,af:Math.max(40,d.af),j:d.b+'. '+d.j+(d.x?'. Segredo: '+d.x:''),m:s.m,enc:d.enc||0,sabe:d.sabe,vp:d.vp});const i=idFam95(p.fam.length-1)
 // A conversa do direct vai junto, para ela lembrar do que já falaram.
 vida().memoria[i]=[...(d.lembra||[]),'Se conheceram no direct do Clique. Ele escreveu: '+d.m.filter(m=>m.eu).slice(-5).map(m=>'“'+m.t.slice(0,120)+'”').join(' ')]
 clique95().dm=dm97().filter(x=>x!==d);persist()
 if(!quieto){chat37(i);puxarAssunto(i,['Salvei aqui como “Pres. 🙈”','Agora sim, me conta como foi teu dia.'],null,'urgente')}
 return true
}
function bloquear97(){const c=clique95(),d=achar97(aberta97);if(d){if(d.povo)c.povo=povo114().filter(x=>x!==d);else{(c.dmFora??=[]).push(d.n);c.dm=dm97().filter(x=>x!==d)}persist()}telaDm97()}
setInterval(()=>{
 if(!livre96()||!s.vida.pessoal||gosto97()===3)return
 const c=clique95();c.dmProx??=Date.now()+45000
 if(Date.now()<c.dmProx||novasAmor97()>=3)return
 c.dmProx=Date.now()+(240+Math.random()*300)*(par95()?2.2:1)*1000;chega97()
},2000)
// ---- O jeito de falar de quem está interessado ----
// Vale para o direct e para o WhatsApp. Sem isto, a conversa sai com cara de gabinete.
const FLERTE97=`COMO VOCÊ FALA: como gente interessada em alguém e batendo papo no celular de noite, NUNCA como assessora, política, jornalista ou eleitora.
- Você quer conhecer o HOMEM ou a MULHER por trás do cargo: infância, música, comida, medo bobo, mania, signo, viagem, família, o que faz domingo, por que está solteiro, o que procura.
- Reaja primeiro ao que ele disse, com sentimento: ri, provoca, se surpreende, discorda, fica sem graça. Depois conte algo SEU parecido, com detalhe do teu dia, trabalho, amigas, casa. Só então, se couber, UMA pergunta curiosa. Nem toda mensagem precisa ter pergunta.
- Escreva solto: "kkkk", "aii", "tá", "pera", "nossa", "sério?", "hmm", frase cortada, emoji de vez em quando, minúsculas. Áudio e foto podem ser citados.
- Varie o clima: carinho, implicância, ciúme leve, timidez, saudade, silêncio depois de elogio. Interesse cresce aos poucos. Não elogie toda hora nem aceite tudo.
- Chame pelo primeiro nome ou apelido que nascer da conversa. Não use "presidente", "senhor", "governo", "gestão", "pauta", "povo", "mandato", salvo de brincadeira e raramente.
- Se ELE falar de trabalho, responda como quem se importa com ele: se está cansado, se comeu, se dormiu, se quer desabafar. Nada de conselho político, análise ou números.
- Lembre do que ele já contou e puxe de volta. Não repita pergunta nem frase.
Paquera leve entre adultos, nada sexual: se ele passar do ponto, você corta com firmeza e esfria.`
const amor97=i=>familia95(i)&&FASES111.includes(parente95(i).rel)
function pedidoFam95(i){
 const f=parente95(i),p=papelFam95(i),v=vida(),q=expansion().threads[i].slice(-24),amor=amor97(i),pr=pessoal95()
 const fase={pretendente:'Vocês estão se conhecendo agora: curiosidade, frio na barriga, um pouco de jogo.',ficando:'Vocês estão ficando: beijo recente, borboleta no estômago, ninguém definiu nada ainda.',noivo:'Vocês estão noivos: planos de casamento, lista de convidados, medo gostoso.',namoro:'Vocês namoram: intimidade, saudade, planos, ciúme na medida, apelido.',conjuge:'Vocês são casados: cumplicidade, casa, rotina, cobrança carinhosa, piada interna.'}[f.rel]
 return `Você interpreta uma pessoa da vida pessoal de um personagem de jogo, em uma conversa de WhatsApp. Responda à última mensagem dele. ${REGRAS}
VOCÊ É: ${p.quem}. ${p.papel}
${amor?'FASE: '+fase+'\n'+FLERTE97:'COMO VOCÊ FALA: como família ou amizade antiga no celular, com intimidade, implicância, preocupação, história do passado e da casa. Nunca como assessor nem como político. Conte algo do teu dia, reaja ao que ele disse e não faça pergunta toda hora.'}
QUEM ELE É: ${JSON.stringify({nome:s.name,idade:pr.idade,situacao:pr.sit,estilo:pr.estilo,gosta_de:pr.gosta.map(k=>PROGS95[k]?.[0]),cansado:pr.energia<35,ultima_folga:pr.ultima||''})}
CARINHO POR ELE: ${f.af}/100. HUMOR AGORA (-10 a 10): ${v.humor[i]||0}
O QUE VOCÊ LEMBRA DELE: ${JSON.stringify(semRombo(v.memoria[i]))}
CONVERSA: ${JSON.stringify(q.map(m=>[m.mine?'ele':'você',m.t]))}
Mande de 1 a 3 mensagens curtas, do tamanho que essa conversa pede.
Responda só com JSON: {"mensagens":[{"texto":""}],"humor":0,"lembrar":"algo pessoal e duradouro que ele contou ou que vocês combinaram, ou vazio","promessa":"o que ele prometeu fazer com você, ou vazio","print":"se a ÚLTIMA mensagem dele pegaria muito mal caso vazasse, copie o trecho EXATO; senão vazio","gravidade":1}
humor é a mudança, de -3 a 3.`
}
const PAPO97={
 oi:['Oii. Tava pensando se eu mandava mensagem primeiro kkk','Oi sumido. Como foi teu dia? O de verdade, não o da TV','Eii. Acabei de chegar em casa, morta. E você?'],
 cansado:['Aii, vem cá. Já comeu alguma coisa hoje?','Larga esse celular do trabalho um pouco. Me conta uma coisa boa do teu dia','Queria te fazer um cafuné agora, sério'],
 elogio:['Para, fiquei vermelha aqui kkkk','Hmm. Você fala isso pra todas?','Tá, essa eu vou printar só pra mim 🙈'],
 riso:['kkkkk você é muito bobo, e eu gosto','Pera que eu ri alto no elevador','Tá vendo, você é bem mais legal sem gravata'],
 comida:['Eu cozinho mal, mas faço um brigadeiro que resolve qualquer coisa','Sério? Então você cozinha e eu escolho a música. Fechado?'],
 musica:['Me manda uma música que é a tua cara. Vou julgar kkk','Eu canto no carro como se fosse show. Você ia fugir'],
 pergunta:['Hmm, boa pergunta. Eu te conto se você contar primeiro','Eu sou meio bagunçada, choro com propaganda e durmo tarde. Pronto, falei. Tua vez','Gosto de gente que ri de si mesma. Você ri?'],
 solto:['Me conta uma coisa que ninguém sabe de você','Qual foi a última vez que você fez algo sem ninguém filmando?','Hoje uma amiga perguntou de você e eu fiquei toda sem graça kkk','Você era como na escola? Aposto que bagunceiro','Sabia que eu ainda não sei o que te faz rir de verdade?','Domingo perfeito pra mim é chinelo, rede e ninguém me chamando. E o teu?','Tô vendo um filme horrível e pensei que você ia zoar comigo']}
function reservaAmor97(chave,texto,nome){
 const t=normalize(texto),ela=ela89(nome),l=/^(oi|ola|e ai|opa|bom dia|boa tarde|boa noite)\b/.test(t)?'oi':/cansad|exaust|dia (dificil|pesado)|reuniao|trabalh|estress/.test(t)?'cansado':/lind|bonit|gostei de voce|saudade|pensando em (voce|vc)|maravilhos/.test(t)?'elogio':/kkk|haha|rsrs/.test(t)?'riso':/comid|cozinh|jantar|almoc|pizza|cafe/.test(t)?'comida':/music|show|canta|danc/.test(t)?'musica':/\?/.test(texto)?'pergunta':'solto'
 const x=variar(chave+l,PAPO97[l]);return [ela?x:x.replace('morta','morto').replace('vermelha','vermelho').replace('toda sem','todo sem').replace('bagunçada','bagunçado').replace('pra todas','pra todos')]
}
// Quem está com ele puxa papo de vez em quando, sobre a vida e não sobre o governo.
const INICIO97={ficando:[['Tô com teu cheiro na minha blusa.','Isso não devia ser permitido.'],['Me conta: você pensou em mim hoje?','Resposta certa vale beijo.'],['Minha amiga perguntou de quem eu tô rindo no celular.','Falei que era meme.']],noivo:[['Bolo de coco ou de chocolate?','Isso pode acabar com o noivado, pensa bem.'],['Olhei a aliança umas quarenta vezes hoje.','Só hoje.'],['Tua tia já pediu para levar oito convidados.','OITO.']],pretendente:[['Tô no mercado e lembrei de você.','Você é time coentro ou time sem coentro? Isso é importante.'],['Não consigo dormir.','Me conta uma história chata aí kkk'],['Minha amiga achou a tua foto bonita.','Eu disse que já vi melhores. Menti.'],['Passou aquela música agora.','Lembrei de você e nem sei por quê.']],namoro:[['Saudade.','Só isso mesmo.'],['Sonhei com você hoje.','Você tava de terno na praia. Muito triste kkk'],['Deixei um chocolate na tua mochila.','Não divide com ninguém.'],['Que horas você sai?','Queria só te ver um pouquinho.']],conjuge:[['Tem comida no forno.','E tem eu, com sono, te esperando.'],['Lembra do nosso primeiro apartamento?','Achei uma foto. A gente era tão novo.'],['Comprei aquele café que você gosta.','Vem tomar comigo amanhã cedo?'],['Hoje a casa tá silenciosa demais.','Volta logo.']]}
setInterval(()=>{
 if(!livre96()||modal.open||!s.vida.pessoal)return
 const par=par95(),c=clique95();if(!par)return
 c.amorProx??=Date.now()+240000
 if(Date.now()<c.amorProx||!podeChamar(par[1]))return
 c.amorProx=Date.now()+1200000;puxarAssunto(par[1],variar('ini'+par[0].rel,INICIO97[par[0].rel]))
},5000)
setInterval(()=>{if(document.hidden||!IA.viva()||!s?.vida?.clique?.dm)return;const d=s.vida.clique.dm.find(d=>d.pend&&!d.esp&&!d.fila);if(d)responder97(d,d.pend,true)},20000)
