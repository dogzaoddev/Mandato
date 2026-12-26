// Acontecimentos com relógio e o assunto do dia. O mundo não espera o jogador apertar nada.
const RITMO96=[['Desligadas',0],['Poucas',2400],['Normal',1200],['Muitas',480]]
const ritmo96=()=>RITMO96[IA.cfg.surp??2]||RITMO96[2]
const estado96=()=>vida().surp??={prox:Date.now()+600000,n:0,usadas:[]}
// [tipo, título, texto, contato, [[opção, custo, efeitos, resultado]…], se ignorar [efeitos, resultado], condição]
const T96='trabalhadores',E96='empresarios',S96='estudantes',C96='congresso',I96='instituicoes'
const BANCO96=[
 ['publica','Apagão em três capitais','A luz caiu em Belém, São Luís e Teresina. Hospitais estão no gerador e o trânsito parou.',-1,[['Mandar geradores já',3,{[T96]:3},'Os hospitais aguentaram. A luz voltou de madrugada.'],['Cobrar a empresa em público',0,{[T96]:1,[E96]:-2},'A empresa correu para religar, e os empresários reclamaram do tom.'],['Esperar o laudo técnico',0,{[T96]:-2,[I96]:1},'O laudo veio certo e tarde.']],[{[T96]:-4},'Foram nove horas no escuro. Ninguém do governo apareceu.']],
 ['publica','Caminhoneiros fecham a estrada','Quarenta caminhões travam a BR em Minas. Querem falar com você, e só com você.',-2,[['Ligar para o líder deles',0,{[T96]:3,[E96]:1},'Meia hora de conversa e a pista abriu.'],['Mandar liberar a pista',0,{[E96]:2,[T96]:-3},'A pista abriu na marra. A imagem ficou feia.'],['Oferecer auxílio no diesel',5,{[T96]:3,[E96]:2},'Buzinaço de comemoração. Outras categorias já pedem o mesmo.']],[{[E96]:-3,[T96]:-1},'O bloqueio dobrou de tamanho e faltou fruta nos mercados.']],
 ['publica','Ônibus com reféns na ponte','Um homem armado parou um ônibus com 22 pessoas. A polícia pergunta qual é a orientação.',-2,[['Negociar até o fim',0,{[I96]:2,[T96]:2},'Quatro horas depois, todos saíram bem.'],['Dar a ordem de entrar',0,{[I96]:-1,[T96]:Math.random()<.5?3:-4},'A ação durou onze segundos. O país discute o risco até agora.'],['Deixar com o governador',0,{[C96]:-1},'O governador resolveu e fez questão de contar quem não ajudou.']],[{[T96]:-3,[I96]:-2},'Sem orientação de Brasília, a polícia agiu por conta própria.']],
 ['publica','Hackers no sistema do SUS','As consultas sumiram da tela em todo o país. Pedem dinheiro para devolver.',-4,[['Não pagar e reconstruir',2,{[I96]:3,[T96]:-1},'Dois dias de fila, mas ninguém pagou resgate.'],['Pagar em segredo',4,{[T96]:1,[I96]:-2},'O sistema voltou. A desconfiança também.'],['Chamar os nerds das universidades',1,{[S96]:4,[T96]:1},'Uma turma de Campina Grande recuperou tudo em uma noite.']],[{[T96]:-3},'As filas viraram a esquina, e a culpa foi para o governo.']],
 ['publica','Morro desliza em Petrópolis','Choveu o mês em seis horas. Há casas soterradas e gente procurando parente.',-1,[['Ir pessoalmente agora',1,{[T96]:5},'Você sujou o sapato e ouviu quem precisava falar.'],['Mandar tropa e dinheiro',5,{[T96]:3,[I96]:1},'O socorro chegou antes da noite.'],['Gravar mensagem de apoio',0,{[T96]:-2},'Bonita. Mas lá precisavam de pá.']],[{[T96]:-5},'O silêncio do palácio doeu mais que a chuva.']],
 ['publica','Avião sem trem de pouso','Um voo com 143 pessoas gira sobre Brasília há 40 minutos. O país assiste ao vivo.',-2,[['Acompanhar na torre',0,{[T96]:3},'Pousou de barriga. Você abraçou o piloto.'],['Preparar os hospitais',1,{[I96]:2,[T96]:2},'Ninguém precisou. Todos notaram o cuidado.'],['Seguir a agenda',0,{[T96]:-2},'Pousou bem. Te filmaram rindo em um jantar.']],[{[T96]:-2},'O avião pousou. A pergunta foi onde você estava.']],
 ['publica','Estudantes ocupam o ministério','Duzentos estudantes tomaram o prédio da Educação. Pedem bolsa e restaurante universitário, e o atendimento parou.',-1,[['Descer e sentar no chão com eles',0,{[S96]:5,[C96]:-1},'Conversa de duas horas. Um deles te chamou de tio.'],['Aceitar parte do pedido',3,{[S96]:4},'Saíram cantando e limparam tudo.'],['Pedir reintegração',0,{[S96]:-4,[E96]:2},'Saíram na marra. A foto é ruim.']],[{[S96]:-3},'A ocupação virou acampamento e já tem até biblioteca.']],
 ['pessoal','O cunhado aprontou','Um empresário diz que teu cunhado prometeu uma reunião contigo em troca de dinheiro.','cunhado',[['Mandar investigar, doa a quem doer',0,{[I96]:4,[T96]:1},'A família ficou sem falar com você. O país respeitou.'],['Resolver em casa, sem barulho',0,{[I96]:-2},'Ele jurou que não faz mais. Pela terceira vez.'],['Dizer que não sabia de nada',0,{[I96]:-1,[T96]:-1},'Era verdade. Quase ninguém acreditou.']],[{[I96]:-4},'O caso foi para o jornal com a tua foto, não a dele.'],()=>vivos95().some(([f])=>f.rel==='cunhado')],
 ['pessoal','Teu corpo pediu socorro','Você ficou tonto no meio da reunião. Todo mundo viu.',-5,[['Parar tudo e ir ao médico',0,{[T96]:1},'Era cansaço. Receitaram sono e menos café.'],['Fingir que foi o calor',0,{[I96]:-1},'Ninguém acreditou, nem o ar-condicionado.'],['Contar a verdade ao país',0,{[T96]:3},'Muita gente se viu em você.']],[{[T96]:-2},'O boato de doença grave rodou a noite toda.'],()=>pessoal95().energia<30]]
