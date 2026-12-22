// Política internacional fictícia. O programa militar é um indicador abstrato.
function strategy46(){
 if(!s.strategy46){
  const countries=neighbors.map((_,i)=>({profile:i%4,regime:'República',phase:0,progress:0,until:0}))
  const first=pick(countries)
  first.phase=1;first.until=s.m+3
  s.strategy46={countries,br:{phase:0,progress:0},ledger:[],union:[],visits:[],loyal:s.a[3],command:15,groups:{}}
 }
 return s.strategy46
}
function record46(title,text){
 const list=strategy46().ledger
 list.unshift({m:s.m,title,text})
}
function panel46(i=0){modal.close();tab=30;filter=i;render();$('aside').scrollTop=0}
const menu46=['Conselho','Exército','Nuclear','Diplomacia','Memória']
function strategyPage46(){
 return '<h2>Poder e crises</h2><div class="nav46">'+menu46.map((n,i)=>btn(n,'panel46('+i+')',filter===i?'gold':'')).join('')+'</div>'+[advisory46,ranks46,nuclear46,diplomacy46,history46][filter]()
}
const profiles46=['Conciliador','Nacionalista','Pragmático','Militarista']
const profile46=i=>strategy46().countries[i].profile
const stance46=i=>[6,-5,2,-8][profile46(i)]
const stages46=['Sem programa','Debate nacional','Em construção','Suspenso','Arsenal declarado','Desarmamento verificado']
function support46(){
 return clamp(Math.round((s.a[3]+s.a[4]+100-s.a[5])/3))
}
function nuclear46(){
 const g=strategy46(),b=g.br
 const button=(label,k)=>btn(label,'atom46('+k+')','wide')
 const phase=b.phase
 return '<article class="focus46"><small>BRASIL · SIMULAÇÃO MILITAR</small><h2>Programa de bomba atômica</h2>'+meter(stages46[phase],b.progress)+
 '<p>Defesa quer dissuasão. O Itamaraty alerta para sanções. A população cobra recursos para serviços públicos.</p>'+meter('Apoio político estimado',support46())+
 (phase===0||phase===5?button('Abrir debate nacional',1):phase===1?'<p>O Congresso exige 50% de apoio ao programa. Uma decisão unilateral custa 10 pontos institucionais. O projeto leva 10 meses ativos.</p>'+button('Votar autorização · 15 bi',2)+button('Impor programa · 15 bi',6)+button('Arquivar proposta',0):
 phase===2?button('Suspender programa',3):phase===3?button('Retomar construção',2):'<p>Arsenal declarado. Outros governos cobram um acordo.</p>')+
 ([2,3,4].includes(phase)?button('Encerrar e aceitar inspeções',5):'')+
 '<p>Sanções em vigor · '+(g.sanctions||0)+' bi/mês</p></article>'+btn('Energia nuclear civil · ANEC','go(14)','worldLink')+
 '<h3>Observatório internacional</h3><p>Cenários fictícios. Cada governo pode abrir um debate, construir, suspender ou aceitar o desarmamento.</p>'+
 g.countries.map((c,i)=>({c,i})).filter(({c,i})=>c.phase&&!annexed(i)).sort((a,b)=>b.c.phase-a.c.phase).map(({c,i})=>'<article><small>'+profiles46[c.profile]+' · '+c.regime+'</small><h3>'+cn(i)+'</h3>'+meter(stages46[c.phase],c.progress)+(c.phase===1?'<p>Decisão em '+date(c.until)+'</p>':'')+(c.phase!==5?actions(btn('Propor acordo','talkAtom46('+i+',false)'),btn(c.sanction?'Retirar sanção':'Sancionar','talkAtom46('+i+',true)')):'')+'</article>').join('')
}
function atom46(k){
 const g=strategy46(),b=g.br,old=b.phase
 if(![[1],[0,2,6],[3,5],[2,5],[5],[1]][old].includes(k))return
 if(old===1&&k===2&&support46()<50)return toast('Votação rejeitada. Negocie apoio no Conselho.')
 if(old===1&&k>0&&!paySimple(15))return
 if(k===6){apply([0,0,0,0,0,-6,0,-10,0],'Programa nuclear imposto');k=2}
 b.phase=k
 if(k===5||k===0)b.progress=0
 const msg=['Proposta arquivada','Debate sobre a bomba atômica','Programa militar autorizado','Programa militar suspenso','','Desarmamento e inspeções'][k]
 if(k===2){
  g.sanctions=2
  if(old!==3){
  apply([0,-4,0,-3,7,0,-10,0,0],'Sanções nucleares')
  g.countries.forEach((c,i)=>{if(c.profile===0){s.countries[i][1]=clamp(s.countries[i][1]-6);remember37(i,-1,'Protesto contra o programa militar')}})
  }
 }
 if(k===3||k===5){
  g.sanctions=k===5?0:1
  if(k===5)s.a[5]=clamp(s.a[5]+8)
 }
 headline(msg,'Brasil · '+stages46[k]+'. Sanções de R$ '+(g.sanctions||0)+' bi por mês.','Que garantias haverá para a população?')
 if(k===1){
  incoming38(-2,'Defendemos uma política de dissuasão. Há '+support46()+'% de apoio à proposta. O Congresso vai decidir?')
  post(5,msg,'Vou exigir uma votação aberta. Não podemos confundir a energia civil com armas nucleares.')
  post(0,msg,'Quanto vai sobrar para os hospitais se vierem sanções?')
 }
 record46(msg,'Apoio político de '+support46()+'%.');persist();render()
}
function talkAtom46(i,sanction){
 const c=strategy46().countries[i]
 if(c.action===s.m)return toast('Nova rodada no próximo mês.')
 c.action=s.m
 if(sanction){
  c.sanction=!c.sanction
  remember37(i,c.sanction?-2:1,c.sanction?'Sanções nucleares':'Fim das sanções')
  s.safety.tension[i]=clamp(tension(i)+(c.sanction?8:-5))
 }else{
  const ok=!blocked(i)&&s.countries[i][1]+bond37(i)*3+stance46(i)+(c.sanction?8:0)>=(c.phase===4?75:55)
  if(ok){c.phase=5;c.progress=0;c.sanction=false;s.a[5]=clamp(s.a[5]+4)}
  remember37(i,ok?2:-1,ok?'Tratado de desarmamento':'Impasse nuclear')
  incoming38(i,ok?'Aceitamos inspeções e o encerramento do programa.':'Não há confiança para assinar. Propomos rever as relações bilaterais.')
 }
 record46(cn(i),sanction?(c.sanction?'Sanções impostas':'Sanções retiradas'):stages46[c.phase]);persist();render()
}
function atomicMonth46(){
 const g=strategy46()
 if(g.br.phase===2){
  g.br.progress+=10
  if(g.br.progress>=100){
   g.br.phase=4;g.sanctions=4
   headline('Brasil declara arsenal nuclear','Sanções ampliadas para R$ 4 bi/mês.','O governo aceitará inspeções internacionais?')
   incoming38(-5,'O arsenal foi declarado. Em Poder e crises → Nuclear, você pode negociar o fim das sanções com inspeções.')
  }
 }
 if(s.m%6===0){
  const pool=g.countries.filter((c,i)=>!c.phase&&!annexed(i))
  if(pool.length){const c=pick(pool);c.phase=1;c.until=s.m+3;headline('Debate nuclear • '+cn(g.countries.indexOf(c)),'Parlamentares discutem um programa militar. A diplomacia brasileira pode intervir.')}
 }
 g.countries.forEach((c,i)=>{
  if(!c.phase||annexed(i))return
  const before=c.phase
  if(c.phase===1&&s.m>=c.until)c.phase=c.sanction||c.profile===0?3:2
  else if(c.phase===2){
   if(c.sanction||world().stability[i]<25)c.phase=3
   else if((c.progress+=10)>=100)c.phase=4
  }else if(c.phase===3&&s.m>=c.until+5)c.phase=c.sanction||c.profile===0?5:2
  if(before===c.phase)return
  if(c.phase===3)c.until=s.m
  if(c.phase===5){c.progress=0;c.sanction=false}
  if(c.phase===4)s.safety.tension[i]=clamp(tension(i)+15)
  const msg=cn(i)+' · '+stages46[c.phase]
  headline('Programa nuclear • '+cn(i),msg)
  incoming38(done(6)?-4:-5,msg+'. Avalie uma resposta no painel Nuclear.')
 })
}
function diplomacy46(){
 const g=strategy46(),i=counterpart,c=g.countries[i],u=g.ultimatum
 return (u?'<article><small>ULTIMATO · ATÉ '+date(u.due)+'</small><h3>'+cn(u.i)+'</h3><p>Exigem uma cúpula de paz. Se o prazo vencer, haverá tensão e perda de apoio.</p>'+actions(btn('Mediar · 2 bi','peace46(true)'),btn('Rejeitar','peace46(false)'))+'</article>':'')+
 chooseCountry()+'<article><h3>'+escapeText(who37(i))+'</h3><p>'+c.regime+' · '+profiles46[c.profile]+' · '+signed(stance46(i))+' pontos nas negociações de investimento</p>'+meter('Tensão',tension(i))+contactButton(i)+btn('Sanções, defesa e alianças','go(22);worldTab(2)','worldLink')+'</article>'+
 '<h3>Bloco econômico</h3>'+(g.name?'<p>'+escapeText(g.name)+' · Brasil, '+g.union.map(cn).join(', ')+'</p><p>Receita mensal de 1 bi por parceiro com comércio aberto. Convites exigem 55% de apoio.</p>'+btn(g.union.includes(i)?'Excluir parceiro':'Convidar '+cn(i),'union46('+i+')','wide'):'<input id="union46" maxlength="28" placeholder="Nome do bloco">'+btn('Fundar bloco econômico','union46()','gold wide'))+
 '<h3>Eleição e mudanças de regime no exterior</h3>'+g.ledger.filter(l=>l.foreign).slice(0,8).map(l=>'<p>'+date(l.m)+' · '+escapeText(l.title+' · '+l.text)+'</p>').join('')
}
function union46(i){
 const g=strategy46()
 if(i==null){const n=clean37($('#union46').value);if(!n)return;g.name=n}
 else{
  const joined=g.union.includes(i)
  if(!joined&&(blocked(i)||s.countries[i][1]<55))return toast('Confira embargos e apoio mínimo de 55%.')
  if(joined)g.union=g.union.filter(j=>j!==i)
  else g.union.push(i)
  remember37(i,joined?-2:1,joined?'Saída do bloco':'Integração econômica')
 }
 headline('Bloco econômico · '+g.name,'Integrantes · Brasil '+g.union.map(cn).join(', '),'Como vão funcionar as trocas comerciais?')
 persist();render()
}
function peace46(ok,auto=false){
 const g=strategy46(),u=g.ultimatum
 if(!u||ok&&!paySimple(2))return
 const i=u.i
 s.safety.tension[i]=clamp(tension(i)+(ok?-25:12))
 s.countries[i][1]=clamp(s.countries[i][1]+(ok?8:-10))
 remember37(i,ok?2:-3,ok?'Mediação aceita':'Ultimato rejeitado')
 headline('Ultimato • '+cn(i),ok?'Cúpula reduz a tensão em 25 pontos.':'Impasse diplomático. Tensão +12.')
 if(ok)visit46(i)
 delete g.ultimatum;g.next=s.m+8
 if(!auto){persist();render()}
}
const rankNames46=['Soldado','Cabo','3º Sargento','2º Sargento','1º Sargento','Subtenente','Aspirante a Oficial','2º Tenente','1º Tenente','Capitão','Major','Tenente-Coronel','Coronel','General de Brigada','General de Divisão','General de Exército','Marechal']
function roster46(){
 const g=strategy46()
 return g.roster??=rankNames46.slice(0,-1).map((_,i)=>({name:i===15?'Rosa Melo':firstNames[i%firstNames.length]+' '+families[(2*i+1)%families.length],rank:i,xp:20+i*3,trust:55+i%6*7}))
}
function ranks46(){
 const g=strategy46(),list=roster46(),war=!!defense().war
 return '<article class="focus46"><small>EXÉRCITO BRASILEIRO · CARREIRA</small><h2>'+(defense().units.length?men(defense().units.reduce((n,u)=>n+u.size,0))+' militares nas divisões':'Quadro do Exército')+'</h2><p>'+list.length+' representantes no quadro de carreira</p>'+meter('Prontidão',s.dev.readiness[0])+btn('Criar e equipar divisões','barracks()','wide')+'</article><p>Quadro de representantes por posto ou graduação. A experiência cresce com o serviço. Promoção a partir de 50 pontos, uma por mês. Marechal é reservado à guerra.</p>'+
 [...rankNames46].reverse().map((name,j)=>{
 const rank=16-j,people=list.map((p,i)=>({...p,i})).filter(p=>p.rank===rank)
 return '<article><small>'+ (rank>=13?'Oficiais-generais':rank>=7?'Oficiais':rank===6?'Praça especial':'Praças')+'</small><h3>'+name+'</h3>'+(people.map(p=>'<p>'+p.name+' · '+p.xp+' XP · Lealdade '+p.trust+'%</p>'+(p.xp>=50&&rank<16&&(rank<15||war)&&g.promotion!==s.m?btn('Promover a '+rankNames46[rank+1],'promote46('+p.i+')','link'):'')+(rank>=13?(p.i===g.command?'<b>Comando do Exército</b>':btn('Assumir comando','command46('+p.i+')','link')):'')).join('')||'<p>'+(rank===16&&!war?'Reservado à guerra':'Sem representante')+'</p>')+'</article>'
 }).join('')
}
function promote46(i){
 const g=strategy46(),p=roster46()[i]
 if(!p||p.xp<50||p.rank>=16||p.rank===15&&!defense().war||g.promotion===s.m)return
 if(roster46().filter(u=>u.rank===p.rank).length===1){
  const n=roster46().length
  roster46().push({name:firstNames[n%16]+' '+families[Math.floor(n/16)%11],rank:p.rank,xp:0,trust:60})
 }
 p.rank++;p.xp=0;p.trust=clamp(p.trust+8);g.promotion=s.m
 s.dev.readiness[0]=clamp(s.dev.readiness[0]+2)
 record46('Promoção militar',p.name+' · '+rankNames46[p.rank]);persist();render()
}
function command46(i){
 const g=strategy46(),p=roster46()[i]
 if(!p||p.rank<13||g.appointed===s.m)return toast('Uma nomeação por mês.')
 g.command=i;g.appointed=s.m;republic().chief=0;republic().generals[0]=p.trust
 commands[0]='Gen. '+p.name
 record46('Comando do Exército',p.name);persist();render()
}
function advice46(){
 const g=strategy46(),r=republic()
 if(g.meeting)return 'O apoio militar está em '+s.a[3]+'%. '+commands[r.chief]+' pede uma reunião reservada. Sugiro ouvir o comando.'
 if(world().challenge)return 'A votação de destituição será em '+date(world().challenge)+'. Reforce o apoio '+(s.reg>=2?'militar':'no Congresso')+' antes do prazo.'
 if(g.ultimatum)return cn(g.ultimatum.i)+' exige uma resposta até '+date(g.ultimatum.due)+'. Podemos mediar no painel Diplomacia.'
 if(s.dev.scandal)return 'Há uma denúncia sobre '+s.dev.scandal.subject+'. Consulte a Controladoria.'
 if(s.a[6]<45)return advice44()
 return 'Apoio militar em '+s.a[3]+'%. Oposição em '+world().opposition+'%. '+mayaReply44('apoio')
}
function advisory46(){
 const g=strategy46()
 return '<article class="focus46"><small>MAYA · '+date(s.m)+'</small><h3>Relatório reservado</h3><p>'+escapeText(advice46())+'</p>'+meetingButtons46()+btn('Conversar com Maya','chat37(-5)','wide')+'</article>'+
 negotiation46()+btn('Grupos do WhatsApp','showGroups46()','worldLink')+btn('Ministros e diretores','go(11)','worldLink')+btn('Investigações · Controladoria','go(17)','worldLink')+btn('Corrupção e propostas','go(28)','worldLink')+btn('Grandes obras','hub37(2)','worldLink')+domesticPage()
}
function meetingButtons46(){
 return strategy46().meeting?['Receber comandante','Investigar pela ABIN','Ignorar pedido'].map((t,k)=>btn(t,'meeting46('+k+')','wide')).join(''):''
}
function meeting46(k){
 const g=strategy46(),r=republic()
 if(!g.meeting)return
 if(k===1&&!done(6))return toast('Ative a ABIN para investigar.')
 g.meeting=false;g.review=s.m+5
 if(k===1)r.shield=s.m+3
 r.generals[r.chief]=clamp(r.generals[r.chief]+[10,-2,-8][k])
 s.a[3]=clamp(s.a[3]+[6,0,-4][k])
 record46('Reunião do comando',['Apoio militar +6','Contraespionagem por três meses','Apoio militar −4'][k])
 modal.close();persist();panel46()
}
function history46(){
 return btn('Promessas do Pulso','showPromises()','worldLink')+btn('Relações e bancadas','hub37(8)','worldLink')+
 '<h3>Arquivo da Presidência</h3>'+ (strategy46().ledger.map(l=>'<article><small>'+date(l.m)+'</small><h3>'+escapeText(l.title)+'</h3><p>'+escapeText(l.text)+'</p></article>').join('')||'<p>As novas decisões serão registradas aqui.</p>')
}
function visit46(i,inbound=false){
 const v=strategy46().visits
 v.push({i,inbound,end:s.m+2});if(v.length>4)v.shift()
 record46(inbound?'Visita ao Brasil':'Viagem presidencial',cn(i))
}
function strategyMonth46(){
 const g=strategy46(),r=republic()
 atomicMonth46();bargainingMonth46()
 g.visits=g.visits.filter(v=>v.end>s.m)
 for(const p of roster46())p.xp=clamp(p.xp+(defense().war?6:2))
 if(g.command!=null)roster46()[g.command].trust=r.generals[0]
 if(!g.meeting&&(g.review||0)<=s.m&&(g.loyal-s.a[3]>=10||s.a[3]<40||r.generals[r.chief]<38)){
  g.meeting=true;incoming38(-5,advice46())
 }else if(world().challenge===s.m+2)incoming38(-5,advice46())
 g.loyal=s.a[3]
 if(!g.ultimatum&&(g.next||0)<=s.m){
  const i=g.countries.findIndex((c,i)=>!blocked(i)&&tension(i)>=75)
  if(i>=0){g.ultimatum={i,due:s.m+3};incoming38(i,'Exigimos uma cúpula em três meses. Aguardamos resposta em Poder e crises → Diplomacia.')}
 }else if(g.ultimatum?.due<=s.m)peace46(false,true)
 if(s.m%6===0){
  const i=g.countries.findIndex((c,i)=>!blocked(i)&&s.countries[i][1]>=65&&bond37(i)>0&&c.visited!==true)
  if(i>=0){g.countries[i].visited=true;visit46(i,true);incoming38(i,'Acabamos de chegar ao Brasil para retribuir a parceria.');s.countries[i][1]=clamp(s.countries[i][1]+3)}
 }
 const traitor=Object.values(s.dev.staff).find(p=>p.loyalty<40&&(!p.leaked||s.m-p.leaked>6))
 if(traitor){
  traitor.leaked=s.m
  const leak=g.secret&&s.m-g.secret.m<=6?g.secret.text:'Discordância interna sobre cortes orçamentários.'
  post(6,'Vazamento no gabinete',traitor.name+' revelou uma conversa reservada. '+leak,date(s.m),null,{priority44:true})
  s.a[4]=clamp(s.a[4]-5);record46('Vazamento · '+traitor.name,leak);delete g.secret
  incoming38(done(6)?-4:-5,'Urgente. '+traitor.name+' vazou informações. Perdemos 5 pontos no Congresso. Reveja a equipe.')
 }
 if(s.m%3===0&&!IA.viva())incoming38(-6-s.m/3%3,groupBrief46(-6-s.m/3%3))
 for(const p of socialState().promises){
  if(!p.result||p.due+12!==s.m||p.reviewed46)continue
  p.reviewed46=true
  const ok=p.result==='Cumprida'
  s.a[p.idx]=clamp(s.a[p.idx]+(ok?2:-2))
  post(p.author,'Um ano depois',p.label+' · '+(ok?'A promessa foi cumprida. Ainda lembro.':'Já passou um ano e a promessa ficou no papel.'),date(s.m),null,{priority44:true})
 }
}
const groupNames46=['Ministros','Governadores','Presidentes']
const group46=i=>i>=-8&&i<=-6
function showGroups46(){phoneGroup=5;phoneQuery='';phoneList()}
function groupBrief46(i){
 if(i===-6){
  const p=Object.values(s.dev.staff).sort((a,b)=>a.loyalty-b.loyalty)[0]
  return p?p.name+' · '+(p.report||'Peço uma reunião sobre o orçamento. Minha lealdade está em '+p.loyalty+'%.'):'Casa Civil · Ainda há cargos vagos. Podemos anunciar nomeações?'
 }
 if(i===-7){
  const u=republic().regions.reduce((a,b)=>a.pop<b.pop?a:b)
  return u.gov+' ('+u.uf+') · Apoio em '+u.pop+'%. Precisamos de investimentos em '+(u.health<u.edu?'saúde':'educação')+'.'
 }
 const j=strategy46().countries.findIndex((c,k)=>c.phase>0&&c.phase!==5&&!annexed(k))
 return j<0?'Itamaraty · Propomos ampliar o bloco econômico.':who37(j)+' · Queremos discutir a questão nuclear. Situação atual — '+stages46[strategy46().countries[j].phase]+'.'
}
function groupButtons46(i){
 return btn(['Nomear equipe','Ver estados','Diplomacia'][-i-6],['modal.close();go(11)','modal.close();desk(1)','panel46(3)'][-i-6])+btn('Convocar reunião · 1 bi','summit46('+i+')')
}
function summit46(i){
 const g=strategy46()
 if(g.groups[i]===s.m)return toast('O grupo já se reuniu neste mês.')
 if(!paySimple(1))return
 g.groups[i]=s.m
 if(i===-6)for(const p of Object.values(s.dev.staff))p.loyalty=clamp(p.loyalty+5)
 if(i===-7)for(const u of republic().regions)u.pop=clamp(u.pop+2)
 if(i===-8)s.a[5]=clamp(s.a[5]+3)
 const msg=['Equipe reunida. Lealdade +5.','Governadores ouvidos. Apoio nos estados +2.','Cúpula realizada. Apoio externo +3.'][-i-6]
 note37(i,'Convoco uma reunião.',true);note37(i,msg);record46(groupNames46[-i-6],msg);persist();render();chat37(i)
}
function typing46(i){
 const el=$('#history38'),bubble=el.lastElementChild
 if(!bubble?.classList.contains('bubble38'))return
 const wait=document.createElement('div')
 wait.className='bubble38 writing46';wait.textContent='Digitando…'
 bubble.hidden=true;el.append(wait);el.scrollTop=el.scrollHeight
 setTimeout(()=>{wait.remove();bubble.hidden=false;el.scrollTop=el.scrollHeight},850)
}
function scenery46(){
 if(![0,3,6,13,14].includes(layer))return ''
 const g=strategy46()
 let out=''
 const symbol=(x,y,icon)=>'<g transform="translate('+x+' '+y+')" pointer-events="none"><text text-anchor="middle" style="font-size:23px;stroke:none">'+icon+'</text></g>'
 if(layer===0||layer===6){
  for(const v of g.visits){
   if(!capitals[v.i])continue
   const [a,b]=v.inbound?capitals[v.i]:seats[9],[x,y]=v.inbound?seats[9]:capitals[v.i]
   const path='M'+a+' '+b+'Q'+((x+a)/2)+' '+(Math.min(b,y)-80)+' '+x+' '+y
   out+='<path d="'+path+'" fill="none" stroke="#2b6995" stroke-dasharray="6 6" stroke-width="2"/>'+(moving()?movingEvent(path,'<path fill="#fff" stroke="#0e4366" stroke-width="2" d="M18 0L1 -4 -8 -17 -11 -17 -7 -3 -16 -5 -16 5 -7 3 -11 17 -8 17 1 4Z"/>',13,'auto'):'')+symbol(x,y-26,'🤝')
  }
  if(g.br.phase>=2&&g.br.phase<=4)out+=symbol(seats[9][0]+28,seats[9][1],'☢️')
  if(layer===6)g.countries.forEach((c,i)=>{if(c.phase>=2&&c.phase<=4&&capitals[i])out+=symbol(capitals[i][0],capitals[i][1]-22,'☢️')})
 }
 if(layer===0||layer===13)republic().regions.forEach((u,i)=>{
  const [x,y]=seats[i]
  if(u.protest)out+=symbol(x,y-20,'📢'.repeat(u.pop<25?3:1))
 })
 out+=traffic46()
 return out
}
function negotiation46(){
 const g=strategy46(),a=g.bargain
 if(!a)return ''
 const text=a.accepted?'Acordo firmado. A bancada vai verificar o orçamento em '+date(a.end)+'.':'A bancada oferece +6 no Congresso se o orçamento atingir a meta em três meses. Descumprir custa 10 pontos.'
 return '<article><small>'+partiesNames[a.i]+' · '+parties[a.i]+'</small><h3>'+departments[a.k]+' · '+a.goal+' bi/mês</h3><p>'+text+'</p>'+(a.accepted?btn('Ajustar orçamento','go(6)','worldLink'):actions(btn('Assumir compromisso','promise46(true)'),btn('Recusar','promise46(false)')))+'</article>'
}
function promise46(ok){
 const g=strategy46(),a=g.bargain
 if(!a||a.accepted)return
 if(ok){a.accepted=true;a.end=s.m+3;s.a[4]=clamp(s.a[4]+6)}
 else delete g.bargain
 record46(partiesNames[a.i],(ok?'Compromisso':'Recusa')+' · '+departments[a.k]+' em '+a.goal+' bi')
 persist();render()
}
function bargainingMonth46(){
 const g=strategy46(),a=g.bargain
 if(a&&s.m>=a.end){
  if(a.accepted){
   const ok=s.budget[a.k]>=a.goal
   const title=partiesNames[a.i]+' · '+(ok?'Compromisso cumprido':'Rompimento com o governo')
   const msg=departments[a.k]+' recebeu '+s.budget[a.k]+' bi. A meta era '+a.goal+' bi.'
   world().parties[a.i]=clamp(world().parties[a.i]+(ok?8:-12))
   s.a[4]=clamp(s.a[4]+(ok?2:-10))
   record46(title,msg);headline(title,msg);incoming38(-1,title+'. '+msg)
  }
  delete g.bargain
 }
 if(!g.bargain&&s.m%6===1){
  const i=pick([0,1,2]),k=[4,2,3][i],goal=Math.min(s.budget[k]+1,15)
  g.bargain={i,k,goal,end:s.m+3}
  incoming38(-1,partiesNames[i]+' quer negociar '+goal+' bi para '+departments[k]+'. A proposta está no Conselho.')
 }
 for(const [i,c] of g.countries.entries()){
  if(!c.aid||s.m<c.aid)continue
  delete c.aid
  if(!blocked(i)&&bond37(i)>0){
   transfer(4);incoming38(i,'Há dois anos vocês nos socorreram. Hoje enviamos R$ 4 bi para retribuir.')
   remember37(i,1,'Retribuição da ajuda humanitária')
  }
 }
}
function traffic46(){
 if(!moving())return ''
 const car=(x,color,truck)=>'<g transform="translate('+x+' 0)" stroke="#132f36" stroke-width="1.5"><path fill="'+color+'" d="'+(truck?'M-16 -9H3V-4H11L16 1V6H-16Z':'M-13 -1L-7 -7H5L10 -2L14 0V5H-13Z')+'"/><path fill="#bfe7ee" d="M5 -3H9L12 0H5Z"/><circle cx="-8" cy="6" r="3" fill="#163035"/><circle cx="9" cy="6" r="3" fill="#163035"/></g>'
 let out=''
 if([0,14].includes(layer)&&(defense().units.length||patrolActive())){
  out+=movingEvent('M'+seats[9].join(' ')+' Q442 370 369 406 T227 335',car(0,'#7e8857',true)+car(-40,'#526d49',true)+car(-80,'#7e8857',true),22,'auto')
 }
 if(layer===0&&(strategy46().union.length||world().contracts.length||built37(16))){
  const vessel='<g transform="rotate(90)" stroke="#17384c" stroke-width="1.5"><path fill="#e9ede2" d="M-19 -11H-8V0H-19Z"/><path fill="#c17c39" d="M-7 -7H5V0H-7Z"/><path fill="#307f8a" d="M5 -7H15V0H5Z"/><path fill="#16476a" d="M-23 0H23L15 9H-18Z"/><path fill="none" stroke="#fff" d="M-31 7L-44 7M-27 3L-51 3"/></g>'
  out+=movingEvent('M570 625 Q815 402 750 226',vessel,23,'auto')
 }
 if(layer===0||layer===13)republic().regions.forEach((u,i)=>{
  if(u.protest||u.pop<75)return
  const [a,b]=seats[i]
  out+=movingEvent('M'+(a-23)+' '+(b+20)+'q32 16 74 -9','<g transform="scale(.72)">'+car(0,'#f3c942')+car(-34,'#30a579')+'<path d="M-5 -7V-29" stroke="#143944" stroke-width="2"/><path fill="#04a25c" d="M-6 -29H-25V-17H-6Z"/><path fill="#ffe06c" d="M-23 -23L-16 -28 -9 -23 -16 -18Z"/></g>',10,'auto')
 })
 return out
}
