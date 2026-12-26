// Uma denúncia pode virar crise: imprensa, assinaturas, CPI, depoimento ao vivo e relatório. Cada mês pede uma escolha.
const FASES117=['Denúncia','Imprensa','Assinaturas','Depoimento','Relatório']
const cpi117=()=>s?.vida?.cpi
const semCPI117=()=>s.reg>=2||charter().house===1
function abrirCrise117(t,alvo,real=Math.random()<.5,calor=34){
 const v=vida();if(v.cpi||s.fora||imune()&&Math.random()<.6)return
 const r=Object.entries(s.dev.staff).find(([,p])=>p.name===alvo)?.[0]
 v.cpi={t,alvo,r,real,prova:real?42:16,calor,f:0,m:s.m,cred:50,log:[]};marco115('cpi','Estoura a denúncia: '+t,2)
 Diretor.notar('CRISE: '+t+'. O nome citado é '+alvo+'.',true)
 puxarAssunto(-1,['Presidente, estourou.',t+'. O nome no meio é '+alvo+'.','Temos este mês para escolher um caminho. Está no Gabinete, em “Crise”.'],null,'urgente')
}
const muda117=(cal,pr,t,a=null)=>{const c=cpi117();c.calor=clamp(c.calor+cal);c.prova=clamp(c.prova+pr);c.dec=1;c.log.push([FASES117[c.f],t]);if(a)mexer92(a);persist();fechaTela117(t)}
const fechaTela117=t=>show('Crise','<p>'+escapeText(t)+'</p>'+medidor117()+btn('Seguir','modal.close();render()','gold wide')+btn('Ver a crise','telaCrise117()','link wide'))
const medidor117=()=>{const c=cpi117();return c?meter('Calor nas ruas e na imprensa',c.calor)+meter('Força das provas',c.prova):''}
const assin117=()=>{const c=cpi117();return Math.round(Math.min(513,cam110().d.reduce((a,d,k)=>a+(d.af+(DEP110[k][1]===partido116().p&&apita116()?6:0)<43+(c.calor-45)*.3?PESO110(k):0),0)))}
function telaCrise117(){
 const c=cpi117();if(!c)return show('Crise','<p>Nenhuma crise aberta. Aproveite.</p>'+btn('Fechar','modal.close()','wide'))
 const o=(n,x,f)=>btn('<strong>'+n+'</strong><small>'+x+'</small>',f),al=escapeText(c.alvo),dita=semCPI117();let h=''
 if(!c.dec){
  if(c.f===0)h=o('🔦 Abrir tudo','Entrega documento, afasta suspeitos e manda investigar.',"crise117('abrir')")+(c.r?o('🪓 Entregar '+al,'Demite hoje. A crise perde o alvo.',"crise117('entregar')"):'')+o('🛡 Proteger '+al,'Defende em público. Se for verdade, cola em você.',"crise117('proteger')")+o('🤫 Abafar','Pede calma aos aliados e some com o assunto. Se vazar, piora.',"crise117('abafar')")
  if(c.f===1)h=o('🎙 Dar uma coletiva','Encarar perguntas. Vale o que você disser.',"crise117('coletiva')")+o('📄 Soltar uma nota','Seguro e frio.',"crise117('nota')")+o('📣 Culpar a oposição','Anima os teus e irrita o resto.',"crise117('culpar')")+(dita?o('🚫 Tirar o jornal do ar','Cala a notícia e queima as instituições.',"crise117('censura')"):'')
  if(c.f===2)h='<p>Para abrir a CPI são precisas <b>171</b> assinaturas. Hoje há <b>'+assin117()+'</b>.</p>'+o('🤝 Pedir para retirarem assinaturas','Usa 2 articulações. Funciona com quem confia em você.',"crise117('retirar')")+o('🪑 Deixar abrir e negociar o comando','A CPI sai, com um relator mais calmo.',"crise117('relator')")+o('✊ Apoiar a CPI','“Quem não deve não teme.”',"crise117('apoiar')")
  if(c.f===3)h='<p>A CPI quer ouvir o governo ao vivo.</p>'+o('🪖 Ir você mesmo','Cinco perguntas ao vivo. Pode salvar ou afundar.',"depor117()")+(c.r&&s.dev.staff[c.r]?.name===c.alvo?o('👤 Mandar '+al,'Depende de quem é e da lealdade.',"crise117('ministro')"):'')+o('⚖️ Ficar calado','É um direito. O país entende como quiser.',"crise117('calado')")
  if(c.f===4)h='<p>O relatório será votado no fim do mês.</p>'+o('🗳 Buscar votos na comissão','Usa 2 articulações.',"crise117('votos')")+o('📚 Entregar plano contra corrupção','Mostra resposta concreta.',"crise117('plano')")+o('⏳ Esperar','Seja o que for.',"crise117('esperar')")
 }
 show('Crise · '+escapeText(FASES117[c.f]),'<ol class="fases117">'+FASES117.slice(0,dita?2:5).map((n,k)=>'<li class="'+(k<c.f?'foi117':k===c.f?'agora117':'')+'">'+n+'</li>').join('')+'</ol><p><b>'+escapeText(c.t)+'.</b></p>'+medidor117()+(h?'<div class="saidas92">'+h+'</div>':'<p>✅ Tua decisão deste mês está tomada. A próxima fase chega na virada.</p>')+(c.log.length?'<details><summary>O que você já fez</summary>'+c.log.map(([f,t])=>'<p><b>'+f+':</b> '+escapeText(t)+'</p>').join('')+'</details>':'')+btn('Fechar','modal.close()','link wide'))
}
function crise117(k){
 const c=cpi117();if(!c||c.dec)return;const n=c.alvo,al=Math.random()
 if(k==='abrir'){s.dev.risk=Math.max(0,s.dev.risk-15);return muda117(-14,c.real?14:-14,c.real?'Os documentos confirmaram parte da denúncia. O país viu que você não escondeu.':'Os documentos mostraram que a denúncia tinha buraco.',{instituicoes:3})}
 if(k==='entregar'){const p=s.dev.staff[c.r];if(p)demitir104(c.r,'escandalo');return muda117(c.real?-20:-8,c.real?-6:0,c.real?n+' caiu antes do almoço. Metade do problema foi junto.':n+' caiu, e agora a história é que você entregou alguém inocente.',c.real?{trabalhadores:2}:{instituicoes:-1})}
 if(k==='proteger'){c.colou=1;const p=s.dev.staff[c.r];if(p)p.loyalty=clamp(p.loyalty+15);return muda117(9,c.real?6:-4,'“Ponho a mão no fogo por '+n+'.” A frase já está em todo lugar.')}
 if(k==='abafar'){const v=al<.42;return muda117(v?20:-16,v?10:0,v?'O pedido de silêncio vazou. Agora são duas notícias.':'O assunto sumiu das primeiras páginas. Por enquanto.',v?{instituicoes:-3}:{instituicoes:-1})}
 if(k==='coletiva'){if(socialState().press!==s.m){c.dec=1;c.espera=s.m;persist();modal.close();return pressRoom(c.t)}{return muda117(-4,0,'Você já tinha falado com a imprensa neste mês. A equipe reforçou o recado.')}}
 if(k==='nota')return muda117(-3,0,'A nota tinha quatro parágrafos e nenhuma novidade.')
 if(k==='culpar'){world().opposition=clamp(world().opposition+3);return muda117(al<.5?-7:10,0,al<.5?'A tua base comprou a briga, e o assunto virou outro.':'Pegou mal. Até aliado pediu “respostas, não ataques”.',{congresso:-2})}
 if(k==='censura'){s.a[6]=clamp(s.a[6]-6);s.a[5]=clamp(s.a[5]-4);return muda117(-26,0,'O jornal saiu do ar às dez da noite. O silêncio também é notícia lá fora.')}
 if(k==='retirar'){if(!gasta110(2))return;const q=cam110().d.map((d,j)=>[d.af,j]).filter(([a])=>a>=30&&a<50).slice(0,6);for(const [,j] of q)cam110().d[j].af=clamp(cam110().d[j].af+8);return muda117(3,0,'Alguns nomes saíram da lista. Agora são '+assin117()+' assinaturas.')}
 if(k==='relator'){c.relator=1;return muda117(-6,-5,'O relator escolhido é um velho conhecido. Fala baixo e adora um acordo.')}
 if(k==='apoiar'){c.apoiou=1;return muda117(-10,c.real?6:-6,'“Quero a CPI mais do que vocês.” A oposição ficou sem discurso por um dia.',{instituicoes:3})}
 if(k==='ministro'){const p=s.dev.staff[c.r],g=(p.skill-70)*.5+(p.loyalty-50)*.4+(c.real?-14:8)+al*16-8;c.cred=clamp(50+g);if(p.loyalty<38){c.colou=1;return muda117(16,14,n+' chorou, pediu água e disse: “eu só cumpria ordens”. Todos olharam para o palácio.')}return muda117(g>0?-12:9,g>0?-8:6,g>0?n+' respondeu tudo, com data e recibo.':n+' se contradisse três vezes em uma hora.')}
 if(k==='calado')return muda117(7,-2,'A cadeira ficou vazia. A foto da cadeira ficou famosa.')
 if(k==='votos'){if(!gasta110(2))return;c.ajuda=(c.ajuda||0)+10;return muda117(2,-6,'Dois votos da comissão mudaram de humor depois do café.')}
 if(k==='plano'){s.dev.risk=Math.max(0,s.dev.risk-20);c.ajuda=(c.ajuda||0)+7;return muda117(-12,0,'Portal com todos os contratos, auditoria independente e proteção para quem denuncia. Bem recebido.',{instituicoes:4})}
 if(k==='esperar')return muda117(0,0,'Você foi dormir cedo. Não dormiu.')
}
// ---- Depoimento ao vivo ----
CENAS72.cpi117='<path d="M0 0H320V150H0Z" fill="#241c17"/><path d="M0 0H320V70H0Z" fill="#3a2c22"/><path d="M20 58H300V84H20Z" fill="#7a5534"/><g fill="#120d0a"><circle cx="54" cy="40" r="10"/><path d="M38 62q0 -18 16 -18t16 18Z"/><circle cx="108" cy="38" r="10"/><path d="M92 60q0 -18 16 -18t16 18Z"/><circle cx="160" cy="36" r="11"/><path d="M142 60q0 -20 18 -20t18 20Z"/><circle cx="212" cy="38" r="10"/><path d="M196 60q0 -18 16 -18t16 18Z"/><circle cx="266" cy="40" r="10"/><path d="M250 62q0 -18 16 -18t16 18Z"/></g><path d="M112 118H208V126H112Z" fill="#a9824a"/><path d="M150 118V104M170 118V104" stroke="#0d0a08" stroke-width="3"/><circle cx="160" cy="112" r="12" fill="#0d0a08"/><path d="M136 150q2 -26 24 -26t24 26Z" fill="#0d0a08"/><g class="flash72" fill="#fff"><circle cx="30" cy="112" r="8"/><circle cx="288" cy="116" r="7"/></g>'
const PERG117=[c=>'O senhor sabia? Sim ou não. O país está ouvindo.',c=>'Se sabia, por que '+(c.colou?'pôs a mão no fogo por '+c.alvo:'demorou a agir')+'?',c=>'Temos uma planilha com valores e datas. O senhor reconhece este documento?',c=>'Quem ganhou com isso, presidente? Me dê um nome.',c=>'Última pergunta. O que o senhor diz a quem pagou essa conta?']
const OPC117=[[{texto:'Não sabia. Quando soube, mandei investigar.',tom:'direto'},{texto:'O senhor está aqui por voto ou por holofote?',tom:'ataque'},{texto:'Preciso consultar meus assessores.',tom:'evasivo'}],[{texto:'Errei na demora, e assumo isso aqui.',tom:'sincero'},{texto:'Confio nas pessoas até prova em contrário.',tom:'direto'},{texto:'Não vou responder a uma provocação.',tom:'evasivo'}],[{texto:'Reconheço, e trouxe a versão completa dele.',tom:'provas'},{texto:'Isso é uma montagem.',tom:'ataque'},{texto:'Não me lembro desse papel.',tom:'evasivo'}],[{texto:'Quem apura é a Justiça. Eu entrego tudo o que tenho.',tom:'direto'},{texto:'O nome está no seu próprio partido, deputado.',tom:'ataque'},{texto:'Trouxe os extratos. Leia em voz alta, por favor.',tom:'provas'}],[{texto:'Peço desculpa, e o dinheiro vai voltar.',tom:'sincero'},{texto:'Que julguem pelo que eu fiz pelo Brasil.',tom:'direto'},{texto:'Sem mais, senhor presidente.',tom:'evasivo'}]]
const TOM117=(t,c)=>({direto:6,sincero:10,provas:c.real?(Math.random()<.45?10:-13):12,ataque:Math.random()<.35?8:-11,evasivo:-9,'silêncio':-12,livre:2}[t]??2)
function depor117(){
 const c=cpi117(),d=cam110().d,k=d.map((x,j)=>[x.af,j]).sort((a,b)=>a[0]-b[0])[0][1];if(!c||c.dec)return
 abrirPalco72({tipo:'cpi',c,titulo:'CPI · Depoimento',quem:'Dep. '+DEP110[k][0],dep:k,etapas:FASES117.map((_,j)=>'Pergunta '+(j+1)),cor:'#8a3b2f',rotulo:'Credibilidade',clima:clamp(46+(c.relator?6:0)+(c.apoiou?6:0)-(c.colou?8:0)),tempo:45,silencio:'(não respondeu)',cena:()=>'cpi117',livre:'Ou responda do teu jeito',aviso:'Levantar no meio do depoimento? Vão ler como confissão.',
  pedido:pedido117,ler:ler117,reserva:reserva117,acabar:fim117})
 falaPalco72('narra72','A sala está lotada. O presidente da comissão pede silêncio pela terceira vez.');turnoPalco72('')
}
function pedido117(p,texto,tom){
 const c=p.c,k=p.turno+(texto?1:0),fim=k>=5
 return `Você conduz o DEPOIMENTO do presidente em uma CPI ao vivo, em um jogo. ${REGRAS}
A CRISE: ${c.t}. NOME CITADO: ${c.alvo}. ${c.real?'A denúncia é VERDADEIRA, e há documentos.':'A denúncia é em boa parte FALSA ou exagerada.'} Provas: ${c.prova} de 100.
O QUE O GOVERNO JÁ FEZ: ${JSON.stringify(c.log)}
QUEM PERGUNTA: ${p.quem}, ${PARTIDO110[DEP110[p.dep][1]]}, ${DEP110[p.dep][4]}. Outros deputados podem interromper.
CREDIBILIDADE DELE: ${p.clima} de 100. ATÉ AQUI: ${JSON.stringify(p.falas.slice(-10))}
${texto?'ELE RESPONDEU: '+JSON.stringify(texto)+(tom&&tom!=='livre'?' (tom '+tom+')':'')+'. Avalie com rigor: respondeu mesmo, fugiu, mentiu, se contradisse com o que o governo fez?':''}
${fim?'ACABOU. Em "narracao", como a sala e o país reagem. Em "fala", a última frase do deputado.':'Faça a pergunta '+(k+1)+' de 5, curta, dura e ligada ao que ele acabou de dizer.'}
Responda só com JSON: {"narracao":"1 frase","fala":"até 240 caracteres","clima":0${fim?'':',"opcoes":[{"texto":"resposta em 1ª pessoa, até 20 palavras","tom":"direto|sincero|provas|ataque|evasivo"}]'}}
clima de -16 a 16 pela última resposta.${fim?'':' 3 opções diferentes.'}`
}
function ler117(r,p){const o=opcoesLer72(r.opcoes),f=limpo(r.fala,420);if(!f)throw {code:'formato'};return {narracao:limpo(r.narracao,300),fala:f,clima:entre(r.clima,-16,16),opcoes:o.length>1?o:OPC117[Math.min(4,p.turno)]}}
function reserva117(p,texto,tom){const k=p.turno+(texto?1:0),n=texto?TOM117(tom,p.c):0;return {clima:n,narracao:!texto?'':n>7?'A sala fica em silêncio. Alguém anota devagar.':n>0?'Murmúrios. Ninguém interrompe.':'Vaia no fundo. O presidente da comissão bate na mesa.',fala:k>=5?'Sem mais perguntas. O país que julgue.':PERG117[k](p.c),opcoes:k>=5?[]:OPC117[k]}}
function fim117(p){
 if(p.pronto)return;p.pronto=true;pintarPalco72();const c=p.c,d=p.cedo?-26:Math.round((p.clima-50)*.7);c.cred=p.cedo?15:p.clima;c.dec=1;c.calor=clamp(c.calor-d);c.prova=clamp(c.prova-Math.round(d*.35));if(p.cedo)c.colou=1
 const f=p.falas.filter(x=>x[0]==='jogador').map(x=>x[1]).sort((a,b)=>b.length-a.length)[0]||'',t=p.cedo?'Você levantou e saiu no meio do depoimento.':p.clima>=65?'Você respondeu cinco perguntas e saiu maior do que entrou.':p.clima>=42?'O depoimento não salvou nem afundou ninguém.':'O depoimento foi um desastre, e os cortes não param de chegar.'
 c.log.push(['Depoimento',t]);const ef=mexer92({trabalhadores:Math.round(d/9),instituicoes:p.cedo?-4:1,congresso:Math.round(d/12)});marco115('cpi','Depõe ao vivo na CPI',2)
 naFila92({author:pessoa('Memes do Planalto','Humor · Internet','Povo'),topic:'CPI',text:f?'“'+f.slice(0,120)+'” já é estampa de camiseta. #CPI':'A cadeira vazia da CPI merece um troféu. #CPI',when:date(s.m),ia:1,viral:true},4000)
 Diretor.notar('O presidente depôs na CPI. '+t+(f?' Frase marcante: “'+f.slice(0,160)+'”':''),true);persist()
 finalPalco72('<h3>'+(p.cedo?'Saiu no meio':p.clima>=65?'Virou o jogo':p.clima>=42?'Empate':'Desastre ao vivo')+'</h3><p>'+escapeText(t)+'</p><p>'+escapeText(ef||'')+'</p>'+medidor117()+btn('Voltar ao gabinete','fecharPalco72();go(2)','gold wide'))
}
// ---- Virada do mês ----
function mesCrise117(){
 const v=vida(),c=v.cpi,d=s.dev
 if(s.fora){delete v.cpi;return}
 if(!c){
  if(d.scandal&&!d.scandal.due&&s.m>d.scandal.date)abrirCrise117('Suspeita de superfaturamento em contratos do governo',d.scandal.subject)
  else if(world().opposition>58&&approval()<40&&s.m-(v.cpiFim??-20)>=14&&s.m>8&&!semCPI117()&&Math.random()<.25){const p=pick(Object.values(s.dev.staff));if(p)abrirCrise117(pick(['Gravação sugere favorecimento em obra federal','Planilha aponta pagamentos sem nota','Ex-assessor diz que havia caixa paralelo']),p.name)}
  if(v.cpi)d.scandal=null;return
 }
 if(c.espera!=null){if(c.col!=null){c.calor=clamp(c.calor-Math.round((c.col-45)/2.5));c.log.push(['Imprensa',c.col>=50?'A coletiva acalmou a sala.':'A coletiva piorou a história.'])}else c.dec=0;delete c.espera;delete c.col}
 if(!c.dec){c.calor=clamp(c.calor+11);c.log.push([FASES117[c.f],'Você não respondeu, e o silêncio falou por você.'])}
 delete c.dec;const dita=semCPI117()
 if(c.calor<18||dita&&c.f>=1)return fimCrise117(c.calor<30?'esfriou':'arrastou')
 if(c.f===2){const a=assin117();if(a<171)return fimCrise117('semcpi');s.a[4]=clamp(s.a[4]-2)}
 if(c.f===4)return relatorio117()
 c.f++;Diretor.notar('A crise ('+c.t+') entrou na fase: '+FASES117[c.f]+'.',true)
 puxarAssunto(-1,[['','A imprensa não larga o osso. Precisamos escolher como responder.','A oposição está colhendo assinaturas. Tem '+(c.f===2?assin117():0)+' de 171.','A CPI foi instalada. Querem depoimento ao vivo.','O relatório sai este mês. Última chance de virar votos.'][c.f],'Está em “Crise”, no Gabinete. O que a gente faz?'],null,'urgente')
}
function relatorio117(){
 const c=cpi117(),peso=c.prova*.5+c.calor*.35+(50-c.cred)*.3+(c.colou?9:0)-(c.ajuda||0)-(c.relator?5:0)-(s.a[4]-50)*.25
 if(peso>=58){const k=s.a[4]<58&&apita116();marco115('cpi','CPI pede o afastamento do presidente',3);if(k&&!world().challenge&&!imune())world().challenge=s.m+2;return fimCrise117('impeachment')}
 if(peso>=36){const p=c.r&&s.dev.staff[c.r];if(p?.name===c.alvo)demitir104(c.r,'escandalo');return fimCrise117('indiciado')}
 fimCrise117('arquivada')
}
function fimCrise117(k){
 const v=vida(),c=v.cpi;delete v.cpi;v.cpiFim=s.m;if(s.dev.scandal?.subject===c.alvo)s.dev.scandal=null;s.dev.risk=Math.min(s.dev.risk,25)
 const R={esfriou:['A crise esfriou','Outro assunto tomou as capas. Você respirou.',{trabalhadores:1}],arrastou:['A crise foi se arrastando','Ninguém foi punido, e todo mundo lembra.',{instituicoes:-2,trabalhadores:-1}],semcpi:['Não vai ter CPI','Faltaram assinaturas. A oposição prometeu tentar de novo.',{congresso:2}],arquivada:['CPI arquivada','O relatório não achou crime do governo. '+(c.colou&&c.real?'Pouca gente acreditou.':'Você saiu mais forte.'),{trabalhadores:3,instituicoes:3,congresso:2}],indiciado:['CPI pede punição',gen111(c.alvo,c.alvo+' foi responsabilizad@. O governo')+' sobrevive, arranhado.',{trabalhadores:-2,instituicoes:1}],impeachment:['CPI pede teu afastamento','O relatório cita o teu nome 41 vezes. A Câmara vota em '+date(s.m+2)+'. Junte apoio agora.',{trabalhadores:-4,congresso:-5,instituicoes:-2}]}[k]
 const ef=mexer92(R[2]);marco115('cpi',R[0],k==='impeachment'?3:2);recordNews(R[0],R[1],null,'Política');Diretor.notar('FIM DA CRISE ('+c.t+'): '+R[0]+'. '+R[1],true);persist()
 momento103(k==='impeachment'?'queda':k==='arquivada'||k==='semcpi'?'assinatura':'coletiva',R[0],R[1]+(ef?' '+ef:''))
}
const faixaCrise117=()=>{const c=cpi117();return c&&!s.fora?btn('<b>🔎 Crise · '+FASES117[c.f]+'</b><br><small>'+escapeText(c.t)+(c.dec?' · decisão tomada':' · decida este mês')+'</small>','telaCrise117()','card exige64'):''}
