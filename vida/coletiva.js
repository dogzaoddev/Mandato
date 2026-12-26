// Coletiva ao vivo: jornalistas de linhas diferentes, relógio, réplica e manchetes no fim.
const VEICULOS75=[['Rita Moura','Folha do Planalto','crítica'],['Caio Teles','Canal Brasil 7','popular'],['Nina Sato','Valor & Mercado','econômica'],['Duda Farias','Portal Fuxico','fofoca'],['Hans Keller','Agência Meridian','estrangeira'],['Beto Lins','Rádio Sertão','regional'],['Lara Couto','O Aliado','próxima do governo'],['Igor Pança','Podcast Sem Filtro','humor']]
let tema75=''
function pressRoom(tema=''){
 if(s.fora)return toast('Só quem governa convoca coletiva no palácio.')
 if(socialState().press===s.m)return toast('Você já deu uma coletiva neste mês.')
 tema75=typeof tema==='string'?limpo(tema,160):''
 show('Coletiva de imprensa','<p>Os jornalistas perguntam, você responde escolhendo, escrevendo ou falando. O que disser vira manchete.</p><label for="abre75">Quer abrir com um anúncio? (opcional)</label><textarea id="abre75" rows="3" maxlength="2000" placeholder="Ex.: Hoje anuncio o maior programa de moradia da história.">'+'</textarea><h3>Formato</h3><div class="opcoes73" id="forma75">'+[['3','Rápida','3 perguntas'],['5','Completa','5 perguntas'],['7','Maratona','7 perguntas, sala lotada']].map(([v,t,d],k)=>'<button aria-pressed="'+(k===1)+'" data-v="'+v+'" onclick="for(const b of this.parentNode.children)b.setAttribute(\'aria-pressed\',b===this)"><span>'+t+'</span><small>'+d+'</small></button>').join('')+'</div><label class="liga75"><input type="checkbox" id="relogio75" checked> Relógio de 40 segundos por resposta</label>'+btn('Entrar na sala','comecarColetiva75()','gold wide'))
}
function comecarColetiva75(){
 const n=+modal.querySelector('#forma75 [aria-pressed=true]').dataset.v,abre=limpo($('#abre75').value,2000),tempo=$('#relogio75').checked?40:0
 const p=abrirPalco72({tipo:'coletiva',titulo:'Coletiva de imprensa',etapas:Array.from({length:n},(_,k)=>'Pergunta '+(k+1)),cor:'#2c6e8f',rotulo:'Sala',clima:clamp(30+approval()*.4),abre,tempo,silencio:'(fica em silêncio diante das câmeras)',cena:()=>'coletiva',livre:'Responda do seu jeito',aviso:'Sair no meio da coletiva? Isso também vira manchete.',fila:VEICULOS75.slice().sort(()=>Math.random()-.5),pedido:pedidoColetiva75,ler:lerColetiva75,reserva:reservaColetiva75,acabar:manchetes75})
 const st=socialState();st.press=s.m;st.pressSeq=(st.pressSeq||0)+1
 falaPalco72('narra72','Luzes, microfones e um burburinho que para quando você entra.')
 if(abre){p.falas.push(['anúncio',abre]);falaPalco72('eu72',abre)}
 turnoPalco72('')
}
function pedidoColetiva75(p,texto,tom){
 const k=p.turno+(texto?1:0),fim=k>=p.etapas.length,j=p.fila[k%p.fila.length]
 return `Você conduz uma COLETIVA DE IMPRENSA ao vivo em um jogo. ${REGRAS}
${tema75?'ASSUNTO DO DIA NOS JORNAIS: '+JSON.stringify(tema75)+'\n':''}${p.abre?'O PRESIDENTE ABRIU ANUNCIANDO: '+JSON.stringify(p.abre):''}
FATOS RECENTES: ${JSON.stringify(semRombo(vida().fatos.slice(0,14)).slice(0,10))}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
HUMOR DA SALA (0 a 100): ${p.clima}
ATÉ AQUI: ${JSON.stringify(p.falas.slice(-10))}
${texto?'O PRESIDENTE RESPONDEU: '+JSON.stringify(texto)+(tom&&tom!=='livre'?' (tom '+tom+')':'')+'. Avalie: respondeu, fugiu, se contradisse, prometeu, atacou, fez graça? "narracao" mostra a reação da sala a ESSA resposta.':''}
${fim?'ACABOU. Em "narracao", como a sala termina. Em "fala", a última frase gritada por um jornalista enquanto ele sai.':`AGORA PERGUNTA: ${j[0]}, ${j[1]} (linha ${j[2]}). ${texto?'Se a resposta anterior foi fuga ou contradição, este jornalista cobra isso. Senão, muda de assunto.':''} Pergunta específica sobre algo que aconteceu na partida, no estilo do veículo: duro, irônico, fofoqueiro ou bajulador conforme a linha.`}
Responda só com JSON: {"narracao":"1 frase","fala":"${fim?'':'a pergunta, até 260 caracteres'}","clima":0${fim?'':',"opcoes":[{"texto":"resposta em 1ª pessoa, até 22 palavras","tom":"direto|evasivo|ataque|humor|promessa"}]'}}
clima de -16 a 16, pela última resposta.${fim?'':' 3 opções de tons diferentes, coerentes com a pergunta.'}`
}
function lerColetiva75(r,p){
 const jogou=p.falas.at(-1)?.[0]==='jogador',k=p.turno+(jogou?1:0),j=p.fila[k%p.fila.length],o=opcoesLer72(r.opcoes),f=limpo(r.fala,420)
 if(!f)throw {code:'formato'}
 return {narracao:limpo(r.narracao,300),fala:f,quem:j[0],de:j[1],clima:entre(r.clima,-16,16),opcoes:o.length>1?o:OPC75}
}
const OPC75=[{texto:'Vou responder com clareza: a decisão foi minha e eu explico o motivo.',tom:'direto'},{texto:'Esse assunto ainda está em análise pela equipe.',tom:'evasivo'},{texto:'O seu jornal devia ler antes de perguntar.',tom:'ataque'},{texto:'Se eu soubesse que era tão difícil, tinha pedido aumento.',tom:'humor'}]
function reservaColetiva75(p,texto,tom){
 const k=p.turno+(texto?1:0),j=p.fila[k%p.fila.length],lei=s.laws.at(-1),u=republic().regions.reduce((a,b)=>a.pop<b.pop?a:b)
 const c=!texto?0:{direto:7,evasivo:-7,ataque:Math.random()<.35?6:-10,humor:Math.random()<.6?9:-7,promessa:5,'silêncio':-10}[tom]??3
 const P=[lei?'Sobre “'+lei.title+'”: quem perde com essa medida, e o que o senhor diz a essas pessoas?':'O governo ainda não apresentou nenhuma lei. Falta ideia ou falta apoio?','A aprovação está em '+approval()+'%. O senhor dorme tranquilo com esse número?','Em '+u.uf+' o apoio é de '+u.pop+'%. Por que o estado se sente esquecido?','O que o mundo deve esperar do Brasil nos próximos meses?','É verdade que há ministro querendo o seu lugar?','Qual foi o seu maior erro até aqui?','Quem manda de verdade no palácio?'].filter(x=>!p.falas.some(f=>f[1]===x))
 return {clima:c,narracao:!texto?'':c>5?'A sala anota rápido. Alguém concorda com a cabeça.':c>0?'Alguns murmúrios.':'Burburinho. Três braços sobem ao mesmo tempo.',fala:k>=p.etapas.length?'Presidente, só mais uma! Presidente!':pick(P)||P[0]||'E agora, o que vem depois?',quem:j[0],de:j[1],opcoes:OPC75.slice().sort(()=>Math.random()-.5).slice(0,3)}
}
async function manchetes75(p){
 if(cpi117()?.espera!=null)cpi117().col=p.cedo?10:p.clima
 p.pronto=true;pintarPalco72()
 finalPalco72('<p class="pensa72"><i></i><i></i><i></i></p><p>As redações estão fechando a manchete…</p>')
 const resp=p.falas.filter(f=>f[0]==='jogador').map(f=>f[1]);let r=null
 if(IA.viva())try{r=await IA.json(`Uma coletiva do presidente acabou em um jogo. ${REGRAS}
COLETIVA: ${JSON.stringify(p.falas.slice(-24))}
${p.cedo?'ELE ABANDONOU A COLETIVA NO MEIO.':''} HUMOR FINAL DA SALA: ${p.clima} de 100.
Responda só com JSON: {"manchetes":[{"veiculo":"","titulo":"manchete que cita algo que ele disse"}],"meme":"a frase dele que virou meme e como o povo usa, 1 frase","promessas":["promessas concretas que ele fez, se fez"],"grupos":{"trabalhadores":0,"empresarios":0,"estudantes":0,"congresso":0,"instituicoes":0}}
3 manchetes de linhas opostas: uma a favor, uma contra, uma debochada. grupos de -4 a 4.`,40000,null,undefined,false,'roteiro')}catch{}
 if(!noPalco72(p))return
 const g=r?.grupos||{},base=Math.round((p.clima-50)/14),e=(k,b)=>r?entre(g[k],-4,4):b,v=[e('trabalhadores',base),e('empresarios',Math.trunc(base/2)),e('estudantes',base),0,e('congresso',Math.trunc(base/2)),0,e('instituicoes',p.cedo?-2:1)]
 let m=(Array.isArray(r?.manchetes)?r.manchetes:[]).map(x=>({v:limpo(x?.veiculo,40),t:limpo(x?.titulo,150)})).filter(x=>x.t).slice(0,3)
 if(!m.length){const f=(resp.at(0)||'nada a declarar').slice(0,80);m=[{v:'Folha do Planalto',t:p.cedo?'Presidente abandona coletiva':p.clima>=50?'Presidente encara perguntas e defende decisões':'Presidente se irrita e foge de perguntas'},{v:'O Aliado',t:'“'+f+'”, diz presidente em coletiva firme'},{v:'Podcast Sem Filtro',t:'A coletiva em uma frase: “'+f+'”'}]}
 const peso=ajustarModo([0,...v,0]);s.a=s.a.map((x,k)=>clamp(x+peso[k+1]))
 for(const x of m)recordNews(x.t,x.v,null,'Política')
 for(const t of (Array.isArray(r?.promessas)?r.promessas:[]).map(t=>limpo(t,160)).filter(Boolean).slice(0,2))semear('Você prometeu na coletiva: '+t,4,'imprensa')
 const meme=limpo(r?.meme,220);if(meme)vida().fila.push({item:stamp({author:pessoa('Memes do Planalto','Humor · Internet','Povo'),topic:'Coletiva',text:meme,when:date(s.m),ia:1})})
 fato('Coletiva de imprensa: '+m[0].t);Diretor.notar('O presidente deu uma coletiva. Manchetes: '+m.map(x=>x.t).join(' / ')+(resp.length?'. Falas: '+resp.slice(0,5).join(' | ').slice(0,600):''),true)
 const ef=summary([0,...peso.slice(1,8),0]);Som.tocar(p.clima>=50?'vitoria':'queda');persist()
 finalPalco72('<h3>'+(p.clima>=75?'Você dominou a sala':p.clima>=50?'Boa coletiva':p.clima>=30?'Coletiva difícil':'Um massacre')+'</h3><div class="bancas75">'+m.map(x=>'<div><small>'+escapeText(x.v)+'</small><strong>'+escapeText(x.t)+'</strong></div>').join('')+'</div>'+(meme?'<p><b>Virou meme:</b> '+escapeText(meme)+'</p>':'')+'<p>'+(ef||'A opinião pública não se mexeu.')+'</p>'+btn('Sair da sala','fecharPalco72()','gold wide'))
}
