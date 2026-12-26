// Cada ministro leva problema e proposta da própria pasta. O presidente escolhe, e o estado do país muda.
// [mensagens, [[opção, custo, efeitos, resposta, lealdade]…]] · efeitos: a=grupos, uf=estado mais crítico, pais=todos, seg, sci
const CASOS112={
 0:[[['Chefe, 40% dos blindados estão parados por falta de peça.','Tenho três caminhos. Qual você prefere?'],[['Comprar peças lá fora',3,{seg:2,a:{3:4}},'Peças a caminho. A tropa agradeceu.',4],['Fábrica nacional de peças',5,{sci:3,a:{3:3,0:2}},'Demora mais, e fica aqui. Gostei.',6],['Adiar, há outra prioridade',0,{a:{3:-4}},'Entendido. Vou explicar aos quartéis.',-5]]],
  [['A família de um soldado morto em treinamento pede resposta.','Abro investigação pública ou resolvo por dentro?'],[['Investigação pública',0,{a:{6:4,3:-2}},'Vai doer, mas é o certo.',2],['Resolver por dentro',0,{a:{6:-3,3:2}},'Feito. Torça para ninguém vazar.',-1],['Pensão e mudança de regra',1,{a:{0:3,3:2}},'A mãe dele chorou no telefone. Obrigado.',6]]]],
 1:[[['Mapeei a rota do dinheiro da maior facção do país.','Preciso saber: bloqueio tudo agora ou sigo o rastro até o chefe?'],[['Bloquear agora',0,{seg:4},'Foram 2 bilhões congelados em uma noite.',3],['Seguir até o chefe',1,{seg:6,a:{6:1}},'Mais dois meses e a gente pega o topo.',5],['Passar aos estados',0,{seg:-2,a:{4:1}},'Eles vão brigar pela foto.',-4]]],
  [['Os policiais do interior estão trabalhando sem colete.','Compro coletes, contrato gente ou seguro a despesa?'],[['Comprar coletes',2,{seg:3,a:{3:4}},'Chegam em 30 dias.',4],['Contratar 5 mil policiais',4,{seg:5,pais:{jobs:1}},'As inscrições já passaram de 200 mil.',6],['Segurar a despesa',0,{seg:-2,a:{3:-3}},'Vou ter que olhar na cara deles.',-6]]]],
 2:[[['Tem escola rural com uma professora para cinco séries.','Contrato, levo aula por satélite ou junto as escolas?'],[['Contratar professores',4,{pais:{edu:3},a:{2:4}},'Dez mil vagas. A fila deu volta no quarteirão.',5],['Aula por satélite',2,{pais:{edu:2},sci:2},'Funciona melhor do que eu esperava.',3],['Juntar as escolas',0,{uf:{edu:-4},a:{2:-3}},'Tem criança acordando às quatro da manhã.',-5]]],
  [['A merenda subiu 30% e as prefeituras querem cortar a fruta.','Posso cobrir a diferença?'],[['Cobrir tudo',2,{pais:{edu:1,health:1},a:{0:3}},'Fruta garantida até dezembro.',5],['Comprar do pequeno produtor',1,{pais:{jobs:1},a:{0:3}},'Mais barato e mais gostoso.',6],['As prefeituras que se virem',0,{a:{0:-4}},'Vai aparecer na TV, já aviso.',-5]]]],
 3:[[['Uma turma de Recife criou um chip barato para celular.','Uma empresa de fora quer comprar a ideia. O que eu faço?'],[['Bancar a turma',3,{sci:6,a:{2:3}},'Eles pularam na chamada. Literalmente.',6],['Buscar sócio brasileiro',0,{sci:3,a:{1:3}},'Já tenho dois interessados.',3],['Deixar vender',0,{sci:-3,a:{1:2}},'Lá se vai mais uma.',-4]]],
  [['Metade das cidades pequenas ainda não tem internet que preste.','Faço com antena, com satélite ou espero as empresas?'],[['Antenas nas escolas',3,{sci:3,pais:{edu:2}},'A escola virou praça.',5],['Satélite',4,{sci:5},'Sinal até no meio do rio.',4],['Esperar as empresas',0,{a:{2:-2}},'Elas não vão. Você sabe.',-4]]]],
 4:[[['A dengue triplicou em três semanas.','Vacina, mutirão ou campanha? Preciso decidir hoje.'],[['Vacina em massa',4,{pais:{health:4},a:{0:4}},'As filas estão andando.',5],['Mutirão com agentes',2,{pais:{health:2,jobs:1}},'Quarenta mil agentes na rua.',4],['Só campanha na TV',0,{pais:{health:-3},a:{0:-3}},'Mosquito não vê televisão.',-6]]],
  [['Faltam 12 remédios na farmácia popular.','O fornecedor subiu o preço em 80%. Pago, quebro a patente ou negocio?'],[['Pagar',3,{pais:{health:2}},'Remédio na prateleira amanhã.',3],['Quebrar a patente',0,{pais:{health:3},a:{0:3,1:-4,5:-2}},'O laboratório está furioso. O povo, não.',4],['Negociar com calma',0,{pais:{health:-2}},'Pode levar meses.',-3]]]],
 5:[[['Temos janela de lançamento em 40 dias.','O foguete está 95% pronto. Lanço, adio ou convido um parceiro?'],[['Lançar',2,{sci:Math.random()<.7?7:-3},'Contagem regressiva marcada.',4],['Adiar e testar mais',1,{sci:3},'Ninguém vai lembrar do atraso, só do acerto.',5],['Chamar um país parceiro',0,{sci:3,a:{5:4}},'Três agências já ligaram.',3]]]],
 6:[[['Achei um agente estrangeiro trabalhando em um ministério.','Prendo, expulso ou deixo ele levar informação errada?'],[['Prender e contar ao país',0,{seg:2,a:{6:2,5:-2}},'A embaixada ligou em cinco minutos.',3],['Expulsar em silêncio',0,{a:{5:1}},'Saiu de madrugada. Ninguém viu.',2],['Alimentar com mentira',0,{sci:2,seg:3},'Agora ele trabalha para nós e não sabe.',6]]]],
 7:[[['O reservatório do Sudeste está em 22%.','Ligo as térmicas, aviso o povo ou compro de fora?'],[['Ligar as térmicas',3,{a:{1:3,0:-1}},'Luz garantida, conta mais cara.',3],['Pedir economia ao povo',0,{a:{0:-2,6:2}},'O consumo caiu 9%. Obrigado pela franqueza.',4],['Comprar dos vizinhos',2,{a:{5:3}},'O Paraguai topou na hora.',3]]],
  [['Tenho projeto pronto de energia solar em telhado de escola.','São 8 mil escolas. Começo por quais?'],[['Todas de uma vez',4,{pais:{edu:1},sci:3,a:{2:3}},'Vai ser a maior usina invisível do mundo.',6],['Pelo Nordeste',2,{sci:2,a:{0:2}},'Sol não falta. Começo segunda.',4],['Guardar para depois',0,{},'Mais um projeto na gaveta.',-4]]]]}
