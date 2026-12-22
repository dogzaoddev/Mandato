// Uma entrega de cada vez, inclusive após uma pausa ou troca de aparelho.
// nome, intervalo entre publicações, intervalo entre comentários (segundos), publicações por rodada da IA
const rates44=[['Tranquilo',90,140,25,45,2],['Normal',45,70,12,22,3],['Movimentado',18,30,5,10,5],['Bem devagar',240,360,60,90,1]]
const sorteio44=(a,b)=>Math.round((a+Math.random()*(b-a))*1000)
const pace44=()=>s.pace44??1
const wait44=()=>{const [,lo,hi]=rates44[pace44()];return Math.round((lo+Math.random()*(hi-lo))*1000)}
const tempo44=n=>n<90?n+' s':String(Math.round(n/30)/2).replace('.',',')+' min'
function preferences44(){
 show('Ritmo do Pulso','<p>Intervalo entre publicações de outras pessoas. Respostas ao que você escreve continuam chegando na hora.</p>'+[3,0,1,2].map(i=>{const [name,a,b]=rates44[i];return btn((i===pace44()?'✓ ':'')+name+' · uma a cada '+tempo44(a)+' a '+tempo44(b),'change44('+i+')','card')}).join('')+btn('Avisos na tela · '+(s.quiet44?'Desligados':'Ativos'),'s.quiet44=!s.quiet44;persist();preferences44()','wide'))
}
function change44(i){
 s.pace44=i;s.next44=Date.now()+wait44()
 for(const q of s.pendingPosts||[])q.due=s.next44
 Diretor.remarcar();schedulePulse();persist();modal.close();render();toast('Ritmo do Pulso · '+rates44[i][0])
}
function rank44(p){
 if(p.direct44||p.issue||p.repostId)return 6
 if(p.author===courtAuthor)return 5
 if(p.priority44||authors[p.author]?.[0]?.startsWith("Delegação • "))return 4
 if(p.thread&&byId(p.thread)?.author===12)return 3
 if(/CPI|Vazamento|#Boato|Checagem|Guerra/.test(p.topic))return 3
 return p.feature44?2:1
}
function trim44(){
 const q=s.pendingPosts??=[]
 const seen=new Set()
 s.pendingPosts=q.filter(({item:p})=>{
  const id=[p.thread,p.author,p.text].join('|')
  if(seen.has(id))return false
  seen.add(id)
  if(p.issue&&!s.inbox.some(e=>e[7]===p.issue))return false
  if(p.topic?.startsWith('#Boato')&&!republic().rumor)return false
  if(p.tracked44!=null&&!activeLaw(s.laws[p.tracked44]||{}))return false
  return rank44(p)>=3||s.m-(p.month44??s.m)<=1
 }).sort((a,b)=>rank44(b.item)-rank44(a.item)||a.due-b.due)
 let regular=0
 s.pendingPosts=s.pendingPosts.filter(q=>rank44(q.item)>=3||++regular<=5).slice(0,32)
}
function enqueue44(item){
 if(IA.viva()&&!item.issue&&!item.clip53&&item.author!==courtAuthor&&!item.repostId)return
 const now=Date.now(),pending=s.pendingPosts??=[]
 item.month44=s.m
 if(rank44(item)<3&&[...s.posts.slice(0,20),...pending.map(x=>x.item)].some(p=>p.author===item.author&&(p.text===item.text||p.topic===item.topic&&p.when===item.when)))return
 if(pending.some(({item:p})=>p.thread===item.thread&&p.author===item.author&&p.text===item.text))return
 const delay=wait44()
 pending.push({item,due:now+delay})
 trim44()
 schedulePulse()
}
function next44(){
 trim44()
 const now=Date.now()
 if(!s.pendingPosts.length||now<s.next44)return
 const ready=s.pendingPosts.filter(q=>q.due<=now)
 if(!ready.length)return
 const best=rank44(ready[0].item)
 const chosen=ready.find(q=>rank44(q.item)===best&&q.item.author!==s.lastVoice44) || ready[0]
 s.pendingPosts.splice(s.pendingPosts.indexOf(chosen),1)
 s.next44=now+wait44()
 s.lastVoice44=chosen.item.author
 return chosen.item
}
// As pautas dependem do estado do save e da redação da medida.
function angle44(law){
 const raw=law.provisions||law.body||'',t=normalize(raw)
 const [_,tag,id,a,b]=subject(raw)
 const safety=publicSafety()
 const options=[
 [/patrulh.*fronteir|fronteir.*patrulh/,3,'Que trechos da fronteira vão receber reforços primeiro?','As equipes de patrulha vão trabalhar junto com a fiscalização dos postos?'],
 [/fronteir|estrangeir|imigra/,social,law.reverse?'Com a reabertura, já dá para remarcar as viagens internacionais?':'Quem já estava em trânsito quando a regra mudou vai poder concluir a viagem?',law.reverse?'Os postos já receberam as regras de entrada?':'O bloqueio também vale para motoristas estrangeiros que trazem carga?'],
 [/facc|presidio|penitenci|prisoes/,3,'O sistema tem '+safety.held+' presos e '+safety.capacity+' vagas. Como vai ficar a lotação?','O próximo boletim vai mostrar se caiu a influência das facções? Hoje o índice está em '+safety.gangs+'.'],
 [/internet.*escol|escol.*internet/,2,'A conexão vai chegar também às escolas rurais?','Aqui o sinal cai quando duas turmas usam a rede. Vão medir a qualidade durante as aulas?'],
 [/salario.*profess|piso.*profess/,2,'A mudança também vale para os professores temporários?','Quem vai acompanhar o pagamento do piso em cada município?'],
 [/satelite|orbita|espac|foguete/,social+4,'A AEB vai abrir os dados das missões para as universidades?','Que parte do programa vai ser desenvolvida aqui? A verba espacial está em R$ '+s.budget[5]+' bi por mês.'],
 [/energia solar|paineis solares/,0,'Quem mora de aluguel também vai poder participar?','O programa cobre a instalação ou só os painéis?'],
 [/corrup|licitac|transparencia/,7,'Os contratos vão poder ser consultados por qualquer pessoa?','Quem vai auditar os primeiros resultados?'],
 [/moradia|aluguel|habitac/,0,'As famílias da fila de moradia vão manter a posição?','A medida alcança quem vive de aluguel no interior?'],
 [/exercito|militar|marinha|defesa nacional/,3,'Como vai ser o treinamento das equipes?','O comando vai divulgar o calendário das operações?'],
 [/hospital|consulta|saude|sus\b/,10,'Na minha unidade a dúvida é como fica a fila de quem já aguarda atendimento.','A verba da saúde é de R$ '+s.budget[4]+' bi por mês. Quanto vai chegar aos postos?'],
 [/enchente|inundac|seca|desastre/,social+1,'Quando as famílias afetadas vão receber uma orientação da Defesa Civil?','Os municípios menores vão ter equipes de apoio?']
 ]
 const match=options.find(x=>x[0].test(t))
 const author=match?.[1]??id
 const pool=match?match.slice(2):[a,b]
 if(law.duration)pool.push('Quando terminar o prazo de '+law.duration+(law.duration===1?' mês':' meses')+', quais resultados vão decidir se a medida continua?')
 const prior=[...s.posts.slice(0,40),...(s.pendingPosts||[]).map(q=>q.item)]
 const fresh=pool.filter(line=>!prior.some(p=>p.text.includes(line)))
 const question=pick(fresh.length?fresh:pool)
 const focus=(law.ementa||raw.split('\n')[0]).replace(/^Art\. 1º (Fica estabelecida a seguinte diretriz nacional: )?/,'').slice(0,115).replace(/\.$/,'')
 return [author,'“'+focus+'” — '+question,tag]
}
function snapshot44(){
 return {m:s.m,security:s.security,gangs:publicSafety().gangs,science:s.science,approval:approval(),external:s.a[5],budget:[...s.budget]}
}
function follow44(){
 const law=s.laws.findLast(l=>activeLaw(l)&&l.before44&&!l.review44&&s.m>l.before44.m)
 if(!law)return
 law.review44=true
 const prev=law.before44,tag=subject(law.provisions||law.body)[1]
 const [key,label,now]=({
  Segurança:['security','Segurança',s.security],
  Espaço:['science','Ciência',s.science],
  Tecnologia:['science','Ciência',s.science],
  Fronteiras:['external','Apoio externo',s.a[5]],
  Diplomacia:['external','Apoio externo',s.a[5]]
 })[tag]||['approval','Aprovação popular',approval()]
 const change=now-prev[key]
 const text=label+' em '+date(prev.m)+' antes da medida, '+prev[key]+'%. Agora, '+now+'%. '+(tag==='Segurança'?'O índice das facções passou de '+prev.gangs+' para '+publicSafety().gangs+'.':change>0?'O indicador subiu. O que mais mudou nesse período?':change<0?'Houve queda. A equipe vai rever a execução?':'O indicador ficou estável. Que resultado concreto já dá para conferir?')
 post(change<0?social+3:6,'Balanço · '+law.title,text,date(s.m),null,{thread:law.pulseId,feature44:true,tracked44:s.laws.indexOf(law)})
}
function report44(){
 const r=republic(),a=expansion().alert,w=world(),d=defense()
 const topics=[]
 const region=r.regions.reduce((a,b)=>a.pop<b.pop?a:b)
 const sector=['Saúde','Educação','Emprego'][[region.health,region.edu,region.jobs].indexOf(Math.min(region.health,region.edu,region.jobs))]
 topics.push([7,'Giro dos estados · '+region.uf,'A aprovação em '+region.uf+' está em '+region.pop+'%. '+sector+' tem o menor índice entre saúde, educação e emprego. Qual será a prioridade local?'])
 const project=Object.entries(expansion().works).find(([,p])=>!p.done)
 if(project)topics.push([1,builds37[project[0]][0],'A entrega está prevista para '+date(project[1].end)+'. Os fornecedores locais vão poder acompanhar o cronograma?'])
 if(a)topics.push([social+1,weather37[a.i][0],a.help?'As equipes foram mobilizadas. Quando sai o balanço do atendimento?':'O prazo para enviar ajuda vai até '+date(a.end)+'. Há uma decisão da Defesa Civil?'])
 const c=w.wars.find(c=>c.stage===2)
 if(c)topics.push([8,crisisName(c),'O conflito atingiu '+c.heat+'% de tensão. A diplomacia brasileira pretende propor mediação?'])
 if(d.sites.length)topics.push([5,'Presença no exterior','Há '+d.sites.length+' base(s) no exterior. A comissão pediu um balanço das missões internacionais.'])
 const i=s.countries.reduce((a,b,j)=>b[1]<s.countries[a][1]?j:a,0)
 if(s.countries[i][1]<50)topics.push([9,'Diplomacia · '+cn(i),'O apoio ao Brasil em '+cn(i)+' está em '+s.countries[i][1]+'%. '+(blocked(i)?'O embargo continua. Há espaço para retomar as conversas?':'Uma visita presidencial pode ajudar a recompor a relação?')])
 const pledge=socialState().promises.find(p=>!p.result)
 if(pledge)topics.push([social+3,'Promessa em aberto','“'+pledge.label+'” foi a meta anunciada. O prazo termina em '+date(pledge.due)+'.'])
 const recent=s.posts.slice(0,18).map(p=>p.topic)
 const chosen=pick(topics.filter(([,t])=>!recent.includes(t)))
 if(chosen)post(...chosen,date(s.m),null,{feature44:true})
}
