// Relacionamento em fases, encontros jogáveis, vida própria de quem está com ele e um direct com foto, áudio e reação.
REL95.ficando=['Ficante','Ficante'];REL95.noivo=['Noiva','Noivo']
const FASES111=['pretendente','ficando','namoro','noivo','conjuge']
const NOMEFASE111={pretendente:'Se conhecendo',ficando:'Ficando',namoro:'Namoro',noivo:'Noivado',conjuge:'Casamento'}
const gen111=(t,n)=>t.replaceAll('@',ela89(n)?'a':'o')
Object.assign(CENAS72,{
 praia111:'<path d="M0 0H320V150H0Z" fill="#f2a36b"/><path d="M0 0H320V46H0Z" fill="#7a4a86" opacity=".55"/><circle class="brilha72" cx="222" cy="72" r="24" fill="#ffe2a0"/><path d="M0 82H320V118H0Z" fill="#2c6f8c"/><path d="M200 84h44M192 92h58M206 100h32" stroke="#ffe2a0" stroke-width="3" opacity=".8"/><path d="M0 112Q160 98 320 114V150H0Z" fill="#e9c58d"/><g fill="#1c1a2b"><circle cx="112" cy="94" r="9"/><path d="M98 126q0 -22 14 -22t14 22Z"/><circle cx="140" cy="95" r="9"/><path d="M126 127q0 -22 14 -22t14 22Z"/></g>',
 bar111:'<path d="M0 0H320V150H0Z" fill="#4a2417"/><path d="M0 0H320V34H0Z" fill="#6d3823"/><g class="brilha72" fill="#ffcf6b"><circle cx="40" cy="30" r="5"/><circle cx="88" cy="38" r="5"/><circle cx="136" cy="30" r="5"/><circle cx="184" cy="38" r="5"/><circle cx="232" cy="30" r="5"/><circle cx="280" cy="38" r="5"/></g><path d="M0 24Q160 50 320 24" fill="none" stroke="#2a120b" stroke-width="2"/><path d="M120 110H200L206 120H114Z" fill="#c78b52"/><path d="M157 120h6v30h-6Z" fill="#7d4f2c"/><path d="M146 92h9v18h-9ZM166 92h9v18h-9Z" fill="#f4c24a"/><g fill="#180b08"><circle cx="92" cy="80" r="12"/><path d="M72 124q2 -30 20 -30t20 30Z"/><circle cx="228" cy="80" r="12"/><path d="M208 124q2 -30 20 -30t20 30Z"/></g>',
 mirante111:'<path d="M0 0H320V150H0Z" fill="#101b3d"/><g fill="#fff" class="brilha72"><circle cx="40" cy="24" r="1.500"/><circle cx="90" cy="14" r="2"/><circle cx="150" cy="30" r="1.500"/><circle cx="210" cy="16" r="2"/><circle cx="290" cy="28" r="1.500"/></g><circle cx="262" cy="38" r="14" fill="#f4eec9"/><path d="M0 96h30v-20h24v26h30v-34h22v30h34v-22h26v28h30v-38h20v32h36v-20h24v26h44v34H0Z" fill="#1d2c5a"/><g fill="#ffd98a"><path d="M38 84h4v4h-4ZM92 78h4v4h-4ZM150 92h4v4h-4ZM204 76h4v4h-4ZM256 94h4v4h-4ZM120 100h4v4h-4Z"/></g><path d="M0 122H320V150H0Z" fill="#0a1024"/><path d="M0 116H320" stroke="#5b6a99" stroke-width="3"/><g fill="#050914"><circle cx="146" cy="92" r="9"/><path d="M132 124q0 -22 14 -22t14 22Z"/><circle cx="172" cy="93" r="9"/><path d="M158 125q0 -22 14 -22t14 22Z"/></g>',
 casa111:'<path d="M0 0H320V150H0Z" fill="#f0d9b5"/><path d="M0 20H110V60H0ZM210 20H320V60H210Z" fill="#b97f52"/><path d="M130 14H190V64H130Z" fill="#9fd0e6"/><path d="M160 14V64" stroke="#fff" stroke-width="3"/><path d="M0 104H320V150H0Z" fill="#8c5c3a"/><path d="M0 98H320V106H0Z" fill="#e9e2d3"/><path d="M50 84h34v14H50Z" fill="#c0392b"/><path class="brilha72" d="M56 78q4 -8 0 -14M68 78q4 -8 0 -14" stroke="#fff" stroke-width="3" fill="none"/><g fill="#3a2418"><circle cx="138" cy="70" r="11"/><path d="M120 104q0 -24 18 -24t18 24Z"/><circle cx="196" cy="70" r="11"/><path d="M178 104q0 -24 18 -24t18 24Z"/></g>',
 cinema111:'<path d="M0 0H320V150H0Z" fill="#171329"/><path d="M50 12H270V84H50Z" fill="#a8c8f0"/><path d="M50 12H270V84H50Z" fill="#fff" opacity=".12" class="brilha72"/><path d="M96 66q30 -40 64 -10t62 -20" stroke="#5c83b8" stroke-width="5" fill="none"/><g fill="#5a2238"><path d="M10 112h48v38H10ZM70 112h48v38H70ZM130 112h60v38h-60ZM202 112h48v38h-48ZM262 112h48v38h-48Z"/></g><g fill="#080612"><circle cx="146" cy="102" r="10"/><circle cx="174" cy="102" r="10"/></g>'})
