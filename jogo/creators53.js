// Reutiliza os IDs de autor da versão 52 em todas as partidas.
const voices53=[commentators+1,commentators+2,social+1]
const shows53=new Proxy([],{get:(_,k)=>CRIADORES92[k]?.show})
const contact53=k=>-60-k
const creator53=i=>i<=-60&&i>-60-voices53.length
const voiceName53=k=>authors[voices53[k]][0]
const stance53=n=>n>=12?'Favorável':n<=-12?'Crítica':'Independente'
function media53(){
 const m=s.media53??={turn:0,nextInvite:s.m+1,invite:null,people:[28,-28,0].map(score=>({score,reach:0,pop:50}))}
 for(let k=m.people.length;k<CRIADORES92.length;k++)m.people.push({score:CRIADORES92[k].score||0,reach:0,pop:50})
 for(const a of m.people)a.lado??=stance53(a.score)==='Independente'?undefined:stance53(a.score)
 return m
}
function fans53(i){
 const k=voices53.indexOf(i);return (k<0?(i+1)*1321:CRIADORES92[k].fas)+(republic().fans[i]||0)+Number(republic().following.includes(i))
}
function shift53(k,delta){
 const a=media53().people[k]
 a.score=Math.max(-60,Math.min(60,a.score+delta));lado92(k)
}
function issue53(k,law){
 const field=law?.provisions||law?.body
 if(field){
  const tag=subject(field)[1]
  return [law.title||tag,angle44(law)[1],law.pulseId]
 }
 const r=republic().regions
 if(k>2){const c=CRIADORES92[k];return [c.pauta[0].toUpperCase()+c.pauta.slice(1),PERG92[c.area][s.m%2].replace('{f}',mil92(c.fas))]}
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
 const text=format==='Campanha'?question+' '+call:quote?'Perguntei à Presidência — '+question+' Resposta — “'+quote+'” '+lead[k%3]:lead[k%3]+' '+question
 post(author,title,text,date(s.m),null,{thread,priority44:true,clip53:{k,format,stance,question,quote}})
}
// Repercussão somente na entrega, respeitando a fila e o ritmo do Pulso.
function audience53(p){
 const clip=p.clip53
 if(!clip||clip.reach)return
 const {k,format,stance}=clip,a=media53().people[k],i=p.author,r=republic()
 const viral=!!clip.forte||Math.random()<(format==='Campanha' ? .45 : format==='Podcast'?.25:.12)+a.pop/600
 const reach=Math.round(fans53(i)*(viral?1.8:.16)*(0.6+a.pop/100+Math.random()*.6))
 const gain=Math.round(reach*(viral?.018:.006))
 a.pop=clamp(a.pop+(viral?9:Math.floor(Math.random()*9)-4))
 a.reach=reach
 r.fans[i]=(r.fans[i]||0)+gain
 Object.assign(clip,{reach,gain})
 p.likes=Math.round(reach*.055);p.shares=Math.round(reach*.009);p.viral=viral
 if(format==='Campanha'){
  const before=approval(),change=(stance==='Favorável'?1:stance==='Crítica'?-1:0)*(viral?2:1)*(clip.forca||1)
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
 const k=m.turn%m.people.length
 const movement=Math.sign(approval()-50)*4
 // Com a IA ligada, quem escreve o que eles publicam é o diretor do mundo.
 if(IA.viva())m.turn++
 else if(s.m%3===0){
  const j=m.people.reduce((best,a,n)=>Math.abs(a.score)>Math.abs(m.people[best].score)?n:best,k)
  publish53(j,issue53(j),'Campanha','',movement)
 }else{m.turn++;publish53(k,issue53(k),s.m%2?'Vídeo':'Debate','',movement)}
 if(m.invite&&s.m>=m.invite.until){
  incoming38(contact53(m.invite.k),'Fechei o programa sem você. Até a próxima!')
  m.invite=null
 }
 if(!m.invite&&s.m>=m.nextInvite&&aberta124('midia')){
  const round=m.round||0
  const host=m.people.map((_,n)=>n).filter(n=>!muted49(contact53(n))&&s.m-(vida().gravou?.[n]??-9)>=3&&n!==m.ultimo).sort(()=>Math.random()-.5)[0]
  if(host==null)return
  m.ultimo=host;m.round=round+1;m.nextInvite=s.m+3
  const format=round%2?'Entrevista':'Podcast'
  const topic=issue53(host)
  m.invite={k:host,format,topic,until:s.m+3}
  incoming38(contact53(host),'Oi, presidente! É '+voiceName53(host)+', do '+shows53[host]+'. Topa gravar comigo? Quero falar de '+topic[0].toLowerCase()+'. O convite vale até '+date(s.m+2)+'.')
 }
}
function invite53(k){
 const v=media53().invite
 return v?.k===k?v:null
}
function tools53(k){
 const v=invite53(k)
 return btn(v?'● Aceitar e gravar':'🎙 Gravar podcast','telaPodcast92('+k+')')+(v?btn('Recusar convite','answer53('+k+',false)'):'')+btn('📣 Contratar campanha','telaCampanha92('+k+')')
}
function answer53(k){
 const i=contact53(k)
 if(!invite53(k)||muted49(i))return
 media53().invite=null;shift53(k,-3);note37(i,'Desta vez não vou poder gravar.',true);persist()
 if(IA.viva())responder60(i,'Desta vez não vou poder gravar.');else{note37(i,'Tudo bem. A cadeira fica guardada.');chat37(i)}
}
function card53(p){
 const c=p.clip53
 if(!c)return ''
 return btn('<small>'+shows53[c.k]+' · '+(c.publi?'Publicidade paga':c.stance)+(p.viral?' · 🔥 Viral':'')+'</small><strong>▶ '+escapeText(c.titulo||c.format)+'</strong>'+(c.titulo&&c.quote?'<q>'+escapeText(c.quote)+'</q>':'')+c.reach.toLocaleString('pt-BR')+' alcançados · +'+c.gain.toLocaleString('pt-BR')+' seguidores'+(c.effect!=null?'<br>Aprovação '+signed(c.effect)+' p.p.':''),'play53('+p.uid+')','clip53 c53-'+c.k)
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
