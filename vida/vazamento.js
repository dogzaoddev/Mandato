// Vazamentos: o que o jogador escreve pode virar print. Quem não gosta dele guarda, e um dia publica.
const NUNCA92=[-5,-34,-41]
const prints92=()=>vida().prints??=[]
const GRAVE92=/idiota|burr[oa]|imbecil|lixo|merda|porra|caralh|bandid|ladr[aã]o|vagabund|canalha|odeio|que se dane|que se lasque|foda|povo burro|ninguem pode saber|nao conta|entre nos|sigilo|segredo|esconde|por fora|propina|compra(r)? (o )?voto|menti|enganar|derrubar|acabar com|invadir/
function guardarPrint92(i,frase,peso){
 if(NUNCA92.includes(i)||s.fora)return
 const f=limpo(frase,260),q=expansion().threads[i]||[]
 if(f.length<6||/^(vazio|nada|nenhum)/i.test(f)||prints92().some(p=>p.i===i&&p.t===f))return
 // Só vale o que ele escreveu mesmo.
 const m=q.findLast(m=>m.mine&&!m.apagada&&normalize(limpo(m.t,600)).includes(normalize(f).replace(/[.!…]+$/,'')))
 if(!m)return
 const p={i,t:f,h:m.time||'',seq:m.seq,m:s.m,g:entre(peso,1,3)||1,n:who37(i)};prints92().push(p);if(prints92().length>25)prints92().shift()
 // Quem já está contra não espera o mês virar.
 if(!vida().vazaEm&&livreParaVazar92()&&(p.g===3||risco92(i)>45)&&Math.random()*100<risco92(i)*.7)vida().vazaEm={t:Date.now()+50000+Math.random()*90000,p}
}
const printReserva92=(i,texto)=>{if(GRAVE92.test(normalize(texto)))guardarPrint92(i,texto.slice(0,250),/odeio|merda|bandid|ladr|propina|compra|ninguem pode saber|menti|povo burro|invadir/.test(normalize(texto))?3:2)}
// De 0 a 90: a chance de a pessoa entregar uma conversa.
function risco92(i){
 if(NUNCA92.includes(i))return 0
 let r=12
 if(familia95(i)){const f=parente95(i);r=({ex:16,exn:14,cunhado:14,amigo:8,pretendente:18,ficando:12}[f.rel]||4)+Math.max(0,40-f.af)*.4}
 else if(creator53(i)){const k=-60-i,p=postura92(k);r=(p==='Crítica'?48:p==='Favorável'?8:24)+(CRIADORES92[k].fofoca?26:0)}
 else if(vicep116(i))r=apita116()?Math.max(4,60-(i===ID116?vice116():partido116()).af):2
 else if(dep110(i))r=34
 else if(ex104(i))r=exDe104(i).lado==='oposicao'?58:14
 else if(ministro62(i))r=pessoa62(i)?(75-pessoa62(i).loyalty)*.9:20
 else if(gov87(i)){const u=uf84(ufGov87(i));r=(u.ally?5:28)+(55-u.pop)*.4}
 else if(i>=0)r=tension(i)*.5+(60-s.countries[i][1])*.4-(allied(i)?12:0)
 else if(group46(i)||i===-42)r=30
 else if(private48(i))r=34
 else if(business48(i))r=10
 return entre(Math.round(r-(vida().humor[i]||0)*3),i>-5&&i<0?2:3,90)
}
const discricao92=i=>{const r=risco92(i);return r<14?'Guarda segredo':r<34?'Fala demais':r<55?'Cuidado: pode vazar':'Perigo: guarda print de tudo'}
const livreParaVazar92=()=>!s.fora&&!vida().vazou?.aberto&&s.m-(vida().ultimoVaz??-9)>=2
function mesVazamento92(){
 const v=vida(),x=v.vazou
 if(s.fora)return
 if(x?.aberto&&s.m>x.m){x.aberto=false;x.fim='silencio';mexer92({trabalhadores:-2,congresso:-1,instituicoes:-2});Diretor.notar('O presidente ficou calado sobre o vazamento: “'+x.frase.slice(0,160)+'”. O silêncio foi lido como confissão.',true)}
 v.prints=prints92().filter(p=>s.m-p.m<=10)
 if(!livreParaVazar92()||v.vazaEm)return
 const paga=pagas92().find(p=>p.oculta&&!p.vazou&&s.m-p.m<=8&&Math.random()<(postura92(p.k)==='Favorável'?.08:.28))
 if(paga){paga.vazou=1;v.vazaEm={t:Date.now()+15000+Math.random()*30000,publi:{k:paga.k,t:paga.t}};return}
 const p=prints92().slice().sort(()=>Math.random()-.5).find(p=>Math.random()<risco92(p.i)/100*(.25+.2*p.g))
 if(p)v.vazaEm={t:Date.now()+15000+Math.random()*40000,p}
}
function vigiar92(){
 const v=s?.vida,e=v?.vazaEm
 if(!e||!s.name||document.hidden||document.body.classList.contains('opening')||$('#palco72')||modal.open||Date.now()<e.t)return
 delete v.vazaEm
 if(!livreParaVazar92())return
 if(e.publi)vazou92({tipo:'publi',k:e.publi.k,quem:null,frase:'Quero o vídeo sem falar que é pago. '+e.publi.t})
 else if(e.p)vazarPrint92(e.p)
}
setInterval(vigiar92,3000)
// Em grupo, quem vazou é um dos participantes.
function culpado92(i){
 if(i===-6||i===-42)return contatosMinistros().filter(pessoa62).sort((a,b)=>pessoa62(a).loyalty-pessoa62(b).loyalty)[0]??-1
 if(i===-7)return idGov87(provinces.map((_,k)=>k).sort((a,b)=>risco92(idGov87(b))-risco92(idGov87(a)))[0])
 if(i===-8)return neighbors.map((_,k)=>k).filter(k=>!annexed(k)).sort((a,b)=>risco92(b)-risco92(a))[0]
 return i
}
function vazarPrint92(p){vida().prints=prints92().filter(x=>x!==p);vazou92({tipo:'zap',i:p.i,quem:culpado92(p.i),frase:p.t,h:p.h,g:p.g,n:p.n})}
const mexer92=g=>{const p=ajustarModo([0,g.trabalhadores||0,g.empresarios||0,g.estudantes||0,0,g.congresso||0,g.exterior||0,g.instituicoes||0,0]);s.a=s.a.map((x,k)=>clamp(x+(p[k+1]||0)));return summary([0,...p.slice(1,8),0])}
function vazou92(x){
 const v=vida(),publi=x.tipo==='publi',g=x.g||2,com=publi?voiceName53(x.k):(x.n||who37(x.i)).split(' · ')[0]
 // Quem publica: a própria pessoa, se tem canal. Senão, a fofoca ou a oposição.
 const kk=x.recusou?x.k:!publi&&creator53(x.i)?-60-x.i:Math.random()<.65?3:1,author=voices53[kk]
 const onde=publi?'negociando elogio pago com '+com:group46(x.i)||x.i===-42?'no grupo “'+com+'”':'em conversa com '+com
 const texto=x.recusou?'Me ofereceram dinheiro público para elogiar o governo sem avisar vocês. Está aqui o print. Não aceitei.':kk!==3?'Recebi este print e conferi. É o presidente '+onde+'. Vocês merecem ler.':pick(['PAREM TUDO. Caiu no meu colo o print do presidente '+onde+'. Eu li três vezes.','Bom dia só para quem NÃO escreveu isso '+onde+'. Print na tela, amores.','O palácio treme! Olha o que o presidente mandou '+onde+'.'])
 const item=stamp({author,topic:'Vazamento',text:texto+' #PrintDoPlanalto',when:date(s.m),ia:1,viral:true,print92:{i:publi?contact53(x.k):x.i,t:x.frase,h:x.h||phoneTime(),n:com}});item.likes=9000+Math.floor(Math.random()*60000);item.shares=Math.round(item.likes*.3)
 deliver(item);mostrarPost(item)
 v.ultimoVaz=s.m;v.vazou={...x,com,m:s.m,uid:item.uid,aberto:true,frase:x.frase}
 const alvo=publi||x.i==null?null:x.i
 mexer92({trabalhadores:-g,congresso:-1,instituicoes:publi?-3:-1})
 if(publi){shift53(x.k,-6)}
 if(x.quem!=null)v.memoria[x.quem]=['Você entregou à imprensa o print em que ele escreveu: “'+x.frase.slice(0,120)+'”. Se ele cobrar, negue, admita ou se justifique, do seu jeito.',...(v.memoria[x.quem]||[])].slice(0,30)
 recordNews('Vaza print do presidente',com+': “'+x.frase.slice(0,180)+'”',null,'Política')
 Diretor.notar('VAZOU UM PRINT DO WHATSAPP DO PRESIDENTE '+onde+': “'+x.frase+'”. O país inteiro está lendo. Quem foi citado ou ofendido reage.',true)
 semear('Vazou o print em que o presidente escreveu: '+x.frase.slice(0,150),6,com)
 Som.tocar('alerta');persist();avisoVazou92()
}
function avisoVazou92(){
 $('#vaza92')?.remove()
 const x=vida().vazou;if(!x?.aberto)return
 const el=document.createElement('div');el.id='vaza92';el.setAttribute('role','alert')
 el.innerHTML=btn('<small>💣 VAZOU · #PrintDoPlanalto</small><strong>'+escapeText('Print seu com '+x.com+' está no Pulso')+'</strong><span>“'+escapeText(x.frase.slice(0,90))+(x.frase.length>90?'…':'')+'”</span>','telaVazou92()')+'<button aria-label="Ver depois">×</button>'
 el.lastElementChild.onclick=()=>el.remove()
 ;(modal.open?modal:device52?.host||document.body).append(el)
}
const card92=p=>p.print92?'<div class="print92"><div class="topo92">'+avatar38(p.print92.i)+'<b>'+escapeText(p.print92.n)+'</b><small>WhatsApp</small></div><div class="corpo92 '+(p.print92.dele?'dele92':'')+'"><p>'+escapeText(p.print92.t)+'<small>'+escapeText(p.print92.h)+(p.print92.dele?'':' ✓✓')+'</small></p></div></div>':''
const SAIDAS92=[['assumir','Assumir','Falei mesmo. Errei no tom e peço desculpas.'],['negar','Negar','Esse print é falso. Eu nunca escrevi isso.'],['piada','Levar na piada','Pelo menos descobriram que eu sei digitar.'],['atacar','Atacar quem vazou','Quem vaza conversa privada não tem caráter para cobrar ninguém.'],['contexto','Explicar o contexto','Cortaram o resto da conversa. Leiam inteira antes de julgar.']]
function telaVazou92(){
 $('#vaza92')?.remove()
 const x=vida().vazou;if(!x)return
 if(!x.aberto)return toast('Esse assunto já passou.')
 show('Vazou!',card92({print92:{i:x.tipo==='publi'?contact53(x.k):x.i,t:x.frase,h:x.h||'',n:x.com}})+'<p>O print está em todo lugar. O que você faz? Se ficar calado até o mês que vem, vão entender como confissão.</p><div class="saidas92">'+SAIDAS92.map(([k,n,t])=>btn('<strong>'+n+'</strong><small>“'+t+'”</small>',"responderVaz92('"+k+"')")).join('')+'</div><form class="livre92" onsubmit="event.preventDefault();responderVaz92(\'livre\')"><textarea id="nota92" rows="3" maxlength="1500" placeholder="Ou escreva a sua resposta ao país" aria-label="Sua resposta"></textarea><button aria-label="Publicar resposta">➤</button></form>'+(x.achado?'<p><b>ABIN:</b> '+escapeText(x.achado)+'</p>'+(x.nomeado!=null?btn('Cobrar no WhatsApp','chat37('+x.nomeado+')','wide'):''):btn('🔎 Descobrir quem vazou','acharVaz92()','wide')))
}
function acharVaz92(){
 const x=vida().vazou;if(!x?.aberto)return
 const grupo=x.tipo==='zap'&&(group46(x.i)||x.i===-42)
 if(x.quem==null){x.nomeado=contact53(x.k);x.achado='o contrato saiu do celular de alguém da equipe de '+x.com+'. Não dá para saber quem.'}
 else if(grupo&&Math.random()<.25){const l=(x.i===-7?provinces.map((_,k)=>idGov87(k)):x.i===-8?neighbors.map((_,k)=>k).filter(k=>!annexed(k)):contatosMinistros().filter(pessoa62)).filter(k=>k!==x.quem);x.nomeado=l.length?pick(l):x.quem;x.achado='tudo aponta para '+who37(x.nomeado)+', mas não temos certeza.'}
 else{x.nomeado=x.quem;x.achado=grupo?'o print saiu do aparelho de '+who37(x.quem)+'.':'só vocês dois tinham essa conversa. Foi '+who37(x.quem)+'.'}
 persist();telaVazou92()
}
async function responderVaz92(tom){
 const x=vida().vazou,jogo=s;if(!x?.aberto)return
 const texto=tom==='livre'?limpo($('#nota92')?.value,1500):SAIDAS92.find(a=>a[0]===tom)[2]
 if(!texto)return toast('Escreva a resposta antes de publicar.')
 x.aberto=false;x.fim=tom
 // Negar é uma aposta: às vezes aparece um segundo print.
 const nega=tom==='negar'||tom==='livre'&&/\b(fals[oa]|montagem|mentira|nunca (escrevi|disse|falei)|nao (escrevi|fui eu))\b/.test(normalize(texto)),pego=nega&&Math.random()<.45
 const item=stamp({author:12,topic:'Nota da Presidência',text:texto,when:date(s.m)});deliver(item);publicMemory(texto)
 show('Vazou!','<div class="espera61"><i></i><p>Sua resposta foi ao ar. O país está comentando…</p></div>');const marca=modal.querySelector('.espera61')
 let r=null
 if(IA.viva())try{r=await IA.json(`Em um jogo, vazou um print do presidente e ele respondeu em público. Diga como o país recebeu. ${REGRAS}
PRINT VERDADEIRO, CONVERSA COM ${x.com}: ${JSON.stringify(x.frase)}
RESPOSTA PÚBLICA DELE: ${JSON.stringify(texto)}
${pego?'DEPOIS DA RESPOSTA APARECEU UM SEGUNDO PRINT QUE PROVA QUE ELE MENTIU.':nega?'Ninguém conseguiu provar que ele mentiu.':''}
APROVAÇÃO: ${approval()}%
Responda só com JSON: {"resultado":"2 frases: como a rua, a imprensa e quem foi citado receberam","manchete":"até 80 caracteres","comentarios":[{"nome":"","bio":"ocupação · cidade","texto":"até 160 caracteres"}],"grupos":{"trabalhadores":0,"empresarios":0,"estudantes":0,"congresso":0,"instituicoes":0}}
4 comentários que discordam entre si. grupos de -4 a 4: resposta sincera ou engraçada recupera, mentira descoberta e arrogância pioram.`,35000,null,undefined,false,'conversa')}catch{}
 if(s!==jogo)return
 const boa=pego?-4:({assumir:3,piada:Math.random()<.55?3:-3,atacar:Math.random()<.35?2:-3,contexto:1,negar:2,livre:1})[tom],q=r?.grupos,lim=n=>pego?Math.min(-1,entre(n,-4,4)):entre(n,-4,4)
 const ef=mexer92(q&&typeof q==='object'?{trabalhadores:lim(q.trabalhadores),empresarios:entre(q.empresarios,-4,4),estudantes:lim(q.estudantes),congresso:entre(q.congresso,-4,4),instituicoes:entre(q.instituicoes,-4,4)}:{trabalhadores:boa,estudantes:Math.trunc(boa/2),instituicoes:pego?-4:tom==='assumir'?2:0})
 const res=limpo(r?.resultado,400)||(pego?'Uma hora depois apareceu o segundo print, com data e hora. Agora o assunto é a mentira.':{assumir:'A sinceridade desarmou parte da crítica. Quem foi citado ainda está bravo.',piada:boa>0?'O país riu, e a frase virou figurinha.':'A piada pegou mal. Acharam que você não levou a sério.',atacar:boa>0?'Muita gente concordou que conversa privada é privada.':'Soou como confissão. A imprensa voltou ao que estava escrito.',negar:'Metade acreditou, metade não. O assunto esfriou por enquanto.',contexto:'Alguns foram atrás do resto da conversa. A pressão diminuiu.'}[tom]||'A resposta dividiu opiniões e o assunto começou a esfriar.')
 if(pego){const p2=stamp({author:voices53[3],topic:'Vazamento',text:'Ele disse que era falso. Aqui está a tela inteira, com data e hora. De nada. #PrintDoPlanalto',when:date(s.m),ia:1,viral:true,print92:{i:x.tipo==='publi'?contact53(x.k):x.i,t:x.frase,h:x.h||'',n:x.com}});p2.likes=60000;p2.shares=21000;naFila92(p2,2500);semear('O presidente negou um print verdadeiro e foi desmentido',8,'imprensa')}
 else if(nega)semear('O presidente disse que um print verdadeiro era falso. Alguém ainda pode provar.',5,x.com)
 for(const [n,c] of (Array.isArray(r?.comentarios)?r.comentarios:[]).slice(0,5).entries())if(limpo(c?.texto))naFila92({author:pessoa(c.nome,c.bio,'Povo'),topic:item.topic,text:limpo(c.texto,220),when:date(s.m),thread:item.uid,ia:1},2000+n*2500)
 if(!r)pessoasReagem(item.uid,texto)
 const man=limpo(r?.manchete,100);if(man)recordNews(man,res,null,'Política')
 Diretor.notar('Sobre o print vazado, o presidente respondeu: “'+texto+'”. '+res,true);Som.tocar(ef.includes('−')||pego?'queda':'msg');persist()
 if(!marca.isConnected||!modal.open)return
 show(pego?'Segundo print':'A repercussão','<p>'+escapeText(res)+'</p>'+(man?'<p><b>'+escapeText(man)+'</b></p>':'')+'<p>'+(ef||'A opinião pública não se mexeu.')+'</p>'+(x.quem!=null?btn('Falar com '+escapeText(who37(x.nomeado??x.quem).split(' · ')[0]),'chat37('+(x.nomeado??x.quem)+')','wide'):'')+btn('Ver no Pulso','modal.close();launch51(1)','gold wide')+btn('Fechar','modal.close()','link wide'))
}
// ---- Tocar em uma mensagem ----
function bolha92(i,seq){
 const m=expansion().threads[i]?.find(m=>m.seq===seq);if(!m||m.apagada)return
 if(getSelection()?.toString())return
 const corpo='<div class="print92"><div class="topo92">'+avatar38(i)+'<b>'+escapeText(nome89(i))+'</b><small>'+escapeText(m.date||'')+'</small></div><div class="corpo92 '+(m.mine?'':'dele92')+'"><p>'+escapeText(m.t)+'<small>'+(m.time||'')+'</small></p></div></div>'
 show('Mensagem',corpo+(m.mine?'<p>'+(NUNCA92.includes(i)?'Essa pessoa guarda segredo.':'Discrição: '+discricao92(i)+'.')+'</p>'+btn('Apagar para todos','apagarMsg92('+i+','+seq+')','wide'):s.fora||NUNCA92.includes(i)||group46(i)?'':'<p>Você pode entregar esta mensagem a um influenciador. Se descobrirem que foi você, a pessoa não esquece.</p>'+btn('💣 Vazar este print','escolherCanal92('+i+','+seq+')','wide'))+btn('Voltar à conversa','chat37('+i+')','link wide'))
}
function apagarMsg92(i,seq){
 const m=expansion().threads[i]?.find(m=>m.seq===seq);if(!m)return
 // A pessoa pode ter tirado o print antes.
 m.t='🚫 Mensagem apagada';m.apagada=1
 if(Math.random()<.6){vida().prints=prints92().filter(p=>!(p.i===i&&p.seq===seq));if(vida().vazaEm?.p?.i===i&&vida().vazaEm.p.seq===seq)delete vida().vazaEm}
 persist();chat37(i);toast('Apagada. Tomara que ninguém tenha visto.')
}
function escolherCanal92(i,seq){
 if(vida().vazei===s.m)return toast('Um vazamento por mês já chama atenção demais.')
 show('Entregar para quem?','<p>Quanto maior o canal, maior o estrago.</p><div class="canais92">'+voices53.map((_,k)=>k).filter(k=>!muted49(contact53(k))&&contact53(k)!==i).sort((a,b)=>(CRIADORES92[b].fofoca||0)-(CRIADORES92[a].fofoca||0)||CRIADORES92[b].fas-CRIADORES92[a].fas).map(k=>btn(avatar38(contact53(k))+'<span><strong>'+escapeText(voiceName53(k))+'</strong><small>'+CRIADORES92[k].show+' · '+mil92(fans53(voices53[k]))+'</small></span>','vazarDele92('+i+','+seq+','+k+')')).join('')+'</div>'+btn('Desistir','chat37('+i+')','link wide'))
}
function vazarDele92(i,seq,k){
 const m=expansion().threads[i]?.find(m=>m.seq===seq),v=vida();if(!m||v.vazei===s.m)return
 v.vazei=s.m
 const quem=who37(i),n=quem.split(' · ')[0],desc=Math.random()<.45
 const item=stamp({author:voices53[k],topic:'Vazamento',text:'Chegou para mim, de fonte quentíssima: olha o que '+n+' anda escrevendo para o presidente. #PrintVazado',when:date(s.m),ia:1,viral:true,print92:{i,t:m.t.slice(0,260),h:m.time||'',n,dele:1}});item.likes=5000+Math.floor(Math.random()*30000);item.shares=Math.round(item.likes*.25);naFila92(item,1200)
 shift53(k,7)
 if(i>=0){s.countries[i][1]=clamp(s.countries[i][1]-(desc?12:4));s.safety.tension[i]=clamp(tension(i)+(desc?12:3))}
 else if(ministro62(i)&&pessoa62(i)){pessoa62(i).loyalty=clamp(pessoa62(i).loyalty-(desc?22:6))}
 else if(gov87(i))mexePovo87(ufGov87(i),desc?-3:-7)
 else if(creator53(i))shift53(-60-i,desc?-26:-8)
 v.humor[i]=entre((v.humor[i]||0)-(desc?6:1),-10,10)
 v.memoria[i]=[desc?'Descobriu que foi o presidente quem vazou a conversa de vocês para '+voiceName53(k)+'. Está furioso.':'Uma mensagem sua para o presidente vazou no '+CRIADORES92[k].show+'. Você desconfia dele, mas não tem prova.',...(v.memoria[i]||[])].slice(0,30)
 recordNews('Vaza mensagem de '+n,'“'+m.t.slice(0,180)+'”',null,'Política')
 Diretor.notar('Vazou uma mensagem que '+quem+' mandou ao presidente: “'+m.t.slice(0,300)+'”. '+(desc?quem+' descobriu que foi o próprio presidente quem entregou.':'Ninguém sabe quem entregou.'),true)
 persist();modal.close();toast(desc?n+' descobriu que foi você.':'Entregue. Ninguém sabe que foi você.')
 if(desc)setTimeout(()=>{if(vida()===v&&!$('#palco72'))puxarAssunto(i,i>=0?['Presidente, eu li a nossa conversa na internet.','Só nós dois tínhamos aquilo.','Meu governo vai lembrar disso.']:['Fui eu que escrevi aquilo só pra você.','E agora tá na internet.','Precisava disso?'],null,'urgente')},9000)
}