const LUGARES111={jantar:['Restaurante discreto','🕯️','jantar','jantar'],praia:['Praia no fim da tarde','🏖️','praia111','praia'],boteco:['Boteco com música','🍻','bar111','boteco'],mirante:['Mirante de noite','🌃','mirante111','selfie'],casa:['Cozinhar juntos em casa','🍝','casa111','cozinhar'],cinema:['Cinema vazio','🍿','cinema111','cinema']}
const adora111=n=>Object.keys(LUGARES111)[semente89('lugar '+n)%6]
// Quem é a pessoa do encontro: alguém do WhatsApp (i) ou do direct (d).
const alvo111=a=>a.d!=null?{x:achar97(a.d),dm:1}:{x:parente95(a.i),i:a.i}
function lugares111(a){
 const {x}=alvo111(a);if(!x)return
 if(podeFolga95()<1)return toast('Você já usou as três folgas do mês.')
 const escondido=a.d!=null&&comprom98(),arg=JSON.stringify(a).replaceAll('"',"'")
 show('Encontro com '+escapeText(x.n.split(' ')[0]),(escondido?'<p class="alerta95">⚠️ Você está com '+escapeText(comprom98()[0].n)+'. Se alguém fotografar, vira escândalo.</p>':'')+'<p>Onde vai ser? Cada pessoa tem um lugar preferido, e ela costuma dar pistas na conversa.</p><div class="saidas92">'+Object.entries(LUGARES111).map(([k,[n,e]])=>btn('<strong>'+e+' '+n+(x.sabe&&adora111(x.n)===k?' ⭐':'')+'</strong>','encontro111('+arg+",'"+k+"')")).join('')+'</div>'+btn('Melhor não',a.d!=null?'abrirDm97('+a.d+')':'telaClique(2)','link wide'))
}
const ETAPAS111=['A chegada','A conversa','O inesperado','A despedida']
const RESERVA111=[
 {n:'Chegou cinco minutos atrasad@, rindo sozinh@, e parou um segundo antes de te abraçar.',f:'Oi… nossa, você é mais alto do que na TV. Ou é o sapato?',o:[{texto:'Digo que passei dez minutos ensaiando o oi.',tom:'sincero'},{texto:'Brinco que o sapato é segredo de Estado.',tom:'brincalhão'},{texto:'Falo que a agenda está corrida e temos uma hora.',tom:'apressado'}]},
 {n:'O garçom esquece vocês. Ninguém percebe, porque a conversa engatou.',f:'Tá, pergunta séria. Quando foi a última vez que você fez alguma coisa só porque quis?',o:[{texto:'Conto uma coisa que nunca contei a ninguém.',tom:'sincero'},{texto:'Devolvo a pergunta e escuto de verdade.',tom:'atencioso'},{texto:'Falo dos números do meu governo.',tom:'apressado'}]},
 {n:'Uma senhora reconhece você e pede foto. Depois outra. Em um minuto tem fila.',f:'É sempre assim? Eu não sei se rio ou se me escondo embaixo da mesa.',o:[{texto:'Agradeço, encerro a fila e volto a olhar para ela.',tom:'atencioso'},{texto:'Puxo ela para a foto e faço careta.',tom:'ousado'},{texto:'Atendo todo mundo, um por um.',tom:'apressado'}]},
 {n:'A rua está quieta. O segurança finge que olha para o outro lado.',f:'Então é isso. Chegamos na parte em que ninguém sabe o que fazer com as mãos.',o:[{texto:'Pego na mão dela e digo que quero repetir.',tom:'sincero'},{texto:'Pergunto se posso dar um beijo.',tom:'ousado'},{texto:'Dou um aperto de mão e um “obrigado pela presença”.',tom:'apressado'}]}]
