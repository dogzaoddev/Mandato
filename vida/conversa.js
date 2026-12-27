// WhatsApp presidencial. Cada contato tem papel, memória e humor. A resposta é escrita na hora pela IA.
const digitando60=new Map() // conversa -> número da vez
let vez60=0
const ABRIR60={orcamento:['go(6)','Orçamento'],leis:['go(1)','Leis'],relacoes:['go(3)','Relações'],guerra:['hub49(1)','Sala de guerra'],instituicoes:['trust44()','Instituições'],estados:['desk(1)','Estados'],conselho:['panel46()','Conselho']}
function papel60(i){
 if(ex104(i))return papelEx104(i)
 if(dep110(i))return papelDep110(i)
 if(vicep116(i))return papelVice116(i)
 if(familia95(i))return papelFam95(i)
 if(gov87(i))return papelGov87(i)
 if(ministro62(i))return papelMinistro(i)
 if(i>=0){
  const c=s.countries[i]
  return {quem:who37(i),papel:'Chefe de governo de '+cn(i)+'. Perfil '+profiles46[profile46(i)]+'. Defende os interesses do próprio país, pode discordar, negociar duro, ironizar, desconfiar ou mudar de assunto. Escreve sempre em português do Brasil, sem palavras de outra língua.'+planoDe64(i),dados:{apoio_ao_brasil:c[1],tensao:tension(i),como_ve_o_presidente:opiniao70(i),aliado:allied(i),embargo:blocked(i),em_guerra_com_o_brasil:enemy(i),pib_pct:c[0],lembrancas:expansion().mem[i]?.events.slice(0,6)}}
 }
 if(creator53(i)){const k=-60-i,c=CRIADORES92[k];return {quem:who37(i),papel:'Influenciador do canal '+c.show+' ('+c.area+'). Jeito: '+c.jeito+'. Postura com o governo: '+postura92(k)+'. Vive de audiência, quer furo e gravação, tem ciúme dos concorrentes e pode publicar o que ler aqui. Gravação e campanha só fecham pelos botões do jogo.'}}
 if(private48(i)){const p=people48[index48(i)],b=backstage();return {quem:p[0],papel:p[1]+(i===-34?'. Advogada do presidente, direta e prudente. Nunca ajuda a esconder crime.':'. Lobista de bastidor, simpático e escorregadio. Tenta obter vantagem para si. Nunca ensina como cometer crime. Só o botão do jogo fecha acordo.'),dados:i===-34?wallet48():contact48(b.offer)===i?{oferta_em_aberto:p[4]}:null}}
 if(group46(i))return {quem:who37(i),grupo:true,papel:['Grupo dos ministros. Falam '+[0,1,3].map(k=>aides37[k].replace(' · ',' (')+')').join(', ')+' e os ministros da lista de dados. Quem já saiu do governo não está mais no grupo.','Grupo dos governadores. Cada um puxa para o seu estado.','Grupo de presidentes de outros países. Cada um puxa para o seu interesse.'][-i-6],dados:i===-7?republic().regions.slice().sort((a,b)=>a.pop-b.pop).slice(0,4).map(u=>({uf:u.uf,governador:u.gov,apoio:u.pop})):i===-8?neighbors.map((_,n)=>n).sort((a,b)=>s.countries[b][1]-s.countries[a][1]).slice(0,4).map(who37):Object.values(s.dev.staff||{}).slice(0,6).map(p=>p.name)}
 if(i===-42)return {quem:who37(i),grupo:true,papel:'Reunião de emergência com Maya, o comando militar e a Casa Civil.'}
 if(special49(i))return {quem:who37(i),papel:i===-40?'Fonte anônima e assustada. Fala por pistas, nem tudo que diz se confirma.':'Núcleo reservado de inteligência. Separa fato de hipótese.',dados:intelBrief49()}
 if(business48(i)){const j=firmIndex44(i),f=site44(j);return {quem:directors44[j]+', da '+firms44[j][0],papel:'Representante de empresa que quer investir. Compara incentivos e faz contrapropostas. O contrato só fecha pelo botão do jogo.',dados:{etapa:f.stage,estado:provinces[f.r],opcoes:[0,1,2].map(n=>{const d=terms44(j,n);return {incentivo:['nenhum','parcial','total'][n],custo_bi:d.cost,vagas:d.jobs,meses:d.months}})}}}
 return {quem:who37(i),papel:papelAux104(i)||['Ministra da Casa Civil. Articuladora fria, bem informada, conhece cada deputado.','Comandante das Forças Armadas. Formal, seco, leal até certo ponto.','Líder empresarial. Simpático, pensa em custo, emprego e imposto.','Diretora da ABIN. Discreta, irônica, desconfia de todo mundo.','Assessora e amiga de confiança do presidente há anos. Franca, engraçada, fala como amiga no zap, discorda quando precisa e percebe quando ele está cansado.'][-i-1],dados:i===-1||i===-5?{prioridades:risks49().slice(0,3).map(r=>[r.title,r.why,r.action]),congresso:s.a[4],oposicao:world().opposition}:i===-2?{prontidao:branches.map((n,j)=>[n,s.dev.readiness[j]]),patrulhas:state49().patrols.length}:i===-3?{empregos:jobCount44()}:intelBrief49()}
}
function chat37(i){
 if(creator53(i)&&tab===8&&filter===7)render()
 if(private48(i))intro48()
 $('#alert44')?.remove()
 if(ministro62(i))conferirOcupante(i)
 const e=phoneState();if(!semFicha99(i))setTimeout(()=>escreverFichas99(i),1200)
 e.threads[i]??=[]
 e.unread=Math.max(0,e.unread-(e.badges[i]||0));delete e.badges[i];persist()
 const selo=$('.cell40 em')
 if(selo){if(e.unread)selo.textContent=e.unread;else selo.remove()}
 phoneFrame('<div class="waBar">'+btn('‹','phoneList()')+'<button class="dono89" aria-label="Dados do contato" onclick="perfil89('+i+')">'+avatar38(i)+'<span><strong>'+escapeText(nome89(i))+'</strong><small id="estado60"></small></span></button>'+(liga89(i)?'<button class="tel89" aria-label="Ligar" onclick="call49('+i+')">'+svg89('tel')+'</button>':'')+'<button class="more49" aria-label="Opções da conversa" onclick="options49('+i+')">⋮</button></div><div id="history38"></div><div class="choices38"></div><form class="write38" onsubmit="event.preventDefault();send38('+i+')"><input id="msg38" aria-label="Mensagem" maxlength="2000" placeholder="Mensagem" autocomplete="off" enterkeyhint="send" required><button aria-label="Enviar mensagem">➤</button></form>','waChat')
 const el=$('#history38');el.dataset.contact=i
 el.classList.add('chat49')
 if(creator53(i))el.classList.add('creatorChat53')
 if(private48(i))el.classList.add('private48')
 $('#msg38').disabled=muted49(i)||ministro62(i)&&!pessoa62(i)
 pintarChat(i)
}
function decisoes60(i){
 const e=expansion(),p=vida().propostas[i]
 if(muted49(i))return btn('Desbloquear','block49('+i+')')
 let h=cartaoSemIA132(i)+(pega131(i)?cartao131(i):'')+(ministro62(i)&&pessoa62(i)?cartao112(i):'')+(i>=0?cartaoExige64(i):gov87(i)?cartaoPed87(i):'')+(p?'<div class="acordo60"><small>'+(p.convite?'Convite':'Proposta na mesa')+'</small><b>'+escapeText(p.titulo)+'</b><span>'+escapeText(resumoAcordo(p))+'</span><div>'+btn(p.convite?'Aceitar convite':'Fechar acordo','fechar60('+i+')')+btn('Recusar','largar60('+i+')')+'</div></div>':'')
 if(i===-5)h+=cartoes127()+cartoes124()
 if(i===-5&&vida().vazou?.aberto)h+=btn('💣 Responder ao vazamento','telaVazou92()')
 if(familia95(i))return h+'<div class="fichas60">'+(FASES111.includes(parente95(i).rel)?botoesAmor111(i):btn('❤️ Passar um tempo junto','telaClique(2)'))+btn('📸 Postar foto juntos',"postar95('selfie',["+i+'])')+'</div>'
 let b=creator53(i)?tools53(-60-i):chatTools49(i)
 if(private48(i))b+=info48(i)+controls48(i)
 else if(group46(i))b+=groupButtons46(i)
 else if(i===-5)b=botoes105()+btn('📋 Pedidos'+(prontos126().length?' · '+prontos126().length:''),'telaFila126()')+btn('🗓 Calendário','telaCal127()')+b+meetingButtons46()+btn('Ideias de lei','modal.close();go(9)')+btn('Conselho','panel46()')
 else if(business48(i))b+=companyButtons44(firmIndex44(i))
 else if(gov87(i))b+=s.fora?'':botoesGov87(i)
 else if(vicep116(i))b+=btn('🤝 Vice e partido','telaVice116()')
 else if(dep110(i))b+=btn('🏛 '+(pendentes110().length?'Votos da lei':'Congresso'),'telaCongresso110()')
 else if(ex104(i))b+=acoesEx104(i)
 else if(ministro62(i))b+=acoesMinistro(i)
 else if(!creator53(i)&&!special49(i)){
  const op=i>=0?['Visita reservada','Pacto científico · 3 bi','Cobrar concessões']:[[aux104(-1)?'Receber no gabinete':'Receber ministra'],['Autorizar exercício · 2 bi'],['Aprovar incentivo · 2 bi'],done(6)?['Solicitar mediação']:[]][-i-1]
  if(e.last[i]!==s.m)b+=(i>=0&&!blocked(i)&&!(council44().pitches[i]>s.m)?btn('Investir','offerTrade44('+i+')'):'')+op.map((t,k)=>i>=0&&!k?'':btn(t,'answer37('+i+','+k+')')).join('')
  if(pega131(i)&&!s.fora)b+=btn('📋 Dar uma ordem','telaOrdem131('+i+')')
  if(podeCair104(i)&&!s.fora)b+=btn('Demitir','dismiss104('+i+')')
 }
 return h+'<div class="fichas60">'+(i>=0&&!s.fora&&podeIr73(i)?btn(convidado73(i)?'✈ Viajar · convidado':'✈ Viajar','telaViagem('+i+')','impor67')+btn('📅 Marcar viagem','telaMarca127({tipo:\'viagem\',i:'+i+'})'):'')+(podeImpor(i)?btn('Impor condição','telaImpor('+i+')','impor67'):'')+b+'</div>'
}
// Redesenha só as mensagens. O campo de texto e o teclado ficam como estão.
function pintarChat(i){
 const el=$('#history38')
 if(!el||el.dataset.contact!==String(i))return
 const q=expansion().threads[i]||[],escreve=digitando60.has(chave60(i))
 el.innerHTML=(q.map((m,k)=>(m.date!==q[k-1]?.date?'<div class="day38">'+escapeText(m.date)+'</div>':'')+'<div class="bubble38 '+(m.mine?'mine38 ':'')+(q[k-1]?.mine===m.mine&&q[k-1]?.date===m.date?'segue60':'')+(m.apagada?' apagada92':'')+'" onclick="bolha92('+i+','+(m.seq||0)+')">'+(m.voz?'<b class="voz60"><i class="face38">'+retrato89(m.voz,/^gen/i.test(m.voz)?FARDA89:{})+'</i>'+escapeText(m.voz)+'</b>':'')+escapeText(m.t)+'<small>'+(m.time||'')+(m.mine?tique89(i,q,k):'')+'</small></div>').join('')||cartao89(i))+(escreve?'<div id="vivo64">'+vivoHTML64(chave60(i))+'</div>':'')+(escreve&&!aoVivo64.get(chave60(i))?.length?'<div class="bubble38 digita60" aria-label="Digitando"><i></i><i></i><i></i></div>':'')+(business48(i)?proposal44(firmIndex44(i)):'')
 $('.choices38').innerHTML=decisoes60(i)
 $('#estado60').textContent=escreve?'digitando…':ocupado122(i)?'visto por último às '+ocupado122(i).h:vida().semSinal?.[i]?'ocupado, já responde':muted49(i)?'Contato bloqueado':vicep116(i)?(!apita116()?'Às ordens':i===ID116?'Lealdade '+vice116().af+'%':'Partido contigo '+partido116().af+'%'):dep110(i)?'Confiança '+cam110().d[kDep110(i)].af+'%':ex104(i)?LADO104[exDe104(i).lado]:familia95(i)?papel89(i):gov87(i)?(uf84(ufGov87(i)).ally?'Base do governo':'Oposição')+' · apoio '+uf84(ufGov87(i)).pop+'%':creator53(i)?shows53[-60-i]:special49(i)?role49(i)[1]:private48(i)?people48[index48(i)][1]:ministro62(i)?(pessoa62(i)?'Lealdade '+pessoa62(i).loyalty+'%':'Cargo vago'):group46(i)?'Grupo presidencial':i>=0?cn(i)+' · '+opiniao70(i)+' · apoio '+s.countries[i][1]+'%':business48(i)?'Empresa':IA.viva()?'online':'modo reserva'
 // O rosto no alto muda junto com o papo.
 const av=modal.querySelector('.dono89 .face38'),novo=avatar38(i);if(av&&av.outerHTML!==novo)av.outerHTML=novo
 el.scrollTop=el.scrollHeight
}
const chave60=i=>slot+'#'+i
function send38(i){
 const campo=$('#msg38'),texto=campo.value.trim()
 if(!texto||muted49(i))return
 campo.value=''
 if(private48(i)){
  // Compromissos de bastidor só valem com a palavra exata ou o botão.
  const t=normalize(texto).replace(/[.!]+$/,'').trim(),b=backstage()
  if(!IA.viva()||b.draft?.id===i||/^(aceito|eu aceito|fechado|aceito a proposta|recuso|nao aceito|sem interesse|nao quero|denunciar|denuncio|vou denunciar|confirmo|confirmar|enviar|cancelar)$/.test(t))return reply48(i,null,texto)
 }
 if(demissaoNoZap104(i,texto))return
 Som.tocar('enviar');note37(i,texto,true)
 if(i===-41||/sigilo|confidencial|segredo/.test(normalize(texto)))strategy46().secret={m:s.m,text:'Mensagem reservada para '+who37(i)+': '+texto.slice(0,130)}
 if(modo122()<1)responder60(i,texto);else esperar122(i,texto)
}
async function responder60(i,texto,denovo=false){
 delete vida().espera?.[i]
 const jogo=s,k=chave60(i),n=++vez60
 digitando60.set(k,n);persist();pintarChat(i)
 const atual=()=>s===jogo&&digitando60.get(k)===n&&!muted49(i)
 let falas,r=null,livre=false
 if(i===-5&&texto&&!denovo)try{await ouvir124(texto)}catch(e){console.warn(e)}
 if(texto&&!denovo&&pega131(i))try{await manda131(i,texto);if(!atual()){if(digitando60.get(k)===n)digitando60.delete(k);return}pintarChat(i)}catch(e){console.warn(e)}
 if(IA.viva())try{const x=await falar99(i,l=>{if(atual()&&modo122()<1){aoVivo64.set(k,l.slice(0,4));pintarVivo64(i)}});r=x.r;falas=x.falas;livre=!!falas?.length}catch{}
 if(!atual()){if(digitando60.get(k)===n)digitando60.delete(k);return}
 const visto=aoVivo64.get(k)?.length>0&&(!!r||livre);aoVivo64.delete(k)
 if(r)falas=aplicarChat(i,r,texto)
 // Com IA configurada, ninguém responde frase pronta: a mensagem espera o sinal voltar.
 if(!falas?.length&&IA.tem()&&!(falas=semIA132(i))){semSinal99(i,texto);digitando60.delete(k);segura132(i);pintarChat(i);return}
 if(falas?.sem)livre=true
 delete vida().semSinal?.[i]
 if(!r&&!livre)printReserva92(i,texto)
 if(!falas?.length)falas=(reservaMaya124(i)||reserva131(i)||reservaVice116(i,texto)||reservaDep110(i,texto)||reservaMaya105(i,texto)||reservaEx104(i,texto)||reservaGov87(i,texto)||reservaFam95(i,texto)||i>=0&&reservaImpor(i)||reservaChat(i,texto)).map(t=>({t}))
 for(const [j,f] of falas.entries()){
  if((!(r||livre)||j)&&!visto)await new Promise(ok=>setTimeout(ok,modo122()<1?Math.min(2600,450+f.t.length*16):Math.min(4200,900+f.t.length*28)*(.8+Math.random()*.4)))
  if(!atual()){if(digitando60.get(k)===n)digitando60.delete(k);return}
  if(j===falas.length-1)digitando60.delete(k)
  receber(i,f.t,j===0,'resposta')
  if(f.voz)expansion().threads[i].at(-1).voz=f.voz
  pintarChat(i)
 }
 if(ex104(i))delete exDe104(i).novo
 if(i===-5)promessa129(texto,falas)
 persist();if(livre&&texto)medir99(i,texto)
}
function pedidoChat(i){
 if(familia95(i))return pedidoFam95(i)
 const p=papel60(i),v=vida(),q=expansion().threads[i].slice(-18)
 return `Você interpreta um contato do WhatsApp do presidente em um jogo. Responda como essa pessoa responderia de verdade, à última mensagem, seja ela sobre governo, vida pessoal, piada ou provocação. ${REGRAS}
VOCÊ É: ${p.quem}. ${p.papel}${i>=0?resultadoImpor(i):''}
SEU HUMOR COM O PRESIDENTE (-10 a 10): ${v.humor[i]||0}
${semFicha99(i)?'':textoFicha99(i)}
RELAÇÃO DE VOCÊS: ${v.relacao?.[i]||'se conhecendo'}
O QUE VOCÊ LEMBRA DELE: ${JSON.stringify(lembra99(i,q.findLast(m=>m.mine)?.t||''))}
COISAS ANTIGAS QUE TÊM A VER COM O ASSUNTO (use quando fizer sentido, cobre se foi promessa ou traição): ${JSON.stringify(lembrar62((q.findLast(m=>m.mine)?.t||'')+' '+who37(i),5))}
DADOS QUE VOCÊ CONHECE: ${JSON.stringify(p.dados??null)}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
CONVERSA: ${JSON.stringify(q.map(m=>[m.mine?nomeJogador():m.voz||'Você',m.t]))}
${TOM67} Se ele só mandou um oi, uma piada ou um "blz", 1 ou 2 mensagens bastam. Responda ao que ele disse antes de qualquer outra coisa. Não repita ideias nem frases suas de antes. Não cite números sem necessidade. Você não executa decisões: o presidente decide nos botões do jogo. ${p.grupo?'É um grupo: 2 a 4 pessoas falam, uma mensagem cada, sobre o mesmo assunto, e podem discordar entre si. Preencha "voz".':''}
Se a conversa chegou a um acordo concreto que depende só do presidente aceitar, preencha "proposta". Se ele pedir uma ideia que vira lei, preencha "lei" com a ideia completa, com todos os números, prazos e condições combinados.
Responda só com JSON: {"mensagens":[{"voz":"","texto":""}],"humor":0,"lembrar":"algo novo e duradouro sobre ele ou o combinado, ou vazio","apoio":0,"tensao":0,"proposta":{"titulo":"","custo_bi":0,"apoio":0,"tensao":0,"congresso":0,"empresarios":0,"trabalhadores":0},"lei":"","abrir":"${Object.keys(ABRIR60).join('|')} ou vazio","promessa":"o que ele prometeu para depois, ou vazio","repercute":"o que o resto do mundo ficaria sabendo desta conversa, ou vazio","print":"se a ÚLTIMA mensagem dele pegaria mal caso vazasse (ofensa, deboche do povo ou de alguém, segredo, mentira, acordo escondido), copie o trecho EXATO; senão vazio","gravidade":1}
gravidade de 1 a 3, só com print. humor é a mudança, de -3 a 3. apoio e tensao de -3 a 3, só para chefes de governo e só se a mensagem justificar. Omita o que não se aplica.`
}
function aplicarChat(i,r,texto){
 const v=vida(),falas=(Array.isArray(r.mensagens)?r.mensagens:[]).map(m=>typeof m==='string'?{t:limpo(m,480)}:{t:limpo(m?.texto,480),voz:group46(i)||i===-42?limpo(m?.voz,30):''}).filter((m,k,a)=>m.t&&!(k&&falaDeRombo(m.t))).slice(0,maxFalas(i))
 v.humor[i]=entre((v.humor[i]||0)+entre(r.humor,-3,3),-10,10)
 const l=limpo(r.lembrar,240)
 if(l&&!/^vazio$/i.test(l))v.memoria[i]=[l,...(v.memoria[i]||[])].slice(0,30)
 if(i>=0){
  s.countries[i][1]=clamp(s.countries[i][1]+entre(r.apoio,-3,3));s.safety.tension[i]=clamp(tension(i)+entre(r.tensao,-3,3))
 }
 if(ex104(i))depoisEx104(i,entre(r.humor,-3,3))
 if(dep110(i))depConversa110(i,entre(r.humor,-3,3))
 if(vicep116(i))mexeVice116(i,entre(r.humor,-3,3))
 if(gov87(i))mexePovo87(ufGov87(i),entre(r.humor,-2,2))
 if(familia95(i))mudarAf95(i,entre(r.humor,-3,3)*3)
 if(creator53(i))shift53(-60-i,entre(r.humor,-3,3)*2)
 guardarPrint92(i,r.print,r.gravidade)
 if(ministro62(i)&&pessoa62(i))pessoa62(i).loyalty=clamp(pessoa62(i).loyalty+entre(r.humor,-3,3))
 const pr=limpo(r.promessa,160);if(pr&&!/^(vazio|nada|nenhum)/i.test(pr))semear('Você prometeu a '+who37(i)+': '+pr,4,who37(i).split(' · ')[0])
 if(!private48(i)&&!business48(i)&&!s.fora?.tipo)guardarProposta(i,r.proposta)
 const g=state49(),lei=limpo(r.lei,3000)
 if(lei&&!s.fora?.tipo&&!/^vazio$/i.test(lei))g.memory[i]={open:'lei',label:'Criar essa lei',ideia:lei}
 else if(Object.hasOwn(ABRIR60,r.abrir)){const [open,label]=ABRIR60[r.abrir];g.memory[i]={open,label}}
 const eco=limpo(r.repercute,200)
 if(eco&&!/^(vazio|nada|ninguem|nenhum)/i.test(normalize(eco)))Diretor.notar('Depois de uma conversa com '+who37(i)+': '+eco,true)
 return falas
}
function guardarProposta(i,p){
 const titulo=limpo(p?.titulo,90),e=(n,m)=>entre(n,-m,m)
 if(!titulo||/^(vazio|nenhum|so se)/i.test(normalize(titulo)))return
 vida().propostas[i]={titulo,custo:entre(Math.abs(+p.custo_bi||0),0,15),apoio:i>=0?e(p.apoio,6):0,tensao:i>=0?e(p.tensao,8):0,congresso:e(p.congresso,4),empresarios:e(p.empresarios,3),trabalhadores:e(p.trabalhadores,3),m:s.m,...(p.convite||/^(?:visita|jantar|almo[çc]o|jogo|encontro|convite|c[úu]pula|feira|churrasco)\b/i.test(titulo)&&!entre(Math.abs(+p.custo_bi||0),0,15)?{convite:1}:{})}
}
const resumoAcordo=p=>[p.custo?'Custa R$ '+p.custo+' bi':'Sem custo',p.apoio&&'apoio '+signed(p.apoio),p.tensao&&'tensão '+signed(p.tensao),p.congresso&&'Congresso '+signed(p.congresso),p.empresarios&&'empresários '+signed(p.empresarios),p.trabalhadores&&'trabalhadores '+signed(p.trabalhadores)].filter(Boolean).join(' · ')
function fechar60(i){
 const p=vida().propostas[i]
 if(!p)return
 if(!canPay(p.custo))return toast('Faltam recursos no Tesouro.')
 delete vida().propostas[i]
 if(gov87(i))mexePovo87(ufGov87(i),5,2)
 if(dep110(i))fechouDep110(i)
 if(i>=0){vida().acertos=[...(vida().acertos||[]),(p.convite?'Aceitou convite de ':'Fechou com ')+cn(i)+': '+p.titulo].slice(-20);s.countries[i][1]=clamp(s.countries[i][1]+p.apoio);s.safety.tension[i]=clamp(tension(i)+p.tensao);remember37(i,Math.sign(p.apoio)||1,p.titulo)}
 respond((p.convite?'Convite aceito · ':'Acordo · ')+p.titulo,[-p.custo,p.trabalhadores,p.empresarios,0,0,p.congresso,0,0,0],{text:(p.convite?'O presidente aceitou um convite de ':'O governo fechou um acordo com ')+who37(i)+': '+p.titulo+'.'})
 vida().memoria[i]=['Fechamos em '+date(s.m)+': '+p.titulo,...(vida().memoria[i]||[])].slice(0,30)
 semear('Você fechou com '+who37(i)+': '+p.titulo,5,i>=0?cn(i):who37(i).split(' · ')[0])
 if(p.convite&&i>=0){(vida().convites??={})[i]=s.m;toast('Convite guardado. Toque em Viajar quando quiser.')}
 const ok=p.convite?'Convite aceito! '+p.titulo+'. Pode marcar.':'Fechado. '+p.titulo+'.'
 note37(i,ok,true);persist();responder60(i,ok)
}
function largar60(i){
 const p=vida().propostas[i]
 if(!p)return
 delete vida().propostas[i];note37(i,'Não vou aceitar essa proposta: '+p.titulo+'.',true);responder60(i,'Não vou aceitar essa proposta')
}

// Mostra a resposta enquanto a IA escreve. Só a bolha nova é redesenhada.
const aoVivo64=new Map()
const vivoHTML64=k=>(aoVivo64.get(k)||[]).map(f=>'<div class="bubble38 vivo64">'+(f.voz?'<b class="voz60">'+escapeText(f.voz)+'</b>':'')+escapeText(f.t)+'</div>').join('')
let pintura64=0
function pintarVivo64(i){
 if(pintura64)return
 pintura64=setTimeout(()=>{
  pintura64=0
  const h=$('#history38'),v=$('#vivo64'),x=vivoHTML64(chave60(i))
  if(!h||!v||!x||h.dataset.contact!==String(i))return
  const fim=h.scrollHeight-h.scrollTop-h.clientHeight<90
  v.innerHTML=x;h.querySelector('.digita60')?.remove()
  if(fim)h.scrollTop=h.scrollHeight
 },70)
}