const abertos112=()=>vida().casos112??={}
const caso112=r=>{const c=abertos112()[r];return c&&s.dev.staff[r]?.name===c.n?CASOS112[+r[1]]?.[c.k]:null}
function mesPastas112(){
 if(s.fora||!s.dev?.staff)return
 const v=vida(),a=abertos112()
 for(const [r,c] of Object.entries(a)){const p=s.dev.staff[r];if(!p||p.name!==c.n){delete a[r];continue}if(s.m-c.m>=3){delete a[r];p.loyalty=clamp(p.loyalty-6);vida().memoria[idMinistro(r)]=['Levei um problema da pasta e ele não respondeu.',...(vida().memoria[idMinistro(r)]||[])].slice(0,30);recordNews(roleName(r)+' decide sem o presidente',p.name+' resolveu sozinh'+(ela89(p.name)?'a':'o')+' um problema da pasta depois de meses sem resposta.',null,'Política')}}
 if(s.m-(v.casoM??-1)<2||Object.keys(a).length>1)return
 const l=Object.keys(s.dev.staff).filter(r=>r[0]==='m'&&!a[r]&&!muted49(idMinistro(r))&&!esperando67(idMinistro(r))),r=pick(l.filter(r=>r!==v.casoU).length?l.filter(r=>r!==v.casoU):l);if(!r)return
 v.casoM=s.m;v.casoU=r;const u=v.casoFeito??={},n=CASOS112[+r[1]].length,k=(u[r]=(u[r]??-1)+1)%n
 a[r]={k,m:s.m,n:s.dev.staff[r].name};puxarAssunto(idMinistro(r),CASOS112[+r[1]][k][0],null,'urgente')
}
function cartao112(i){const r=cargo62(i),c=caso112(r);return c?'<div class="acordo60 caso112"><small>Decisão da pasta</small><b>'+escapeText(c[0].at(-1))+'</b><div>'+c[1].map(([t,b],k)=>btn(escapeText(t)+(b?' · '+b+' bi':''),"resolve112('"+r+"',"+k+')')).join('')+'</div></div>':''}
function resolve112(r,k){
 const c=caso112(r);if(!c)return;const [t,b,e,res,lo]=c[1][k],i=idMinistro(r),p=s.dev.staff[r]
 if(b&&!canPay(b))return toast('Falta dinheiro no Tesouro.')
 if(b)transfer(-b);delete abertos112()[r];p.loyalty=clamp(p.loyalty+lo)
 for(const [g,n] of Object.entries(e.a||{}))s.a[g]=clamp(s.a[g]+n)
 if(e.seg)s.security=clamp(s.security+e.seg);if(e.sci)s.science=clamp(s.science+e.sci)
 const R=republic().regions,muda=(u,o)=>{for(const [q,n] of Object.entries(o||{}))u[q]=clamp(u[q]+n)}
 if(e.pais)R.forEach(u=>muda(u,e.pais));if(e.uf)muda(R.reduce((x,y)=>x.edu<y.edu?x:y),e.uf)
 note37(i,t+'.',true);vida().memoria[i]=['Levei à mesa: '+c[0][0]+' Ele decidiu: '+t+'.',...(vida().memoria[i]||[])].slice(0,30)
 log(roleName(r),p.name+': '+c[0][0]+' Decisão do presidente: '+t+'.');persist();atualizarTopo();chat37(i);const jogo=s;setTimeout(()=>{if(s===jogo)receber(i,res,true,'resposta')},1300)
}
const papelCaso112=r=>{const c=caso112(r);return c?' VOCÊ LEVOU UM PROBLEMA E ESPERA A DECISÃO DELE: '+c[0].join(' ')+' Opções: '+c[1].map(x=>x[0]).join('; ')+'. Defenda a que preferir, mas quem decide é ele, nos botões.':''}