const TOM111=t=>({sincero:9,atencioso:8,'brincalhão':Math.random()<.7?8:-3,ousado:Math.random()<.6?12:-8,apressado:-11,livre:4,'silêncio':-7}[t]??3)
function encontro111(a,k){
 const {x,dm,i}=alvo111(a);if(!x||podeFolga95()<1)return
 const L=LUGARES111[k],p=pessoal95(),gosta=adora111(x.n)===k
 p.folgas++;p.energia=clamp(p.energia+10);p.ultima='Encontro com '+x.n.split(' ')[0]+' em '+date(s.m)
 const q=abrirPalco72({tipo:'encontro',a,k,x,titulo:L[1]+' '+L[0],quem:x.n,etapas:ETAPAS111,cor:'#b0407f',rotulo:'Química',clima:clamp(32+x.af*.28+(gosta?10:0)),cena:()=>L[2],livre:'Ou diga do teu jeito',aviso:'Ir embora no meio do encontro? Isso machuca.',
  pedido:pedido111,ler:ler111,reserva:reserva111,acabar:fim111,gosta})
 falaPalco72('narra72',gosta?x.n.split(' ')[0]+' abre um sorriso: é o lugar preferido dela.'.replace('dela',ela89(x.n)?'dela':'dele'):'Dois seguranças sentam longe e fingem que não estão ali.')
 turnoPalco72('');return q
}
function pedido111(p,texto,tom){
 const x=p.x,k=p.turno+(texto?1:0),fim=k>=4,i=p.a.i
 return `Você dirige um ENCONTRO ROMÂNTICO ao vivo em um jogo, entre dois adultos, leve e nada sexual. ${FICCAO99}
QUEM ESTÁ COM ELE: ${x.n}, ${x.id&&p.a.i!=null?x.id:x.idade} anos. ${x.b||''} Jeito: ${x.j}. Momento: ${p.a.i!=null?NOMEFASE111[x.rel]:'se conhecendo pelo direct'}, encontro número ${(x.enc||0)+1}.${x.vp?' NA VIDA DELA AGORA: '+gen111(x.vp.t,x.n)+'.':''}
O QUE ELA LEMBRA DELE: ${JSON.stringify((i!=null?vida().memoria[i]||[]:x.lembra||[]).slice(0,6))}
ELE: ${s.name}, ${pessoal95().idade} anos, ${pessoal95().estilo}. LUGAR: ${LUGARES111[p.k][0]}.${p.gosta?' É o lugar preferido dela.':''} QUÍMICA (0 a 100): ${p.clima}.
ATÉ AQUI: ${JSON.stringify(p.falas.slice(-10))}
${texto?'ELE ACABOU DE DIZER OU FAZER: '+JSON.stringify(texto)+'. Reaja a isso primeiro, com sentimento de verdade: ri, se encanta, estranha, se fecha.':''}
${fim?'É O FIM. Conte a despedida conforme a química: alta, carinho e vontade de repetir (no máximo um beijo); baixa, um tchau sem graça.':'AGORA: '+ETAPAS111[k]+'. '+['Primeira impressão, nervosismo, detalhe da roupa ou do lugar.','Conversa que revela algo dela: infância, medo, sonho, mania. Ela faz uma pergunta íntima e sincera.','Algo inesperado e específico atrapalha ou aproxima os dois: chuva, fã, ex, comida trocada, música, celular tocando.','Hora de ir. Clima de porta de casa.'][k]}
Ela fala como gente de verdade, com humor e opinião, nunca como assessora. Não o chame de presidente.
Responda só com JSON: {"narracao":"1 ou 2 frases","fala":"o que ela diz, 1 a 3 frases","clima":0${fim?'':',"opcoes":[{"texto":"o que ele diz ou faz, em 1ª pessoa, até 16 palavras","tom":"sincero|brincalhão|atencioso|ousado|apressado"}]'}}
clima: mudança causada pela última atitude dele, de -16 a 16.${fim?'':' 3 opções bem diferentes, e nem todas boas.'}`
}
function ler111(r,p){
 const o=opcoesLer72(r.opcoes),x={narracao:limpo(r.narracao,400),fala:limpo(r.fala,460),clima:entre(r.clima,-16,16),opcoes:o}
 if(!x.fala&&!x.narracao)throw {code:'formato'}
 if(o.length<2)x.opcoes=reserva111(p,p.falas.at(-1)?.[0]==='jogador'?'x':'','livre').opcoes
 return x
}
function reserva111(p,texto,tom){
 const k=p.turno+(texto?1:0),c=texto?TOM111(tom):0,g=t=>{t=gen111(t,p.x.n);return ela89(p.x.n)?t:t.replace(' para ela',' para ele').replace('Puxo ela','Puxo ele').replace('mão dela','mão dele')},re=!texto?'':c>5?g('El@ ').replace('Elo','Ele')+'riu com os olhos. ':c>0?'Pegou bem. ':'O sorriso diminuiu um pouco. '
 if(k>=4)return {clima:c,narracao:re+(p.clima+c>=62?'O beijo durou o tempo de um farol abrir e fechar.':p.clima+c>=42?'Um abraço comprido na porta.':'Um tchau rápido e a porta fechou.'),fala:p.clima+c>=62?'Me manda mensagem quando chegar. É sério, manda.':p.clima+c>=42?'Foi bom. Estranho e bom. A gente se fala.':'Então… boa sorte lá com o país.',opcoes:[]}
 const x=RESERVA111[k];return {clima:c,narracao:re+g(x.n),fala:x.f,opcoes:x.o.map(o=>({...o,texto:g(o.texto)}))}
}
function fim111(p){
 if(p.pronto)return;p.pronto=true;pintarPalco72()
 const {x}=p,{dm,i}=alvo111(p.a),n=x.n.split(' ')[0],d=p.cedo?-14:Math.max(-14,Math.min(18,Math.round((p.clima-45)/2.4))),com=dm&&comprom98(),frase=p.falas.filter(f=>f[0]==='jogador').map(f=>f[1]).slice(1,3).join(' / ')
 x.af=clamp(x.af+d);x.enc=(x.enc||0)+1;x.ult=s.m;x.sabe=x.sabe||p.gosta||x.enc>1
 const l='Encontro '+x.enc+' ('+LUGARES111[p.k][0].toLowerCase()+', '+date(s.m)+'): '+(p.cedo?'ele foi embora no meio':p.clima>=62?'foi maravilhoso':p.clima>=42?'foi bom':'foi estranho')+(frase?'. Ele disse: “'+frase.slice(0,160)+'”':'')
 if(dm){(x.lembra??=[]).unshift(l);x.m.push({t:'Vocês saíram: '+LUGARES111[p.k][0].toLowerCase()+'.',s:1},{t:p.clima>=62?'Ainda tô com aquele sorriso bobo na cara kkk':p.clima>=42?'Cheguei bem. Gostei de hoje.':'Cheguei. Obrigad@ pelo convite.'.replace('@',ela89(x.n)?'a':'o')});x.at=Date.now()}
 else vida().memoria[i]=[l,...(vida().memoria[i]||[])].slice(0,30)
 fato('Vida pessoal: encontro com '+x.n);persist()
 const visto=com?!x.print&&Math.random()<.45:!p.cedo&&Math.random()<(x.pub===false?.35:.18)&&p.k!=='casa'
 if(visto){const jogo=s;setTimeout(()=>{if(s!==jogo)return;if(com)return escandalo98(x,true);flagra95(LUGARES111[p.k][3],i!=null?[i]:[],crise95());if(x.pub===false)revelado111(x)},3000)}
 finalPalco72('<h3>'+(p.cedo?'Você foi embora':p.clima>=80?'Noite inesquecível':p.clima>=62?'Encontro lindo':p.clima>=42?'Encontro bom':'Não rolou')+'</h3><p>'+escapeText(n)+' '+(d>=0?'está mais perto de você':'se afastou um pouco')+' · '+signed(d)+'</p>'+(!dm&&FASES111.indexOf(x.rel)<4?'<p>'+escapeText(NOMEFASE111[x.rel])+' · encontro número '+x.enc+'</p>':'')+btn('Mandar mensagem',"fecharPalco72();"+(dm?'abrirDm97('+x.id+')':'chat37('+i+')'),'gold wide')+btn('Ver a história de vocês',"fecharPalco72();"+(dm?'telaDm97()':'telaFase111()'),'wide')+btn('Voltar','fecharPalco72()','link wide'))
}
// ---- Fases ----
const passos111=f=>({
 pretendente:['Ficar',[['Sair pelo menos uma vez',(f.enc||0)>=1],['Carinho em 52%',f.af>=52]]],
 ficando:['Pedir em namoro',[['Dois encontros ou mais',(f.enc||0)>=2],['Carinho em 65%',f.af>=65]]],
 namoro:['Pedir em casamento',[['Conhecer a tua família',!!f.casa],['Carinho em 78%',f.af>=78],['Dois meses de namoro',s.m-(f.m||0)>=2]]],
 noivo:['Marcar o casamento',[['Carinho em 80%',f.af>=80],['Um mês de noivado',s.m-(f.m||0)>=1]]],
 conjuge:['Planejar um filho',[['Carinho em 70%',f.af>=70],['Sem bebê a caminho',pessoal95().bebe==null]]]})[f.rel]
