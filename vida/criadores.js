// Influenciadores: dez pessoas com público, lado e memória. O podcast usa o palco ao vivo e o corte sai do que foi dito.
// Os três primeiros vêm das versões antigas. Os outros moram no save, para não mudar o número dos perfis já gravados.
const CRIADORES92=[
 {show:'Perto de Casa',area:'vida de bairro',fas:2100000,jeito:'acolhedora, defende o governo mas cobra posto de saúde',cor:'#1d6a55',pauta:'saúde do bairro'},
 {show:'Ponto de Corte',area:'política',fas:3400000,jeito:'irônico, de oposição, interrompe e quer contradição',cor:'#7a2f3b',pauta:'promessas do governo'},
 {show:'Cris em Rede',area:'educação e juventude',fas:1700000,jeito:'curiosa, justa, pede dado e exemplo',cor:'#3f4c9a',pauta:'escola e juventude'},
 {nome:'Pietra Lux',bio:'Fofoca de Brasília · Rio de Janeiro',show:'Babado Federal',area:'fofoca',fas:9200000,score:0,fofoca:1,jeito:'venenosa e engraçada, vive de print, briga e bastidor do palácio',cor:'#b03a83',pauta:'as brigas do palácio'},
 {nome:'Zeca Roçado',bio:'Produtor rural · Rio Verde',show:'Prosa de Porteira',area:'agro',fas:2800000,score:-4,jeito:'direto, conta causo, desconfia de imposto e de promessa de Brasília',cor:'#80602a',pauta:'quem produz no campo'},
 {nome:'Naldo Pires',bio:'Humorista · Fortaleza',show:'Só Rindo',area:'humor',fas:12500000,score:4,jeito:'faz piada de tudo, imita o presidente, transforma frase em meme',cor:'#c2601f',pauta:'a vida de presidente'},
 {nome:'Bruna Cifra',bio:'Economista · São Paulo',show:'Dinheiro na Real',area:'economia',fas:4600000,score:-8,jeito:'calma e afiada, pergunta de onde sai o dinheiro e quem paga a conta',cor:'#23708c',pauta:'o bolso do brasileiro'},
 {nome:'Dalva Nunes',bio:'Fé e família · Belo Horizonte',show:'Palavra e Café',area:'fé e família',fas:6100000,score:8,jeito:'doce e firme, fala de família, perdão e respeito, não engole mentira',cor:'#7d6a9c',pauta:'as famílias que esperam ajuda'},
 {nome:'Kauê Byte',bio:'Gamer · Curitiba',show:'Modo Difícil',area:'games e tecnologia',fas:8300000,score:0,jeito:'acelerado, gíria de jogo, chama o governo de partida e cobra internet boa',cor:'#4a3fb0',pauta:'internet, ciência e emprego para jovem'},
 {nome:'Tainá Souza',bio:'Floresta e povos · Manaus',show:'Voz da Floresta',area:'meio ambiente',fas:3900000,score:-6,jeito:'serena, conhece a região, não aceita resposta de gabinete',cor:'#2c7a3f',pauta:'a floresta e quem vive nela'}
]
function elenco92(){
 const v=vida();voices53.length=3
 for(const c of CRIADORES92.slice(3)){
  let i=authors.findIndex(([n],j)=>j>=BASE_AUTORES&&n===c.nome)
  if(i<0){v.gente.push([c.nome,c.bio,'Povo']);i=authors.push(v.gente.at(-1))-1}
  voices53.push(i)
 }
 media53()
}
const mil92=n=>n>=1e6?(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+(n>=2e6?' milhões':' milhão'):n>=1e3?Math.round(n/1e3)+' mil':String(n)
const gravou92=()=>vida().gravou??={}
const postura92=k=>stance53(media53().people[k].score)
// Troca de lado vira notícia. Só conta quando a pessoa passa mesmo para o outro lado.
function lado92(k){
 const a=media53().people[k],l=stance53(a.score)
 if(l==='Independente'||a.lado===l)return
 const antes=a.lado;a.lado=l
 if(!antes)return
 const n=voiceName53(k),t=l==='Crítica'?n+' rompeu com o governo e avisou ao público que agora vai cobrar.':n+' mudou de opinião e passou a defender o governo.'
 recordNews(l==='Crítica'?n+' rompe com o governo':n+' passa para o lado do governo',t,null,'Política');Diretor.notar(t,true)
}
const PERG92={fofoca:['Quem no palácio você não atura mais? Pode falar, só tem {f} de pessoas ouvindo.','Dizem que rolou bate-boca no gabinete essa semana. Quem gritou primeiro?'],agro:['O produtor daqui acorda às quatro. O que Brasília fez por ele esse mês?','Se der seca de novo, o senhor vem aqui ou manda nota?'],humor:['Se o senhor fosse um eletrodoméstico, qual ia dar choque no povo?','Imita o senhor mesmo prometendo coisa em campanha?'],economia:['De onde sai o dinheiro das obras, e quem paga isso daqui a três anos?','O que o senhor cortaria amanhã, se tivesse que cortar?'],'fé e família':['Quando o senhor erra, pede desculpa ou manda alguém pedir?','O que o senhor diz para a mãe que espera vaga para o filho?'],'games e tecnologia':['Se o seu governo fosse um jogo, em que fase a gente está? E cadê o save?','Quando a internet da minha quebrada para de cair?'],'meio ambiente':['O senhor já dormiu uma noite na floresta que diz defender?','Entre a obra e o rio, o que o senhor escolhe?'],'política':['O senhor prometeu e não cumpriu. Qual promessa mais te envergonha?','Quem manda mais: o senhor ou o Congresso?'],'vida de bairro':['A dona Lúcia, minha vizinha, quer saber: quando abre o posto?','O senhor sabe quanto está o pacote de café?'],'educação e juventude':['O que muda para quem estuda à noite e trabalha de dia?','Que nota o senhor dá para a escola pública hoje?']}
const COMUM92=['A aprovação está em {a}%. O senhor lê os comentários ou alguém esconde?','Qual foi a decisão que mais te tirou o sono?','Fala uma coisa que o senhor faria diferente.','E se o senhor sair amanhã, o que fica?','Última: um recado para quem não votou no senhor?']
const OPC92=[{texto:'Vou falar a verdade, mesmo que pegue mal: eu errei e estou corrigindo.',tom:'sincero'},{texto:'Rapaz, se eu contar isso aqui a minha equipe desmaia.',tom:'humor'},{texto:'Essa pergunta veio pronta de quem não gosta de mim.',tom:'ataque'},{texto:'Prometo resolver isso ainda este ano. Pode cortar esse trecho.',tom:'promessa'},{texto:'Prefiro falar do que já foi feito.',tom:'evasivo'}]
function podeGravar92(k){
 if(s.fora)return 'Só quem governa é convidado agora.'
 if(muted49(contact53(k)))return 'Você bloqueou esse contato.'
 const g=gravou92()
 if(g[k]!=null&&s.m-g[k]<2)return 'Vocês gravaram há pouco. Espere '+(2-(s.m-g[k])>1?'2 meses':'o mês que vem')+'.'
 if(Object.values(g).filter(m=>m===s.m).length>=2)return 'Sua agenda só permite duas gravações por mês.'
 return ''
}
function telaPodcast92(k){
 const nao=podeGravar92(k);if(nao)return toast(nao)
 const c=CRIADORES92[k],v=invite53(k)
 show(c.show,'<div class="capa92" style="--c:'+c.cor+'">'+avatar38(contact53(k),'grande89')+'<div><strong>'+escapeText(voiceName53(k))+'</strong><small>'+c.area+' · '+mil92(fans53(voices53[k]))+' seguidores</small><small>Postura: '+postura92(k).toLowerCase()+'</small></div></div><p>'+escapeText(v?v.topic[0]+'. '+v.topic[1]:'Conversa aberta, sem pauta combinada.')+' O que você falar vira corte no Pulso.</p><h3>Tamanho</h3><div class="opcoes73" id="forma92">'+[['3','Rapidinha','3 perguntas'],['5','Papo completo','5 perguntas'],['7','Sem hora para acabar','7 perguntas, mais chance de viralizar']].map(([n,t,d],j)=>'<button aria-pressed="'+(j===1)+'" data-v="'+n+'" onclick="for(const b of this.parentNode.children)b.setAttribute(\'aria-pressed\',b===this)"><span>'+t+'</span><small>'+d+'</small></button>').join('')+'</div>'+btn('● Gravar agora','gravar92('+k+')','gold wide'))
}
function gravar92(k){
 const n=+(modal.querySelector('#forma92 [aria-pressed=true]')?.dataset.v||5),c=CRIADORES92[k],i=contact53(k),v=invite53(k)
 const p=abrirPalco72({tipo:'podcast',k,titulo:c.show,quem:voiceName53(k),etapas:Array.from({length:n},(_,j)=>'Bloco '+(j+1)),cor:c.cor,rotulo:'Papo',clima:clamp(50+Math.round(media53().people[k].score*.5)),tempo:0,cena:()=>'podcast',livre:'Fale do seu jeito',aviso:'Sair no meio da gravação? Eles vão publicar isso.',tema:v?v.topic.slice(0,2).join('. '):'',usadas:[],pedido:pedidoPod92,ler:lerPod92,reserva:reservaPod92,acabar:cortes92})
 $('#palco72').classList.add('pod92')
 $('#palco72 .cena72').insertAdjacentHTML('afterend','<div class="mesa92" aria-hidden="true"><span>'+avatar38(i)+'</span><span><i class="face38">'+eu89()+'</i></span></div>')
 gravou92()[k]=s.m;if(v)media53().invite=null
 falaPalco72('narra72','Fone no ouvido, café na mesa, luz vermelha acesa. '+mil92(fans53(voices53[k]))+' de pessoas seguem este programa.')
 turnoPalco72('')
 return p
}
function pedidoPod92(p,texto,tom){
 const c=CRIADORES92[p.k],fim=p.turno+(texto?1:0)>=p.etapas.length,i=contact53(p.k),v=vida()
 return `Você apresenta um PODCAST AO VIVO em um jogo e entrevista o presidente. ${REGRAS}
VOCÊ É: ${voiceName53(p.k)}, do ${c.show} (${c.area}). Jeito: ${c.jeito}. Hoje sua postura com o governo é ${postura92(p.k).toLowerCase()}.
O QUE VOCÊ LEMBRA DELE: ${JSON.stringify(semRombo(v.memoria[i]))}
${p.tema?'PAUTA: '+JSON.stringify(p.tema)+'\n':''}FATOS RECENTES: ${JSON.stringify(semRombo(v.fatos.slice(0,14)).slice(0,10))}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
CLIMA DO PAPO (0 a 100): ${p.clima}
ATÉ AQUI: ${JSON.stringify(p.falas.slice(-12))}
${texto?'ELE RESPONDEU: '+JSON.stringify(texto)+(tom&&tom!=='livre'?' (tom '+tom+')':'')+'. Reaja de verdade ao que ele disse, na sua voz, antes de seguir: ria, duvide, cutuque, se emocione.':'Abra o programa e já faça a primeira pergunta.'}
${fim?'ACABOU O TEMPO. Em "fala", despeça-se comentando a melhor ou a pior frase dele.':'Uma pergunta só, do seu universo ('+c.area+'), ligada a algo que aconteceu na partida ou ao que ele acabou de dizer. É conversa de podcast, não coletiva: intimidade, histórias, provocação.'}
Responda só com JSON: {"narracao":"o que se vê no estúdio, 1 frase curta","fala":"até 320 caracteres","clima":0${fim?'':',"opcoes":[{"texto":"resposta em 1ª pessoa, até 24 palavras","tom":"sincero|humor|ataque|promessa|evasivo"}]'}}
clima de -16 a 16, pela última resposta.${fim?'':' 3 opções de tons diferentes.'}`
}
function lerPod92(r){
 const f=limpo(r.fala,460),o=opcoesLer72(r.opcoes);if(!f)throw {code:'formato'}
 return {narracao:limpo(r.narracao,220),fala:f,clima:entre(r.clima,-16,16),opcoes:o.length>1?o:OPC92.slice(0,3)}
}
function reservaPod92(p,texto,tom){
 const c=CRIADORES92[p.k],fim=p.turno+(texto?1:0)>=p.etapas.length
 const n=!texto?0:({sincero:9,humor:Math.random()<.7?8:-5,ataque:-9,promessa:5,evasivo:-7})[tom]??3
 const todas=[...(p.turno?[]:p.tema?[p.tema]:[]),...PERG92[c.area],...COMUM92].filter(x=>!p.usadas.includes(x)),q=todas[0]||'E agora, o que vem por aí?';if(!fim)p.usadas.push(q)
 const antes=!texto?'Tá no ar! ':n>6?pick(['Essa foi boa. ','Aí sim, falou como gente. ']):n>0?pick(['Certo. ','Vou cobrar, hein. ']):pick(['Hmm, fugiu bonito. ','Não colou muito. '])
 return {clima:n,narracao:texto?(n>6?'O chat dispara.':n>0?'A produção faz sinal de positivo.':'Um silêncio de dois segundos.'):'',fala:fim?antes+'Acabou o tempo. Valeu, presidente, e se prepara que os cortes saem hoje.':antes+q.replace('{a}',approval()).replace('{f}',mil92(fans53(voices53[p.k]))),opcoes:OPC92.slice().sort(()=>Math.random()-.5).slice(0,3)}
}
const naFila92=(item,espera)=>{vida().fila.push({item:stamp(item),direto:1,due:Date.now()+espera});return item}
async function cortes92(p){
 p.pronto=true;pintarPalco72();finalPalco72('<p class="pensa72"><i></i><i></i><i></i></p><p>A equipe está escolhendo os cortes…</p>')
 const c=CRIADORES92[p.k],nome=voiceName53(p.k),i=contact53(p.k),falas=p.falas.filter(f=>f[0]==='jogador').map(f=>f[1])
 const outro=voices53.map((_,k)=>k).filter(k=>k!==p.k).sort((a,b)=>media53().people[p.k].score*(media53().people[a].score-media53().people[b].score)||Math.random()-.5)[0]
 let r=null
 if(IA.viva()&&falas.length)try{r=await IA.json(`O podcast ${c.show}, de ${nome} (${c.area}, ${c.jeito}), acabou de gravar com o presidente em um jogo. Escolha os cortes que vão para a rede. ${REGRAS}
CONVERSA: ${JSON.stringify(p.falas.slice(-26))}
${p.cedo?'ELE SAIU NO MEIO DA GRAVAÇÃO.':''} CLIMA FINAL: ${p.clima} de 100. OUTRO INFLUENCIADOR QUE VAI REAGIR: ${voiceName53(outro)} (${CRIADORES92[outro].area}, ${CRIADORES92[outro].jeito}, postura ${postura92(outro)}).
Responda só com JSON: {"cortes":[{"titulo":"título chamativo do corte, até 70 caracteres","frase":"trecho EXATO dito pelo presidente","legenda":"o que ${nome} escreve ao publicar, 1 ou 2 frases","tom":"apoio|critica|zoeira","viral":true}],"postura":0,"reacao":"o que ${voiceName53(outro)} comenta sobre o primeiro corte","meme":"como o povo usa a frase dele, 1 frase","promessas":["promessa concreta que ele fez, se fez"],"grupos":{"trabalhadores":0,"empresarios":0,"estudantes":0,"congresso":0,"instituicoes":0}}
2 ou 3 cortes. "viral" só para frase forte, engraçada ou desastrosa. postura de -20 a 20: quanto a opinião de ${nome} sobre o presidente mudou. grupos de -4 a 4.`,45000,null,undefined,false,'conversa')}catch{}
 if(!noPalco72(p))return
 const junto=normalize(falas.join(' ')),base=Math.round((p.clima-50)/14),tomDe=p.clima>=60?'apoio':p.clima<40?'critica':'zoeira'
 let l=(Array.isArray(r?.cortes)?r.cortes:[]).map(x=>({t:limpo(x?.titulo,90),f:limpo(x?.frase,260),l:limpo(x?.legenda,260),tom:['apoio','critica','zoeira'].includes(x?.tom)?x.tom:'zoeira',v:x?.viral===true})).filter(x=>x.t&&x.f&&junto.includes(normalize(x.f).replace(/[.…!?]+$/,''))).slice(0,3)
 if(!l.length&&falas.length)l=[...new Set([falas.slice().sort((a,b)=>b.length-a.length)[0],falas.at(-1)])].slice(0,2).map((f,n)=>({t:p.cedo?'Presidente abandona o '+c.show:n?'A frase que fechou o papo':'O que o presidente respondeu ao '+c.show,f:f.length>240?f.slice(0,240).replace(/\s+\S*$/,'')+'…':f,l:tomDe==='apoio'?'Gostei da sinceridade. Assiste inteiro.':tomDe==='critica'?'Tirem as suas conclusões. Eu tirei as minhas.':'Não sei se rio ou se anoto.',tom:tomDe,v:n===0&&(p.etapas.length>5||p.clima>75||p.clima<25)}))
 if(!l.length)l=[{t:'Presidente abandona o '+c.show,f:'',l:'Levantou e foi embora. Ficou a cadeira vazia.',tom:'critica',v:true}]
 const lado={apoio:'Favorável',critica:'Crítica',zoeira:'Zoeira'}
 l.forEach((x,n)=>naFila92({author:voices53[p.k],topic:c.show,text:x.l,when:date(s.m),ia:1,clip53:{k:p.k,format:'Podcast',stance:lado[x.tom],question:x.t,quote:x.f,titulo:x.t,forte:x.v}},1500+n*9000))
 const raiz=vida().fila.at(-l.length)?.item.uid,rx=limpo(r?.reacao,240)||(postura92(outro)==='Crítica'?'Muito papo e pouca resposta. Vem no meu programa que eu pergunto direito.':postura92(outro)==='Favorável'?'Quem assistiu inteiro entendeu. Corte sem contexto não vale.':'Essa parte eu tive que voltar duas vezes.')
 naFila92({author:voices53[outro],topic:c.show,text:rx,when:date(s.m),thread:raiz,ia:1},6000)
 const meme=limpo(r?.meme,220);if(meme)naFila92({author:pessoa('Memes do Planalto','Humor · Internet','Povo'),topic:'Podcast',text:meme,when:date(s.m),ia:1},16000)
 shift53(p.k,r?entre(r.postura,-20,20):p.cedo?-15:Math.round((p.clima-50)/3));vida().humor[i]=entre((vida().humor[i]||0)+Math.round((p.clima-50)/12),-10,10)
 const g=r?.grupos||{},e=(q,b)=>r?entre(g[q],-4,4):b,peso=ajustarModo([0,e('trabalhadores',base),e('empresarios',Math.trunc(base/2)),e('estudantes',base),0,e('congresso',0),0,e('instituicoes',p.cedo?-2:0),0]);s.a=s.a.map((x,q)=>clamp(x+(peso[q+1]||0)))
 for(const t of (Array.isArray(r?.promessas)?r.promessas:[]).map(t=>limpo(t,160)).filter(Boolean).slice(0,2))semear('Você prometeu no '+c.show+': '+t,4,nome)
 vida().memoria[i]=['Gravamos em '+date(s.m)+'. Ele disse: '+(l[0].f||'nada, foi embora'),...(vida().memoria[i]||[])].slice(0,30)
 recordNews(l[0].t,'Corte do '+c.show+', de '+nome+'.',null,'Política');fato('Podcast '+c.show+': '+(l[0].f?'“'+l[0].f.slice(0,140)+'”':'ele saiu no meio'))
 Diretor.notar('O presidente gravou o podcast '+c.show+' com '+nome+'. Cortes que estão rodando: '+l.map(x=>x.t+(x.f?' (“'+x.f+'”)':'')).join(' / ').slice(0,700),true)
 Som.tocar(p.clima>=50?'vitoria':'queda');persist()
 finalPalco72('<h3>'+(p.clima>=75?'O público te adorou':p.clima>=50?'Bom papo':p.clima>=30?'Papo truncado':'Virou climão')+'</h3><div class="bancas75">'+l.map(x=>'<div><small>▶ CORTE'+(x.v?' · 🔥 VIRALIZANDO':'')+'</small><strong>'+escapeText(x.t)+'</strong>'+(x.f?'<p>“'+escapeText(x.f)+'”</p>':'')+'</div>').join('')+'</div>'+(meme?'<p><b>Virou meme:</b> '+escapeText(meme)+'</p>':'')+'<p>'+(summary([0,...peso.slice(1,8),0])||'A opinião pública não se mexeu.')+'</p>'+btn('Ver no Pulso','fecharPalco72();launch51(1);filter=7;render()','gold wide')+btn('Sair do estúdio','fecharPalco72()','wide'))
}
// ---- Campanha paga ----
const pagas92=()=>vida().pagas??=[]
function telaCampanha92(k){
 if(s.fora)return toast('Só quem governa contrata campanha.')
 if(pagas92().filter(p=>p.m===s.m).length>=2)return toast('Você já fez duas campanhas neste mês.')
 if(pagas92().some(p=>p.k===k&&p.m===s.m))return toast('Vocês já fecharam uma campanha neste mês.')
 const c=CRIADORES92[k],lei=s.laws.at(-1)
 show('Campanha com '+escapeText(voiceName53(k)),'<div class="capa92" style="--c:'+c.cor+'">'+avatar38(contact53(k),'grande89')+'<div><strong>'+c.show+'</strong><small>'+mil92(fans53(voices53[k]))+' seguidores · '+postura92(k)+'</small></div></div><label for="tema92">O que o vídeo deve defender?</label><textarea id="tema92" rows="3" maxlength="1500" placeholder="Ex.: As obras de saúde que o governo entregou este mês.">'+(lei?escapeText('A medida “'+String(lei.title).slice(0,90)+'”'):'')+'</textarea><div class="dupla92">'+btn('<strong>Publi declarada · 1 bi</strong><small>O vídeo avisa que é pago. Efeito menor, sem risco.</small>','contratar92('+k+',false)')+btn('<strong>Por baixo dos panos · 1 bi</strong><small>Parece opinião dele. Efeito maior, mas pode vazar.</small>','contratar92('+k+',true)')+'</div>'+btn('Cancelar','modal.close()','link wide'))
}
async function contratar92(k,oculta){
 const t=limpo($('#tema92')?.value,1500),c=CRIADORES92[k],nome=voiceName53(k),i=contact53(k),jogo=s
 if(!t)return toast('Escreva o que o vídeo deve defender.')
 if(postura92(k)==='Crítica'){
  modal.close();vida().humor[i]=entre((vida().humor[i]||0)-2,-10,10);pagas92().push({k,m:s.m,t,recusou:1})
  if(oculta&&Math.random()<.6)vazou92({tipo:'publi',k,quem:i,frase:'Queria que você defendesse isso no seu canal, sem dizer que é pago: '+t,recusou:1})
  else note37(i,'Obrigado pelo convite, mas não vendo opinião. Se quiser conversar no programa, a porta está aberta.')
  persist();return $('#vaza92')?null:toast(nome+' recusou a proposta.')
 }
 if(!canPay(1))return toast('Falta 1 bi no Tesouro.')
 transfer(-1);pagas92().push({k,m:s.m,t,oculta});modal.close();toast('Fechado com '+nome+'. O vídeo sai em instantes.')
 let r=null
 if(IA.viva())try{r=await IA.json(`${nome}, do ${c.show} (${c.area}; ${c.jeito}), publica em um jogo um vídeo que defende: ${JSON.stringify(t)}. ${oculta?'Foi pago em segredo, então ele fala como se fosse opinião própria.':'É publicidade paga e ele avisa isso logo no começo, do jeito dele.'} ${REGRAS}
Responda só com JSON: {"titulo":"até 70 caracteres","texto":"legenda do vídeo na voz dele, até 260 caracteres"}`,25000,null,undefined,false,'conversa')}catch{}
 if(s!==jogo)return
 naFila92({author:voices53[k],topic:c.show,text:limpo(r?.texto,300)||(oculta?'Fui ver de perto antes de falar. '+t+' Gostei do que vi e falo porque quero.':'Publi do Governo Federal. '+t+' Comenta aí se já chegou na tua cidade.'),when:date(s.m),ia:1,clip53:{k,format:'Campanha',stance:'Favorável',question:limpo(r?.titulo,90)||t.slice(0,80),quote:'',titulo:limpo(r?.titulo,90)||t.slice(0,80),forca:oculta?2:1,publi:!oculta}},1200)
 vida().memoria[i]=[(oculta?'Recebeu dinheiro escondido do governo para defender: ':'Fez publi declarada do governo sobre: ')+t.slice(0,120),...(vida().memoria[i]||[])].slice(0,30)
 if(!oculta)Diretor.notar('O governo pagou publicidade declarada no '+c.show+': '+t,true)
 persist()
}
// ---- Painel, convites e reações ----
function panel53(){
 const m=media53(),v=m.invite
 return '<section class="elenco92">'+(v?btn(avatar38(contact53(v.k))+'<span><small>CONVITE · até '+date(v.until)+'</small><strong>'+escapeText(voiceName53(v.k))+' quer gravar com você</strong></span>','telaPodcast92('+v.k+')','convite92'):'')+
 voices53.map((_,k)=>{const a=m.people[k],p=postura92(k),c=CRIADORES92[k];return '<article style="--c:'+c.cor+'"><button class="quem92" onclick="publicProfile('+voices53[k]+')">'+avatar38(contact53(k))+'<span><strong>'+escapeText(voiceName53(k))+'</strong><small>'+c.show+' · '+c.area+'</small><small>'+mil92(fans53(voices53[k]))+' seguidores</small></span><em class="lado92 '+(p==='Favorável'?'bom92':p==='Crítica'?'mau92':'')+'">'+p+'</em></button><div>'+btn('🎙 Gravar','telaPodcast92('+k+')')+btn('📣 Campanha','telaCampanha92('+k+')')+btn('💬 WhatsApp','chat37('+contact53(k)+')')+'</div></article>'}).join('')+'</section>'
}
const retratoCriadores92=()=>voices53.map((_,k)=>({nome:voiceName53(k),canal:CRIADORES92[k].show,area:CRIADORES92[k].area,jeito:CRIADORES92[k].jeito,postura:postura92(k)}))
// O diretor escreve o que eles publicam por conta própria, inclusive as brigas entre eles.
function falamCriadores92(l){
 for(const x of l){
  const k=voices53.findIndex((_,k)=>normalize(voiceName53(k))===normalize(String(x.nome||''))),t=limpo(x.texto,300)
  if(k<0||!t||falaDeRombo(t))continue
  const titulo=limpo(x.titulo,90),tom={apoio:'Favorável',critica:'Crítica'}[x.tom]||'Zoeira',item=stamp({author:voices53[k],topic:CRIADORES92[k].show,text:t,when:date(s.m),ia:1,...(titulo?{clip53:{k,format:'Vídeo',stance:tom,question:titulo,quote:'',titulo}}:{})})
  vida().fila.push({item});shift53(k,entre(x.mudanca,-10,10))
  const j=voices53.findIndex((_,j)=>j!==k&&normalize(voiceName53(j))===normalize(String(x.contra||''))),re=limpo(x.resposta,240)
  if(j>=0&&re)vida().fila.push({item:stamp({author:voices53[j],topic:item.topic,text:re,when:date(s.m),thread:item.uid,ia:1})})
 }
}
