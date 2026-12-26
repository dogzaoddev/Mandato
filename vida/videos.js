// Vídeos: a rede de vídeos curtos. O presidente grava, o país assiste, copia, aplaude ou transforma em meme.
const ROLE120=27
const CEN120={gabinete:['🏛','No gabinete','sala'],rua:['🏘','Na rua','rua'],viagem:['✈️','No avião','aeroporto'],mesa:['🍲','Na mesa','jantar'],caneta:['🖊','Assinando','assinatura'],palco:['🎤','No púlpito','coletiva']}
const TOM120={serio:['🎯','Direto ao ponto'],humor:['😂','Fazer rir'],emocao:['🥹','Emocionar'],treta:['🔥','Responder crítica'],danca:['🕺','Entrar na trend']}
const TREND120=['#MostraAMesa','#UmDiaNoTrabalho','#CantaMal','#PassinhoDoCafé','#SemFiltro','#ReceitaDeVó','#AntesEDepois','#FalaComSotaque','#TrocaDeCadeira','#DesafioDoSilêncio']
const trend120=()=>TREND120[(s.m+semente89(s.name))%TREND120.length]
const BANCO120=[['Perto de Casa','rua','Três ruas, um buraco e zero paciência. Dei nome ao buraco.'],['Bruninho RJ','rua','Meu cachorro reage ao horário político.'],['Dona Cida','mesa','Feijão de verdade não tem pressa, meu filho.'],['Larissa Passos','palco','Ensinei minha vó o passinho. Ela melhorou o passinho.'],['Prof. Téo','gabinete','O que é PIB? Explico com três coxinhas.'],['Ponto de Corte','gabinete','Comparei o que ele disse com o que ele disse.'],['Motorista Edu','viagem','Passageiro dormiu e foi parar em outra cidade.'],['Jô da Feira','rua','Tomate a esse preço vem com nota fiscal e abraço.'],['Kauã Dribla','rua','Gol de bicicleta. A bicicleta não sobreviveu.'],['Mel Andrade','palco','Decorei o texto errado e ganhei aplauso.'],['Tia Neuza','mesa','Bolo que não cresceu, moral que cresceu.'],['Enf. Rafa','gabinete','Plantão de 12 horas em 12 segundos.']]
const role120=()=>vida().role??={v:[],seq:0,m:-1,fas:0}
const fas120=()=>role120().fas||(role120().fas=Math.round(400000+approval()*21000))
const min120=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' mi':n>=1e3?Math.round(n/1e3)+' mil':String(n)
let aba120=0,novo120=null,com120=null
function video120(o){const r=role120(),v={id:++r.seq,m:s.m,at:Date.now(),vis:0,com:[],...o};r.v.unshift(v);r.v.length=Math.min(24,r.v.length);return v}
function encher120(){
 const r=role120();if(r.m===s.m)return;r.m=s.m
 const ja=new Set(r.v.map(v=>v.t));for(const [q,c,t] of BANCO120.filter(x=>!ja.has(x[2])).sort(()=>Math.random()-.5).slice(0,3))video120({q,c,t,vis:Math.round(2e4+Math.random()**3*4e6),tr:Math.random()<.4?trend120():''})
 persist()
 if(!IA.viva())return
 const jogo=s;IA.json(`Rede de vídeos curtos dentro de um jogo, no Brasil. ${REGRAS}
FATOS RECENTES: ${JSON.stringify(semRombo(vida().fatos.slice(0,6)))}
TREND DO MÊS: ${trend120()}
Crie 4 vídeos de gente comum e criadores. Vida real, humor, ofício, comida, bicho, sotaque. No máximo um comenta o governo, e com graça.
Responda só com JSON: {"videos":[{"nome":"","cenario":"${Object.keys(CEN120).join('|')}","texto":"o que acontece no vídeo ou a legenda, até 110 caracteres","na_trend":false}]}`,30000,null,undefined,false,'conversa').then(x=>{
  if(s!==jogo)return
  for(const v of (Array.isArray(x?.videos)?x.videos:[]).slice(0,4)){const t=limpo(v?.texto,150),q=limpo(v?.nome,30);if(t&&q&&!falaDeRombo(t))video120({q,c:CEN120[v.cenario]?v.cenario:'rua',t,vis:Math.round(3e4+Math.random()**3*5e6),tr:v.na_trend===true?trend120():''})}
  persist();pintar120()
 }).catch(()=>{})
}
function telaRole120(aba=0){
 aba120=aba;com120=null;encher120()
 phoneFrame('<div class="topo68 topo120">'+btn('‹','phoneHome()')+'<div><strong>Vídeos</strong><small>'+min120(fas120())+' seguem você</small></div></div><div class="filtros68 abas120">'+['Para você','Meus vídeos'].map((n,k)=>btn(n,'telaRole120('+k+')',k===aba?'on68':'')).join('')+'</div><div id="role120"></div>'+(s.fora&&!s.fora.tipo?'':btn('＋ Gravar','gravar120()','novo68')),'role120')
 pintar120()
}
function pintar120(){
 const el=$('#role120');if(!el||el.classList.contains('grava120'))return
 const y=el.scrollTop,l=role120().v.filter(v=>!aba120||v.eu)
 el.innerHTML=(aba120?'':'<p class="trend120">🔥 Trend do mês: <b>'+trend120()+'</b></p>')+(l.map(cartao120).join('')||'<p class="vazio68">Você ainda não gravou nada. O primeiro vídeo ninguém esquece.</p>');el.scrollTop=y
}
function cartao120(v){
 return '<article class="video120" data-id="'+v.id+'"><div class="tela120">'+cena72(CEN120[v.c][2],['#2c6e8f','#8a4b2f','#3c7a52','#6b3c80'][v.id%4])+'<span class="quem120 face38">'+(v.eu?eu89():retrato89(v.q,{roupa:'casual'}))+'</span><div class="leg120"><strong>'+escapeText(v.eu?s.name:v.q)+(v.eu?' <i>✓</i>':'')+'</strong><p>'+escapeText(v.t)+(v.tr?' <b>'+v.tr+'</b>':'')+'</p></div><div class="acoes120"><button aria-pressed="'+!!v.meu+'" aria-label="Curtir" onclick="curtir120('+v.id+')">'+(v.meu?'❤️':'🤍')+'<small>'+min120(Math.round(v.vis*.07)+(v.meu?1:0))+'</small></button><button aria-label="Comentários" onclick="coments120('+v.id+')">💬<small>'+v.com.length+'</small></button>'+(v.eu?'':'<button aria-label="Fazer dueto" onclick="gravar120('+v.id+')">🎬<small>Dueto</small></button>')+'</div></div><small class="vis120">▶ '+min120(v.vis)+' visualizações · '+date(v.m)+(v.fim?' · '+escapeText(v.fim):v.eu&&v.esp?' · subindo…':'')+'</small>'+(com120===v.id?'<div class="coms120">'+(v.com.map(c=>'<p><b>'+escapeText(c.n)+'</b> '+escapeText(c.t)+'</p>').join('')||'<p>Ninguém comentou ainda.</p>')+'</div>':'')+'</article>'
}
function curtir120(id){const v=role120().v.find(v=>v.id===id);if(!v)return;v.meu=!v.meu;persist();pintar120()}
function coments120(id){com120=com120===id?null:id;const v=role120().v.find(v=>v.id===id);if(v&&!v.com.length&&!v.eu)v.com=[['Tati Moura','Assisti quatro vezes seguidas.'],['Seu Jorge','Manda para o grupo da família.'],['Karol Dias','Eu ri no ônibus e perdi o ponto.'],['Léo Tavares','Parte dois, por favor.'],['Everton Luz','Isso é muito Brasil.']].sort(()=>Math.random()-.5).slice(0,3).map(([n,t])=>({n,t}));pintar120()}
const restam120=()=>2-role120().v.filter(v=>v.eu&&v.m===s.m).length
function gravar120(dueto=null){
 if(restam120()<=0)return toast('Dois vídeos por mês já é muito para um presidente.')
 const v=dueto&&role120().v.find(v=>v.id===dueto);novo120={c:'gabinete',tom:v?'humor':'serio',du:v?.id}
 phoneFrame('<div class="topo68 topo120">'+btn('‹','telaRole120()')+'<div><strong>'+(v?'Dueto com '+escapeText(v.q):'Gravar vídeo')+'</strong><small>'+restam120()+' neste mês</small></div></div><div id="role120" class="grava120"><div id="previa120"></div><h3>Onde</h3><div class="ops120" data-k="c">'+Object.entries(CEN120).map(([k,[e,n]])=>btn(e+' '+n,"op120('c','"+k+"')")).join('')+'</div><h3>Jeito</h3><div class="ops120" data-k="tom">'+Object.entries(TOM120).map(([k,[e,n]])=>btn(e+' '+n,"op120('tom','"+k+"')")).join('')+'</div><label for="texto120">O que você fala ou faz</label><textarea id="texto120" rows="3" maxlength="600" placeholder="Ex.: Hoje o cafezinho é por minha conta. O discurso também."></textarea>'+btn('Publicar','publicar120()','gold wide')+'</div>','role120')
 op120()
}
function op120(k,x){
 if(k)novo120[k]=x
 for(const d of modal.querySelectorAll('.ops120')){const l=Object.keys(d.dataset.k==='c'?CEN120:TOM120);[...d.children].forEach((b,j)=>b.setAttribute('aria-pressed',l[j]===novo120[d.dataset.k]))}
 $('#previa120').innerHTML='<div class="tela120 mini120">'+cena72(CEN120[novo120.c][2],'#2c6e8f')+'<span class="quem120 face38">'+eu89()+'</span></div>'
}
async function publicar120(){
 const t=limpo($('#texto120').value,600);if(!t){toast('Diga alguma coisa no vídeo.');return $('#texto120').focus()}
 const n=novo120,jogo=s,d=n.du&&role120().v.find(v=>v.id===n.du),v=video120({eu:1,c:n.c,tom:n.tom,t,tr:n.tom==='danca'?trend120():'',du:d?.q,esp:1,vis:Math.round(fas120()*.08)})
 pessoal95().energia=clamp(pessoal95().energia-4);Som.tocar('enviar');persist();telaRole120(0)
 let r=null
 if(IA.viva())try{r=await IA.json(`Rede de vídeos curtos dentro de um jogo. O presidente postou um vídeo.
CENÁRIO: ${CEN120[n.c][1]}. JEITO: ${TOM120[n.tom][1]}${v.tr?' ('+v.tr+')':''}.${d?' DUETO com '+d.q+', do vídeo: '+JSON.stringify(d.t):''}
O QUE ELE FEZ OU DISSE: ${JSON.stringify(t)}
APROVAÇÃO: ${approval()}%. ${crise95()?'O PAÍS ESTÁ EM CRISE AGORA.':''} FATOS: ${JSON.stringify(semRombo(vida().fatos.slice(0,6)))} ${REGRAS}
Julgue como a internet julgaria: autêntico, forçado, engraçado, vergonha alheia, comovente, arrogante. Não elogie por educação.
Responda só com JSON: {"nota":0,"fim":"o que virou, até 6 palavras","meme":"como copiaram ou zoaram, 1 frase","comentarios":[{"nome":"","texto":"até 110 caracteres"}],"grupos":{"trabalhadores":0,"empresarios":0,"estudantes":0,"instituicoes":0}}
nota de 0 (vergonha nacional) a 100 (todo mundo ama). 5 comentários bem diferentes. grupos de -3 a 3.`,35000,null,undefined,false,'conversa')}catch{}
 if(s!==jogo)return
 const crise=crise95(),forca={serio:52,humor:58,emocao:55,treta:44,danca:46}[n.tom]+(n.c==='rua'?6:0)+(n.tom==='emocao'&&n.c==='mesa'?6:0)+(t.length>280?-10:0)+(OFENSA95.test(normalize(t))?-30:0)-(crise&&['humor','danca'].includes(n.tom)?26:0)+(approval()-45)*.3+Math.random()*34-17
 const nota=clamp(Math.round(Number.isFinite(+r?.nota)&&r?+r.nota:forca)),alc=nota>=78?6:nota>=60?2.4:nota>=35?.9:nota>=18?2.2:5
 v.esp=0;v.nota=nota;v.vis=Math.round(fas120()*alc*(.7+Math.random()*.6)*(v.tr?1.3:1));v.fim=limpo(r?.fim,50)||(nota>=78?'Virou febre':nota>=60?'Foi bem':nota>=35?'Passou batido':nota>=18?'Vergonha alheia':'Virou meme do mal')
 const C=nota>=60?['Meu presidente é gente como a gente.','Esse eu mostro para a minha mãe.','Quem gravou merece aumento.','Eu discordo dele e ri mesmo assim.','De novo, por favor.']:nota>=35?['Tá, e o posto de saúde?','Já vi piores.','O sapato dele não combina.','Assessor, menos.','Bom dia só para quem trabalha.']:['Apaga enquanto é tempo.','Senti por ele.','Meu avô viu e desligou o celular.','Quem aprovou isso?','Vou ter pesadelo.']
 v.com=(Array.isArray(r?.comentarios)?r.comentarios:[]).map(c=>({n:limpo(c?.nome,26),t:limpo(c?.texto,170)})).filter(c=>c.n&&c.t&&!falaDeRombo(c.t)).slice(0,6);if(!v.com.length)v.com=C.map((t,k)=>({n:['Tati Moura','Seu Jorge','Karol Dias','Bruninho RJ','Dona Cida'][k],t}))
 const g=r?.grupos||{},e=k=>entre(g[k],-3,3),ef=mexer92(r?{trabalhadores:e('trabalhadores'),empresarios:e('empresarios'),estudantes:e('estudantes'),instituicoes:e('instituicoes')}:nota>=78?{estudantes:2,trabalhadores:2}:nota>=60?{estudantes:1,trabalhadores:1}:nota<18?{instituicoes:-2,trabalhadores:-2}:nota<35?{instituicoes:-1}:{})
 role120().fas=Math.round(fas120()*(nota>=78?1.12:nota>=60?1.04:nota<18?1.03:1.01))
 if(nota>=78||nota<18){const m=limpo(r?.meme,220)||(nota>=78?'Já tem criança imitando o vídeo do presidente na escola.':'A cena do presidente ganhou trilha de filme de terror.');naFila92({author:pessoa('Memes do Planalto','Humor · Internet','Povo'),topic:'Vídeo do presidente',text:m,when:date(s.m),ia:1,viral:true},3000);if(nota>=78&&!vida().viral120){vida().viral120=1;marco115('rua','Vídeo do presidente vira febre',1)}}
 Diretor.notar('No app Vídeos, o presidente gravou: “'+t.slice(0,300)+'”. Resultado: '+v.fim+'.',nota>=78||nota<18);persist();pintar120();toast('🎬 '+v.fim+(ef?' · '+ef:''))
}
apps51[ROLE120]=['Vídeos','#15131c','M5 4H19V20H5ZM10 8.500L15.500 12L10 15.500Z',()=>telaRole120()]