function telaFase111(){
 const [f,i]=par95()||[];if(!f)return telaPar95()
 const k=FASES111.indexOf(f.rel),[ac,l]=passos111(f),ok=l.every(x=>x[1]),n=escapeText(f.n.split(' ')[0]),sec=f.pub===false
 show('Você e '+n,'<div class="fase111">'+avatar38(i)+'<ol>'+FASES111.map((r,j)=>'<li class="'+(j<k?'foi111':j===k?'agora111':'')+'">'+NOMEFASE111[r]+'</li>').join('')+'</ol></div><div class="barra95"><span>Carinho</span><i><b style="width:'+f.af+'%;background:#d6457e"></b></i><em>'+f.af+'%</em></div>'+
 '<p>'+(f.enc||0)+((f.enc||0)===1?' encontro':' encontros')+' · '+(k>0?sec?'🤫 em segredo':'📣 público':'só vocês sabem')+(f.casa?' · já conhece tua família':'')+(f.vp?'</p><p><b>Na vida '+(ela89(f.n)?'dela':'dele')+':</b> '+escapeText(gen111(f.vp.t,f.n))+'.':'')+'</p>'+
 '<h3>Para o próximo passo</h3><ul class="passos111">'+l.map(([t,v])=>'<li>'+(v?'✅ ':'⬜ ')+t+'</li>').join('')+'</ul>'+
 (ok?btn('💞 '+ac,'passoPar95()','gold wide'):'')+(k<4?btn('🕯️ Marcar um encontro','lugares111({i:'+i+'})',ok?'wide':'gold wide'):btn('🕯️ Noite só de vocês dois','lugares111({i:'+i+'})',ok?'wide':'gold wide'))+
 (k>0&&k<3&&!f.casa?btn('🏡 Apresentar à família','familia111()','wide'):'')+(sec?btn('📣 Assumir em público','assumir111(true)','wide'):'')+btn('💬 Conversar','chat37('+i+')','wide')+btn('Terminar','terminar95()','link wide'))
}
function passoPar95(){
 const [f,i]=par95()||[],p=pessoal95();if(!f)return
 const [ac,l]=passos111(f),n=f.n.split(' ')[0],falta=l.find(x=>!x[1]);if(falta)return toast('Ainda falta: '+falta[0].toLowerCase()+'.')
 if(f.rel==='pretendente'){f.rel='ficando';f.pub=false;f.m=s.m;mudarAf95(i,6);persist();puxarAssunto(i,['Tá, então… o que a gente é agora? kkk','Não precisa responder. Só não some.'],null,'urgente');toast('Você e '+n+' estão ficando');return telaFase111()}
 if(f.rel==='ficando')return show('Pedir em namoro','<p>'+escapeText(n)+' disse sim antes de você terminar a frase. Agora vem a parte difícil: contar ou não para o país?</p><div class="saidas92">'+btn('<strong>📣 Assumir em público</strong><small>O povo torce e opina. '+escapeText(n)+' se sente valorizad@.</small>'.replace('@',ela89(f.n)?'a':'o'),'namorar111(true)')+btn('<strong>🤫 Manter em segredo</strong><small>Paz por um tempo. Se descobrirem, vira manchete.</small>','namorar111(false)')+'</div>')
 if(f.rel==='namoro')return show('Pedir em casamento','<p>Como vai ser o pedido?</p><div class="saidas92">'+btn('<strong>🏠 Em casa, só vocês dois</strong><small>Simples e sincero.</small>','noivar111(0)')+btn('<strong>🎤 Ao vivo, no meio de um evento</strong><small>O país inteiro vê. Pode ser lindo ou constrangedor.</small>','noivar111(1)')+btn('<strong>🌊 Em uma viagem surpresa</strong><small>Romântico, e a imprensa pergunta quem pagou.</small>','noivar111(2)')+'</div>')
 if(f.rel==='noivo')return show('O casamento','<p>'+escapeText(n)+' quer saber: como vai ser?</p><div class="saidas92">'+btn('<strong>⛪ Cerimônia simples</strong><small>Família, bolo e poucos convidados.</small>','casar111(0)')+btn('<strong>🎆 Festa para o país inteiro</strong><small>Telão, artistas e crítica ao gasto. Custa 1 bi.</small>','casar111(1)')+btn('<strong>🖊️ Cartório, de surpresa</strong><small>Conta depois, com uma foto.</small>','casar111(2)')+'</div>')
 if(p.fam.length>=18)return toast('A casa já está cheia.')
 p.bebe=s.m+9;anuncio95('A família presidencial vai crescer: bebê a caminho',3);mudarAf95(i,8);persist();telaClique(2)
}
function namorar111(pub){const [f,i]=par95();f.rel='namoro';f.m=s.m;f.pub=pub;pessoal95().sit='namorando';mudarAf95(i,pub?10:4);if(pub)anuncio95('Presidente assume namoro com '+f.n,2);else toast('Namoro em segredo. Cuidado com as fotos.');persist();telaFase111()}
function noivar111(k){
 const [f,i]=par95(),n=f.n.split(' ')[0],mal=k===1&&f.af<86&&Math.random()<.45
 if(mal){mudarAf95(i,-8);mexer92({trabalhadores:1});recordNews('Pedido ao vivo termina em silêncio',f.n+' ficou sem graça e pediu para conversar em casa.',null,'Sociedade');Diretor.notar('O presidente pediu '+f.n+' em casamento ao vivo e ouviu “depois a gente conversa”. Virou meme.',true);persist();return show('Que silêncio…','<p>'+escapeText(n)+' sorriu amarelo e sussurrou: “depois a gente conversa”. O vídeo já tem 30 milhões de visualizações.</p>'+btn('Conversar em casa','chat37('+i+')','gold wide'))}
 f.rel='noivo';f.m=s.m;f.pub=true;pessoal95().sit='noivo';if(k===2)mexer92({instituicoes:-1});anuncio95('Presidente e '+f.n+' estão noivos',k===1?4:2);mudarAf95(i,k?12:10);persist()
 show('Ela disse sim'.replace('Ela',ela89(f.n)?'Ela':'Ele'),'<p>'+escapeText(['No meio da cozinha, com panela no fogo. '+n+' chorou e queimou o arroz.','O estádio inteiro gritou junto. '+n+' escondeu o rosto e disse que sim.','Na beira do mar, sem sinal de celular. Foi perfeito.'][k])+'</p>'+btn('📸 Postar a foto',"postar95('festa',["+i+'])','gold wide')+btn('Guardar para vocês','telaFase111()','wide'))
}
function casar111(k){
 const [f,i]=par95();if(k===1&&!canPay(1))return toast('Falta dinheiro no Tesouro.')
 if(k===1)transfer(-1);f.rel='conjuge';f.m=s.m;pessoal95().sit='casado'
 anuncio95('Presidente se casa com '+f.n+[' em cerimônia simples',' em festa para o país inteiro',' em segredo, no cartório'][k],[4,3,2][k]);if(k===1)mexer92({instituicoes:-3,estudantes:3});mudarAf95(i,[10,8,12][k]);persist()
 momento103?.('jantar','💍 Casados',f.n+' e '+s.name);telaClique(2)
}
function familia111(){
 const [f,i]=par95(),q=vivos95().filter(([x])=>['mae','pai','irma','filho'].includes(x.rel)&&x.id>5).sort((a,b)=>b[0].id-a[0].id)[0]
 if(podeFolga95()<1)return toast('Você já usou as três folgas do mês.')
 pessoal95().folgas++;f.casa=1;const bom=Math.random()*100<f.af+22,n=f.n.split(' ')[0],m=q?q[0].n.split(' ')[0]:'A Maya'
 mudarAf95(i,bom?10:3);if(q)mudarAf95(q[1],bom?6:1)
 const t=q?bom?m+' mostrou todas as tuas fotos de criança em dez minutos. '+n+' foi embora com um pote de comida e três apelidos teus.':m+' perguntou três vezes “e você vive de quê?”. '+n+' saiu suando, mas riu no carro.':'Sem família por perto, a Maya fez o papel de sogra. Aprovou, com ressalvas.'
 fato('Vida pessoal: apresentou '+f.n+' à família');vida().memoria[i]=['Conheci a família dele em '+date(s.m)+': '+t,...(vida().memoria[i]||[])].slice(0,30);persist()
 show('🏡 Almoço em família',foto95('churrasco',[{eu:1},{i},...(q?[{i:q[1]}]:[])])+'<p>'+escapeText(t)+'</p>'+btn('Seguir','telaFase111()','gold wide'))
}
function assumir111(){const [f,i]=par95();f.pub=true;mudarAf95(i,10);anuncio95('Presidente assume: está com '+f.n,2);persist();telaFase111()}
function revelado111(f){
 if(f.pub!==false)return;f.pub=true;const i=par95()?.[1];const ef=mexer92({trabalhadores:1,instituicoes:-1});if(i!=null)mudarAf95(i,-4)
 recordNews('O romance secreto do presidente','Fotos mostram o presidente com '+f.n+'. O Planalto não comentou.',null,'Sociedade');Diretor.notar('A imprensa descobriu que o presidente namora '+f.n+' em segredo.',true)
 if(i!=null)puxarAssunto(i,['Minha mãe descobriu pelo jornal.','Pelo JORNAL.','Então agora é oficial, né?'],null,'urgente');toast('📸 Descobriram você e '+f.n.split(' ')[0]+(ef?' · '+ef:''));persist()
}
// ---- Terminar: três jeitos, três consequências ----
function terminar95(){
 const [f]=par95()||[];if(!f)return;const n=escapeText(f.n.split(' ')[0])
 show('Terminar com '+n+'?','<div class="saidas92">'+btn('<strong>🫂 Conversar olho no olho</strong><small>Dói mais na hora e menos depois. Pode sobrar respeito.</small>','acabou95(1)')+btn('<strong>📱 Mandar mensagem</strong><small>Rápido e frio.</small>','acabou95(2)')+btn('<strong>👻 Sumir</strong><small>Sem explicação. Quem some vira história na boca dos outros.</small>','acabou95(3)')+'</div>'+btn('Voltar','telaFase111()','link wide'))
}
function acabou95(k=0){
 const [f,i]=par95(),p=pessoal95(),era=f.rel,ca=era==='conjuge';f.rel=ca?'ex':'exn';f.af=clamp(f.af-[35,12,35,55][k]);p.sit=ca?'divorciado':'solteiro';delete p.bebe;vida().humor[i]=[-5,-1,-6,-9][k];f.bem=k===1
 if(!['pretendente','ficando'].includes(era)&&f.pub!==false)anuncio95('Fim do relacionamento do presidente com '+f.n,[-2,-1,-2,-3][k])
 vida().memoria[i]=[['Terminamos.','Terminamos conversando, com respeito.','Ele terminou comigo por mensagem.','Ele sumiu sem explicar nada.'][k]+' '+date(s.m),...(vida().memoria[i]||[])].slice(0,30)
 if(k===3)gastaEx95(),vida().exVez={m:s.m+1,ate:0};persist();telaClique(2)
 if(k===1)show('Acabou bem','<p>Vocês conversaram por duas horas. Teve choro, teve risada. '+escapeText(f.n.split(' ')[0])+' disse que ainda torce por você.</p>'+btn('Seguir em frente','telaClique(2)','gold wide'))
}
// ---- Vida própria ----
const VIDA111=[
 {t:'foi promovid@ no trabalho, está feliz e atolad@',m:['Adivinha quem foi promovid@?','Eu!! Queria te contar antes de todo mundo.'],foto:'festa'},
 {t:'está viajando a trabalho e com saudade de casa',m:['Cheguei no hotel agora.','O quarto é bonito e triste. Queria que você visse a vista.'],foto:'viagem'},
 {t:'brigou com a melhor amizade e está chatead@',m:['Dia ruim. Briguei com a minha melhor amiga por uma bobeira.','Você já perdeu amizade por orgulho?']},
 {t:'cuida da mãe, que anda adoentada',m:['Minha mãe não tá muito bem.','Tô no hospital com ela. Não é grave, mas eu queria conversar com alguém.']},
 {t:'adotou um gato que destrói a casa',m:['Fiz uma loucura.','Adotei um gato. Ele já odeia o sofá e me ignora. Lembrei de você kkk'],foto:'pet'},
 {t:'começou aula de dança e está dolorid@',m:['Comecei aula de forró.','Descobri músculos que eu não sabia que existiam.'],foto:'show'},
 {t:'encontrou alguém do passado e ficou pensativ@',m:['Encontrei uma pessoa que eu namorei, na fila do mercado.','Foi estranho. Fiquei pensando no que eu quero de verdade.'],ciume:1},
 {t:'teve um dia perfeito e está de ótimo humor',m:['Hoje deu tudo certo, até o pão na chapa.','Tô dividindo a alegria contigo, aproveita.'],foto:'comida'}]
