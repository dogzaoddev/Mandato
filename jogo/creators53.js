// Reutiliza os IDs de autor da versão 52 em todas as partidas.
const voices53=[commentators+1,commentators+2,social+1]
const shows53=['Perto de Casa','Ponto de Corte','Cris em Rede']
const contact53=k=>-60-k
const creator53=i=>i<=-60&&i>=-62
const voiceName53=k=>authors[voices53[k]][0]
const stance53=n=>n>=12?'Favorável':n<=-12?'Crítica':'Independente'
function media53(){
 return s.media53??={turn:0,nextInvite:s.m+1,invite:null,people:[28,-28,0].map(score=>({score,reach:0,pop:50}))}
}
function fans53(i){
 return (i+1)*1321+(republic().fans[i]||0)+Number(republic().following.includes(i))
}
function shift53(k,delta){
 const a=media53().people[k]
 a.score=Math.max(-60,Math.min(60,a.score+delta))
}
function issue53(k,law){
 const field=law?.provisions||law?.body
 if(field){
  const tag=subject(field)[1]
  return [law.title||tag,angle44(law)[1],law.pulseId]
 }
 const r=republic().regions
 const key=['health','jobs','edu'][k]
 const u=r.reduce((a,b)=>a[key]<b[key]?a:b)
 return [
  ['Saúde em '+u.uf,'O índice de saúde está em '+u.health+'%. Quando sai o próximo balanço dos atendimentos?'],
  ['Emprego em '+u.uf,'O desemprego está em '+(100-u.jobs)+'%. Quais empresas pretendem contratar aqui?'],
  ['Educação em '+u.uf,'A educação está em '+u.edu+'%. Quem estuda fora da capital também vai receber investimentos?']
 ][k]
}
function publish53(k,issue,format,quote='',delta=0){
 const a=media53().people[k],author=voices53[k]
 shift53(k,delta)
 const stance=stance53(a.score)
 const lead=stance==='Favorável'?['Apoio a iniciativa.','O governo acertou nesta.','Vejo um avanço aqui.']:stance==='Crítica'?['Ainda não me convenceu.','Faltam respostas.','Vou cobrar explicações.']:['Vamos conferir os dados.','Quero ouvir os dois lados.','A pergunta que mais recebi foi esta.']
 const [title,question,thread]=issue
 const call=stance==='Favorável'?'Compartilhe se você quer que esse trabalho continue. #Apoio':stance==='Crítica'?'Vamos pressionar o governo por uma resposta pública. #QueremosRespostas':'Vamos pedir uma audiência com a comunidade. #VozLocal'
 const text=format==='Campanha'?question+' '+call:quote?'Perguntei à Presidência — '+question+' Resposta — “'+quote+'” '+lead[k]:lead[k]+' '+question
 post(author,title,text,date(s.m),null,{thread,priority44:true,clip53:{k,format,stance,question,quote}})
}
// Repercussão somente na entrega, respeitando a fila e o ritmo do Pulso.
function audience53(p){
 const clip=p.clip53
 if(!clip||clip.reach)return
 const {k,format,stance}=clip,a=media53().people[k],i=p.author,r=republic()
 const viral=Math.random()<(format==='Campanha' ? .45 : .12)+a.pop/600
 const reach=Math.round(fans53(i)*(viral?1.8:.16)*(0.6+a.pop/100+Math.random()*.6))
 const gain=Math.round(reach*(viral?.018:.006))
 a.pop=clamp(a.pop+(viral?9:Math.floor(Math.random()*9)-4))
 a.reach=reach
 r.fans[i]=(r.fans[i]||0)+gain
 Object.assign(clip,{reach,gain})
 p.likes=Math.round(reach*.055);p.shares=Math.round(reach*.009);p.viral=viral
 if(format==='Campanha'){
  const before=approval(),change=(stance==='Favorável'?1:stance==='Crítica'?-1:0)*(viral?2:1)
  for(let j=0;j<4;j++)s.a[j]=clamp(s.a[j]+change)
  clip.effect=approval()-before
  s.log.unshift([date(s.m),'Campanha de '+voiceName53(k),p.topic+' · Aprovação '+signed(clip.effect)+' p.p.'])
  const rival=media53().people.findIndex(a=>change*a.score<0&&Math.abs(a.score)>=12)
  if(rival>=0){
   const rebuttal=change>0?'Apoiar o governo sem exigir um prazo? Quero ver o resultado nesse estado antes de comemorar.':'A cobrança é justa, mas uma campanha contra o governo não resolve tudo. Vamos comparar os dados no próximo balanço.'
   post(voices53[rival],'Polêmica · '+p.topic,voiceName53(k)+', '+rebuttal,date(s.m),null,{thread:stamp(p).uid,priority44:true})
  }
  if($('header .stats strong'))$('header .stats strong').textContent=approval()+'%'
 }
}
function reaction53(law){
 const m=media53()
 if(m.lawMonth===s.m)return
 m.lawMonth=s.m
 const k=m.turn++%3
 const effect=(law.v||[]).slice(0,4).reduce((v,n)=>v+n,0)
 publish53(k,issue53(k,law),'Vídeo','',law.decree?-14:Math.sign(effect)*10)
}
function month53(){
 const first=!s.media53,m=media53()
 if(first)m.nextInvite=s.m
 if(m.month===s.m)return
 m.month=s.m
 const k=m.turn%3
 const movement=Math.sign(approval()-50)*4
 if(s.m%3===0){
  const j=m.people.reduce((best,a,n)=>Math.abs(a.score)>Math.abs(m.people[best].score)?n:best,k)
  publish53(j,issue53(j),'Campanha','',movement)
 }else{m.turn++;publish53(k,issue53(k),s.m%2?'Vídeo':'Debate','',movement)}
 if(m.invite&&s.m>=m.invite.until){
  incoming38(contact53(m.invite.k),'Fechamos a edição sem a sua participação. Até a próxima!')
  m.invite=null
 }
 if(!m.invite&&s.m>=m.nextInvite){
  const round=m.round||0
  const host=[0,1,2].map(n=>(round+n)%3).find(n=>!muted49(contact53(n)))
  if(host==null)return
  m.round=round+1;m.nextInvite=s.m+4
  const format=round%2?'Entrevista':'Podcast'
  const topic=issue53(host)
  m.invite={k:host,format,topic,until:s.m+3}
  incoming38(contact53(host),'Oi, presidente! É do '+shows53[host]+'. Vamos gravar? '+format+' sobre '+topic[0]+'. '+topic[1]+' Podemos contar com você até '+date(s.m+2)+'?')
 }
}
function invite53(k){
 const v=media53().invite
 return v?.k===k?v:null
}
function tools53(k){
 const v=invite53(k)
 if(!v)return btn('Sugerir uma pauta','pitch53('+k+')')
 if(v.accepted)return 'Digite a resposta para publicar no Pulso. '+btn('Cancelar participação','answer53('+k+',false)')
 return btn('Aceitar '+v.format.toLowerCase(),'answer53('+k+',true)')+btn('Recusar','answer53('+k+',false)')
}
function pitch53(k){
 const i=contact53(k),m=media53()
 if(m.invite||m.pitch===s.m)note37(i,'Já temos uma pauta reservada. Vamos tentar em outra edição?')
 else{
  m.pitch=s.m
  const topic=issue53(k)
  m.invite={k,format:'Entrevista',topic,until:s.m+3}
  note37(i,'Podemos conversar sobre '+topic[0]+'?',true)
  note37(i,'Sim! Vamos gravar uma entrevista? '+topic[1])
 }
 chat37(i)
}
function answer53(k,yes){
 const v=invite53(k),i=contact53(k)
 if(!v||muted49(i))return
 note37(i,yes?'Confirmo minha participação.':'Prefiro não participar desta vez.',true)
 if(yes){v.accepted=true;note37(i,'Gravando para o Pulso! '+v.topic[1]+' Sua próxima mensagem vai ao ar.')}
 else{media53().invite=null;note37(i,'Tudo bem, vou liberar o horário.')}
 chat37(i)
}
function message53(k,text){
 const v=invite53(k),i=contact53(k)
 note37(i,text,true)
 if(v?.accepted){
  const {kind,relevant,precise}=meaning(text,{topic:v.topic[0],text:v.topic[1],author:voices53[k]})
  const change=kind==='Hostilidade'?-25:kind==='Recusa'?-10:relevant&&precise?20:relevant?9:-4
  publish53(k,v.topic,v.format,text,change)
  media53().invite=null
  note37(i,(change>0?'Obrigado por detalhar. ':'Ainda tenho dúvidas. ')+'O corte vai sair no Pulso.')
 }else note37(i,v?'A pauta é '+v.topic[0]+'. '+v.topic[1]+' Confirme abaixo para gravar.':'Aqui é do '+shows53[k]+'. Podemos combinar uma entrevista pelo botão de pauta.')
 chat37(i)
}
function panel53(){
 const m=media53(),v=m.invite
 return '<section class="talent53"><small>PULSO　/　INFLUENCIADORES</small>'+
 (v?btn(voiceName53(v.k)+' · '+v.format+' no WhatsApp','chat37('+contact53(v.k)+')','invite53'):'')+
 m.people.map((a,k)=>'<div><button onclick="publicProfile('+voices53[k]+')"><b>'+voiceName53(k)+'</b> · '+stance53(a.score)+'<br><small>'+fans53(voices53[k]).toLocaleString('pt-BR')+' seguidores · '+a.pop+'% popularidade</small><progress max="100" value="'+a.pop+'"></progress><small>Último alcance · '+a.reach.toLocaleString('pt-BR')+'</small></button>'+btn('WhatsApp','chat37('+contact53(k)+')','link')+'</div>').join('')+'</section>'
}
function card53(p){
 const c=p.clip53
 if(!c)return ''
 return btn('<small>'+shows53[c.k]+' · '+c.stance+'</small><strong>▶ '+c.format+(p.viral?' · Viral':'')+'</strong>'+c.reach.toLocaleString('pt-BR')+' alcançados · +'+c.gain+' seguidores'+(c.effect!=null?'<br>Aprovação '+signed(c.effect)+' p.p.':''),'play53('+p.uid+')','clip53 c53-'+c.k)
}
function play53(id){
 const p=byId(id)
 if(!p?.clip53)return
 const c=p.clip53
 const lines=[voiceName53(c.k)+' · '+p.topic,...(c.quote?[c.question,'Presidência — '+c.quote]:[p.text]),c.stance+' · '+c.reach.toLocaleString('pt-BR')+' pessoas alcançadas']
 show(shows53[c.k],'<div class="player53 c53-'+c.k+'"><small>'+c.format+' · Simulação</small><h3 aria-live="polite"></h3><div class="wave53">'+Array.from({length:28},(_,j)=>'<i style="animation-delay:-'+j*137+'ms"></i>').join('')+'</div><progress max="'+lines.length+'"></progress></div>'+actions(btn('Pausar','','pause53'),btn('Avançar','','next53'))+btn('Ver conversa','discussion('+id+')','wide'))
 const el=modal.querySelector('.player53'),pause=modal.querySelector('.pause53'),next=modal.querySelector('.next53')
 let pos=0,paused=!moving(),timer
 function paint(){
  clearTimeout(timer)
  if(!el.isConnected||!modal.open)return
  el.querySelector('h3').textContent=lines[pos]
  el.querySelector('progress').value=pos+1
  el.classList.toggle('paused53',paused)
  pause.textContent=paused?'Reproduzir':'Pausar'
  next.textContent=pos===lines.length-1?'Reiniciar':'Avançar'
  if(!paused)timer=setTimeout(()=>{
   if(pos===lines.length-1)paused=true
   else pos++
   paint()
  },Math.max(2800,lines[pos].length*55))
 }
 pause.onclick=()=>{paused=!paused;paint()}
 next.onclick=()=>{pos=(pos+1)%lines.length;paint()}
 paint()
}
function bio53(i){
 const k=voices53.indexOf(i)
 return k<0?authors[i][1]:shows53[k]+' · '+stance53(media53().people[k].score)
}
