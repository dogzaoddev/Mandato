// Calendário: cada mês tem quatro semanas. Dá para marcar viagem, reunião e lembrete, e a Maya avisa na hora.
const MESES127=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro']
const RITMOS127=[[180,'Rápido','45 segundos por semana'],[480,'Normal','2 minutos por semana'],[1200,'Devagar','5 minutos por semana'],[3600,'Bem devagar','15 minutos por semana'],[0,'Manual','Só avança quando você manda']]
const sem127=()=>s.sem||1,abs127=(m=s.m,w=sem127())=>m*4+w-1
const quando127=(m,w)=>'semana '+w+' de '+MESES127[m%12]+(Math.floor(m/12)!==Math.floor(s.m/12)?' de '+(2027+Math.floor(m/12)):'')
const comps127=()=>vida().comp??=[]
const abertos127=()=>comps127().filter(c=>c.st==='marcado').sort((a,b)=>abs127(a.m,a.w)-abs127(b.m,b.w))
const hoje127=()=>s?.vida&&!s.fora?abertos127().filter(c=>abs127(c.m,c.w)===abs127()):[]
const aoPais127=i=>({a:'à ',o:'ao ',os:'aos ',as:'às '}[art118(i)]||'a ')+cn(i)
const nomeC127=c=>c.t||(c.tipo==='viagem'?'Viagem '+aoPais127(c.i):'Reunião com '+who37(c.i).split(' · ')[0])
const icoC127=c=>c.ico||({viagem:'✈️',reuniao:'🤝',nota:'📌'})[c.tipo]
// ---- Relógio das semanas ----
function relogio127(){
 const S=monthSeconds();if(!S)return
 const w=Math.max(1,Math.min(4,4-Math.floor((s.remaining-.001)/(S/4))))
 while(sem127()<w){if(!segura127())return;viraSemana127(sem127()+1)}
}
// Um compromisso desta semana nunca passa em branco com o relógio andando: o jogo pergunta antes.
function segura127(){
 const c=hoje127().find(c=>c.tipo!=='nota'&&!c.deixa);if(!c)return true
 const S=monthSeconds();if(S)s.remaining=Math.max(s.remaining,Math.ceil(S*(4-sem127())/4))+1
 if(!modal.open&&!$('#palco72')&&!device52)pergunta127(c,'relogio');return false
}
function pergunta127(c,depois){
 const o=(n,x,f)=>btn('<strong>'+n+'</strong><small>'+x+'</small>',f)
 show('A semana está acabando','<div class="chama96">'+avatar38(c.i??-5)+'<p><b>'+icoC127(c)+' '+escapeText(nomeC127(c))+'</b>Está marcado para esta semana, e você ainda não foi.</p></div><div class="saidas92">'+o(c.tipo==='viagem'?'✈ Viajar agora':'🤝 Começar agora','O tempo fica parado enquanto isso.','fazer127('+c.id+')')+o('📅 Remarcar','Em cima da hora, a pessoa sente.','telaMarca127({id:'+c.id+'})')+o('🚪 Não ir','Quem ficou esperando vai lembrar.','falta127('+c.id+",'"+depois+"')")+'</div>')
}
function viraSemana127(w){s.sem=w;novaSemana127();persist();if(tab===0&&visible50()&&!modal.open)render()}
function novaSemana127(){
 if(!s.vida||s.fora)return
 const n=abs127()
 for(const c of abertos127()){const a=abs127(c.m,c.w);if(a<n)perdeu127(c)
  else if(a===n&&!c.hoje){c.hoje=1;avisa127(c,true)}
  else if(a===n+1&&!c.vesp){c.vesp=1;avisa127(c,false)}}
 comps127().splice(0,Math.max(0,comps127().length-80))
}
function avisa127(c,hoje){
 const n=nomeC127(c),v=c.tipo==='viagem'
 if(c.tipo==='nota'){if(hoje)puxarAssunto(-5,['📌 Você pediu para eu lembrar: '+c.t+'.','É nesta semana.'],null,'urgente');if(hoje)c.st='feito';return}
 puxarAssunto(-5,hoje?v?['Mala pronta? É nesta semana: '+n[0].toLowerCase()+n.slice(1)+' ✈️',c.meta?'O combinado é '+METAS73[c.meta].toLowerCase()+'.':'Me diz o que você quer de lá.','Deixei o botão aqui embaixo. Quando quiser, decola.']:[n+' é nesta semana.',c.sobre?'O assunto: '+c.sobre:'Já deixei a sala pronta.','É só tocar em começar.']:v?['Semana que vem tem '+n[0].toLowerCase()+n.slice(1)+'.',c.prep?'Já está tudo preparado.':'Quer deixar o objetivo e quem vai junto já escolhidos? Quem prepara negocia melhor.']:['Só lembrando: semana que vem tem '+n[0].toLowerCase()+n.slice(1)+'.'],null,'urgente')
}
function perdeu127(c){
 c.st='perdido';if(c.tipo==='nota')return
 const n=nomeC127(c),i=c.i
 if(i>=0){s.countries[i][1]=clamp(s.countries[i][1]-6);s.safety.tension[i]=clamp(tension(i)+5);remember37(i,-2,'Presidente faltou ao encontro marcado');recordNews('Cadeira vazia em '+cn(i),lid118(i)+' esperou, e o presidente do Brasil não apareceu.','country'+i,'Mundo Vivo')}
 else for(const j of c.com||[i])mexeC127(j,-6)
 ;(vida().memoria[i]??=[]).unshift('Ele marcou comigo para '+quando127(c.m,c.w)+' e não apareceu.')
 fato('Faltou: '+n);Diretor.notar('O presidente faltou a um compromisso: '+n+'.',i>=0);puxarAssunto(-5,['Você não foi. '+n+'.','Ficou chato. Falei que surgiu uma emergência, mas ninguém engoliu.'],null,'urgente')
}
function mexeC127(i,n){
 if(ministro62(i)&&pessoa62(i))pessoa62(i).loyalty=clamp(pessoa62(i).loyalty+n);else if(dep110(i)){const d=cam110().d[kDep110(i)];d.af=clamp(d.af+n)}
 else if(gov87(i))mexePovo87(ufGov87(i),Math.sign(n)*2);else if(creator53(i))shift53(-60-i,n);else if(vicep116(i)){const o=i===ID116?vice116():partido116();o.af=clamp(o.af+n)}
 vida().humor[i]=entre((vida().humor[i]||0)+Math.sign(n)*2,-10,10)
}
function falta127(id,depois=''){const c=comps127().find(c=>c.id===id);if(!c)return;c.deixa=1;persist();modal.close();if(depois==='avanca')avancaSemana127();else if(depois==='mes')advance()}
// ---- Avançar ----
function avancaSemana127(){
 const c=hoje127().find(c=>c.tipo!=='nota'&&!c.deixa);if(c)return pergunta127(c,'avanca')
 if(sem127()>=4)return advance()
 const S=monthSeconds(),w=sem127()+1;if(S)s.remaining=Math.round(S*(5-w)/4)
 modal.open&&modal.close();viraSemana127(w);Som.tocar('mes');go(tab===4||tab===32?0:tab);toast(quando127(s.m,w)[0].toUpperCase()+quando127(s.m,w).slice(1))
}
function avancaMes127(){modal.open&&modal.close();const c=hoje127().find(c=>c.tipo!=='nota'&&!c.deixa)||abertos127().find(c=>c.m===s.m&&c.tipo!=='nota'&&!c.deixa);if(c&&abs127(c.m,c.w)===abs127())return pergunta127(c,'mes');if(c)return ate127();advance()}
// Pula o tempo parado e para no próximo compromisso, ou antes, se algo pedir decisão.
function ate127(){
 const c=abertos127().find(c=>abs127(c.m,c.w)>abs127());if(!c)return toast('Nenhum compromisso pela frente.')
 modal.open&&modal.close();const alvo=abs127(c.m,c.w);let p=''
 while(abs127()<alvo){
  if(s.fora||hoje127().some(c=>c.tipo!=='nota'&&!c.deixa))break
  if(sem127()<4){s.sem++;novaSemana127();continue}
  if(s.inbox.some(e=>e[0]==='STF')){p='O STF pediu uma resposta.';break}
  if(Object.keys(exige64()).length||cpi117()&&!cpi117().dec||world().challenge===s.m+1){p='Tem uma decisão importante neste mês.';break}
  s.remaining=monthSeconds();month()
 }
 const S=monthSeconds();if(S)s.remaining=Math.round(S*(5-sem127())/4)
 persist();go(0);Som.tocar('mes');p?toast('Parei em '+quando127(s.m,sem127())+'. '+p):telaCal127()
}
function telaAvancar127(){
 const c=abertos127().find(c=>abs127(c.m,c.w)>abs127()),o=(n,x,f,g='')=>btn('<strong>'+n+'</strong><small>'+x+'</small>',f,g)
 show('Avançar','<p>Agora é a <b>'+quando127(s.m,sem127())+'</b>.</p><div class="saidas92">'+o('Semana ›',sem127()<4?'Vai para a semana '+(sem127()+1)+'.':'Fecha o mês e começa '+MESES127[(s.m+1)%12]+'.','avancaSemana127()')+o('Mês ››','Direto para '+MESES127[(s.m+1)%12]+'.','avancaMes127()')+(c?o('Até o compromisso ›››',icoC127(c)+' '+escapeText(nomeC127(c))+', '+quando127(c.m,c.w)+'.','ate127()'):'')+'</div>'+btn('🗓 Abrir o calendário','telaCal127()','wide'))
}
// ---- Tela ----
let mes127=null
function fixos127(m){
 const l=[],p=s.fora?0:pendentes110().length
 if(m===s.m&&p)l.push([4,'🗳 '+(p>1?p+' leis em votação':'Votação: '+pendentes110()[0].title)])
 if(m===s.m&&cpi117())l.push([4,'🔎 Crise: '+FASES117[cpi117().f]]);if(world().challenge===m+1||world().challenge===m)l.push([4,'⚖️ Votação de afastamento'])
 for(const [i,e] of Object.entries(exige64()))if(e.ate===m)l.push([4,'⚠️ Prazo de '+cn(+i)])
 const o=objetivo();if(o?.prazo&&!o.acabou&&o.inicio+o.prazo===m)l.push([4,'🎯 Prazo do teu objetivo'])
 return l
}
function telaCal127(m=null){
 mes127=Math.max(s.m,m??s.m);const M=mes127,F=fixos127(M),A=abertos127().filter(c=>c.m===M),P=comps127().filter(c=>c.m===M&&c.st!=='marcado'&&c.tipo!=='nota'),r=RITMOS127.find(r=>r[0]===monthSeconds())
 show('Calendário','<div class="nav127"><button aria-label="Mês anterior" '+(M<=s.m?'disabled':'')+' onclick="telaCal127('+(M-1)+')">‹</button><strong>'+MESES127[M%12]+' de '+(2027+Math.floor(M/12))+'</strong><button aria-label="Próximo mês" onclick="telaCal127('+(M+1)+')">›</button></div><div class="cal127">'+[1,2,3,4].map(w=>{const agora=M===s.m&&w===sem127(),foi=M===s.m&&w<sem127();return '<section class="'+(agora?'agora127':foi?'foi127':'')+'"><header><b>Semana '+w+'</b>'+(agora?'<em>agora</em>':foi||s.fora?'':'<button onclick="telaMarca127({m:'+M+',w:'+w+'})">＋ Marcar</button>')+'</header>'+F.filter(f=>f[0]===w).map(f=>'<p>'+escapeText(f[1])+'</p>').join('')+P.filter(c=>c.w===w).map(c=>'<p class="fim127">'+({feito:'✓',perdido:'✕ faltou ·',cancelado:'— cancelado ·'})[c.st]+' '+escapeText(nomeC127(c))+'</p>').join('')+A.filter(c=>c.w===w).map(cartaoC127).join('')+'</section>'}).join('')+'</div>'+
 (M===s.m?'<div class="par61">'+btn('Semana ›','avancaSemana127()')+btn('Mês ››','avancaMes127()')+'</div>':'')+(abertos127().some(c=>abs127(c.m,c.w)>abs127())?btn('Ir até o próximo compromisso','ate127()','gold wide'):'')+(s.fora?'':btn('⏱ Tempo: '+(r?r[1]+' · '+r[2]:'ajustar'),'clockSettings()','wide')+btn('⚖️ Dividir meu tempo do mês','telaAgenda121()','link wide')))
}
const cartaoC127=c=>{const h=abs127(c.m,c.w)===abs127();return '<article class="comp127"><div>'+(c.i!=null?avatar38(c.i):'')+'<p><b>'+icoC127(c)+' '+escapeText(nomeC127(c))+'</b>'+(c.tipo==='viagem'?'<small>'+(c.meta?escapeText(METAS73[c.meta]):'Sem objetivo ainda')+(c.leva&&s.dev.staff[c.leva]?' · com '+escapeText(s.dev.staff[c.leva].name):'')+(c.prep?' · preparada':'')+'</small>':c.sobre?'<small>'+escapeText(c.sobre)+'</small>':'')+'</p></div><div class="bots127">'+(h&&c.tipo!=='nota'?btn(c.tipo==='viagem'?'✈ Viajar agora':'Começar agora','fazer127('+c.id+')','gold'):'')+(!h&&c.tipo==='viagem'?btn(c.prep?'Rever preparo':'Preparar','prepara127('+c.id+')'):'')+btn('Remarcar','telaMarca127({id:'+c.id+'})')+btn('Cancelar','cancela127('+c.id+')','link')+'</div></article>'}
const cartoes127=()=>hoje127().filter(c=>c.tipo!=='nota').map(c=>'<div class="acordo60"><small>Nesta semana</small><b>'+icoC127(c)+' '+escapeText(nomeC127(c))+'</b><div>'+btn(c.tipo==='viagem'?'✈ Viajar agora':'Começar','fazer127('+c.id+')')+btn('Remarcar','telaMarca127({id:'+c.id+'})')+'</div></div>').join('')
const faixa127=()=>{const c=hoje127().find(c=>c.tipo!=='nota');return c?btn('<b>'+icoC127(c)+' '+escapeText(nomeC127(c))+'</b><br><small>É nesta semana. Toque para '+(c.tipo==='viagem'?'viajar':'começar')+'.</small>','fazer127('+c.id+')','card exige64'):''}
// ---- Marcar ----
const contatos127=()=>[...contatosFam95(),-1,-2,-3,-4,...contatosMinistros(),...(monarquia()?[]:[ID116]),IP116,...DEP110.map((_,k)=>idDep110(k)),...provinces.map((_,k)=>idGov87(k)),...voices53.map((_,k)=>contact53(k))].filter(i=>!muted49(i))
function telaMarca127(o={}){
 if(s.fora)return toast('Só quem governa tem esta agenda.')
 const c=o.id!=null?comps127().find(x=>x.id===o.id):null,d={tipo:'viagem',m:s.m,w:Math.min(4,sem127()+1),...c,...o};if(!c&&abs127(d.m,d.w)<=abs127()&&!o.w){d.m=s.m+(sem127()>=4?1:0);d.w=sem127()>=4?1:sem127()+1}
 if(c&&o.m==null){const n=abs127()+1;d.m=Math.floor(n/4);d.w=n%4+1}
 const op=(v,t,q)=>'<option value="'+v+'" '+(v===q?'selected':'')+'>'+escapeText(t)+'</option>',P=neighbors.map((n,i)=>[n[1],i]).filter(([,i])=>podeIr73(i)).sort((a,b)=>a[0].localeCompare(b[0],'pt-BR'))
 show(c?'Remarcar':'Marcar','<form id="f127" onsubmit="event.preventDefault();confirma127('+(c?c.id:'null')+')">'+(c?'<p><b>'+icoC127(c)+' '+escapeText(nomeC127(c))+'</b></p>':'<label for="tipo127">O quê</label><select id="tipo127" onchange="troca127()">'+op('viagem','✈️ Viagem de Estado',d.tipo)+op('reuniao','🤝 Reunião',d.tipo)+op('nota','📌 Lembrete meu',d.tipo)+'</select><div data-t="viagem"><label for="pais127">Para onde</label><select id="pais127">'+P.map(([n,i])=>op(i,(convidado73(i)?'✉ ':'')+n,d.tipo==='viagem'?d.i:null)).join('')+'</select><label for="meta127">O que você busca</label><select id="meta127">'+Object.entries(METAS73).filter(([k])=>k!=='bloco'||blocos74().length).map(([k,t])=>op(k,t,d.meta)).join('')+'</select></div><div data-t="reuniao"><label for="quem127">Com quem</label><select id="quem127"><optgroup label="No Brasil">'+contatos127().map(i=>op(i,who37(i),d.tipo==='reuniao'?d.i:null)).join('')+'</optgroup><optgroup label="Presidentes, por vídeo">'+P.map(([n,i])=>op(i,n+' · '+lid118(i),d.tipo==='reuniao'?d.i:null)).join('')+'</optgroup></select><label for="sobre127">Assunto</label><input id="sobre127" maxlength="120" placeholder="Ex.: verba da saúde" value="'+escapeText(d.sobre||'')+'"></div><div data-t="nota"><label for="nota127">Lembrar de</label><input id="nota127" maxlength="120" placeholder="Ex.: cobrar a obra do Norte"></div>')+
 '<div class="data127"><label>Mês<select id="mes127">'+Array.from({length:18},(_,k)=>op(s.m+k,MESES127[(s.m+k)%12]+' de '+(2027+Math.floor((s.m+k)/12)),d.m)).join('')+'</select></label><label>Semana<select id="sem127s">'+[1,2,3,4].map(w=>op(w,'Semana '+w,d.w)).join('')+'</select></label></div><button class="gold wide">'+(c?'Remarcar':'Marcar')+'</button></form>'+btn('Voltar','telaCal127()','link wide'))
 if(!c)troca127()
}
function troca127(){const t=$('#tipo127')?.value;modal.querySelectorAll('[data-t]').forEach(d=>d.hidden=d.dataset.t!==t)}
function confirma127(id){
 const m=+$('#mes127').value,w=+$('#sem127s').value;if(abs127(m,w)<abs127())return toast('Essa semana já passou.')
 if(id!=null){remarca127(id,m,w);return telaCal127(m)}
 const tipo=$('#tipo127').value,o={tipo,m,w,...(tipo==='viagem'?{i:+$('#pais127').value,meta:$('#meta127').value}:tipo==='reuniao'?{i:+$('#quem127').value,sobre:limpo($('#sobre127').value,120)}:{t:limpo($('#nota127').value,120)})}
 if(tipo==='nota'&&!o.t)return $('#nota127').focus()
 const j=ocupada127(o);if(j&&!confirma127.sim){return show('Semana ocupada','<p>Na '+quando127(m,w)+' você já tem <b>'+escapeText(nomeC127(j))+'</b>. Dá para fazer os dois, mas vai cansar.</p>'+actions(btn('Marcar mesmo assim',''),btn('Escolher outra data','telaMarca127('+JSON.stringify(o).replaceAll('"','&quot;')+')','gold'))),modal.querySelector('.actions button').onclick=()=>{o.dobro=1;marca127(o);telaCal127(m)}}
 marca127(o);telaCal127(m)
}
const ocupada127=o=>o.tipo==='nota'?null:abertos127().find(c=>c.id!==o.id&&c.tipo!=='nota'&&c.m===o.m&&c.w===o.w)
function marca127(o){
 const v=vida(),igual=abertos127().find(c=>c.tipo===o.tipo&&c.i===o.i&&o.i!=null&&c.prog===o.prog);if(igual){remarca127(igual.id,o.m,o.w,true);Object.assign(igual,o.meta?{meta:o.meta}:{});return igual}
 const c={...o,id:v.serieComp=(v.serieComp||0)+1,st:'marcado',em:abs127()};if(o.dobro)pessoal95().energia=clamp(pessoal95().energia-6);comps127().push(c)
 if(abs127(c.m,c.w)===abs127())c.hoje=1;if(abs127(c.m,c.w)===abs127()+1)c.vesp=1
 fato('Marcou: '+nomeC127(c)+', '+quando127(c.m,c.w));if(c.tipo==='viagem'){const n=abs127(c.m,c.w)-abs127();if(n>=2){s.countries[c.i][1]=clamp(s.countries[c.i][1]+1);remember37(c.i,1,'Brasil marcou uma visita')}}
 persist();toast('🗓 '+nomeC127(c)+' · '+quando127(c.m,c.w));return c
}
function remarca127(id,m,w,quieto=false){
 const c=comps127().find(c=>c.id===id);if(!c)return;const perto=abs127(c.m,c.w)-abs127()<=0,n=c.rem=(c.rem||0)+1;Object.assign(c,{m,w,st:'marcado'});delete c.hoje;delete c.vesp;delete c.deixa
 if(abs127(m,w)===abs127())c.hoje=1
 if((perto||n>2)&&c.tipo!=='nota'){if(c.i>=0)s.countries[c.i][1]=clamp(s.countries[c.i][1]-2);else mexeC127(c.i,-2)}
 fato('Remarcou: '+nomeC127(c)+' para '+quando127(m,w));persist();if(!quieto)toast('🗓 Remarcado: '+quando127(m,w))
}
function cancela127(id,quieto=false){
 const c=comps127().find(c=>c.id===id);if(!c)return;const perto=abs127(c.m,c.w)-abs127()<=2;c.st='cancelado'
 if(c.tipo!=='nota'){const n=perto?-4:-1;if(c.i>=0){s.countries[c.i][1]=clamp(s.countries[c.i][1]+n);remember37(c.i,-1,'Brasil cancelou um encontro')}else mexeC127(c.i,n)}
 fato('Cancelou: '+nomeC127(c));persist();if(!quieto){telaCal127(c.m);toast('Cancelado'+(perto&&c.tipo!=='nota'?'. Em cima da hora, pegou mal.':''))}
}
// ---- Preparar e fazer ----
function prepara127(id){const c=comps127().find(c=>c.id===id);if(!c)return;mala73={rota:[c.i],meta:c.meta||'amizade',leva:c.leva||'',presente:c.presente||0,presentes:c.presentes||PRESENTES73.slice().sort(()=>Math.random()-.5).slice(0,3),comp:id,guarda:1};arrumarMala73()}
function guardaMala127(){const m=mala73,c=comps127().find(c=>c.id===m?.comp);if(!c)return;Object.assign(c,{meta:m.meta,leva:m.leva,presente:m.presente,presentes:m.presentes,prep:1});persist();telaCal127(c.m);toast('Viagem preparada')}
function fazer127(id){
 const c=comps127().find(c=>c.id===id);if(!c||c.st!=='marcado')return
 if(c.tipo==='viagem'){
  if(!podeIr73(c.i)){c.st='cancelado';persist();return show('Viagem cancelada','<p>A relação com '+escapeText(cn(c.i))+' não permite a visita agora. Ninguém te culpa por isso.</p>'+btn('Entendi','modal.close()','gold wide'))}
  prepara127(id);mala73.guarda=0;return arrumarMala73()
 }
 if(encontro129(c))return
 c.st='feito';for(const j of (c.com||[]).slice(1))chamar129([j],{tipo:'chamar',urg:true,sobre:(c.sobre||'a reunião marcada')+' (a reunião começou agora)'})
 ;const i=c.i;passe126()[i]=s.m;if(i>=0){s.countries[i][1]=clamp(s.countries[i][1]+2)}else mexeC127(i,3)
 fato('Fez a reunião: '+nomeC127(c)+(c.sobre?', sobre '+c.sobre:''));persist()
 if(creator53(i)){modal.open&&modal.close();return telaPodcast92(-60-i)}
 nota122.set(i,'É a REUNIÃO marcada de vocês, '+(i>=0?'por vídeo':'frente a frente no gabinete')+'. Assunto: '+(c.sobre||'livre')+'. Abra a conversa indo ao ponto, como quem se preparou para isso.')
 modal.open&&modal.close();if(tab===4||tab===32)exit52(false);chat37(i);const f=c.falas?.length?c.falas:null
 if(f)puxarAssunto(i,f,c.proposta,'urgente').catch?.(()=>{});else if(IA.viva()){note37(i,'Pronto, vamos começar nossa reunião'+(c.sobre?' sobre '+c.sobre:'')+'.',true);persist();responder60(i,'Pronto, vamos começar nossa reunião'+(c.sobre?' sobre '+c.sobre:'')+'.')}
 else puxarAssunto(i,[gen111('Obrigad@ por me receber.',nome126(i)),c.sobre?'Então, sobre '+c.sobre+': qual é a tua ideia?':'Por onde a gente começa?'],null,'urgente')
}
function decolou127(){
 const c=comps127().find(c=>c.id===mala73?.comp);if(!c)return;c.st='feito'
 // Na semana da votação, a ausência do presidente é sentida.
 const l=sem127()===4?pendentes110():[];if(l.length&&s.reg<2&&charter().house!==1){for(const x of l.slice(0,l[0].lote?1:3)){const T=trab125(x);DEP110.forEach((_,k)=>T[k]=(T[k]||0)-3)}toast('Você viajou na semana da votação. O Congresso notou.')}
 persist()
}
// ---- Entender datas escritas ----
const NUM127={primeira:1,segunda:2,terceira:3,quarta:4,ultima:4}
function data127(n){
 let m=null,w=null;const x=n.match(/semana (?:n[o.]? ?)?([1-4]|um|uma|dois|duas|tres|quatro)\b|\b([1-4])\s*a? semana|\b(primeira|segunda|terceira|quarta|ultima) semana/);if(x)w=+x[1]||NUM124[x[1]]||+x[2]||NUM127[x[3]]
 const k=MESES127.findIndex(t=>new RegExp('\\b'+normalize(t)+'\\b').test(n));if(k>=0){m=Math.floor(s.m/12)*12+k;if(m<s.m||m===s.m&&w&&w<sem127())m+=12}
 else if(/(semana que vem|proxima semana)/.test(n)){const a=abs127()+1;return {m:Math.floor(a/4),w:a%4+1,semana:true}}
 else if(/(nesta|essa|esta|nessa) semana|\bhoje\b|\bagora mesmo\b/.test(n))return {m:s.m,w:sem127(),semana:true}
 else if(/(neste|nesse|este|esse) mes/.test(n))m=s.m
 else{const q=n.match(/(?:daqui|em|dentro de)\s*(?:a |uns |umas )?(\d+|um|uma|duas|dois|tres|quatro) semanas?/);if(q){const a=abs127()+(+q[1]||NUM124[q[1]]);return {m:Math.floor(a/4),w:a%4+1,semana:true}}const t=prazo124(n);if(t)m=s.m+t}
 if(m==null&&w){m=s.m+(w<=sem127()?1:0)}
 if(m==null)return null
 if(!w){w=[...Array(4).keys()].map(k=>k+1).find(w=>abs127(m,w)>abs127()&&!abertos127().some(c=>c.m===m&&c.w===w))||4}
 return {m,w,semana:!!x}
}
function alvo127(texto,n){
 const i=citado94(texto);if(i>=0)return i
 const f=contatos127().map(k=>{const [a,b='']=normalize(who37(k)).split(' · '),p=a.replace(/^(dep|gen|dr|dra)\.?\s*/,'').split(' ').filter(x=>x.length>3);return [p.filter(x=>new RegExp('\\b'+x.replace(/[^a-z]/g,'')+'\\b').test(n)).length*2+(ministro62(k)&&/ministr/.test(n)&&b.split(' ').some(x=>x.length>4&&n.includes(x))?3:0),k]}).sort((a,b)=>b[0]-a[0])[0]
 return f?.[0]>0?f[1]:alvos129(n)[0]??null
}
// “Marca a China em março, semana 4”, “remarca”, “cancela a viagem”. Devolve o que ficou combinado.
function ordem127(texto){
 const v=vida(),n=normalize(texto).replace(/\s+/g,' ').trim(),pend=v.marcar127;if(/\?\s*$/.test(texto)&&!/^(pode|consegue|da para|tem como)/.test(n))return null
 const canc=/\b(cancela|cancelar|desmarca|desmarcar)\b/.test(n),rem=/\b(remarca|remarcar|adia|adiar|reagenda|muda a data)\b/.test(n),nova=/\b(marca|marcar|marque|agenda|agendar|agende|combina|me lembra|lembra de|lembrete)\b/.test(n)
 if(canc||rem){const l=abertos127(),i=alvo127(texto,n),c=l.find(c=>i!=null&&(c.i===i||c.com?.includes(i)))||(l.length===1||/viagem/.test(n)?l.find(c=>!/viagem/.test(n)||c.tipo==='viagem'):null);if(!c)return null
  if(canc){cancela127(c.id,true);return 'CANCELADO no calendário: '+nomeC127(c)}
  const d=data127(n);if(!d){v.marcar127={id:c.id};return 'Ele quer REMARCAR '+nomeC127(c)+', mas não disse para quando. Pergunte o mês e a semana.'}
  remarca127(c.id,d.m,d.w,true);return 'REMARCADO: '+nomeC127(c)+', '+quando127(d.m,d.w)}
 if(!nova&&!pend)return null
 const d=data127(n)
 if(!nova){if(!d)return null;delete v.marcar127;if(pend.id){const c=comps127().find(c=>c.id===pend.id);if(!c)return null;remarca127(c.id,d.m,d.w,true);return 'REMARCADO: '+nomeC127(c)+', '+quando127(d.m,d.w)}const c=marca127({...pend,...d,semana:undefined});return 'MARCADO no calendário: '+nomeC127(c)+', '+quando127(d.m,d.w)}
 if(/lembra|lembrete/.test(n)){const t=limpo(texto.replace(/^.*?(?:lembra(?:r)?|lembrete)\s*(?:de|para|:)?\s*/i,'').replace(new RegExp('[,\\s]+(?:em|na|no|para|daqui|semana)\\s+(?:a\\s+)?(?:'+MESES127.join('|')+'|semana|\\d|uma?|uns|umas|que vem|dois|duas|m[êe]s).*$','i'),''),120);if(!d||t.length<4)return null;const c=marca127({tipo:'nota',t,m:d.m,w:d.w});return 'LEMBRETE anotado para a '+quando127(c.m,c.w)+': '+t}
 const i=alvo127(texto,n);if(i==null)return null
 const reu=i<0||/reuni|conversa|video|ligacao|papo/.test(n)&&!/viag|viaj|\bir\b|visit|\b(na|no|nos|nas)\b/.test(n),sb=texto.match(/\bsobre\s+(.{4,100}?)(?:\s+(?:em|para|na|no|daqui)\b.*)?$/i)?.[1],o={tipo:reu?'reuniao':'viagem',i,...(reu?{sobre:limpo(sb||'',120)}:{meta:/comerc|negocio|export/.test(n)?'comercio':/defes|milit/.test(n)?'defesa':/cienc|tecnolog/.test(n)?'ciencia':'amizade'})}
 if(!reu&&!podeIr73(i))return 'NÃO DÁ para marcar viagem a '+cn(i)+' agora, por causa da relação entre os países.'
 if(!d){v.marcar127=o;return 'Ele quer marcar '+nomeC127(o)+', mas não disse quando. Pergunte o mês e a semana.'}
 const j=ocupada127({...o,...d}),c=marca127({...o,m:d.m,w:d.w});return 'MARCADO no calendário: '+nomeC127(c)+', '+quando127(d.m,d.w)+(d.semana?'':' (a semana foi escolha tua, diga qual)')+(j?'. ATENÇÃO: nessa semana ele já tem '+nomeC127(j)+', avise.':'')
}
apps51[28]=['Calendário','#c9543f','M4 6H20V20H4ZM4 10H20M8 3V7M16 3V7M8 14H10M14 14H16M8 17H10',()=>telaCal127()]
function marcaMala127(){const m=mala73;telaMarca127({tipo:'viagem',i:m.rota[0],meta:m.meta})}