function quem96(q){
 if(typeof q==='number')return q
 const f=c=>vivos95().find(c)?.[1]
 return ({cunhado:()=>f(([x])=>x.rel==='cunhado'),filhoGrande:()=>f(([x])=>x.rel==='filho'&&x.id>=18),filhoMenor:()=>f(([x])=>x.rel==='filho'&&x.id<18&&x.id>5),ex:()=>f(([x])=>['ex','exn'].includes(x.rel)),amigo:()=>f(([x])=>x.rel==='amigo'),mae:()=>f(([x])=>x.rel==='mae'),'*':()=>vivos95()[0]?.[1]})[q]?.()??-5
}
// O que está mesmo acontecendo na partida e pede o presidente, do mais grave ao menos grave.
function fatos107(){
 if(!s.republic)return []
 const l=[],R=republic().regions,pior=(k,sinal=1)=>R.reduce((a,b)=>a[k]*sinal<b[k]*sinal?a:b),add=(p,t,d,q,op,ig)=>l.push({p,tipo:'publica',t,d,q,op,ig})
 const w=defense().war,j=neighbors.map((_,i)=>i).filter(i=>!annexed(i)).sort((a,b)=>tension(b)-tension(a))[0]
 if(w)add(100,'Civis cercados na guerra','A guerra com '+cn(w.i)+' deixou 3 mil civis sem saída entre as duas tropas. O comando pede a tua ordem.',-2,[['Abrir corredor humanitário',3,{[T96]:3,[I96]:3},'Os ônibus passaram com bandeira branca. O mundo viu.'],['Manter a ofensiva',0,{[E96]:1,[I96]:-3},'A tropa avançou. As imagens dos civis também.'],['Propor trégua de três dias',0,{[T96]:2,[C96]:-2},'Dois dias e meio de silêncio. Deu tempo de tirar quase todos.']],[{[I96]:-4,[T96]:-2},'Sem ordem, ninguém abriu passagem.'])
 else if(j!=null&&tension(j)>=65)add(80,'Blindados na fronteira · '+cn(j),'A tensão com '+cn(j)+' chegou a '+Math.round(tension(j))+'%. Satélites mostram blindados a 20 km da linha.',-2,[['Ligar para o líder deles',0,{[I96]:2,[C96]:1},'Uma hora de telefone, e os blindados recuaram dez quilômetros.'],['Reforçar a fronteira',4,{[E96]:-1,[C96]:2},'A tropa chegou de madrugada. Ninguém atirou.'],['Denunciar na ONU',0,{[I96]:3,[C96]:-1},'O mundo pediu calma aos dois lados.']],[{[I96]:-3,[T96]:-2},'Sem resposta de Brasília, eles avançaram mais cinco quilômetros.'])
 const a=expansion().alert;if(a)add(75,'Desabrigados: '+weather37[a.i][0],'O alerta virou emergência. Há 6 mil pessoas em ginásios e falta água potável.',-1,[['Ir até lá agora',1,{[T96]:5},'Você ouviu histórias que nenhum relatório contava.'],['Mandar tropa e dinheiro',5,{[T96]:3,[I96]:1},'A água chegou antes da noite.'],['Deixar com os governadores',0,{[C96]:1,[T96]:-3},'Cada um fez do seu jeito, e alguns não fizeram.']],[{[T96]:-5},'A ajuda chegou tarde demais para muita gente.'])
 const ab=R.filter(u=>u.protest);if(ab.length>=3)add(70,'Paralisação nacional marcada','Os protestos em '+ab.slice(0,3).map(u=>u.uf).join(', ')+' se uniram. Querem parar o país na sexta.',-1,[['Receber os líderes hoje',0,{[T96]:4,[E96]:-1},'Saíram com uma lista de compromissos e suspenderam a greve.'],['Anunciar um pacote de ajuda',6,{[T96]:4,[E96]:1},'O pacote esvaziou metade dos atos.'],['Manter a posição',0,{[E96]:2,[T96]:-4},'O país parou por um dia. Você não recuou.']],[{[T96]:-5,[E96]:-2},'A greve parou ônibus, escolas e portos.'])
 const c=pior('crime',-1);if(c.crime>=62)add(60,'Facção ataca em '+c.uf,'Ônibus queimados e comércio fechado em '+c.uf+', onde a criminalidade está em '+Math.round(c.crime)+'%. '+c.gov+' pede ajuda federal.',-2,[['Enviar a Força Nacional',3,{[T96]:3,[I96]:1},'As ruas reabriram em dois dias.'],['Transferir os chefes presos',0,{[I96]:2,[T96]:1},'A ordem dos ataques parou de sair do presídio.'],['Dizer que é tarefa do estado',0,{[C96]:-2,[T96]:-3},'O governador gravou um vídeo com o teu nome.']],[{[T96]:-5},'Foram quatro noites de ataque.'])
 const h=pior('health');if(h.health<=30)add(55,'Hospitais sem leito em '+h.uf,'A saúde de '+h.uf+' caiu para '+Math.round(h.health)+'%. Há 90 pacientes em macas no corredor e o oxigênio dura dois dias.',-1,[['Montar hospital de campanha',4,{[T96]:4},'Cem leitos em 48 horas. Ninguém ficou sem ar.'],['Mandar pacientes a outros estados',2,{[T96]:2,[C96]:1},'Aviões levaram os casos mais graves.'],['Cobrar o governador',0,{[C96]:-2,[T96]:-2},'A briga rendeu manchete, e a fila continuou.']],[{[T96]:-5},'O oxigênio acabou antes da resposta.'])
 if(s.dev?.risk>=60)add(50,'Fraude em contrato federal','A Controladoria achou R$ 800 milhões desviados em obras do governo. A imprensa publica amanhã.',-4,[['Contar tudo ao país hoje',0,{[I96]:5,[C96]:-2},'Doeu, mas a notícia saiu com o teu nome do lado certo.'],['Afastar os suspeitos em silêncio',0,{[I96]:1,[C96]:1},'Os nomes vazaram mesmo assim.'],['Pedir mais tempo para apurar',0,{[I96]:-3,[C96]:2},'O jornal publicou: “governo sabia”.']],[{[I96]:-5,[T96]:-2},'O país soube pelo jornal.'])
 return l.sort((a,b)=>b.p-a.p)
}
const livre96=()=>!document.hidden&&!!s?.vida&&!document.body.classList.contains('opening')&&!$('#palco72')&&!s.fora
let criando96=false
async function nova96(){
 const e=estado96(),jogo=s;if(e.aberta||criando96)return
 criando96=true;e.n++;const tipo=e.n%8===5?'pessoal':'publica';let x=null,nada=false
 if(IA.viva())try{
  const r=await IA.json(`Você filtra o que chega à mesa do presidente em um jogo. Olhe os FATOS REAIS da partida e escolha a UMA situação mais importante que está acontecendo agora e exige decisão pessoal dele em poucos minutos. ${REGRAS}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
SITUAÇÕES EM ABERTO: ${JSON.stringify(fatos107().map(x=>x.t+': '+x.d))}
JÁ ACONTECEU (não repita nem recicle): ${JSON.stringify(e.usadas.slice(-12))}
SERVE: guerra e fronteira, crise com outro país, desastre, greve que para o país, crime grave, apagão, epidemia, corrupção no governo, crise econômica, ameaça às instituições, continuação de um fato da lista.
NÃO SERVE: bicho, fofoca, gafe, piada, celebridade, festa, família, curiosidade, coisa que um ministro resolve sozinho.
A situação precisa nascer de algo do estado ou dos fatos e dizer onde, quem e quantos. Se nada for grave o bastante, responda só {"nada":true}. É melhor não interromper do que inventar.
Cada opção tem ganho e perda, sem resposta certa óbvia. Nada de violência explícita.
Responda só com JSON: {"titulo":"até 45 caracteres","texto":"até 220 caracteres, em segunda pessoa","contato":"maya|casa_civil|comando|abin","opcoes":[{"texto":"até 45 caracteres","custo_bi":0,"grupos":{"trabalhadores":0,"empresarios":0,"estudantes":0,"congresso":0,"instituicoes":0},"resultado":"o que aconteceu, 1 ou 2 frases"}],"ignorar":{"grupos":{},"resultado":"o que aconteceu porque ele não respondeu"}}
3 opções. grupos de -4 a 4. custo de 0 a 8.`,40000)
  if(r.nada===true)nada=true
  const g=o=>Object.fromEntries([T96,E96,S96,C96,I96].map(k=>[k,entre(o?.[k],-4,4)])),op=(Array.isArray(r.opcoes)?r.opcoes:[]).filter(o=>limpo(o?.texto)&&limpo(o?.resultado)).slice(0,3).map(o=>[limpo(o.texto,70),entre(o.custo_bi,0,8),g(o.grupos),limpo(o.resultado,260)])
  if(limpo(r.titulo)&&limpo(r.texto)&&op.length>1&&!falaDeRombo(r.titulo+' '+r.texto))x={tipo:'publica',t:limpo(r.titulo,60),d:limpo(r.texto,300),q:({maya:-5,casa_civil:-1,comando:-2,abin:-4})[r.contato]??idPorNomeFam95(r.contato)??-5,op,ig:[g(r.ignorar?.grupos),limpo(r.ignorar?.resultado,260)||'Ninguém esperou por você.']}
 }catch{}
 criando96=false;if(s!==jogo||e.aberta)return
 // Sem nada grave, o mundo não interrompe. Se a IA falhou, tenta mais tarde.
 if(!x&&(nada||IA.tem())){e.prox=Date.now()+(nada?ritmo96()[1]:300)*1000;if(nada)e.mes=s.m;persist();return}
 if(!x&&tipo==='publica'){const l=fatos107().filter(f=>!e.usadas.includes(f.t));if(l.length)x=l[0]}
 if(!x){
  const pode=BANCO96.filter(b=>(b[6]?.()??true)),l=pode.filter(b=>!e.usadas.includes(b[1])),m=(l.length?l:pode).filter(b=>b[0]===tipo),b=pick(m.length?m:l.length?l:pode)
  x={tipo:b[0],t:b[1],d:b[2],q:quem96(b[3]),op:b[4],ig:b[5]}
 }
 if(ehEx95(parente95(x.q)))gastaEx95()
 e.usadas=[...e.usadas,x.t].slice(-14);e.aberta={...x,resta:240,total:240};e.mes=s.m;Som.tocar('alerta');persist();faixa96()
}
function faixa96(){
 const x=vida().surp?.aberta;let el=$('#surp96')
 if(!x||modal.dataset.surp){el?.remove();return}
 const casa=modal.open?modal:device52?.host||document.body
 if(!el||el.parentNode!==casa){el?.remove();el=document.createElement('div');el.id='surp96';el.className=x.tipo==='pessoal'?'pes96':'';el.setAttribute('role','alert');el.innerHTML=btn('<small>'+(x.tipo==='pessoal'?'❤️ VIDA PESSOAL':'⚡ URGENTE')+' · <em></em></small><strong>'+escapeText(x.t)+'</strong>','abrir96()')+'<i><b></b></i>';casa.append(el)}
 el.querySelector('em').textContent=relogio96(x.resta);el.querySelector('i b').style.width=x.resta/x.total*100+'%'
}
const relogio96=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
function abrir96(){
 const x=vida().surp?.aberta;if(!x)return
 show(escapeText(x.t),'<div class="tempo96"><i><b></b></i><em></em></div><div class="chama96">'+avatar38(x.q)+'<p><b>'+escapeText(nome89(x.q))+'</b>'+escapeText(x.d)+'</p></div><div class="saidas92">'+x.op.map(([t,c],k)=>btn('<strong>'+escapeText(t)+'</strong>'+(c?'<small>Custa '+c+' bi</small>':''),'decidir96('+k+')')).join('')+'</div><form class="livre92" onsubmit="event.preventDefault();decidir96(-1)"><textarea id="outra96" rows="2" maxlength="1000" placeholder="Ou faça do teu jeito" aria-label="Tua decisão"></textarea><button aria-label="Decidir">➤</button></form>')
 modal.dataset.surp=1;$('#surp96')?.remove();tique96()
}
function tique96(){const x=vida().surp?.aberta,el=modal.querySelector('.tempo96');if(!el||!x)return;el.querySelector('em').textContent=relogio96(x.resta);el.querySelector('i b').style.width=x.resta/x.total*100+'%';el.classList.toggle('pouco96',x.resta<=30)}
async function decidir96(k){
 const e=estado96(),x=e.aberta,jogo=s;if(!x)return
 let o=x.op[k];const livre=k<0?limpo($('#outra96')?.value,1000):''
 if(k<0&&!livre)return toast('Escreva o que você vai fazer.')
 if(o&&o[1]&&!canPay(o[1]))return toast('Falta dinheiro no Tesouro.')
 delete e.aberta;e.prox=Date.now()+ritmo96()[1]*1000
 if(k<0){
  show(escapeText(x.t),'<div class="espera61"><i></i><p>Cumprindo a tua ordem…</p></div>');const marca=modal.querySelector('.espera61');let r=null
  if(IA.viva())try{r=await IA.json(`Em um jogo, aconteceu isto com o presidente: ${JSON.stringify(x.t+'. '+x.d)}. Ele decidiu fazer: ${JSON.stringify(livre)}. ${REGRAS}
QUEM ELE É: ${JSON.stringify(texto95())}
Conte o que aconteceu de forma justa: ideia boa funciona, ideia ruim dá errado, com um detalhe concreto. Responda só com JSON: {"resultado":"2 ou 3 frases","custo_bi":0,"grupos":{"trabalhadores":0,"empresarios":0,"estudantes":0,"congresso":0,"instituicoes":0}} com grupos de -5 a 5 e custo de 0 a 8.`,30000,null,1200,false,'conversa')}catch{}
  if(s!==jogo)return
  const g=Object.fromEntries([T96,E96,S96,C96,I96].map(q=>[q,r?entre(r.grupos?.[q],-5,5):0]));if(!r)g[T96]=OFENSA95.test(normalize(livre))?-3:Math.random()<.65?2:-1
  o=[livre,r?entre(r.custo_bi,0,8):0,g,limpo(r?.resultado,420)||(g[T96]>0?'Deu certo. Não foi bonito, mas resolveu.':'Não saiu como você queria, e tinha câmera.')]
  if(o[1]&&!canPay(o[1]))o[1]=0
  fechar96(x,o,marca.isConnected&&modal.open);return
 }
 fechar96(x,o,true)
}
function fechar96(x,o,tela){
 if(o[1])transfer(-o[1])
 efeito100(o[4])
 const ef=mexer92(o[2]);if(x.tipo==='pessoal'&&familia95(x.q))mudarAf95(x.q,Object.values(o[2]).reduce((a,b)=>a+b,0)<-1?-6:4)
 recordNews(x.t,o[3],null,x.tipo==='pessoal'?'Sociedade':'Brasil');fato(x.t+': ele decidiu “'+o[0].slice(0,120)+'”. '+o[3])
 Diretor.notar(x.t+'. '+x.d+' O presidente decidiu: “'+o[0]+'”. Resultado: '+o[3],true);persist();atualizarTopo()
 if(tela)show(escapeText(x.t),'<p>'+escapeText(o[3])+'</p><p><b>'+(ef||'A opinião pública não se mexeu.')+'</b></p>'+btn('📸 Postar sobre isso',"postar95('"+(x.tipo==='pessoal'?'selfie':'gabinete')+"')",'wide')+btn('Seguir','modal.close();render()','gold wide'))
}
function ignorou96(){
 const e=estado96(),x=e.aberta;delete e.aberta;e.prox=Date.now()+ritmo96()[1]*1000
 efeito100(x.ig[2]);const ef=mexer92(x.ig[0]);if(x.tipo==='pessoal'&&familia95(x.q))mudarAf95(x.q,-3)
 recordNews(x.t,x.ig[1],null,x.tipo==='pessoal'?'Sociedade':'Brasil');Diretor.notar(x.t+'. '+x.d+' O presidente não respondeu a tempo. '+x.ig[1],true);persist();atualizarTopo()
 if(modal.dataset.surp&&modal.querySelector('.tempo96'))show(escapeText(x.t),'<p>O tempo acabou. '+escapeText(x.ig[1])+'</p><p><b>'+(ef||'')+'</b></p>'+btn('Entendi','modal.close()','gold wide'));else toast('Tarde demais: '+x.t+(ef?' · '+ef:''))
 faixa96()
}
setInterval(()=>{
 if(modal.dataset.surp&&(!modal.open||!modal.querySelector('.tempo96')))delete modal.dataset.surp
 if(!livre96())return
 const e=estado96()
 if(e.aberta){if(--e.aberta.resta<=0)return ignorou96();tique96();faixa96();return}
 $('#surp96')?.remove()
 if(ritmo96()[1]&&Date.now()>e.prox&&e.mes!==s.m&&!modal.open&&!vida().vazou?.aberto&&!s.brief)nova96()
 const a=vida().assunto;if(!a||Date.now()-a.at>540000)novoAssunto96()
},1000)
// ---- Assunto do dia ----
const ASSUNTOS96=['Pode ketchup na pizza?','Qual é a melhor padaria do Brasil?','Segunda-feira devia ser proibida?','Biscoito ou bolacha, de uma vez por todas','A novela matou o personagem errado?','O calor está normal ou o mundo acabou e não avisaram?','Quem paga a conta no primeiro encontro?','Criança pode ter celular na escola?','O juiz roubou ou foi pênalti?','Trabalhar de casa é trabalhar?','Feijão por cima ou por baixo do arroz?','Vale reclamar do vizinho no grupo do prédio?']
function novoAssunto96(t,d=''){const l=ASSUNTOS96.filter(x=>x!==vida().assunto?.t);vida().assunto={t:t||pick(l),d,at:Date.now()}}
const assunto96=()=>{const a=vida().assunto;return a&&!s.fora?btn('<small>💬 O BRASIL SÓ FALA DISSO</small><strong>'+escapeText(a.t)+'</strong>','opinar96()','assunto96'):''}
function opinar96(){const a=vida().assunto;conta95=1;publicar60();$('#post60').placeholder='O que você acha? '+a.t;$('#nova60').insertAdjacentHTML('afterbegin','<p class="tema96"><b>'+escapeText(a.t)+'</b> '+escapeText(a.d||'')+'</p>');vida().opinou=a.t}
