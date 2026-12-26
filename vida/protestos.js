// Manifestação com dono: quem lidera, do que reclama, por que e o que pede. Dá para levar o caso à Maya.
const da105=u=>doEst87(provinces.indexOf(u.uf)),na105=u=>da105(u).replace(/^de /,'em ').replace(/^d/,'n'),o105=u=>da105(u).replace(/^de /,'').replace(/^d/,'')
const TEMAS105={
 saude:{n:'saúde',obra:0,kw:/saude|hospital|medic|\bsus\b|leito|remedio|posto|enferm/,org:['Comissão de pacientes','Sindicato dos enfermeiros','Associação das mães do posto'],
  t:[c=>'Tem gente dormindo na fila do hospital em '+c+' para conseguir uma ficha. Minha vizinha esperou onze horas com o filho no colo.',c=>'O posto do meu bairro em '+c+' está sem médico faz semanas. Mandam a gente para o hospital, e o hospital manda voltar.'],
  pq:u=>'A saúde '+da105(u)+' está em '+Math.round(u.health)+'%, com poucos leitos e médicos para quem precisa.',pede:['Médico em todos os postos','Mais leitos no hospital','Remédio sem falta'],lei:u=>'Garantir médico em todos os postos de saúde e prazo máximo de 30 dias para consulta e exame no SUS, com repasse extra para '+o105(u)+' e os estados com pior atendimento.'},
 educacao:{n:'educação',obra:1,kw:/educa|escola|creche|profess|ensino|alun|merenda|universi/,org:['Associação de pais e mestres','Sindicato dos professores','Grêmio estudantil'],
  t:[c=>'Em '+c+' tem turma com 48 alunos e teto pingando em cima do caderno. A gente cansou de fazer rifa para comprar ventilador.',c=>'Meu filho está sem professor de matemática desde o começo do ano em '+c+'. Isso não é greve, é abandono.'],
  pq:u=>'A educação '+da105(u)+' está em '+Math.round(u.edu)+'%. Faltam professor, vaga e escola em boas condições.',pede:['Reforma das escolas','Contratar professores','Vaga em creche'],lei:u=>'Limitar as turmas a 30 alunos, contratar professores e criar um fundo para reformar escolas públicas, começando por '+nomeEst87(provinces.indexOf(u.uf))+' e os estados com pior ensino.'},
 seguranca:{n:'segurança',obra:2,kw:/seguranc|crime|policia|violenc|faccao|assalt|roubo|ilumina/,org:['Conselho de moradores','União dos comerciantes','Mães da periferia'],
  t:[c=>'Em '+c+' o comércio fecha às seis da tarde de medo. Fui assaltado três vezes neste ano, e a viatura nunca chega.',c=>'A gente enterrou mais um menino do bairro em '+c+'. Queremos polícia que proteja e luz na rua.'],
  pq:u=>'A criminalidade '+na105(u)+' está em '+Math.round(u.crime)+'%, e os moradores dizem que falta policiamento e iluminação.',pede:['Policiamento à noite','Iluminação nas ruas','Projeto para os jovens'],lei:u=>'Criar um programa nacional de policiamento de bairro com câmeras, iluminação pública e oficinas para jovens, com prioridade para '+o105(u)+' e os estados mais violentos.'},
 emprego:{n:'emprego',obra:3,kw:/empreg|salario|trabalh|desempreg|renda|aposent|\bjornada\b/,org:['Movimento dos desempregados','Sindicato dos metalúrgicos','Cooperativa de costureiras'],
  t:[c=>'A fábrica fechou e deixou 400 famílias na rua em '+c+'. Eu tenho 52 anos, quem é que vai me contratar?',c=>'Em '+c+' o jovem estuda, se forma e vai embora, porque aqui só tem bico. A gente quer trabalho, não esmola.'],
  pq:u=>'O desemprego '+na105(u)+' está em '+Math.round(100-u.jobs)+'%, com fábricas e lojas fechando.',pede:['Vagas com carteira assinada','Curso de formação','Incentivo para empresas se instalarem'],lei:u=>'Reduzir impostos por dois anos para empresas que contratarem com carteira assinada '+na105(u)+' e nos estados com mais desemprego, com metade das vagas para jovens e maiores de 50 anos.'},
 agua:{n:'água',obra:5,kw:/\bagua\b|seca|saneament|cisterna|esgoto|estiagem/,org:['Federação dos agricultores familiares','Associação do bairro','Comissão da seca'],
  t:[c=>'O caminhão-pipa passa a cada quinze dias. A gente mora perto de '+c+' e escolhe entre dar água para o bicho ou para a criança.',c=>'A torneira em '+c+' sai ar. Pagamos a conta todo mês e carregamos balde na cabeça.'],
  pq:u=>'A seca apertou '+na105(u)+' e a rede de água não chega a todos os bairros e comunidades.',pede:['Caminhão-pipa toda semana','Poços e cisternas','Obra de saneamento'],lei:u=>'Universalizar água tratada e esgoto em cinco anos, com cisternas e poços de emergência para '+o105(u)+' e as áreas de seca.'},
 enchente:{n:'enchentes',obra:5,kw:/enchente|chuva|desliza|encosta|drenag|defesa civil|moradia|habitac|saneament/,org:['Desabrigados da enchente','Associação de moradores do morro','Comissão da ribeirinha'],
  t:[c=>'A água levou minha casa pela segunda vez em '+c+'. Prometeram moradia da outra vez, e eu ainda estou no ginásio da escola.',c=>'Toda chuva a gente tira os velhos no colo em '+c+'. Todo mundo sabe onde alaga, e ninguém faz a obra.'],
  pq:u=>'As chuvas atingiram '+o105(u)+', onde faltam drenagem, contenção de encosta e moradia segura.',pede:['Moradia para os desabrigados','Drenagem e contenção','Alerta por celular'],lei:u=>'Criar um plano nacional contra enchentes, com drenagem, contenção de encostas, alerta por celular e moradia para quem perdeu a casa, começando por '+nomeEst87(provinces.indexOf(u.uf))+'.'}}
