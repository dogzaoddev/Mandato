// Espionagem: agentes em campo, dossiês e contraespionagem em um app só.
const MISSOES81={
 observar:{nome:'Observar',custo:2,risco:0,icone:'◉',frase:'Descobre a posição do governo e baixa a tensão em 5.'},
 tecnologia:{nome:'Copiar tecnologia',custo:3,risco:12,icone:'⌬',frase:'Ciência do Brasil +5.'},
 influenciar:{nome:'Influenciar',custo:3,risco:6,icone:'☍',frase:'Apoio do país ao Brasil +8.'},
 sabotar:{nome:'Sabotar',custo:4,risco:20,icone:'✖',frase:'Atrasa o programa nuclear. Sem programa, enfraquece o governo.'}}
let missao81='observar'
const livres81=()=>fieldAgents.map((_,n)=>n).filter(n=>!publicSafety().agents.some(a=>a.agent===n))
const pronta81=()=>done(6)&&s.budget[6]>=3
function paginaEsp81(){
 const q=publicSafety(),r=republic(),g=state49(),m=device52?.mode||0
 return '<div class="linha81"><span>'+(pronta81()?'CANAL SEGURO':'CANAL FORA DO AR')+'</span><span>'+q.agents.length+'/3 EM CAMPO</span></div>'+
 (g.intruder?'<article class="alerta81"><h3>Infiltrado no governo</h3><p>Há um agente estrangeiro lá dentro. Enquanto ele estiver solto, documentos podem vazar.</p>'+actions(btn('Expulsar','intruder49(false)'),btn('Virar agente duplo · 2 bi','intruder49(true)'))+'</article>':'')+
 tabs52(['Campo','Dossiês','Proteção'])+[campo81,dossies81,casa81][m]()
}
function campo81(){
 const q=publicSafety(),r=republic(),n=livres81().length
 return '<div class="mapa80"><canvas id="plano80" aria-label="Mapa de agentes"></canvas><small>Toque em um país para abrir o dossiê</small></div>'+
 (!done(6)?spaceAccess(6)||btn('Criar a ABIN','agencyBudget(6)','gold wide'):s.budget[6]<3?spaceAccess(6)||btn('Reforçar a verba da ABIN','agencyBudget(6)','gold wide'):n?btn('Nova missão · '+n+(n>1?' agentes livres':' agente livre'),'novaMissao81()','gold wide'):'<p>Os três agentes estão em campo.</p>')+
 fieldAgents.map((nome,k)=>{const a=q.agents.find(a=>a.agent===k),x=r.spies[k];return '<article class="agente81"><i class="face38">'+retrato89(nome)+'</i><div><strong>'+nome+'</strong><small>'+x.xp+' XP · confiança '+x.trust+'%</small><p>'+(a?MISSOES81[a.tipo||'observar'].nome+' em '+escapeText(cn(a.i))+' · volta em '+date(a.due)+' · risco '+a.risk+'%':'Livre em Brasília')+'</p></div>'+(a?btn('Resgatar','resgatar81('+k+')','link'):'')+'</article>'}).join('')+
 (q.reports.length?'<h3>Últimos retornos</h3>'+q.reports.slice(0,4).map(t=>'<article class="folha81">'+escapeText(t)+'</article>').join(''):'')
}
function novaMissao81(){
 if(!pronta81()||!livres81().length)return
 show('Nova missão','<p>O que o agente vai fazer?</p>'+Object.entries(MISSOES81).map(([k,t])=>'<button class="card tipo74" onclick="missao81=\''+k+'\';alvos81()"><strong>'+t.icone+' '+t.nome+' · '+t.custo+' bi</strong><span>'+t.frase+(t.risco?' Risco +'+t.risco+'%.':'')+'</span></button>').join(''))
}
function alvos81(alvo){
 const t=MISSOES81[missao81],ag=livres81(),l=neighbors.map((_,i)=>i).filter(i=>!annexed(i)&&!publicSafety().agents.some(a=>a.i===i)).sort((a,b)=>tension(b)-tension(a))
 escolherPaises72({titulo:t.nome,texto:'Escolha até '+ag.length+(ag.length>1?' países. Vai um agente para cada.':' país.')+' A missão dura dois meses.',lista:l,max:ag.length,marcados:alvo!=null?[alvo]:[],detalhe:i=>'Risco de ser pego '+risco81(i,ag[0])+'% · tensão '+tension(i)+'%',botao:n=>'Enviar '+n+(n>1?' agentes · ':' agente · ')+n*t.custo+' bi',ok:enviar81})
}
const risco81=(i,j)=>Math.min(92,risk(i,j)+MISSOES81[missao81].risco)
function enviar81(ids){
 const t=MISSOES81[missao81],ag=livres81(),q=publicSafety();ids=ids.slice(0,ag.length)
 if(!pronta81()||!canPay(ids.length*t.custo))return toast('Faltam recursos no Tesouro.')
 transfer(-ids.length*t.custo);ids.forEach((i,k)=>q.agents.push({agent:ag[k],i,due:s.m+2,risk:risco81(i,ag[k]),tipo:missao81}))
 Som.tocar('post');save('Missão iniciada')
}
function resgatar81(k){
 const q=publicSafety(),a=q.agents.find(a=>a.agent===k);if(!a)return
 show('Resgatar '+fieldAgents[k]+'?','<p>O agente volta agora, sem resultado e sem correr o risco de ser pego.</p>'+actions(btn('Deixar em campo','modal.close()'),btn('Trazer de volta','voltar81('+k+')','gold')))
}
function voltar81(k){const q=publicSafety();q.agents=q.agents.filter(a=>a.agent!==k);save(fieldAgents[k]+' voltou para casa')}
// Chamado na virada do mês, quando o agente retorna.
function resultado81(tipo,i,caught){
 const n=cn(i);if(caught){Diretor.notar('Um espião brasileiro foi pego em '+n+' em missão de '+MISSOES81[tipo].nome.toLowerCase()+'.',true);return 'Agente descoberto. O governo local protestou.'}
 if(tipo==='tecnologia'){s.science=clamp(s.science+5);return 'Projetos copiados. Ciência do Brasil +5.'}
 if(tipo==='influenciar'){s.countries[i][1]=clamp(s.countries[i][1]+8);return 'Gente importante passou a defender o Brasil. Apoio +8.'}
 if(tipo==='sabotar'){const c=strategy46().countries[i];if([1,2].includes(c.phase)){c.progress=Math.max(0,c.progress-40);if(!c.progress){c.phase=3;c.until=s.m}return 'O programa nuclear de '+n+' sofreu um atraso grande.'}world().stability[i]=clamp(world().stability[i]-10);return 'O governo de '+n+' perdeu estabilidade.'}
 return ''
}
function dossies81(){
 const i=counterpart,g=state49(),c=strategy46().countries[i],e=eixoDe64(i),b=blocos74().filter(b=>b.m.includes(i)),r=republic(),sat=orbit().reports.filter(x=>x.name===cn(i)).slice(0,2),h=[...g.briefs].reverse()
 return chooseCountry()+'<article class="dossie81"><small>CONFIDENCIAL</small><h3>'+escapeText(cn(i))+'</h3><p>'+escapeText(who37(i))+' · '+profiles46[c.profile]+'</p>'+meter('Tensão com o Brasil',tension(i))+
 (done(6)?'<dl><div><dt>Estabilidade</dt><dd>'+world().stability[i]+'%</dd></div><div><dt>Nuclear</dt><dd>'+stages46[c.phase]+'</dd></div><div><dt>Blocos</dt><dd>'+(b.map(b=>escapeText(b.nome)).join(', ')||(e?escapeText(e.nome):'Nenhum'))+'</dd></div></dl><p>'+escapeText(bilateral49(i))+'</p>':'<p>O resto do dossiê abre quando a ABIN estiver funcionando.</p>')+
 (sat.length?'<p><b>Sentinela:</b> '+escapeText(sat[0].text)+'</p>':noMundo130()&&ronda130().c[i]?'<p><b>Sentinela, '+date(ronda130().c[i].m)+':</b> '+escapeText(ronda130().c[i].t)+'.</p>':'')+'</article>'+
 btn('Pedir informe sobre '+escapeText(cn(i)),'report49(counterpart);persist();render()','gold wide')+(pronta81()&&livres81().length&&!annexed(i)?btn('Mandar agente para lá','missao81=\'observar\';alvos81('+i+')','wide'):'')+btn('Grupo reservado no WhatsApp','chat37(-41)','wide')+
 '<h3>Informes</h3>'+(h.map(h=>'<article class="folha81"><small>'+date(h.month)+' · '+(h.leak?'VAZOU':'RESERVADO')+'</small><h3>'+escapeText(cn(h.i))+'</h3><p>'+h.claim+'</p>'+(h.result?'<p><b>'+h.result+'</b></p>':btn('Verificar se é verdade','verify49('+g.briefs.indexOf(h)+')','wide'))+'</article>').join('')||'<p>Nenhum informe ainda.</p>')+
 (done(6)?'<h3>Investigar partido</h3><select id="dossier">'+optionsOf(partiesNames.map((n,k)=>[-k-1,n]))+'</select>'+btn('Consultar','readDossier()','wide'):'')
}
function casa81(){
 const r=republic(),v=r.shield>=s.m
 return (world().intrusion?intelPanel():'')+'<section class="escudo81 '+(v?'ligado81':'')+'"><i></i><div><strong>'+(v?'Protegido até '+date(r.shield):'Sem proteção')+'</strong><p>'+(v?'Vazamentos bloqueados e agentes mais seguros.':'Documentos podem vazar para a imprensa.')+'</p></div></section>'+
 (v||!done(6)?'':btn('Ligar contraespionagem · 2 bi','shield29()','gold wide'))+(state49().double>s.m?'<p>Agente duplo ativo até '+date(state49().double)+'. Verificar informes sai de graça.</p>':'')+
 (done(6)?'<h3>Operações da ABIN</h3>'+operations(6):spaceAccess(6))+'<h3>Arquivo secreto</h3>'+(r.briefs.map(b=>'<article class="folha81"><small>'+b.when+'</small><h3>'+escapeText(b.title)+'</h3><p>'+escapeText(b.text)+'</p></article>').join('')||'<p>Arquivo vazio.</p>')+sede80(6)
}
function montarEsp81(el){
 const q=publicSafety(),br=onde80(-1)
 if(!Plano80.vivo)Plano80.centrar(q.agents[0]?(br[0]+onde80(q.agents[0].i)[0])/2:br[0])
 Plano80.montar(el,{mar:'#030b08',grade:'#4dffa61a',borda:'#06140f',cor:i=>i===-1?'#1f7a52':i==null?'#0f221b':enemy(i)||tension(i)>=65?'#7d2323':tension(i)>=42?'#5b4a1c':'#15382b',
  desenhar(c,t,tela,w,h){
   const y0=(t*40)%h;c.fillStyle='#4dffa612';c.fillRect(0,y0,w,18)
   const [bx,by]=tela(...br);c.fillStyle='#4dffa6';c.beginPath();c.arc(bx,by,3.5,0,7);c.fill()
   for(const a of q.agents){
    const [x,y]=tela(...onde80(a.i)),k=(t*.25+a.agent*.3)%1,mx=(bx+x)/2,my=Math.min(by,y)-34
    c.strokeStyle='#4dffa666';c.setLineDash([3,5]);c.lineWidth=1.4;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(mx,my,x,y);c.stroke();c.setLineDash([])
    const u=1-k;c.fillStyle='#fff';c.beginPath();c.arc(u*u*bx+2*u*k*mx+k*k*x,u*u*by+2*u*k*my+k*k*y,2.4,0,7);c.fill()
    c.strokeStyle='#ff5d5d';c.beginPath();c.arc(x,y,5+(t*9+a.agent*4)%12,0,7);c.stroke();c.fillStyle='#ff5d5d';c.beginPath();c.arc(x,y,3.5,0,7);c.fill()
    c.font='700 11px monospace';c.textAlign='center';c.fillStyle='#d6ffe9';c.fillText(fieldAgents[a.agent].toUpperCase(),x,y+[-14,26,-27][a.agent])
   }
  },tocar(){return false},pais(i){if(i>=0){counterpart=i;ir80(ESP80,1)}}})
}
