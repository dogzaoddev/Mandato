// Conferência na Cúpula: escolher o tema, chamar gente, conversar no corredor, discursar e votar.
const TEMAS119={paz:['🕊','Paz e fronteiras','Menos tensão com quem assinar.'],comercio:['🚢','Comércio sem barreira','Mais PIB e empresários contentes.'],clima:['🌳','Clima e florestas','Dinheiro para a floresta e jovens contigo.'],fome:['🌾','Fome zero no mundo','Trabalhadores contigo e nome lá fora.'],tecnologia:['🛰','Tecnologia para todos','Ciência mais rápida.'],defesa:['🛡','Defesa comum','Forças mais prontas. Alguns vão torcer o nariz.']}
const GOSTO119=[{paz:12,clima:8,fome:10,comercio:2,tecnologia:4,defesa:-12},{paz:-4,clima:-4,fome:2,comercio:-2,tecnologia:4,defesa:6},{paz:2,clima:-2,fome:0,comercio:14,tecnologia:10,defesa:0},{paz:-10,clima:-8,fome:-2,comercio:2,tecnologia:6,defesa:14}]
let conf119=null
const podeConf119=()=>!s.fora&&s.m-(vida().confM??-9)>=6
function telaConf119(tema=null){
 if(s.fora)return toast('Só quem governa convoca uma conferência.')
 const o=(n,x,f)=>btn('<strong>'+n+'</strong><small>'+x+'</small>',f)
 if(!podeConf119())return show('Conferência','<p>A última foi há pouco. A próxima pode ser convocada a partir de '+date(vida().confM+6)+'.</p>'+(vida().confs||[]).map(c=>'<article><b>'+TEMAS119[c.t][1]+'</b><p>'+date(c.m)+' · '+c.sim+' a favor, '+c.nao+' contra</p></article>').join('')+btn('Fechar','modal.close()','wide'))
 if(!tema)return show('Convocar conferência','<p>Você recebe os líderes em Brasília. Custa R$ 3 bi e pode mudar a tua imagem lá fora. Qual é o tema?</p><div class="saidas92">'+Object.entries(TEMAS119).map(([k,[e,n,d]])=>o(e+' '+n,d,"telaConf119('"+k+"')")).join('')+'</div>'+btn('Fechar','modal.close()','link wide'))
 show(TEMAS119[tema][1],'<p>Quem você chama?</p><div class="saidas92">'+o('🌎 Os vizinhos','Mais fácil de lotar.',"abreConf119('"+tema+"','viz')")+o('⭐ As potências','Vale muito se vierem.',"abreConf119('"+tema+"','pot')")+o('🤝 Os amigos','Votam contigo, e o mundo repara.',"abreConf119('"+tema+"','ami')")+o('🔥 Quem não gosta de você','Coragem. Se der certo, entra para a história.',"abreConf119('"+tema+"','rui')")+'</div>'+btn('Voltar','telaConf119()','link wide'))
}
function abreConf119(tema,g){
 if(!canPay(3))return toast('Faltam R$ 3 bi no Tesouro.')
 const livre=neighbors.map((_,i)=>i).filter(i=>!annexed(i)&&!enemy(i)&&!blocked(i)),ap=i=>s.countries[i][1]
 const viz=['ARG','URY','PRY','BOL','PER','COL','CHL','ECU','VEN','GUY','SUR'].map(paisDe),pot=['USA','CHN','RUS','FRA','GBR','IND','DEU','JPN'].map(paisDe)
 const l=(g==='viz'?viz.filter(i=>livre.includes(i)):g==='pot'?pot.filter(i=>livre.includes(i)):livre.slice().sort((a,b)=>g==='ami'?ap(b)-ap(a):ap(a)-ap(b)).slice(0,9)).slice(0,9)
 const vem=[],nao=[]
 for(const i of l)(Math.random()*100<ap(i)*.7+38-tension(i)*.35-(g==='pot'?12:0)+(potencia()?15:0)?vem:nao).push(i)
 if(vem.length<3){for(const i of nao.splice(0,3-vem.length))vem.push(i)}
 transfer(-3);vida().confM=s.m
 conf119={jogo:s,t:tema,g,vem,nao,cor:3,v:{},log:[]}
 for(const i of vem)conf119.v[i]=Math.round(ap(i)*.62+14+(GOSTO119[profile46(i)]?.[tema]||0)+Math.random()*16-8-(eixoDe64(i)?.contra?14:0)+(allied(i)?10:0))
 publicar68(-1,'O Brasil convoca os líderes para uma conferência em Brasília: '+TEMAS119[tema][1]+'.');Diretor.notar('O Brasil sedia uma conferência: '+TEMAS119[tema][1]+'. Vieram '+vem.map(cn).join(', ')+'.'+(nao.length?' Recusaram: '+nao.map(cn).join(', ')+'.':''),true);persist();corredor119()
}
const humor119=n=>n>=58?['bom','a favor']:n>=43?['meio','em dúvida']:['mau','contra']
function corredor119(aviso=''){
 const c=conf119;if(!c||c.jogo!==s)return
 show('Corredor da conferência',(aviso?'<div class="papel73"><strong>'+escapeText(aviso)+'</strong></div>':'')+'<p>'+(c.nao.length?'Não vieram: '+escapeText(c.nao.map(cn).join(', '))+'. ':'Todos vieram. ')+'Você tem <b>'+c.cor+'</b> conversa'+(c.cor===1?'':'s')+' antes do discurso.</p><div class="lista110">'+c.vem.map(i=>'<button class="dep110" onclick="conversa119('+i+')">'+avatar38(i)+'<span><strong>'+escapeText(lid118(i))+'</strong><small>'+escapeText(cn(i))+'</small></span><em class="v119 '+humor119(c.v[i])[0]+'">'+humor119(c.v[i])[1]+'</em></button>').join('')+'</div>'+btn('🎤 Subir para o discurso','discurso119()','gold wide'))
}
function conversa119(i){
 const c=conf119;if(!c.cor)return toast('O sino tocou. É hora do discurso.')
 const o=(n,x,k)=>btn('<strong>'+n+'</strong><small>'+x+'</small>','acao119('+i+",'"+k+"')")
 show(lid118(i),'<div class="chama96">'+avatar38(i)+'<p><b>'+escapeText(cn(i))+'</b>“'+escapeText([['O tema é bom. O texto é que me preocupa.','Meu povo vai perguntar o que ganhou.'],['Vim por educação.','Não me peça para sorrir na foto.'],['Quanto isso rende?','Tempo é dinheiro, presidente.'],['Papel não segura fronteira.','Fale de força e eu escuto.']][profile46(i)]?.[i%2]||'Estou ouvindo.')+'”</p></div><div class="saidas92">'+o('☕ Ouvir de verdade','Funciona com quem está em dúvida.','ouvir')+o('💼 Oferecer investimento · 1 bi','Quase sempre ajuda.','pagar')+o('✍️ Mudar uma linha do texto','Ele ganha, outro perde.','mudar')+o('💪 Pressionar','Pode ceder ou bater a porta.','forca')+'</div>'+btn('Voltar','corredor119()','link wide'))
}
function acao119(i,k){
 const c=conf119,p=profile46(i),r=Math.random();if(!c.cor)return;let n,t
 if(k==='pagar'&&!canPay(1))return toast('Faltam recursos no Tesouro.')
 c.cor--
 if(k==='ouvir'){n=c.v[i]>40?11:5;t=lid118(i)+' contou da filha, da eleição e só no fim do tema. Gostou de ser ouvido.';t=gen111(t.replace('ouvido','ouvid@'),lid118(i))}
 if(k==='pagar'){transfer(-1);n=p===2?19:p===0?8:13;t='Aperto de mão rápido. O investimento foi aceito.'}
 if(k==='mudar'){n=15;const o=pick(c.vem.filter(x=>x!==i));c.v[o]-=8;t=cn(i)+' ganhou a linha que queria. '+cn(o)+' leu e franziu a testa.'}
 if(k==='forca'){const ok=r<(potencia()?.68:.38)-(p===3?.12:0);n=ok?18:-20;t=ok?lid118(i)+' olhou para o relógio e disse: “Está bem.”':lid118(i)+' levantou e deixou o café na mesa.';if(!ok)s.safety.tension[i]=clamp(tension(i)+6)}
 c.v[i]+=n;s.countries[i][1]=clamp(s.countries[i][1]+Math.sign(n)*2);c.log.push(t);persist();corredor119(t)
}
CENAS72.plenaria119='<path d="M0 0H320V150H0Z" fill="#14283c"/><path d="M0 0H320V60H0Z" fill="#1d3a55"/><g><path d="M30 12h22v30H30Z" fill="#3f8f6b"/><path d="M66 12h22v30H66Z" fill="#c9a45c"/><path d="M102 12h22v30h-22Z" fill="#b2503f"/><path d="M196 12h22v30h-22Z" fill="#4d7fb3"/><path d="M232 12h22v30h-22Z" fill="#d8d2c0"/><path d="M268 12h22v30h-22Z" fill="#8a5fa0"/></g><circle cx="160" cy="28" r="16" fill="none" stroke="#e7d9a8" stroke-width="2"/><path d="M144 28h32M160 12v32M149 17q11 8 22 0M149 39q11 -8 22 0" stroke="#e7d9a8" fill="none"/><path d="M138 72h44l-5 34h-34Z" fill="#a9824a"/><path d="M160 72v-12" stroke="#0d1620" stroke-width="3"/><g fill="#0b1622"><path d="M0 150v-26q20 -16 40 0q20 -16 40 0q20 -16 40 0q20 -16 40 0q20 -16 40 0q20 -16 40 0q20 -16 40 0q20 -16 40 0v26Z"/></g>'
const OPC119=[{texto:'Eu não trouxe promessa. Trouxe prazo e o primeiro cheque.',tom:'concreto'},{texto:'Meu avô dizia que vizinho a gente não escolhe, a gente cuida.',tom:'emocao'},{texto:'Quem ficar de fora vai explicar isso em casa.',tom:'pressao'},{texto:'O texto é de todos. Risquem o que quiserem e assinem o resto.',tom:'abertura'}]
function discurso119(){
 const c=conf119;if(!c||c.disc)return;c.disc=1;const q=[...c.vem].sort((a,b)=>Math.abs(c.v[a]-50)-Math.abs(c.v[b]-50)).slice(0,3);while(q.length<3)q.push(c.vem[0])
 const med=Math.round(c.vem.reduce((a,i)=>a+c.v[i],0)/c.vem.length)
 abrirPalco72({tipo:'conferencia',c,i:q[0],titulo:'Plenária · '+TEMAS119[c.t][1],quem:lid118(q[0]),etapas:['Abertura','Resposta','Apelo final'],cor:'#2c5f8a',rotulo:'Plenária',clima:clamp(med),cena:()=>'plenaria119',livre:'Fale para os líderes',aviso:'Deixar a plenária agora? A votação acontece sem você.',
  pedido:(p,x)=>{const k=p.turno+(x?1:0),fim=k>=3,j=q[Math.min(2,k)];return `Você conduz a PLENÁRIA de uma conferência de presidentes em Brasília, em um jogo. ${REGRAS}
TEMA: ${TEMAS119[c.t][1]}. PRESENTES: ${JSON.stringify(c.vem.map(i=>({pais:cn(i),lider:lid118(i),posicao:humor119(c.v[i])[1]})))}
NO CORREDOR: ${JSON.stringify(c.log)}
HUMOR DA SALA: ${p.clima} de 100. ATÉ AQUI: ${JSON.stringify(p.falas.slice(-8))}
${x?'O ANFITRIÃO DISSE: '+JSON.stringify(x)+'. Julgue clareza, proposta concreta, respeito e força.':'O anfitrião vai abrir. A primeira fala é de um líder que o provoca a mostrar a que veio.'}
${fim?'ACABOU. Em "fala", a última frase de '+lid118(j)+' antes da votação.':'AGORA FALA '+lid118(j)+' ('+cn(j)+'), pelo interesse do próprio país.'}
Responda só com JSON: {"narracao":"1 frase","fala":"até 240 caracteres","clima":0${fim?'':',"opcoes":[{"texto":"fala do anfitrião, até 22 palavras","tom":"concreto|emocao|pressao|abertura"}]'}}
clima de -14 a 14.${fim?'':' 3 opções diferentes.'}`},
  ler:(r,p)=>{const f=limpo(r.fala,420),o=opcoesLer72(r.opcoes);if(!f)throw {code:'formato'};const j=q[Math.min(2,p.turno+(p.falas.at(-1)?.[0]==='jogador'?1:0))];return {narracao:limpo(r.narracao,300),fala:f,quem:lid118(j),de:cn(j),clima:entre(r.clima,-14,14),opcoes:o.length>1?o:OPC119.slice(0,3)}},
  reserva:(p,x,tom)=>{const k=p.turno+(x?1:0),j=q[Math.min(2,k)],n=!x?0:({concreto:10,emocao:7,pressao:potencia()?7:-8,abertura:6}[tom]??4)+Math.round(Math.random()*6-3);return {clima:n,narracao:!x?'As luzes baixam. Nove fones de tradução chiam ao mesmo tempo.':n>6?'Aplausos, e nem todos por educação.':n>0?'Um aceno de cabeça aqui, outro ali.':'Alguém tira o fone de ouvido.',fala:k>=3?'Vamos votar.':['Presidente, já assinei muita declaração bonita. O que muda desta vez?','E quem paga? Porque o meu país não é rico.','Meu parlamento vai perguntar por que eu assinei. Me dê a resposta.'][k],quem:lid118(j),de:cn(j),opcoes:k>=3?[]:[...OPC119].sort(()=>Math.random()-.5).slice(0,3)}},
  acabar:p=>votar119(p)})
 falaPalco72('narra72','O sino toca. Você sobe ao púlpito com o nome do Brasil atrás.');turnoPalco72('')
}
function votar119(p){
 if(p.pronto)return;p.pronto=true;pintarPalco72();const c=p.c,d=p.cedo?-14:(p.clima-50)*.45,V=c.vem.map(i=>[i,c.v[i]+d>=50]),sim=V.filter(x=>x[1]).length,nao=V.length-sim,ok=sim/V.length>=.6,grande=ok&&(c.g==='pot'||c.g==='rui'),n=ok?(grande?2:1):0
 for(const [i,a] of V){s.countries[i][1]=clamp(s.countries[i][1]+(a?4:-1));if(ok&&a&&c.t==='paz')s.safety.tension[i]=clamp(tension(i)-14)}
 if(ok){s.a[5]=clamp(s.a[5]+3*n);if(c.t==='comercio'){s.gdp=Math.round((s.gdp+.2*n)*10)/10;s.a[1]=clamp(s.a[1]+3)}if(c.t==='clima')s.a[2]=clamp(s.a[2]+3*n);if(c.t==='fome')s.a[0]=clamp(s.a[0]+2*n);if(c.t==='tecnologia')s.science=clamp(s.science+3*n);if(c.t==='defesa'){s.dev.readiness=s.dev.readiness.map(x=>clamp(x+3*n));s.a[3]=clamp(s.a[3]+2)}if(c.t==='paz'){for(const t of [...tramas118()])t.calor=clamp(t.calor-12)}}
 else s.a[5]=clamp(s.a[5]-2)
 const nome='Declaração de Brasília',t=ok?'A '+nome+' passou por '+sim+' a '+nao+'.':'A '+nome+' caiu: '+sim+' a favor e '+nao+' contra.';(vida().confs??=[]).unshift({t:c.t,m:s.m,sim,nao});vida().confs.length=Math.min(8,vida().confs.length)
 marco115('mundo',(ok?'Aprova a ':'Vê cair a ')+nome+': '+TEMAS119[c.t][1].toLowerCase(),grande?3:2);recordNews(ok?'Brasil fecha acordo entre líderes':'Conferência termina sem acordo',t,null,'Mundo Vivo');fato('Conferência em Brasília ('+TEMAS119[c.t][1]+'): '+t);Diretor.notar('CONFERÊNCIA: '+t+' A favor: '+V.filter(x=>x[1]).map(x=>cn(x[0])).join(', ')+'. Contra: '+V.filter(x=>!x[1]).map(x=>cn(x[0])).join(', ')+'.',true);persist();conf119=null
 const contra=V.find(x=>!x[1]);if(contra)setTimeout(()=>{if(s===p.jogo)publicar68(contra[0],'Fomos a Brasília, ouvimos e votamos contra. Amizade também é dizer não.',-1,1)},8000)
 finalPalco72('<h3>'+(ok?'Aprovada':'Não passou')+'</h3><div class="placar119">'+V.map(([i,a],k)=>'<span class="'+(a?'sim':'nao')+'" style="animation-delay:'+k*.22+'s">'+bandeira89(i)+'<b>'+(a?'✓':'✕')+'</b></span>').join('')+'</div><p>'+escapeText(t)+(ok?' '+TEMAS119[c.t][2]:'')+'</p>'+btn('Fechar','fecharPalco72()','gold wide'))
}
