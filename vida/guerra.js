// Guerra por ordens. O jogo calcula o resultado, a IA comanda o inimigo, narra e abre as próximas escolhas.
const ORDENS62={
 atacar:{nome:'Atacar',pts:0,vit:20,der:-12,baixa:1.3,poder:0,frase:'Avançar com tudo.'},
 cercar:{nome:'Cercar',pts:6,vit:11,der:-5,baixa:.7,poder:-4,frase:'Cortar comida, luz e reforço.'},
 bombardear:{nome:'Bombardear',pts:5,vit:9,der:-2,baixa:.3,poder:-8,mundo:-4,frase:'Bater de longe. O mundo condena.'},
 infiltrar:{nome:'Infiltrar',pts:2,vit:6,der:0,baixa:.2,poder:-12,mundo:-1,frase:'Sabotar por dentro, sem bandeira.'},
 defender:{nome:'Segurar posição',pts:16,vit:4,der:-3,baixa:.5,poder:0,frase:'Cavar trincheira e poupar gente.'},
 propaganda:{nome:'Guerra de propaganda',pts:4,vit:3,der:0,baixa:0,poder:-6,povo:2,frase:'Vencer na tela e na rua.'},
 negociar:{nome:'Negociar',pts:8,vit:0,der:0,baixa:0,poder:0,paz:1,frase:'Mandar um emissário.'},
 recuar:{nome:'Recuar',pts:99,vit:-5,der:-5,baixa:0,poder:0,cura:450,frase:'Salvar as tropas e reorganizar.'}}
const POR_MES62=4
function guerra62(){const w=defense().war;if(!w)return null;w.lados??={};w.usadas??=0;if(w.mes!==s.m){w.mes=s.m;w.usadas=0}return w}
const presoNaMesa64=()=>{const w=defense().war;return w?.invasao>25&&!(w.paz>=s.m)}
const limitePaz62=()=>(defense().stance===2?40:60)-(defense().war?.paz>=s.m?15:0)
const comTropa=w=>strength(w.i)>0||w.invasao>0
// Com o inimigo dentro do país, quem está em casa também luta.
const tropas64=w=>w.invasao>0?formation(w.i).concat(defense().units.filter(availableUnit)):formation(w.i)
function opcoesPadrao(w){
 const o=!comTropa(w)?['propaganda','negociar']:w.invasao>0?['atacar','cercar','defender','negociar']:w.control>=60?['atacar','cercar','negociar','defender']:w.control>=20?['atacar','cercar','bombardear','defender']:['atacar','infiltrar','bombardear','recuar']
 return o.map(t=>({tipo:t,titulo:ORDENS62[t].nome,texto:ORDENS62[t].frase}))
}
const forcaBrasil=w=>{
 const e=(w.invasao>0?14+s.dev.readiness[0]/8:0)+tropas64(w).reduce((n,u)=>n+u.size/170+(u.gear==null?0:[10,12,8,7,16,11,9][u.gear]),0),r=republic()
 return e+w.helpers.reduce((n,i)=>n+6+(strength(i)?6:0)+(unlocked(2)?4:0),0)+Object.values(w.lados).filter(x=>x==='brasil').length*4+Math.min(12,expansion().teams.length*2)+s.dev.readiness[0]/4+[7,12,9][r.chief]+(unlocked(1)?10:0)+[0,15,4][defense().stance]
}
const forcaInimiga=w=>w.power+Object.values(w.lados).filter(x=>x==='inimigo').length*5+modo62().guerra
function chance62(w,t,extra=0){
 // Palavra e diplomacia dependem do prestígio, não de tanque.
 if(t==='propaganda'||t==='negociar'){const l=Object.values(w.lados),a=l.filter(x=>x==='brasil').length-l.filter(x=>x==='inimigo').length;return Math.max(8,Math.min(92,Math.round(28+s.a[5]*.35+w.control*.3+a*6-modo62().guerra+extra)))}
 return Math.max(3,Math.min(97,Math.round((forcaBrasil(w)+ORDENS62[t].pts+extra+32-forcaInimiga(w))/32*100)))}