const MUDA111={t:'recebeu uma proposta para trabalhar em Lisboa e não sabe o que fazer',m:['Preciso te contar uma coisa.','Me ofereceram um trabalho em Lisboa. É o que eu sempre quis.','Mas aí tem você. O que você acha que eu faço?'],dec:1}
function novaVida111(x,sorte=Math.random()){
 const l=VIDA111.filter(v=>v.t!==x.vp?.t),v=x.rel==='namoro'&&!x.lisboa&&sorte<.18?MUDA111:l[Math.floor(sorte*l.length)%l.length]
 x.vp={t:v.t,m:s.m};if(v.dec){x.lisboa=1;x.dec=s.m}return {...v,m:v.m.map(t=>gen111(t,x.n))}
}
function decide111(i,k){
 const f=parente95(i);if(!f?.dec&&f?.dec!==0)return;delete f.dec
 const t=k?'Fica. Eu não quero perder você.':'Vai. É o teu sonho, e eu torço por você.';note37(i,t,true)
 if(k){const bom=f.af>=72;mudarAf95(i,bom?8:-10);f.vp={t:bom?'recusou Lisboa para ficar perto dele, em paz com a escolha':'recusou Lisboa e guarda uma ponta de mágoa',m:s.m}}
 else{mudarAf95(i,12);f.vp={t:'está trabalhando em Lisboa por três meses, com saudade e orgulho',m:s.m,ate:s.m+3}}
 vida().memoria[i]=['Sobre Lisboa ele disse: “'+t+'”',...(vida().memoria[i]||[])].slice(0,30);persist();chat37(i)
 if(IA.tem())responder60(i,t);else receber(i,k?'Tá. Eu fico. Mas você vai ter que me levar para jantar toda semana.':'Você não faz ideia de como eu precisava ouvir isso. Três meses passam rápido, né?',true,'resposta')
}
const botoesAmor111=i=>{const f=parente95(i);return amor97(i)?(f.dec!=null?btn('✈️ Vai, é teu sonho','decide111('+i+',0)')+btn('🥺 Fica comigo','decide111('+i+',1)'):'')+btn('💞 Nossa história','telaFase111()')+btn('🕯️ Encontro','lugares111({i:'+i+'})'):''}
function mesRomance111(){
 if(s.fora||!s.vida.pessoal)return
 const par=par95();if(par){
  const [f,i]=par
  if(f.vp?.ate!=null&&s.m>=f.vp.ate){f.vp={t:'voltou de Lisboa e quer matar a saudade',m:s.m};puxarAssunto(i,['Pousei.','Adivinha quem tá no Brasil de novo?'],null,'urgente')}
  else if(!f.vp?.ate&&s.m-(f.vp?.m??-9)>=3&&Math.random()<.5&&!(vida().cobra?.[i]?.n===0)){const v=novaVida111(f);puxarAssunto(i,v.m,null,'urgente');if(v.ciume)mudarAf95(i,f.af>60?0:-3)}
  if(f.pub===false&&f.rel!=='pretendente'){
   if(Math.random()<.14)revelado111(f)
   else if(f.rel==='namoro'&&(s.m-(f.m||0))%4===3){mudarAf95(i,-4);puxarAssunto(i,['Posso falar uma coisa?','Eu tô cansad@ de entrar pela garagem.'.replace('@',ela89(f.n)?'a':'o'),'Até quando eu sou segredo?'],null,'urgente')}
  }
  if(!['conjuge'].includes(f.rel)&&s.m-Math.max(f.ult??f.m??0,f.m??0)>4)mudarAf95(i,-3)
 }
 for(const d of dm97())if(!d.fim&&s.m-(d.vp?.m??-9)>=3&&Math.random()<.4){const v=novaVida111(d);d.vp.fala=v.m;d.vp.foto=v.foto}
}
// ---- Direct com foto, áudio, reação e resposta às tuas postagens ----
const EMO111=['❤️','😂','😮','🔥','👍']
const texto111=m=>(m.post?'[respondendo à foto dele: “'+m.post.leg.slice(0,100)+'”] ':'')+(m.foto?'[mandou uma foto: '+(PROGS95[m.foto]?.[0]||m.foto)+'] ':'')+(m.audio?'[mandou um áudio dizendo] ':'')+(m.t||'')+(m.r?' [reação: '+m.r+']':'')
const resumo111=m=>(m.foto?'📷 Foto ':'')+(m.audio?'🎤 Áudio ':'')+(m.t||'')
function bolha111(m,k,d){
 if(m.s)return '<p class="sis97">'+escapeText(m.t)+'</p>'
 return '<p class="'+(m.eu?'eu97':'dela97')+(m.foto?' foto111':'')+'"'+(m.eu?'':' role="button" tabindex="0" aria-label="Reagir a esta mensagem" onclick="abreReacao111('+k+')"')+'>'+(m.post?'<span class="cita111">'+foto95(m.post.cena,[{eu:1}])+'<small>'+(m.eu?'Você respondeu':'Respondeu à tua foto')+'<br>'+escapeText(m.post.leg.slice(0,60))+'</small></span>':'')+(m.foto?foto95(m.foto,m.eu?[{eu:1}]:[{n:d.n}]):'')+(m.audio?'<span class="audio111">▶ '+[7,12,18,10,15,20,9,14,18,8,12,6].map(h=>'<i style="height:'+h+'px"></i>').join('')+'<small>0:'+String(Math.min(59,3+Math.round((m.t||'').length/14))).padStart(2,'0')+'</small></span>':'')+(m.t?escapeText(m.t):'')+(m.r?'<em class="reage111">'+m.r+'</em>':'')+'</p>'+(d.reagindo===k?'<div class="emos111">'+EMO111.map(e=>'<button aria-label="Reagir com '+e+'" onclick="reage111('+k+",'"+e+"')\">"+e+'</button>').join('')+'</div>':'')
}
function abreReacao111(k){const d=achar97(aberta97);if(!d)return;d.reagindo=d.reagindo===k?null:k;const el=$('#clique95'),y=el.scrollTop;falas97();el.scrollTop=y}
function reage111(k,e){const d=achar97(aberta97),m=d?.m[k];if(!m)return;if(!m.r)d.af=clamp(d.af+1);m.r=m.r===e?'':e;delete d.reagindo;persist();const el=$('#clique95'),y=el.scrollTop;falas97();el.scrollTop=y}
function mandaFoto111(){
 const d=achar97(aberta97);if(!d||d.esp)return
 show('Mandar uma foto','<p>Só '+escapeText(d.n.split(' ')[0])+' vai ver. Em tese.</p><div class="cenas111">'+['selfie','gabinete','academia','cozinhar','praia','cinema',...(pessoal95().pet?['pet']:[]),'viola','comida'].map(c=>'<button aria-label="'+(PROGS95[c]?.[0]||c)+'" onclick="enviaFoto111(\''+c+'\')">'+foto95(c,c==='comida'?[]:[{eu:1}],c==='pet'?pessoal95().pet.e:'')+'</button>').join('')+'</div>'+btn('Voltar','abrirDm97('+d.id+')','link wide'))
}
function enviaFoto111(c){const d=achar97(aberta97);abrirDm97(d.id);responder97(d,'',false,{foto:c})}
function mandaAudio111(){const d=achar97(aberta97),t=limpo($('#txt97')?.value,1000);if(!d||d.esp)return;if(!t){toast('Escreva o que você vai falar no áudio e toque de novo.');return $('#txt97').focus()}$('#txt97').value='';d.af=clamp(d.af+1);responder97(d,t,false,{audio:1})}
const FOTORES111=['Ahh, que foto boa. Salvei.','Tá, assim fica difícil fingir que eu não gostei kkk','Você sabe que essa luz te favorece, né?','Kkkk amei. Agora eu quero mandar uma também.']
// A pessoa também manda foto e reage ao que ele escreveu.
function mimos111(d,r,ms){
 const u=d.m.findLast(m=>m.eu),e=EMO111.includes(r?.reage)?r.reage:!r&&Math.random()<.3&&d.af>=35?pick(['❤️','😂','🔥']):''
 if(u&&e)u.r=e
 if(r?.lembrar&&limpo(r.lembrar,200))(d.lembra??=[]).unshift(limpo(r.lembrar,200)),d.lembra.length=Math.min(10,d.lembra.length)
 const f=CENAS95[r?.foto]&&!['treta','gabinete'].includes(r.foto)?r.foto:u?.foto&&d.af>=42&&Math.random()<.45?pick(['selfie','comida','praia','caminhada','cinema']):''
 if(f&&d.af>=35)ms.push({t:'',foto:f})
 if(r?.audio===true&&ms[0])ms[0]={...(typeof ms[0]==='string'?{t:ms[0]}:ms[0]),audio:1}
 return ms
}
const SUMIU111=[['Sumiu? 👀','Ou eu falei besteira?'],['Tá vivo aí?','Mostra a cara, nem que seja por foto kkk'],['Eu ia fingir que não reparei no silêncio.','Reparei.']]
const POST111=['Essa foto… ok, presidente. Ok.','Tá bonito nessa, hein.','Quem tirou essa foto merece aumento.','Me leva da próxima vez?']
let vigia111=0
setInterval(()=>{
 if(!livre96()||!s.vida.pessoal||!s.vida.clique||gosto97()===3||Date.now()-vigia111<100000||chamada61)return
 const c=clique95(),post=c.posts.find(p=>p.q.eu),agora=Date.now()
 const chega=(d,l)=>{for(const m of l)d.m.push(m);if(d.m.length>40)d.m.splice(0,d.m.length-40);d.at=agora;if(aberta97!==d.id||!$('#fala97')){d.novo=1;toast('💌 '+d.n+' te mandou mensagem')}Som.tocar('msg');vigia111=agora;persist();pintar97()}
 const l=dm97().filter(d=>!d.fim&&!d.esp&&!d.pend&&(aberta97!==d.id||!$('#fala97')))
 // Foto nova rende resposta.
 if(post&&!post.dm&&agora-post.at>15000&&agora-post.at<900000){
  post.dm=1;const d=l.filter(d=>d.af>=32).sort(()=>Math.random()-.5)[0],par=par95()
  if(d)return chega(d,[{t:pick(POST111),post:{leg:post.leg,cena:post.cena}}])
  if(par&&!muted49(par[1])){vigia111=agora;return puxarAssunto(par[1],[pick(['Vi a foto que você postou.','Tá lind@ na foto, sabia?'.replace('@',souEla95()?'a':'o')]),'Eu comentei, mas apaguei. Prefiro falar aqui.'],null,'urgente')}
 }
 const d=l.sort((a,b)=>a.at-b.at)[0];if(!d)return
 const par=(agora-d.at)/60000,u=d.m.at(-1),falou=d.m.some(m=>m.eu)
 if(!u.eu&&falou&&!d.cob&&par>=12&&d.af>=25){d.cob=1;return chega(d,pick(SUMIU111).map(t=>({t})))}
 if(d.vp?.fala&&falou&&d.af>=38&&par>=6){const v=d.vp,f=v.foto;const m=v.fala.map(t=>({t}));delete v.fala;delete v.foto;d.cob=0;return chega(d,[...m,...(f?[{t:'',foto:f}]:[])])}
},4000)
