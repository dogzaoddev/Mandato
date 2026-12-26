// O mundo tem as próprias histórias. Muitas não têm nada a ver com o Brasil, e algumas ninguém vai contar.
const tramas118=()=>vida().tramas??=[]
const lid118=i=>who37(i).split(' · ')[0]
// Cada trama: nome, se nasce escondida, se envolve dois países, passos e finais.
const TIPOS118={
 fronteira:{n:'Disputa de fronteira',d:1,p:['{A} e {b} trocaram notas duras por causa de um rio na fronteira.','{A} {fechou|fecharam:a} a passagem de caminhões para {b}.','Soldados {da} e {db} acampam a poucos metros uns dos outros.'],bom:'{A} e {b} assinaram um acordo de fronteira.',mau:'{A} e {b} entraram em conflito armado.',fim:'guerra'},
 comercio:{n:'Guerra de tarifas',d:1,p:['{A} {dobrou|dobraram:a} a tarifa sobre os produtos {db}.','{B} {respondeu e parou|responderam e pararam:b} de comprar {da}.','Fábricas {da} e {db} dão férias coletivas.'],bom:'{A} e {b} derrubaram as tarifas.',mau:'{A} e {b} romperam o comércio de vez.',fim:'crise'},
 presos:{n:'Presos por espionagem',d:1,p:['{B} {prendeu|prenderam:b} dois cidadãos {da} e {fala|falam:b} em espionagem.','{A} {mandou|mandaram:a} embora o embaixador {db}.','Famílias acampam diante da embaixada {db}.'],bom:'{B} {soltou|soltaram:b} os presos, e {a} {reabriu|reabriram:a} a embaixada.',mau:'{B} {condenou|condenaram:b} os presos a vinte anos, e {a} {cortou|cortaram:a} relações.',fim:'crise'},
 golpe:{n:'Quartéis inquietos',esc:1,p:['Generais {da} se reúnem sem avisar o governo.','Ministros {da} mandam as famílias para fora do país.','Tanques foram vistos perto da capital {da}.'],bom:'O governo {da} resistiu, e três generais caíram.',mau:'Golpe: os militares {da} tomaram o palácio.',fim:'golpe'},
 pacto:{n:'Pacto secreto',esc:1,d:1,p:['Enviados {da} e {db} se encontram em um hotel, sem agenda pública.','{A} e {b} já trocam rascunhos de um acordo.','Falta só a assinatura {da} e {db}.'],bom:'{A} e {b} anunciam um pacto que ninguém esperava.',mau:'O pacto {da} com {b} desandou, e um acusa o outro de traição.',fim:'pacto'},
 forum:{n:'Reunião sem o Brasil',d:1,p:['{A} e {b} organizam um encontro de líderes.','{A} {divulgou|divulgaram:a} a lista de convidados. O Brasil não está nela.','Delegações chegam à capital {da}.'],bom:'O encontro {da} com {b} terminou em um acordo de comércio só entre eles.',mau:'O encontro {da} com {b} acabou em briga no jantar.',fim:'pacto'}}