const cap105=u=>CAPITAIS61[u.uf]||u.uf
function novaQueixa105(i){
 const u=uf84(i),r=sorteio89(semente89('queixa'+u.uf+s.m)),t=tempo103()[u.uf],l=[['saude',u.health],['educacao',u.edu],['emprego',u.jobs],['seguranca',100-u.crime]].sort((a,b)=>a[1]-b[1])
 let k=t==='seca'&&r()<.7?'agua':t==='chuva'&&s.m-posse70()>=6&&r()<.55?'enchente':l[r()<.8?0:1][0];if(k==='enchente'&&s.m-posse70()<6)k=l.find(([x])=>x!=='enchente')[0];if(k===u.ultimaQueixa)k=l.find(([x])=>x!==k)[0]
 const T=TEMAS105[k];u.ultimaQueixa=k
 return u.queixa={k,lider:nomeNovo104(Math.floor(r()*64)),org:T.org[Math.floor(r()*T.org.length)],t:T.t[Math.floor(r()*T.t.length)](cap105(u)),pq:T.pq(u),pede:T.pede,lei:T.lei(u),m:s.m,estado:'aberta'}
}
const queixa105=i=>uf84(i).queixa||novaQueixa105(i)
const abertos105=()=>s.republic?republic().regions.map((u,i)=>[u,i]).filter(([u])=>u.protest&&u.queixa):[]
// Com IA, o líder fala do que aconteceu de verdade na partida, inclusive das leis do jogador.
async function escrever105(i,q){
 const u=uf84(i),T=TEMAS105[q.k]
 const r=await IA.json(`Um protesto em um jogo sobre a presidência. Escreva o que o líder da manifestação diz ao presidente. ${REGRAS}
LÍDER: ${q.lider}, ${q.org}. LUGAR: ${cap105(u)} (${u.uf}). TEMA: ${T.n}.
NÚMEROS DO ESTADO: ${JSON.stringify({saude:u.health,educacao:u.edu,emprego:u.jobs,criminalidade:u.crime,apoio_ao_presidente:Math.round(u.pop)})}
LEIS RECENTES: ${JSON.stringify(s.laws.slice(-4).map(l=>[l.title,l.status,(l.ementa||l.body||'').slice(0,160)]))}
O QUE ACONTECEU: ${JSON.stringify(semRombo(vida().fatos.slice(0,8)))}
A reclamação é concreta, com uma cena vivida, e pode citar uma lei ou decisão da lista se ela piorou ou não resolveu a vida deles. Nada de xingamento.
Responda só com JSON: {"reclama":"2 ou 3 frases na voz do líder","porque":"1 frase simples explicando a causa","pedidos":["3 pedidos curtos e possíveis"],"ideia_lei":"1 frase: uma lei que resolveria, com medida concreta"}`,15000,null,700,false,'conversa')
 const p=(Array.isArray(r.pedidos)?r.pedidos:[]).map(x=>limpo(x,80)).filter(Boolean).slice(0,3)
 if(!limpo(r.reclama)||p.length<2)return
 Object.assign(q,{t:limpo(r.reclama,460),pq:limpo(r.porque,240)||q.pq,pede:p,lei:limpo(r.ideia_lei,360)||q.lei,ia:1})
}
async function protesto105(i){
 const u=uf84(i),jogo=s
 if(!u.protest){if(u.heard===s.m)return regional(i);if(u.pop>=40&&!u.queixa)return regional(i);u.protest=true}
 const q=queixa105(i)
 if(IA.viva()&&!q.ia&&q.estado==='aberta'){
  show('Protesto em '+cap105(u),'<div class="espera61" id="chega105"><i></i><p>'+escapeText(q.lider)+' está vindo falar com você…</p></div>');const marca=$('#chega105')
  await escrever105(i,q).catch(()=>{});if(s!==jogo||!marca.isConnected||!modal.open)return
 }
 persist()
 const o=TEMAS105[q.k].obra,feita=em84(u).includes(o)
 show('Protesto em '+cap105(u),'<div class="chama96">'+'<span class="face38">'+retrato89(q.lider,{roupa:'casual'})+'</span><p><b>'+escapeText(q.lider)+' · '+escapeText(q.org)+'</b>“'+escapeText(q.t)+'”</p></div>'+
 '<div class="caso105"><h3>Por que estão na rua</h3><p>'+escapeText(q.pq)+'</p><h3>O que eles pedem</h3><ul>'+q.pede.map(x=>'<li>'+escapeText(x)+'</li>').join('')+'</ul>'+(q.estado==='maya'?'<p><b>A Maya já está vendo este caso contigo.</b></p>':q.ign?'<p><b>Você ignorou este protesto. Ele cresceu.</b></p>':'')+'<small>Apoio em '+u.uf+' · '+Math.round(u.pop)+'%</small></div>'+
 btn('💬 '+(q.estado==='maya'?'Voltar à conversa com a Maya':'Analisar com a Maya'),q.estado==='maya'?'chat37(-5)':'analisar105('+i+')','gold wide')+
 btn('📜 Criar uma lei sobre isso','lei105('+i+')','wide')+
 (feita?'<p>🏗 '+localWorks[o]+' já em obra aqui. Fica pronta em '+date(s.m+1)+'.</p>':btn('🏗 '+localWorks[o]+' em '+u.uf+' · 3 bi',"perguntar84('local',"+o+','+i+')','wide'))+
 btn('🤝 Prometer resolver em 3 meses','promete105('+i+')','wide')+
 btn('Ignorar','ignora105('+i+')','link wide')+btn('Ver o estado','regional('+i+')','link wide'))
}
function analisar105(i){
 const u=uf84(i),q=queixa105(i),T=TEMAS105[q.k];q.estado='maya'
 const t='Maya, tem protesto em '+cap105(u)+' ('+u.uf+'). '+q.lider+', '+q.org+', falou: “'+q.t+'” Eles pedem: '+q.pede.join('; ').toLowerCase()+'. Como a gente resolve isso? Lei, obra ou conversa?'
 state49().memory[-5]={open:'lei',label:'Criar lei sobre '+T.n,ideia:q.lei}
 modal.close();chat37(-5);Som.tocar('enviar');note37(-5,t,true);persist();pintarChat(-5);responder60(-5,t)
}
// Sem IA, a Maya ainda entende o caso.
function reservaMaya105(i,texto){
 if(i!==-5||!/^Maya, tem protesto em /.test(texto||''))return null
 const x=abertos105().find(([u,k])=>texto.includes('('+u.uf+')'));if(!x)return null
 const [u]=x,q=u.queixa,T=TEMAS105[q.k]
 return ['Li. '+q.pq,'Para resolver rápido: '+localWorks[T.obra].toLowerCase()+' '+na105(u)+'. Três bi e fica pronto mês que vem.','Para resolver de vez, eu faria uma lei. A ideia: '+q.lei,'Deixei os dois botões aqui embaixo. Só não some, porque '+q.lider.split(' ')[0]+' vai cobrar.']
}
function botoes105(){const x=abertos105().filter(([u])=>u.queixa.estado==='maya').sort((a,b)=>b[0].queixa.m-a[0].queixa.m)[0];if(!x)return '';const [u,i]=x,o=TEMAS105[u.queixa.k].obra;return (em84(u).includes(o)?'':btn('🏗 '+localWorks[o]+' em '+u.uf,"perguntar84('local',"+o+','+i+')'))+btn('📢 Protesto em '+u.uf,'protesto105('+i+')')}
function lei105(i){const q=queixa105(i);if(q.estado==='aberta')q.estado='lei';persist();modal.close();createLaw(q.lei)}
function promete105(i){
 const u=uf84(i),q=queixa105(i)
 u.promessa105={...q,ate:s.m+3,ini:indice105(u,q.k)};delete u.queixa;u.protest=false;u.heard=s.m;u.pop=clamp(u.pop+4)
 semear('Você prometeu a '+q.lider+' ('+u.uf+') resolver em 3 meses: '+q.pede.join(', '),3,q.lider);fato('Prometeu em '+u.uf+' resolver: '+TEMAS105[q.k].n)
 Diretor.notar('O presidente ouviu o protesto em '+u.uf+' e prometeu a '+q.lider+' resolver em três meses: '+q.pede.join(', ')+'.',true)
 naFila92({author:pessoa(q.lider,q.org+' · '+u.uf,'Povo'),topic:u.uf+' · Protesto',text:'O presidente ouviu a gente e deu prazo de três meses. Vou contar os dias.',when:date(s.m),ia:1},4000)
 persist();atualizarTopo();show('Promessa feita','<p>'+escapeText(q.lider)+' aceitou esperar até <b>'+date(s.m+3)+'</b>. Uma obra ou uma lei sobre '+TEMAS105[q.k].n+' cumpre a promessa.</p>'+btn('📜 Já criar a lei','modal.close();createLaw(uf84('+i+').promessa105.lei)','gold wide')+btn('Seguir','modal.close();render()','wide'))
}
function ignora105(i){
 const u=uf84(i),q=queixa105(i);q.ign=(q.ign||0)+1;u.pop=clamp(u.pop-4)
 naFila92({author:pessoa(q.lider,q.org+' · '+u.uf,'Povo'),topic:u.uf+' · Protesto',text:pick(['Fomos até o presidente e ele virou as costas. Amanhã tem mais gente aqui.','Ele nem respondeu. A praça já dobrou de tamanho.']),when:date(s.m),ia:1},3000)
 Diretor.notar('O presidente ignorou o protesto em '+u.uf+', liderado por '+q.lider+'. Eles pedem: '+q.pede.join(', ')+'.',true)
 persist();modal.close();render();toast('Protesto ignorado · apoio em '+u.uf+' −4')
}
const indice105=(u,k)=>({saude:u.health,educacao:u.edu,emprego:u.jobs,seguranca:100-u.crime})[k]??u.health
function resolveu105(i,como){
 const u=uf84(i),q=u.queixa||u.promessa105;if(!q)return
 marco115('rua','Fim do protesto em '+u.uf+' depois de '+como)
 u.protest=false;u.heard=s.m;delete u.queixa;delete u.promessa105;u.pop=clamp(u.pop+6)
 naFila92({author:pessoa(q.lider,q.org+' · '+u.uf,'Povo'),topic:u.uf+' · Protesto',text:pick(['Saímos da rua. Dessa vez ouviram a gente.','A luta valeu. Agora é fiscalizar para ver se funciona.']),when:date(s.m),ia:1},6000)
 recordNews(u.uf+' · Fim do protesto',q.lider+' encerrou a manifestação depois de '+como+'.',i,'Ruas')
}
// Uma lei que fala do assunto encerra os protestos sobre ele.
function leiProtesto105(l){
 if(!s?.vida||!s.republic)return
 const t=normalize([l.title,l.ementa,l.provisions,l.body].filter(Boolean).join(' '))
 if(l.v&&l.v[1]<-2)return
 republic().regions.forEach((u,i)=>{const q=u.queixa||u.promessa105;if(q&&TEMAS105[q.k].kw.test(t))resolveu105(i,'a lei “'+l.title+'” entrar em vigor')})
}
function mesProtesto105(){
 if(!s.republic||s.fora)return
 republic().regions.forEach((u,i)=>{
  if(!u.protest&&u.queixa&&s.m-u.queixa.m>1)delete u.queixa
  const p=u.promessa105;if(!p||s.m<p.ate)return
  if(indice105(u,p.k)>=p.ini+7)return resolveu105(i,'a situação melhorar no estado')
  delete u.promessa105;const {ate,ini,...q}=p;u.queixa={...q,m:s.m,estado:'aberta',ia:0,t:'Você olhou no meu olho e prometeu resolver em três meses. O prazo venceu e nada mudou em '+cap105(u)+'.'};u.protest=true;u.pop=clamp(u.pop-8)
  recordNews(u.uf+' · Promessa vencida',p.lider+' voltou às ruas: o prazo do presidente acabou.',i,'Ruas')
  Diretor.notar('Venceu a promessa do presidente ao protesto em '+u.uf+'. '+p.lider+' voltou às ruas e cobra: '+p.pede.join(', ')+'.',true)
 })
}
