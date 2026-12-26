const $=q=>document.querySelector(q),modal=$('dialog')
let tab=0,filter=0,layer=0,zoom=1,x=0,y=0,timer,proposal,install
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const btn=(t,f,c='')=>`<button class="${c}" onclick="${f}">${t}</button>`
const actions=(...buttons)=>'<div class="actions">'+buttons.join('')+'</div>'
const icon=i=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[i]}"/></svg>`
const meter=(title,n)=>`<div class="metric">${title}<b>${n}%</b></div><progress value="${n}" max="100"></progress>`
function toast(msg){
 if(/^(Pulso|Novo mês)\b/.test(msg)&&fundo115.on||!podeAviso115(msg))return
 if(modal.open||document.getElementById('palco72'))avisoNaFrente91(msg)
 if(device52&&!modal.open){
  const el=device52.host.querySelector('.flash52')
  el.textContent=msg;clearTimeout(el.timer);el.timer=setTimeout(()=>el.textContent='',3000);return
 }
 clearTimeout(timer);$('output').textContent=msg;timer=setTimeout(()=>$('output').textContent='',4000)}
function show(title,body){delete modal.dataset.conversation;modal.classList.toggle('folha61',!!device52||modal.open&&!!modal.querySelector('.handset'));modal.innerHTML='<div class="row"><h2>'+title+'</h2>'+btn('✕','modal.close()','plain')+'</div>'+body;modal.showModal();modal.scrollTop=0}
function go(t){if(t===4)return phoneHome();if(t===0&&modal.querySelector('.launcher51'))modal.close();if(t===28)return backstage48();$('output').textContent='';tab=t;filter=0;render();$('aside').scrollTop=0}
function save(msg,t=tab){
 modal.close();setupDev();persist();if(t===32||t===34)render();else if(t===23)desk(filter);else if(t===10&&tab===10)agencyTab(filter);else go(t)
 toast(msg)

}
function render(){
 const escrita=escrevendo91()
 desviar80();desviar88()
 abrirNoCelular()
 sync52()
 setupDev()
 initPulse()
 if(tab!==8)cards50.clear()
 const fresh=tab===8?s.unread:0
 if(fresh){s.unread=0;persist()}
 document.body.className=tab===0?'home':''
 $('header').innerHTML=`<h1><span>${charter().name?charter().flag:"★"}</span> ${charter().name||"MANDATO"}</h1>${pulseButton()}<div class="stats">${[['Aprovação',approval()+'%',5],['PIB',signed(s.gdp)+'%',5],['Tesouro',unlimited()?'∞ Livre':'R$ '+s.cash+' bi',6]].map(([t,n,j])=>btn('<small>'+t+'</small><strong>'+n+'</strong>','go('+j+')','plain')).join('')}</div><button class="timeControl" aria-label="Calendário" onclick="telaCal127()">${date(s.m)}<span id="countdown">${clockLabel()}</span></button>${btn('Avançar　›','telaAvancar127()','gold desktop')}`
 const navigation=['Mapa','Leis','Gabinete','Relações','Celular'].map((n,i)=>btn((i===4?'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 18H14"/></svg>':icon(i))+n+(i===2&&s.inbox.length?'<em>'+s.inbox.length+'</em>':''),'go('+i+')',tab===i||i===4&&[32,33,10,11].includes(tab)?'active':'')).join('')+nav86()
 paint50('navigation50',navigation)
 map()
 const pages=[cabinet,laws,cabinet,relations,launcher51,support,budget,diary,()=>pulse(fresh),advisor,agencyPage,...divisions.map(()=>devPage),safetyPage,null,shop,worldPage,republicPage,industryPage,null,servicePage,expansionPage,null,business44,strategyPage46,page49,section52,jobs51,pagina80]
 if(tab===0&&compact50.matches){updateBriefs();$('aside').replaceChildren();return}
 $('aside').innerHTML=(device52?'':tab===9?btn('‹ Gabinete','go(2)','link'):tab>4&&tab!==8?btn('‹ Celular','go(4)','link'):'')+pages[tab]()
 montar80();devolver91(escrita)
 if(tab===27&&filter===8)$('#rank37').onchange=()=>$('#scores37').innerHTML=scores37(value37('rank'))
}
// Keep the SVG and its paths alive across tab changes, zoom and state updates.
const compact50=matchMedia('(max-width:850px)')
let zoomTimer50,panFrame50,dirty50=false
function visible50(){
 return !device52&&!document.body.classList.contains('opening')&&(!compact50.matches||tab===0)
}
function motion50(){
 const svg=$('#world')
 if(!svg)return
 const pause=document.hidden||modal.open||!visible50()||!moving()
 if(svg.animationsPaused()!==pause)pause?svg.pauseAnimations():svg.unpauseAnimations()
 $('#atlas').classList.toggle('still50',pause)
}
new MutationObserver(motion50).observe(modal,{attributes:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',motion50)
compact50.addEventListener('change',()=>{
 if(tab===0&&visible50()&&!compact50.matches)render()
 else if(visible50()&&dirty50)map()
 else motion50()
})
function paint50(id,html){
 const node=document.getElementById(id)
 if(node.html50!==html){node.innerHTML=html;node.html50=html}
}
function cabinet(){
 if(s.fora?.tipo)return paginaFora()
 const tabs=['Todas','Agenda','Mensagens']
 return '<div class="row"><h2>Gabinete</h2>'+btn('Diário ›','go(7)','link')+'</div>'+faixaExige64()+faixaImperio74()+(linhaObjetivo()?'<div class="faixa61">'+linhaObjetivo()+'</div>':btn('Objetivo · Jogo livre','telaObjetivo()','link'))+'<div class="par61">'+btn('🕰 Linha do tempo','telaLinha115()')+btn('🏁 Encerrar mandato','telaEncerrar115()')+btn('🤝 Vice e partido','telaVice116()')+btn('🏛 Congresso','telaCongresso110()')+btn('🗓 Calendário'+(temChoque121()?' · escolha':''),temChoque121()?'telaAgenda121()':'telaCal127()')+btn('🎬 Gravar vídeo','gravar120()')+'</div>'+faixaCrise117()+faixa127()+sala103()+'<div class="assessor103">'+advisorLink()+'</div><div class="tabs" id="pautas103">'+tabs.map((v,i)=>btn(v+(i?'':' ('+s.inbox.length+')'),'filter='+i+';render()',filter===i?'active':'')).join('')+'</div>'+
 (s.safety.history.length?btn('Boletim · '+s.safety.history[0].admit+' prisões · '+s.safety.held+' em custódia','go(19)','card'):'')+
 (s.dev.scandal?btn('Denúncia · Controladoria','go(17)','card'):'')+
 (s.dev.invite?btn('Convite · '+neighbors[s.dev.invite.i][1],'go(18)','card'):'')+
 (done(6)?'<p>Inteligência • Próxima pauta • '+nextEvent(s.m+1)[1]+'.</p>':'')+
 (s.inbox.map(([source,title,body],i)=>{
  if(filter&&filter!==(source==='Agenda'?1:2))return ''
  return `<article><div class="row"><span class="eyebrow">${source==='Itamaraty'?'🌎':'●'}　${source}</span><small class="${urgente61(s.inbox[i])||source==='STF'?'urge61':''}">${textoPrazo(s.inbox[i])}</small></div><h3>${escapeText(title)}</h3><p>${escapeText(body)}</p>${btn(({Congresso:'Analisar proposta',Agenda:'Ver compromisso',STF:'Responder ao STF'})[source]||'Ler mensagem','eventView('+i+')','link')}　→</article>`
 }).join('')||'<p>Nenhuma pendência nesta aba.</p>')+recent()
}
function recent(){return s.log.length?'<article><span class="eyebrow">Última repercussão</span><h3>'+escapeText(s.log[0][1])+'</h3><p>'+escapeText(s.log[0][2])+'</p>'+btn('Abrir diário','go(7)','link')+'</article>':''}
function eventView(i){
 const [src,title,body,v,,idx]=s.inbox[i]
 if(src==='STF')return show('Contestação do STF','<p>'+(grupoSTF125(s.inbox[i]).length>1?'<b>O STF questiona '+grupoSTF125(s.inbox[i]).length+' leis do pacote.</b> '+escapeText(grupoSTF125(s.inbox[i]).map(l=>l.ideaTitle).join('; ')):escapeText(s.laws[idx].body))+'</p><p>Acatar suspende a medida. Insistir reduz o apoio das instituições em 20 pontos, do Congresso em 12 e do exterior em 10.</p>'+actions(btn('Acatar','court('+i+',false)','gold'),s.reg>=2?btn('Desafiar STF','court('+i+',true)','danger'):btn('Ver regime','modal.close();go(5)'))+(s.reg<2?'<p>Desafiar o STF exige um regime ditatorial nesta simulação.</p>':''))
 show(escapeText(title),'<p>'+escapeText(body)+'</p><small>Se aceitar</small><p>'+summary(v)+'</p><small>'+textoPrazo(s.inbox[i])+'. Sem resposta, o desgaste é seu.</small><br><small>Se recusar</small><p>'+summary(reject(v))+'</p>'+actions(btn(src==='Agenda'?'Confirmar':'Aprovar','resolveEvent('+i+',1)','gold'),btn(src==='Agenda'?'Reagendar':'Alterar','amend('+i+')'),btn(src==='Congresso'?'Vetar':'Recusar','resolveEvent('+i+',0)','danger')))
}
function reject(v){return v.map((n,i)=>i===0||i===8?0:-Math.sign(n)*Math.ceil(Math.abs(n)/2))}
function amend(i){
 const [src,title,body,v]=s.inbox[i]
 if(src==='Agenda'){markDecision(src,title,true);s.queue.push([s.m+1,title+' • Visita realizada',v]);s.inbox.splice(i,1);return save('Visita confirmada para o próximo mês.')}
 show('Alterar proposta','<p>'+escapeText(title)+'</p><label>Alcance da medida</label><input type="range" min="25" max="150" step="25" value="75" oninput="previewAmend('+i+')"><p id="impact"></p>'+actions(btn('Aprovar alteração','resolveEvent('+i+',2)','gold'),btn('Voltar','eventView('+i+')')))
 previewAmend(i)
}
function previewAmend(i){const n=+$('dialog input').value;proposal=s.inbox[i][3].map((x,j)=>j===8?round(x*n/100):Math.round(x*n/100));$('#impact').textContent=n+'% • '+summary(proposal)}
function resolveEvent(i,k){
 const entry=s.inbox[i]
 if(!entry||entry[0]==='STF')return
 if(skipAgenda(entry[1],s.m,entry[2])){
  cleanAgenda()
  return save('Pauta já decidida. Nenhum efeito reaplicado.')
 }
 const ref=s.inbox[i][7]
 if(ref&&k)for(const goal of socialState().promises)if(goal.issue===ref)goal.approved=true
 const [src,title,body,v,j]=s.inbox.splice(i,1)[0],effects=k===2?proposal:k?v:reject(v)
 markDecision(src,title,k)
 cleanAgenda()
 let law
 if(j!=null)s.safety.tension[j]=clamp(tension(j)+(k?-6:7))
 if(j!=null&&k)s.countries[j][3]=s.m
 if(j!=null)s.countries[j][1]=clamp(s.countries[j][1]+(k?8:-7))
 if(k&&src==='Congresso'){
  law={title,body,status:'Em vigor',address:'pending',v:effects}
  s.laws.push(law)
  s.queue.push([s.m+2,title+' • Avaliação da população',[0,effects[1],effects[2],effects[3],0,0,0,0,effects[8]]])
 }
 respond(title+(k?' • Aprovada':' • Recusada'),effects,law?{law}:{text:(k?'Aprovamos':'Recusamos')+' a proposta “'+title+'”. '+body})
 const repercussion=s.log[0][2]
 save('Decisão registrada • Aprovação '+approval()+'%');offerAddress(()=>show('Repercussão','<p>'+escapeText(repercussion)+'</p>'+meter('Aprovação popular',approval())+actions(btn('Ver Pulso','modal.close();go(8)'),btn('Continuar','modal.close()','gold'))))
}
function court(i,defy){
 if(defy&&s.reg<2)return
 const g=grupoSTF125(s.inbox.splice(i,1)[0]),l=g[0]
 if(defy){for(const x of g)x.status='Em vigor';respond('STF desafiado',[0,-6,-4,-7,4,-12,-10,-20,-.4],{text:'Mantemos em vigor a medida “'+l.title+'” apesar da contestação do STF.'})}
 else{repeal(l,'Suspensa pelo STF');for(const x of g.slice(1)){x.status='Suspensa pelo STF';apply(x.v.map((n,i)=>i?-n:0),'Pacote suspenso');if(x.ia)efeitoExterior(x,-1)}}
 save('Decisão registrada no diário')
}
function laws(){if(aba125)return paginaPacote125();return '<h2>Legislação</h2>'+abas125()+'<p>Escreva uma ideia e revise a minuta antes de decidir.</p>'+btn('🏛 Congresso'+(charter().house!==1&&pendentes110().length?' · negociar votos':''),'telaCongresso110()','wide')+actions(btn('＋ Criar lei','createLaw()','gold'),btn('Pronunciamento','speech()'))+btn('WhatsApp presidencial · '+expansion().unread,'hub37(1)','worldLink')+btn('Jornal da República','hub37(0)','link')+' '+advisorLink()+faixaLote125()+s.laws.map((l,i)=>i<s.laws.length-30&&!todas125?'':'<article><span class="eyebrow">'+l.status+'</span><h3>'+escapeText(l.title)+'</h3>'+(l.ementa?'<p>'+escapeText(l.ementa)+'</p><details class="read39"><summary>Texto integral</summary><div class="law39 pre">'+document39(l)+'</div></details>':'<p class="pre">'+escapeText(l.body)+'</p>')+extraLei110(l)+(l.status==='Em vigor'?btn('Revogar','confirmRevoke('+i+')','danger'):'')+'</article>').reverse().join('')+(s.laws.length>30&&!todas125?btn('Mostrar as '+s.laws.length+' leis','todas125=1;render()','wide'):'')}
function confirmRevoke(i){show('Revogar medida?','<p>Os efeitos diretos serão revertidos, exceto despesas e receitas anteriores.</p>'+btn('Revogar','repeal(s.laws['+i+'],\'Revogada\');save(\'Revogada\')','danger'))}
function estimate(){
 if(proposal.ia)return estimarIA()
 const id=+$('#theme').value,v=themes[id][2].map(x=>$('#reverse').selectedIndex?-x:x)
 Object.assign(proposal,{id,v,reverse:!!$('#reverse').selectedIndex,required:charter().house===2?65:50+Math.max(0,-v[5])})
 $('#impact').textContent=summary(v)+(charter().house===1?'':previsao110({...proposal,v,ideaTitle:themes[id][0],body:$('#idea')?.value||proposal.body}))
}
function submitLaw(decree){
 if(proposal.ia&&textoMudou())return recalcularLei()
 if(charter().house===1)decree=true
 const l=file39(decree)
 if(!l)return
 const duplicate=s.laws.find(other=>liveLaw(other)&&sameDraft(l,other))
 if(duplicate){
  return show('Medida já registrada','<p>'+escapeText(duplicate.title)+' · '+duplicate.status+'</p><p>O texto já está registrado. Nenhum custo adicional.</p>'+btn('Ver leis','modal.close();go(1)','gold'))
 }
 s.laws.push(l);largarRascunho()
 cleanAgenda()
 if(decree)decideLaw(l);else log(l.title,'Enviada para votação.',null,{law:null,text:'Enviamos a proposta à Câmara para votação. '+(l.body.length>600?l.ementa+' Texto integral em Leis.':l.body)})
 if(decree&&advisory()){save('Lei em vigor imediatamente.',1);return offerAddress()}
 save(decree?'Decreto publicado. O STF pediu uma resposta.':'Votação no próximo mês',decree?2:1)
 if(decree)offerAddress()
}
function speech(){
 if(s.speech===s.m)return toast('Você já falou à nação neste mês.')
 show('Pronunciamento','<p>Escolha o público prioritário. O grupo ganha 3 pontos de apoio e os demais perdem 1.</p><select>'+groups.slice(0,4).map(g=>'<option>'+g+'</option>').join('')+'</select><p><textarea rows="5" maxlength="1500" placeholder="Brasileiros e brasileiras…"></textarea></p>'+btn('Publicar no diário','publish()','gold'))
}
function publish(){
 const t=$('dialog textarea').value.trim();if(!t)return toast('Escreva o que você vai dizer ao país.')
 s.speech=s.m;respond('Pronunciamento • '+t,[0,...[0,1,2,3].map(i=>i===$('dialog select').selectedIndex?3:-1),0,0,0,0]);save('Pronunciamento publicado',7)
}
function relations(){
 return '<h2>Relações exteriores</h2>'+(s.fora?'':faixaExige64())+'<div class="par61">'+btn('♛ Império','telaImperio()','gold')+btn('✈ Viajar','telaViagem()','gold')+'</div>'+'<div class="par61">'+btn('🌍 Histórias do mundo'+(tramas118().some(t=>t.achou&&!t.agiu)?' · 1 segredo':''),'telaTramas118()')+btn('🏛 Convocar conferência','telaConf119()')+'</div>'+btn('O que os países querem','telaPlanos()','wide')+btn('Defesa · bases e alianças','foreignList()','card')+btn('Mundo Vivo · Mercado e alianças','go(22)','worldLink')+btn('Espionagem','launch51(8)','link')+btn('Encontros presidenciais','go(18)','link')+meter('Apoio mundial',s.a[5])+'<p>Escolha um país para negociar.</p><select aria-label="Região diplomática" onchange="filter=+this.value;render()">'+areas.map((n,i)=>'<option value="'+i+'" '+(filter===i?'selected':'')+'>'+n+'</option>').join('')+'</select>'+neighbors.map(([,n],i)=>!inZone(i,filter)?'':btn('<div class="row">'+n+'<b>PIB '+signed(s.countries[i][0])+'%</b></div>'+meter('Apoio',s.countries[i][1]),'partner('+i+')','card')).join('')
}
function partner(i){
 if(annexed(i))return forceDetail(i)
 const c=s.countries[i]
 show(neighbors[i][1],'<div class="capa89">'+bandeira89(i)+avatar38(i)+'<div><strong>'+escapeText(nome89(i))+'</strong><small>'+opiniao70(i)+' · apoio '+c[1]+'%</small></div></div>'+(s.fora||!podeIr73(i)?'':btn('✈ Viajar para lá','telaViagem('+i+')','gold wide'))+(podeImpor(i)?btn('Impor condição','telaImpor('+i+')','wide'):'')+([1,2,6,7,8,9,10,11,12].includes(layer)?'<p>'+$('#atlas select').selectedOptions[0].textContent+' · '+metric44(i)+'</p>':'')+contactButton(i)+btn('Defesa · bases e alianças','foreignCommand('+i+')','worldLink')+btn('Mercado e alianças','modal.close();counterpart='+i+';go(22);worldTab(1)','link')+(blocked(i)?'<p>Embargo ativo</p>':c[3]===s.m?'<b>Acordo firmado neste mês</b>':btn('Negociar acordo','bilateral('+i+')','gold wide'))+meter('Apoio ao Brasil',c[1])+meter('Tensão política',tension(i))+'<p>PIB '+signed(c[0])+'% • Uma missão custa R$ 3 bi, reduz a tensão em 12, aumenta o apoio em 8 pontos e estimula o comércio.</p>'+(enemy(i)?'Guerra em andamento':c[2]===s.m?'Missão já realizada neste mês.':btn('Enviar missão','mission('+i+')','gold')))
}
function mission(i){if(enemy(i))return;remember37(i,1,'Missão comercial');s.safety.tension[i]=clamp(tension(i)-12);let c=s.countries[i];c[2]=s.m;c[1]=clamp(c[1]+8);c[0]=round(c[0]+.2);respond('Missão • '+neighbors[i][1],[-3,0,2,0,0,0,1,0,.1],{text:'Enviamos uma missão comercial para ampliar as trocas com '+neighbors[i][1]+'.'});save('Acordo firmado')}
function support(){
 return '<h2>Governo e apoio</h2>'+btn('Instituições democráticas · '+s.a[6]+'% · Como melhorar','trust44()','gold wide')+'<article><h3>'+regimes[s.reg]+'</h3><p>Economia '+economies[s.eco].toLowerCase()+'</p>'+btn('Mudar governo','government()')+'</article>'+meter('Aprovação popular',approval())+groups.map((n,i)=>meter(n,s.a[i])+(i===6?btn('Entender e recuperar apoio','trust44()','link'):'')).join('')+meter('Segurança pública',s.security)+meter('Ciência e inovação',s.science)+recent()
}
function government(){
 if(s.changed===s.m)return toast('Nova mudança disponível no mês seguinte.')
 show('Modelo de governo','<label>Regime político</label><select id="reg">'+regimes.map((n,i)=>'<option '+(i===s.reg?'selected':'')+'>'+n+'</option>').join('')+'</select><label>Economia</label><select id="eco">'+economies.map((n,i)=>'<option '+(i===s.eco?'selected':'')+'>'+n+'</option>').join('')+'</select><p>Concentrar poder reduz o apoio externo e institucional e fortalece as forças de segurança. Na ditadura, você pode desafiar o STF. No regime de mão de ferro, o STF só se manifesta no Pulso e as contestações pendentes deixam de bloquear o governo. Os modelos econômicos alteram a receita e o apoio social.</p><p id="cost"></p>'+btn('Confirmar mudança','changeGov()','gold'))
 $('#reg').onchange=$('#eco').onchange=govCost;govCost()
}
function govCost(){
 const r=$('#reg').selectedIndex-s.reg,e=$('#eco').selectedIndex,j=[0,-1,1,2][e]-[0,-1,1,2][s.eco]
 const v=[0,4*j-r*2,-4*j,2*j-r*4,5*r,-4*r,-6*r,-12*r,round(-j*.2)]
 $('#cost').textContent=summary(v)+' • Receita base R$ '+(29+[0,2,-1,-2][e])+' bi/mês';return v
}
function changeGov(){const v=govCost();delete s.mandato;s.reg=$('#reg').selectedIndex;s.eco=$('#eco').selectedIndex;s.changed=s.m;respond(regimes[s.reg]+' • '+economies[s.eco],v,{text:'O Brasil adota o regime '+regimes[s.reg]+' e o modelo econômico '+economies[s.eco]+'.'});releaseCourtCases();save('Modelo alterado')}
function budget(){
 return '<h2>Orçamento</h2>'+btn('Agências federais ›','go(10)','link')+'<p>'+(unlimited()?'Dinheiro ilimitado ativo. O saldo projetado é apenas informativo.':'Valores mensais em bilhões de reais. O Tesouro cobre déficits até entrar em dívida.')+'</p><article><div class="row">Receita <b>R$ '+income()+' bi</b></div><div class="row">Gestão nacional <b>'+signed(devNet())+' bi</b></div><div class="row">Saldo projetado <b id="net">'+signed(balance())+' bi</b></div>'+sectors.map((n,i)=>'<label class="row">'+n+'<b id="v'+i+'">'+s.budget[i]+' bi</b></label><input aria-label="'+n+'" type="range" min="0" max="15" value="'+s.budget[i]+'" oninput="budgetPreview()">').join('')+actions(btn('Salvar orçamento','setBudget()','gold'))+'</article><h2>Projetos nacionais</h2><p>Os projetos usam a verba da área. Dobrar o mínimo dobra o ritmo.</p>'+projects.map(([n,d,need,min],i)=>'<article><span class="eyebrow">'+sectors[i]+' · Mínimo '+min+' bi/mês</span><h3>'+n+'</h3><p>'+d+'</p>'+(done(i)?'<b>Concluído</b>':s.running.includes(i)?meter(s.budget[i]<min?'Pausado por falta de verba':'Em andamento',Math.floor(s.progress[i]/need*100)):btn('Iniciar projeto','start('+i+')'))+'</article>').join('')
}
function budgetPreview(){const a=Array.from(document.querySelectorAll('aside input'),(el,i)=>{$('#v'+i).textContent=el.value+' bi';return +el.value});$('#net').textContent=signed(income()+devNet()-a.reduce((a,b)=>a+b))+' bi';return a}
function setBudget(){
 const old=s.budget
 s.budget=budgetPreview()
 const changes=s.budget.map((n,i)=>n===old[i]?'':sectors[i]+' '+signed(n-old[i])+' bi').filter(Boolean)
 if(!changes.length)return toast('O orçamento não mudou.')
 s.budgetChange=changes.join(' · ')
 log('Orçamento alterado',s.budgetChange+'. Saldo previsto '+signed(balance())+' bi/mês',null,{});save('Orçamento salvo')}
function start(i){if(budgetPreview().some((n,j)=>n!==s.budget[j]))return toast('Salve o orçamento antes de iniciar.');s.running.push(i);setupDev();log(projects[i][0]+' • Projeto iniciado','A presidência destinou R$ '+s.budget[i]+' bi por mês à área de '+sectors[i]+'.');persist();render();toast(s.budget[i]<projects[i][3]?'Projeto iniciado. Aumente a verba da área.':'Projeto iniciado')}
function diary(){return '<h2>Diário oficial</h2>'+(s.log.map(([d,t,b])=>'<article><small>'+d+'</small><h3>'+escapeText(t)+'</h3><p>'+escapeText(b)+'</p></article>').join('')||'<p>As decisões aparecerão aqui.</p>')}
function advance(auto=false){
 if(!s.fora?.tipo&&s.inbox.some(e=>e[0]==='STF')){go(2);return toast('Responda ao STF antes de avançar.')}
 s.remaining=monthSeconds()
 month();Som.tocar(approval()<33&&!s.fora?'multidao':'mes')
 if(auto){
  const scroll=$('aside').scrollTop
  persist()
  render()
  $('aside').scrollTop=scroll
  toast(date(s.m)+' • '+s.log[0][2])
  offerAddress()
  return
 }
 save('Novo mês • '+date(s.m),0)
 const balanceText=s.log[0][2]
 offerAddress(()=>show(date(s.m),capa103()+'<p>'+escapeText(balanceText)+'</p>'+s.log.slice(1).filter(l=>l[0]===date(s.m)).map(l=>'<p>'+escapeText(l[1])+'</p>').join('')+actions(btn('Gabinete','modal.close();go(2)','gold'),btn('Pulso ('+s.unread+')','modal.close();go(8)'),btn('Mapa','modal.close()'))))
}

function modSettings(){
 show('MODs','<article><span class="eyebrow">Somente nesta partida</span><h3>∞ Dinheiro ilimitado</h3><p>Faça investimentos mesmo sem saldo. O Brasil vira uma das maiores potências do mundo e pode impor condições a outros países. Receitas, despesas e dívida ficam suspensas. Os prazos e as consequências políticas continuam valendo.</p><p>Saldo '+(unlimited()?'preservado':'atual')+' de R$ '+s.cash+' bi. Ao desligar, os gastos mensais voltam a valer e você mantém o que construiu.</p>'+btn(unlimited()?'Desativar dinheiro ilimitado':'Ativar dinheiro ilimitado','toggleMoney()','gold wide')+'</article>')
}
function toggleMoney(){
 s.mods={...s.mods,money:!unlimited()}
 save(unlimited()?'Dinheiro ilimitado ativado':'Tesouro normal restaurado')
}