// Artigo certo para cada país: a Suécia, o Chile, os Estados Unidos, Portugal.
const SEM118=/^(Portugal|Cuba|Israel|Angola|Moçambique|Honduras|El Salvador|Andorra|Mônaco|San Marino|Singapura|Taiwan|Cabo|São |Santa |Madagascar|Malta|Chipre|Trinidad|Barbados|Granada|Dominica|Comores|Belize|Antígua|Marrocos|Kosovo|Montenegro|Luxemburgo|Liechtenstein|Djibuti|Ruanda|Burundi|Uganda|Malaui|Botsuana|Essuatíni|Burkina|Gana|Omã|Bangladesh|Mianmar|Brunei|Fiji|Vanuatu|Samoa|Tonga|Kiribati|Tuvalu|Nauru|Palau|Timor)/,MAS118=/^(Quênia|Camboja|Sri Lanka|Kuwait)$/,FEM118=/^(República|Nova|Coreia|África|Arábia|Guiné|Costa|Papua|Bósnia|Macedônia)|a$/,PLU118=/^(Estados Unidos|Emirados)|^(Filipinas|Bahamas|Maldivas|Seicheles|Ilhas)/
const art118=i=>{const n=cn(i);return SEM118.test(n)?'':PLU118.test(n)?(/^E/.test(n)?'os':'as'):MAS118.test(n)?"o":FEM118.test(n)?'a':'o'}
const pais118=(i,de)=>{const a=art118(i);return (de?a?'d'+a:'de':a)+(a||de?' ':'')+cn(i)}
const txt118=(t,x)=>{const L={a:t.a,b:t.b},M=y=>y[0].toUpperCase()+y.slice(1);return x.replace(/\{([^|}]+)\|([^:}]+):([ab])\}/g,(_,u,p,k)=>PLU118.test(cn(L[k]))?p:u).replace(/\{(d?)([abAB])\}/g,(_,d,k)=>{const i=L[k.toLowerCase()];return i==null?'':k<'a'?M(pais118(i)):pais118(i,!!d)})}
// Pares que dividem fronteira de verdade, e países fora das histórias por serem ilhas ou muito pequenos.
const VIZ118=[[3,4],[6,8],[0,7],[0,2],[5,6],[10,4],[14,15],[16,17],[18,19],[23,24],[12,13],[39,67],[70,71],[73,75],[80,79],[81,82],[43,126],[46,104],[130,131],[105,106],[109,110],[111,112],[175,177],[178,176],[160,161],[149,148],[96,97]]
const FORA118=new Set([15,25,26,27,28,29,30,31,32,33,91,92,93,94,95,103,115,116,118,119,120,125,142,145,183,185,186,187,188,189,190,191,192,193,194,195])
const viz118=t=>[t.a,t.b].filter(i=>i!=null)
const ocupado118=i=>annexed(i)||enemy(i)||tramas118().some(t=>viz118(t).includes(i))||world().wars.some(c=>c.stage&&[c.a,c.b].includes(i))
function nasceTrama118(k=pick(Object.keys(TIPOS118)),a=null,b=null){
 const T=TIPOS118[k],l=neighbors.map((_,i)=>i).filter(i=>!ocupado118(i)&&!FORA118.has(i)&&(i<BASE94||Math.random()<.45));if(l.length<4)return
 if(k==='fronteira'&&a==null){const q=pick(VIZ118.filter(x=>!x.some(ocupado118)));if(!q)return;[a,b]=Math.random()<.5?q:[q[1],q[0]]}
 a??=pick(l);if(T.d)b??=pick(l.filter(i=>i!==a).map(i=>[Math.hypot(capitals[i][0]-capitals[a][0],capitals[i][1]-capitals[a][1]),i]).sort((x,y)=>x[0]-y[0]).slice(0,12))?.[1]
 const v=vida(),t={id:v.serie118=(v.serie118||0)+1,k,a,b:T.d?b:null,f:0,calor:45+Math.floor(Math.random()*20),sabe:T.esc?0:1,m:s.m,log:[]}
 // Parte dos governos resolve em casa e não quer o Brasil no meio.
 t.fechado=Math.random()<.35;tramas118().unshift(t);passo118(t);return t
}
function passo118(t){
 const x=txt118(t,TIPOS118[t.k].p[Math.min(2,t.f)]);t.log.unshift([s.m,x])
 if(t.sabe){recordNews(TIPOS118[t.k].n+' • '+cn(t.a),x,'country'+t.a,'Mundo Vivo');Diretor.notar('MUNDO (não envolve o Brasil): '+x)}
}
const quer118=t=>{if(t.fechado&&!potencia())return 0;const m=viz118(t).reduce((a,i)=>a+s.countries[i][1]-tension(i)*.5,0)/viz118(t).length;return Math.round(clamp(m+(t.fechado?-25:0)-(t.lado!=null?40:0)+(t.k==='forum'||t.k==='pacto'?-30:0)+(allied(t.a)?12:0)+18))}
function fimTrama118(t,bom){
 const T=TIPOS118[t.k],x=txt118(t,bom?T.bom:T.mau),l=tramas118();l.splice(l.indexOf(t),1)
 if(!t.sabe&&Math.random()<.35){semear('Só agora se soube: '+x,5,cn(t.a));return}
 const sus=!t.sabe
 if(T.fim==='guerra'&&!bom){if(world().wars.filter(c=>c.stage).length<(world().intense?2:1))world().wars.push({a:t.a,b:t.b,stage:1,age:0,cause:'Disputa de fronteira',heat:70,decision:-1,updated:world().seconds})}
 if(T.fim==='crise'&&!bom){for(const i of viz118(t)){s.countries[i][0]=Math.round((s.countries[i][0]-.4)*10)/10;world().stability[i]=clamp(world().stability[i]-8)}s.gdp=Math.round((s.gdp-.1)*10)/10}
 if(T.fim==='pacto'&&bom)aliar64(t.a,t.b,'Pacto '+cn(t.a)+' e '+cn(t.b),false)
 if(T.fim==='golpe'&&!bom){world().leaders[t.a]='Gen. '+pick(['Ramiro','Anton','Viktor','Hassan','Emil','Saul'])+' '+pick(['Kade','Ordóñez','Varga','Bakar','Molnar','Quiroga']);const g=strategy46().countries[t.a];g.profile=3;g.regime='Junta militar';syncExecutives();world().stability[t.a]=clamp(world().stability[t.a]-25);s.countries[t.a][1]=clamp(s.countries[t.a][1]-(t.alertou?15:4))}
 // O que o Brasil fez volta agora, para o bem ou para o mal.
 let eco=''
 if(t.lado!=null){const o=viz118(t).find(i=>i!==t.lado);s.countries[t.lado][1]=clamp(s.countries[t.lado][1]+(bom?4:8));eco=cn(t.lado)+' não esquece de quem ficou do lado.';if(o!=null)remember37(o,-2,'Brasil escolheu '+cn(t.lado))}
 if(t.med&&bom){for(const i of viz118(t)){s.countries[i][1]=clamp(s.countries[i][1]+10);s.safety.tension[i]=clamp(tension(i)-12)}s.a[5]=clamp(s.a[5]+4);marco115('mundo','Media a paz entre '+cn(t.a)+(t.b!=null?' e '+cn(t.b):''),3);eco='O Brasil saiu na foto, no meio dos dois.'}
 if(t.alertou&&T.fim==='golpe'&&bom){s.countries[t.a][1]=clamp(s.countries[t.a][1]+18);eco=lid118(t.a)+' sabe que foi o Brasil que avisou.';marco115('mundo','Ajuda a impedir um golpe em '+cn(t.a),2)}
 recordNews((sus?'Pegou todos de surpresa • ':'')+cn(t.a),x+(eco?' '+eco:''),'country'+t.a,'Mundo Vivo');fato(x);Diretor.notar('MUNDO: '+x+(sus?' O governo brasileiro não sabia de nada.':'')+(eco?' '+eco:''),true)
 publicar68(t.a,'',0,0,x)
 if(sus&&T.esc)puxarAssunto(-4,['Presidente, fomos pegos de surpresa.',x,'Não chegou nada aqui antes. Com mais verba na inteligência, talvez chegasse.'],null,'normal')
}
function mesTramas118(){
 for(const t of [...tramas118()]){
  if(viz118(t).some(i=>annexed(i)||enemy(i))){tramas118().splice(tramas118().indexOf(t),1);continue}
  if(!t.sabe&&!s.fora&&Math.random()*100<9+s.budget[6]*5+s.safety.agents.length*4){t.sabe=2;t.achou=1;puxarAssunto(-4,['Só para o senhor.',t.log[0][1],'Eles não sabem que a gente sabe. Está em Relações, “Histórias do mundo”.'],null,'urgente')}
  t.calor=clamp(t.calor+Math.round(Math.random()*18-6)+(t.k==='golpe'&&!t.alertou?5:0)-(t.med?14:0)-(t.alertou?16:0));delete t.agiu
  if(s.m-t.m<1)continue
  t.f++;if(t.f>2){fimTrama118(t,t.k==='pacto'||t.k==='forum'?Math.random()<(t.vazou?.25:.75):Math.random()*100>t.calor)}else passo118(t)
 }
 if(tramas118().length<3&&Math.random()<.45)nasceTrama118()
}
function telaTramas118(){
 const l=tramas118().filter(t=>t.sabe),w=world().wars.filter(c=>c.stage)
 show('Histórias do mundo','<p>O que acontece entre eles. Nem tudo precisa do Brasil, e nem tudo chega até você.</p>'+(l.map(t=>'<button class="trama118" onclick="abrirTrama118('+t.id+')"><span>'+viz118(t).map(i=>bandeira89(i)).join('')+'</span><span><strong>'+TIPOS118[t.k].n+(t.achou?' · 🕵️ secreto':'')+'</strong><small>'+escapeText(t.log[0][1])+'</small></span></button>').join('')||'<p>Nada chegou à tua mesa neste mês. Isso não quer dizer que nada esteja acontecendo.</p>')+(w.length?'<h3>Conflitos</h3>'+w.map(c=>btn('⚔️ '+escapeText(crisisName(c)),'frontDetail('+world().wars.indexOf(c)+')','card')).join(''):'')+btn('🕵️ O que cada país quer','telaPlanos()')+btn('Fechar','modal.close()','link wide'))
}
function abrirTrama118(id){
 const t=tramas118().find(t=>t.id===id);if(!t)return telaTramas118()
 const o=(n,x,f)=>btn('<strong>'+n+'</strong><small>'+x+'</small>',f),T=TIPOS118[t.k],q=quer118(t),a=cn(t.a),b=t.b!=null?cn(t.b):'';let h=''
 if(!s.fora&&!t.agiu){
  if(t.achou&&t.k==='golpe')h=(t.alertou?'':o('📞 Alertar '+escapeText(lid118(t.a)),'Entrega o que a ABIN sabe. Se der errado, os generais vão lembrar.','trama118('+id+",'alertar')"))+o('🤝 Falar com os generais','Aposta no lado que pode vencer.','trama118('+id+",'generais')")
  else if(t.achou&&T.esc)h=o('📰 Deixar vazar','A imprensa recebe um envelope. O pacto pode ruir.','trama118('+id+",'vazar')")+o('🚪 Pedir para entrar','“Por que não três?”','trama118('+id+",'entrar')")
  else if(t.k==='forum')h=o('🚪 Pedir um convite','Pode soar como interesse ou como carência.','trama118('+id+",'entrar')")+o('🏛 Fazer a tua conferência','Quem não é convidado, convida.','telaConf119()')
  else h=(t.med?'':o('🕊 Oferecer mediação',q>=55?'Os dois lados parecem abertos.':q>=30?'Não é certo que aceitem.':'Eles não querem o Brasil nisso.','trama118('+id+",'mediar')"))+(t.lado!=null?'':o('Apoiar '+escapeText(a),'Ganha um amigo e perde outro.','trama118('+id+",'a')")+o('Apoiar '+escapeText(b),'Ganha um amigo e perde outro.','trama118('+id+",'b')"))
 }
 show(T.n,'<div class="bandeiras118">'+viz118(t).map(i=>'<span>'+avatar38(i)+'<small>'+escapeText(cn(i))+'</small></span>').join('<b>×</b>')+'</div>'+(t.sabe>1||!T.esc?meter('Chance de acabar mal',t.calor):'')+t.log.map(([m,x])=>'<p><small>'+date(m)+'</small><br>'+escapeText(x)+'</p>').join('')+(t.med?'<p>🕊 O Brasil está mediando.</p>':'')+(t.lado!=null?'<p>O Brasil apoia '+escapeText(cn(t.lado))+'.</p>':'')+(h?'<div class="saidas92">'+h+'</div>':t.agiu?'<p>✅ Você já se mexeu neste mês.</p>':'')+btn('Ficar de fora','telaTramas118()','link wide'))
}
function trama118(id,k){
 const t=tramas118().find(t=>t.id===id);if(!t||t.agiu)return;t.agiu=1;const r=Math.random()*100,q=quer118(t);let x
 if(k==='mediar'){if(r<q)return mediar118(t);t.fechado=true;x=pick(['“Agradecemos. Isso é assunto nosso.”','“O Brasil devia cuidar da própria casa primeiro.”','“Já temos quem ajude.”'])+' Foi a resposta de '+lid118(t.a)+'.';receber(t.a,'Presidente, obrigado pela oferta. Preferimos resolver isso entre nós.',false)}
 if(k==='a'||k==='b'){const i=k==='a'?t.a:t.b,o=k==='a'?t.b:t.a;t.lado=i;s.countries[i][1]=clamp(s.countries[i][1]+9);s.countries[o][1]=clamp(s.countries[o][1]-9);s.safety.tension[o]=clamp(tension(o)+9);remember37(i,2,'Brasil ficou do nosso lado');remember37(o,-2,'Brasil ficou contra nós');t.calor=clamp(t.calor+6);publicar68(-1,'O Brasil está ao lado de '+cn(i)+' nesta disputa.');x=lid118(i)+' agradeceu em público. '+lid118(o)+' apagou a foto que tinha com você.'}
 if(k==='alertar'){t.alertou=1;t.calor=clamp(t.calor-22);x=lid118(t.a)+' ficou em silêncio por dez segundos. Depois disse: “Obrigado. Não esqueço.”'}
 if(k==='generais'){t.calor=clamp(t.calor+12);const ok=r<55;if(!ok){s.countries[t.a][1]=clamp(s.countries[t.a][1]-14);s.safety.tension[t.a]=clamp(tension(t.a)+16);t.sabe=1}else t.lado=t.a;x=ok?'Um general respondeu com uma só palavra: “Anotado.”':'A conversa foi gravada. '+lid118(t.a)+' sabe o que você fez.'}
 if(k==='vazar'){t.vazou=1;t.sabe=1;x='Amanheceu em todos os jornais. '+cn(t.a)+' e '+cn(t.b)+' negam, e procuram quem falou.';if(r<30){for(const i of viz118(t))s.countries[i][1]=clamp(s.countries[i][1]-8);x+=' Um dos rastros leva a Brasília.'}recordNews('Documento revela conversa secreta',cn(t.a)+' e '+cn(t.b)+' negociavam escondido.','country'+t.a,'Mundo Vivo')}
 if(k==='entrar'){const ok=r<q+25;x=ok?'Abriram uma cadeira para o Brasil. Pequena, perto da porta, mas uma cadeira.':'“A lista já está fechada.”';if(ok){for(const i of viz118(t)){s.countries[i][1]=clamp(s.countries[i][1]+5)}s.a[5]=clamp(s.a[5]+2)}else s.a[5]=clamp(s.a[5]-1)}
 t.log.unshift([s.m,'Brasil: '+x]);Diretor.notar('Sobre '+TIPOS118[t.k].n+' ('+viz118(t).map(cn).join(' e ')+'), o Brasil agiu: '+x);persist();abrirTrama118(id)
}
// ---- Mediação ao vivo ----
const OPC118=[{texto:'Antes de tudo, cada um diz o que não aceita perder.',tom:'escuta'},{texto:'Proponho um passo pequeno dos dois lados, ainda hoje.',tom:'ponte'},{texto:'Ou vocês cedem, ou o Brasil sai da mesa.',tom:'pressao'},{texto:'O Brasil paga a obra que falta para os dois ganharem.',tom:'oferta'}]
function mediar118(t){
 abrirPalco72({tipo:'mediacao',t,i:t.a,titulo:'Mediação · '+TIPOS118[t.k].n,quem:lid118(t.a),etapas:['Queixas','Proposta','Aperto final'],cor:'#2f6f62',rotulo:'Mesa',clima:clamp(72-t.calor*.5),cena:()=>'sala',livre:'Fale com os dois',aviso:'Sair da mesa agora? Os dois vão culpar você.',
  pedido:(p,x,tom)=>{const k=p.turno+(x?1:0),fim=k>=3,j=k%2?t.b:t.a;return `Você conduz uma MEDIAÇÃO entre dois presidentes em um jogo. O presidente do Brasil tenta aproximar os dois. ${REGRAS}
DISPUTA: ${TIPOS118[t.k].n}. ${JSON.stringify(t.log.map(l=>l[1]))}
PRESIDENTES: ${lid118(t.a)} (${cn(t.a)}) e ${lid118(t.b)} (${cn(t.b)}). HUMOR DA MESA: ${p.clima} de 100.
ATÉ AQUI: ${JSON.stringify(p.falas.slice(-8))}
${x?'O MEDIADOR DISSE: '+JSON.stringify(x)+'. Julgue se foi justo, concreto e respeitoso com os dois.':''}
${fim?'ACABOU. Em "fala", a última frase de '+lid118(j)+', aceitando ou saindo da mesa conforme o humor.':'AGORA FALA '+lid118(j)+', defendendo o próprio país, com orgulho e um interesse escondido.'}
Responda só com JSON: {"narracao":"1 frase","fala":"até 240 caracteres","clima":0${fim?'':',"opcoes":[{"texto":"o que o mediador pode dizer, até 20 palavras","tom":"escuta|ponte|pressao|oferta"}]'}}
clima de -16 a 16.${fim?'':' 3 opções diferentes.'}`},
  ler:(r,p)=>{const f=limpo(r.fala,420),o=opcoesLer72(r.opcoes);if(!f)throw {code:'formato'};const j=(p.turno+(p.falas.at(-1)?.[0]==='jogador'?1:0))%2?t.b:t.a;return {narracao:limpo(r.narracao,300),fala:f,quem:lid118(j),de:cn(j),clima:entre(r.clima,-16,16),opcoes:o.length>1?o:OPC118.slice(0,3)}},
  reserva:(p,x,tom)=>{const k=p.turno+(x?1:0),j=k%2?t.b:t.a,o=j===t.a?t.b:t.a,c=!x?0:({escuta:9,ponte:p.turno?12:4,pressao:p.clima>55?10:-10,oferta:8}[tom]??4)+Math.round(Math.random()*6-3);return {clima:c,narracao:!x?'Dois copos de água, nenhum aperto de mão.':c>6?'Pela primeira vez, os dois olham para o mesmo papel.':c>0?'Alguém suspira. Ninguém levanta.':'Uma cadeira arrasta no chão.',fala:k>=3?(p.clima+c>=52?'Está bem. Assinamos, e que Deus nos ajude em casa.':'Não há o que assinar aqui.'):['Quem começou foi '+cn(o)+'. Eu só respondo.','Bonito discurso. E o que eu digo ao meu povo quando voltar?','Eu cedo se '+cn(o)+' ceder primeiro.'][k],quem:lid118(j),de:cn(j),opcoes:k>=3?[]:[...OPC118].sort(()=>Math.random()-.5).slice(0,3)}},
  acabar:p=>{if(p.pronto)return;p.pronto=true;pintarPalco72();const ok=!p.cedo&&p.clima>=52;t.med=ok?1:0;t.calor=clamp(t.calor+(ok?-34:p.cedo?14:6));t.log.unshift([s.m,ok?'Com o Brasil na mesa, os dois lados aceitaram uma trégua.':p.cedo?'O Brasil saiu da mesa no meio da mediação.':'A mediação do Brasil terminou sem acordo.']);if(!ok&&p.cedo)for(const i of viz118(t))s.countries[i][1]=clamp(s.countries[i][1]-6)
   Diretor.notar('MEDIAÇÃO DO BRASIL entre '+cn(t.a)+' e '+cn(t.b)+': '+t.log[0][1]+' Fala marcante: '+(p.falas.filter(f=>f[0]==='jogador').at(-1)?.[1]||''),true);persist()
   if(ok&&t.calor<30){fimTrama118(t,true);persist()}
   finalPalco72('<h3>'+(ok?'Trégua':p.cedo?'Você saiu da mesa':'Sem acordo')+'</h3><p>'+escapeText(t.log[0][1])+'</p>'+btn('Voltar','fecharPalco72();telaTramas118()','gold wide'))}})
 falaPalco72('narra72','Uma sala neutra, duas bandeiras e você no meio.');turnoPalco72('')
}
const retratoTramas118=()=>tramas118().length?{historias_entre_outros_paises:tramas118().map(t=>({tipo:TIPOS118[t.k].n,paises:viz118(t).map(cn),agora:t.log[0]?.[1],o_brasil_sabe:!!t.sabe,brasil:t.med?'mediando':t.lado!=null?'apoia '+cn(t.lado):'fora',segredo:t.sabe?undefined:'NÃO REVELE: ninguém no Brasil sabe'}))}:{}