// Regras da rodada. A IA narra, mas não decide números.
function executar62(tipo,extra=0){
 const w=guerra62(),o=ORDENS62[tipo],d=defense(),venceu=Math.random()*100<chance62(w,tipo,extra)
 w.round++;w.usadas++;w.seconds=0
 w.helpers=w.helpers.filter(i=>allied(i)&&!blocked(i))
 let baixas=0
 for(const u of tropas64(w)){
  const c=Math.min(u.size,Math.ceil((venceu?65:210)*o.baixa*(unlocked(0)?.6:1)*[.75,1.35,1][d.stance]*(imune()?.5:1)))
  credit(u,3,venceu?'Mérito de campanha':null);u.size=Math.min(5000,u.size-c+(o.cura||0));baixas+=c
  if(u.size<500)u.location=null
 }
 const antes=w.control
 const dentro=w.invasao||0
 if(dentro>0)w.invasao=venceu?Math.max(0,dentro-Math.round(o.vit*1.1)):Math.min(100,dentro+(o.paz?2:tipo==='propaganda'?3:7))
 else w.control=Math.max(w.start,Math.min(100,w.control+(venceu?o.vit:o.der)))
 if(venceu)w.power=Math.max(18,w.power+o.poder)
 if(o.mundo)s.a[5]=clamp(s.a[5]+pesar(o.mundo))
 if(o.povo&&venceu)s.a[0]=clamp(s.a[0]+o.povo)
 w.loss+=baixas;republic().loss+=baixas
 if(w.round%4===0)s.a[0]=clamp(s.a[0]+pesar(-1))
 w.last=(venceu?o.paz?'O emissário foi recebido':'A ordem deu certo':o.paz?'O emissário voltou sem resposta':'A ordem falhou')+(w.control!==antes?' · controle '+signed(w.control-antes)+'%':'')+(dentro!==(w.invasao||0)?' · invasão '+signed(w.invasao-dentro)+'%':'')+(baixas?' · '+men(baixas)+' baixas':'')+'.'
 if(w.control===100)w.last=cn(w.i)+' oferece rendição. Defina os termos de paz.'
 else if(dentro>0&&!w.invasao)w.last+=' O invasor foi expulso. Dá para assinar a paz ou contra-atacar.'
 else if(!comTropa(w)&&baixas)w.last+=' As divisões saíram para se recuperar.'
 if(o.paz)w.paz=venceu?s.m+1:w.paz
 reportArmy(cn(w.i)+' · '+o.nome+' · '+w.last);Som.tocar(venceu?'batalha':'guerra')
 return {venceu,baixas,controle:w.control,mudou:w.control-antes,invasao:dentro>0?(w.invasao||0)-dentro:0}
}
function warRoom(){
 const w=guerra62()
 if(!w)return
 const i=w.i,resta=POR_MES62-w.usadas,op=w.cena?.opcoes?.length?w.cena.opcoes:opcoesPadrao(w)
 const lado=q=>Object.entries(w.lados).filter(([,v])=>v===q).map(([n])=>cn(+n))
 show('Brasil × '+escapeText(cn(i)),'<div class="guerra62"><div class="placar62"><span>Brasil</span><progress max="100" value="'+w.control+'"></progress><span>'+escapeText(cn(i))+'</span></div>'+(w.invasao>0?'<div class="placar62 invasao64"><span>Invasão do Brasil</span><progress max="100" value="'+w.invasao+'"></progress><span>'+w.invasao+'%</span></div>':'')+'<p class="dados62">'+w.control+'% sob controle · '+men(strength(i))+' militares em campo · '+men(w.loss)+' baixas</p>'+
 (w.cena?.relato?'<p class="relato62">'+escapeText(w.cena.relato)+'</p>':'<p class="relato62">'+escapeText(w.last)+'</p>')+(w.cena?.inimigo?'<p class="inimigo62"><b>'+escapeText(cn(i))+'</b> '+escapeText(w.cena.inimigo)+'</p>':'')+
 (lado('brasil').length?'<p class="ladob62"><b>Com o Brasil</b> '+lado('brasil').map(escapeText).join(', ')+'</p>':'')+(lado('inimigo').length?'<p class="ladoi62"><b>Contra</b> '+lado('inimigo').map(escapeText).join(', ')+'</p>':'')+
 (w.control>=100?btn('Definir os termos de paz','peaceTalk()','gold wide'):resta<1?'<p>As tropas já cumpriram as ordens deste mês. Avance o mês para continuar.</p>':
 (!comTropa(w)?btn('Enviar tropas','chooseDivision('+i+')','gold wide')+'<p>Sem tropas no local, só dá para agir por propaganda e diplomacia.</p>':'')+
 '<h3>Sua ordem · '+resta+' neste mês</h3><div class="ordens62">'+op.map((o,n)=>'<button onclick="ordenar62('+n+')"><strong>'+escapeText(o.titulo)+'</strong><span>'+escapeText(o.texto||'')+'</span><small>'+ORDENS62[o.tipo].nome+' · chance '+chance62(w,o.tipo)+'%</small></button>').join('')+'</div>'+
 (IA.viva()?'<form id="livre62"><input id="ordem62" maxlength="300" placeholder="Ou dê a sua própria ordem" aria-label="Sua própria ordem" autocomplete="off"><button class="gold" aria-label="Dar a ordem">➤</button></form>':''))+
 '<div class="par61">'+(comTropa(w)&&w.control<100?btn('Reforçar','chooseDivision('+i+')'):'')+btn('Chamar aliados','requestAid()')+btn('Negociar paz','peaceTalk()')+btn('Ver no mapa','modal.close();exit52(false);forcesMap('+i+')')+'</div></div>')
 const f=$('#livre62')
 if(f)f.onsubmit=e=>{e.preventDefault();const t=$('#ordem62').value.trim();if(t)ordemLivre62(t)}
}
function esperaGuerra(t){show('Brasil × '+escapeText(cn(defense().war.i)),'<div class="espera61"><i></i><p>'+t+'</p></div>');return modal.querySelector('.espera61')}
const contextoGuerra=w=>JSON.stringify({pais:cn(w.i),lider:who37(w.i),perfil:profiles46[profile46(w.i)],controle_brasileiro_pct:w.control,quem_atacou:w.defesa?cn(w.i):'Brasil',territorio_brasileiro_invadido_pct:w.invasao||0,forca_inimiga:forcaInimiga(w),forca_brasileira:Math.round(forcaBrasil(w)),tropas:strength(w.i),baixas:w.loss,rodada:w.round,lados:Object.fromEntries(Object.entries(w.lados).map(([n,v])=>[neighbors[n][0],v])),rodadas_anteriores:(w.diario||[]).slice(-5)})
async function narrar62(ordem,r){
 const w=defense().war,jogo=s,marca=esperaGuerra(r?escapeText(w.last)+' O inimigo está respondendo…':'O comando está montando o quadro da guerra…')
 if(IA.viva())try{
  const x=await IA.json(`Você comanda o INIMIGO do Brasil em uma guerra fictícia dentro de um jogo e também narra o que acontece. ${REGRAS}
GUERRA: ${contextoGuerra(w)}
ESTADO DO PAÍS: ${JSON.stringify(retrato())}
${r?'ORDEM DO JOGADOR: '+JSON.stringify(ordem)+'. RESULTADO JÁ CALCULADO, que você precisa respeitar: '+(r.venceu?'deu certo':'falhou')+', controle mudou '+r.mudou+' pontos, invasão do Brasil mudou '+r.invasao+' pontos, '+r.baixas+' baixas brasileiras.':'A guerra começou agora. Apresente a situação.'}
Pense como esse governo pensaria: use o terreno, o orgulho, os aliados e a opinião pública. Narre sem descrição gráfica de violência e sem instrução militar real. As opções precisam nascer desta situação, com lugares e pessoas inventados.
Tipos permitidos: ${Object.keys(ORDENS62).filter(t=>comTropa(w)||['propaganda','negociar'].includes(t)).join(', ')}.
Responda só com JSON: {"relato":"o que aconteceu, 2 ou 3 frases","inimigo":"o que o inimigo faz agora, 1 ou 2 frases","opcoes":[{"tipo":"","titulo":"ordem concreta em 2 a 6 palavras","texto":"o que se ganha e o que se arrisca, 1 frase"}],"mundo":[{"pais":"código de 3 letras","lado":"brasil|inimigo|neutro","fala":"1 frase"}]}
3 ou 4 opções de tipos diferentes. "mundo" com 0 a 2 países que teriam motivo real para escolher um lado agora.`,45000,t=>{const p=marca.querySelector('p'),x=campoAoVivo(t,'relato');if(p&&x)p.textContent=x})
  if(s!==jogo||defense().war!==w)return
  const op=(Array.isArray(x.opcoes)?x.opcoes:[]).filter(o=>Object.hasOwn(ORDENS62,o?.tipo)&&(comTropa(w)||['propaganda','negociar'].includes(o.tipo))).map(o=>({tipo:o.tipo,titulo:limpo(o.titulo,60)||ORDENS62[o.tipo].nome,texto:limpo(o.texto,170)})).slice(0,4)
  w.cena={relato:limpo(x.relato,520),inimigo:limpo(x.inimigo,300),opcoes:op.length>1?op:opcoesPadrao(w)}
  for(const m of (Array.isArray(x.mundo)?x.mundo:[]).slice(0,2)){
   const i=paisDe(m?.pais);if(i<0||i===w.i||annexed(i))continue
   const antes=w.lados[i]
   if(m.lado==='neutro')delete w.lados[i];else if(['brasil','inimigo'].includes(m.lado)&&(m.lado==='brasil'||!allied(i))&&Object.values(w.lados).filter(v=>v===m.lado).length<5)w.lados[i]=m.lado
   if(w.lados[i]!==antes){const n=w.lados[i]==='brasil'?4:w.lados[i]==='inimigo'?-6:1;s.countries[i][1]=clamp(s.countries[i][1]+n);s.safety.tension[i]=clamp(tension(i)-n);remember37(i,Math.sign(n),w.lados[i]==='brasil'?'Ficou do lado do Brasil na guerra com '+cn(w.i):w.lados[i]==='inimigo'?'Ficou contra o Brasil na guerra com '+cn(w.i):'Declarou neutralidade na guerra')}
   if(limpo(m.fala))reagir61(i,limpo(m.fala,600),w.lados[i]==='inimigo'?-4:3,w.lados[i]==='inimigo'?5:-2)
  }
 }catch{if(defense().war===w)w.cena={relato:w.last,opcoes:opcoesPadrao(w)}}
 else w.cena={relato:w.last,opcoes:opcoesPadrao(w)}
 if(s!==jogo||defense().war!==w)return
 if(r)(w.diario??=[]).push(limpo(ordem,120)+' → '+w.last+' '+(w.cena.inimigo||''))
 w.diario=(w.diario||[]).slice(-12);persist()
 if(marca.isConnected&&modal.open)warRoom()
}
function ordenar62(n){
 const w=guerra62(),o=(w.cena?.opcoes?.length?w.cena.opcoes:opcoesPadrao(w))[n]
 if(!o||w.usadas>=POR_MES62||w.control>=100)return
 const r=executar62(o.tipo);fecharRodada62(o.titulo,o.tipo,r)
}
function fecharRodada62(ordem,tipo,r){
 const w=defense().war
 fato('Guerra com '+cn(w.i)+': '+ordem+'. '+w.last);recordNews('Brasil × '+cn(w.i)+' · '+w.control+'%',w.last,'forces'+w.i,'Defesa')
 if(w.round%2===1||w.control>=100||tipo==='bombardear')Diretor.notar('Guerra do Brasil com '+cn(w.i)+'. Ordem: '+ordem+'. '+w.last,true)
 persist()
 if(w.invasao>=100)return capitular64()
 if(ORDENS62[tipo].paz&&r.venceu){toast(cn(w.i)+' aceitou conversar.');return peaceTalk()}
 narrar62(ordem,r)
}
// A ordem escrita vira um dos tipos do jogo, com bônus ou custo conforme a ideia.
async function ordemLivre62(t){
 const w=guerra62(),jogo=s
 if(w.usadas>=POR_MES62)return
 const marca=esperaGuerra('O comando está avaliando a tua ordem…')
 let tipo=comTropa(w)?'atacar':'propaganda',extra=0,motivo=''
 try{
  const x=await IA.json(`Em um jogo de guerra fictícia, classifique a ordem do governante para o comando. ${REGRAS}
GUERRA: ${contextoGuerra(w)}
ORDEM: ${JSON.stringify(t)}
Responda só com JSON: {"tipo":"${Object.keys(ORDENS62).join('|')}","ajuste":0,"comando":"o que o general responde, 1 frase"}
"ajuste" de -12 a 10: ideia esperta para esta situação ganha bônus, ideia absurda ou impossível perde.`,25000)
  if(Object.hasOwn(ORDENS62,x.tipo)&&(comTropa(w)||['propaganda','negociar'].includes(x.tipo)))tipo=x.tipo
  extra=entre(x.ajuste,-12,10);motivo=limpo(x.comando,160)
 }catch{toast('O comando não respondeu. Tente de novo.');if(marca.isConnected)warRoom();return}
 if(s!==jogo||defense().war!==w||!marca.isConnected||!modal.open)return
 if(motivo)toast(motivo)
 const r=executar62(tipo,extra);fecharRodada62(t,tipo,r)
}
// Guerra parada: o inimigo age na virada do mês.
function guerraMes62(){
 const w=defense().war
 if(!w||w.control>=100)return
 w.lados??={}
 if((w.usadas||0)>0&&w.mes===s.m-1){w.usadas=0;w.mes=s.m;return}
 if(!comTropa(w)){w.power=Math.min(95,w.power+2);return}
 const r=executar62('defender',-10);w.usadas=0;w.mes=s.m
 fato('Sem ordens, '+cn(w.i)+' atacou primeiro. '+w.last);Diretor.notar('O governo não deu ordens na guerra e '+cn(w.i)+' tomou a iniciativa. '+w.last,true)
 if(w.invasao>0){w.invasao=Math.min(100,w.invasao+8);if(w.invasao>=100)return capitular64()}
 w.cena={relato:'Sem ordens de Brasília, '+cn(w.i)+' atacou primeiro. '+w.last,opcoes:opcoesPadrao(w)}
}
// O invasor tomou o que queria. O país continua, mas a conta é alta.
function capitular64(){
 const d=defense(),w=d.war,i=w.i,preco=unlimited()?0:Math.min(60,Math.max(0,Math.round(s.cash*.3)))
 formation(i).forEach(u=>u.location=null)
 delete d.war;d.truce[i]=s.m+6;s.safety.tension[i]=45;s.countries[i][1]=15
 transfer(-preco);s.a=s.a.map((n,k)=>clamp(n+pesar([-14,-10,-8,-16,-12,-4,-6][k])));s.gdp=round(Math.max(-8,s.gdp-1.2))
 const t='O Brasil assinou a rendição para '+cn(i)+'.'+(preco?' Pagou R$ '+preco+' bi em reparações.':'')
 headline('Rendição • '+cn(i),t,'Como o país se levanta depois disso?');reportArmy(t);fato(t);semear('O Brasil se rendeu a '+cn(i)+' e o povo não esqueceu',6,cn(i))
 Diretor.notar(t,true);Som.tocar('queda');persist();render()
 const jogo=s
 setTimeout(()=>{if(s!==jogo||document.body.classList.contains('opening'))return;exit52(false);show('Rendição','<p class="relato62">'+escapeText(t)+' A bandeira foi arriada por uma noite, e ninguém dormiu.</p>'+btn('Reconstruir o país','modal.close();go(2)','gold wide'))},500)
}
