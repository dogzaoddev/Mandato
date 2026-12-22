const offers40=[
 ['Contrato suspeito','Um empresário oferece R$ 2 milhões em troca de favorecer sua empresa em uma obra federal.',2,70],
 ['Votos em troca de cargos','Um líder de bancada oferece apoio parlamentar em troca de nomeações irregulares.',0,45],
 ['Interesse estrangeiro','Uma delegação oferece R$ 4 milhões para ter prioridade em uma concessão portuária.',4,85],
 ['Acordo de campanha','Um consórcio oferece R$ 1 milhão em troca de influência na agência reguladora.',1,55]]
const favors40=[
 ['Deputado','Apoio em votação',1,7,48],['Empresário','Financiamento de campanha',2,5,64],['Delegação estrangeira','Apoio diplomático',3,9,76]]
function backstage(){
 return s.backstage??={wealth:3,offer:0,next:s.m+4,log:[],cases:[],last:-1,stage:0}
}
function record40(label){
 const b=backstage()
 b.log.unshift(date(s.m)+' · '+label);b.log.length=Math.min(40,b.log.length)
}
function exposure40(title,risk){
 const b=backstage()
 b.cases.push({title,risk,due:s.m+2+Math.floor(Math.random()*4),owner:s.name})
 s.dev.risk=clamp(s.dev.risk+8)
 record40(title+' · risco de exposição '+risk+'%')
}
function backstageMonth(){
 const b=backstage()
 if(s.m>=b.next){
  b.stage=(b.stage+1)%offers40.length;b.offer=b.stage;b.next=s.m+4
  if(moving())toast('Nova mensagem · Proposta nos Bastidores');incoming38(-1,'Chegou uma proposta sigilosa. Consulte Bastidores antes de '+date(b.next)+'.')
 }
 for(const c of b.cases.filter(c=>c.due<=s.m)){
  if(Math.random()*100>=c.risk){record40(c.title+' · apuração arquivada');continue}
  const leak=Math.random()<.5?'Delação de um envolvido':'Documentos vazados'
  const t=leak+' · '+c.title
  apply([0,-9,-6,-8,-3,-12,-5,-9,0])
  world().opposition=clamp(world().opposition+24)
  if(c.owner===s.name&&s.a[4]<50&&!world().challenge)world().challenge=s.m+2
  record40(t+' · CPI aberta')
  headline('CPI · '+c.title,leak+' · Suspeitas envolvendo '+c.owner+'. Parlamentares abrem investigação.')
  post(6,'CPI no Congresso',t+'. A presidência vai prestar esclarecimentos?')
  setTimeout(()=>scene40(4,c.title),100)
 }
 b.cases=b.cases.filter(c=>c.due>s.m)
}
function backstagePage(){
 const b=backstage(),o=offers40[b.offer]
 return btn('Conselho · Risco de crise','panel46()','worldLink')+'<h2>Bastidores</h2><div class="tab40">'+['Recebidas','Fazer proposta','Histórico'].map((n,i)=>btn(n,'filter='+i+';render()',i===filter?'chosen':'')).join('')+'</div><div class="envelope40"></div>'+
 (filter===0?o?'<h2>'+o[0]+'</h2><span class="tag40">PROPOSTA DE CORRUPÇÃO</span><p>'+o[1]+'</p>'+meter('Risco de investigação',o[3])+'<p>Até '+date(b.next)+' · Uma denúncia pode gerar CPI, repercussão no Pulso e impeachment.</p>'+actions(btn('Aceitar','offer40(0)','gold'),btn('Recusar','offer40(1)'),btn('Denunciar','offer40(2)')):'<p>Sem propostas pendentes. Nova rodada em '+date(b.next)+'.</p>':filter===1?'<p>Uma tentativa por mês. O contato pode recusar ou denunciar a oferta. O valor sai do patrimônio pessoal.</p>'+favors40.map(([n,t,c,g,r],i)=>'<article><small>'+n+'</small><h3>'+t+'</h3><p>Se aceitar, +'+g+' pontos · Risco de exposição '+r+'%</p>'+btn('Oferecer R$ '+c+' mi','offer40(3,'+i+')','wide')+'</article>').join(''):b.log.map(t=>'<p>'+escapeText(t)+'</p>').join('')||'<p>Nenhuma decisão registrada.</p>')+
 '<article><small>Patrimônio pessoal · separado do Tesouro</small><h3>R$ '+b.wealth+' milhões</h3>'+b.cases.length+' caso(s) em aberto'+(world().challenge?'<p>Votação de destituição em '+date(world().challenge)+'</p>':'')+'</article>'+btn('Controladoria','go(17)','link')
}
function offer40(k,j){
 const b=backstage(),o=offers40[b.offer]
 if(k===3){
  const [n,t,c,g,r]=favors40[j]
  if(b.last===s.m||b.wealth<c)return toast('Verifique patrimônio e limite mensal.')
  b.last=s.m
  const ok=Math.random()<.65
  if(ok){
   b.wealth-=c
   if(j===1)republic().campaign+=g
   else {const group=j===0?4:5;s.a[group]=clamp(s.a[group]+g)}
  }
  exposure40(n+' · '+(ok?'proposta aceita':'oferta recusada'),r)
  return save(ok?'Oferta aceita. Patrimônio atualizado.':'Oferta recusada. Ainda há risco de denúncia.',28)
 }
 if(!o)return
 if(!k){
  b.wealth+=o[2]
  if(b.offer===1)s.a[4]=clamp(s.a[4]+10)
  exposure40(o[0],o[3])
 }else{
  record40(o[0]+(k===1?' · recusada':' · denunciada'))
  if(k===2){
   apply([0,3,0,3,2,0,2,5,0])
   headline('Denúncia presidencial',o[0]+' encaminhado à Controladoria.','Como será acompanhada a investigação?')
  }
 }
 b.offer=null;save(['Proposta aceita','Proposta recusada','Denúncia registrada'][k],28)
}
