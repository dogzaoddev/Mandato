const resolutions49=['Mediação de paz','Sanções coletivas','Inspeções nucleares','Cadeira permanente para o Brasil']
const council49=()=>neighbors.map((n,i)=>i).filter(i=>['USA','CHN','RUS','GBR','FRA'].includes(neighbors[i][0]))
function assemblyBrief49(){
 const g=state49()
 return 'Brasil · '+(g.seat?'cadeira permanente':'candidato ao Conselho')+'. '+(g.votes[0]?.summary||'Nenhuma resolução votada.')
}
function vote49(){
 const g=state49(),i=counterpart,k=mesa82.k,text=($('#speech49')?.value||'').trim(),list=[[],[],[]],yes=mesa82.v
 if(g.session===s.m||k===3&&g.seat)return toast('Pauta indisponível.')
 g.session=s.m;list[yes].push('Brasil')
 const c=strategy46().countries[i],council=council49().filter(j=>!annexed(j))
 let support=g.seat&&yes===0?1:0
 const argument=text&&/paz|dialog|direito|cooper|acordo|seguranca|diploma/.test(normalize(text))?4:0
 const votos=votos82(k,i,yes,argument)
 votos.forEach((v,j)=>{if(v==null)return;list[v].push(cn(j));if(v===0&&council.includes(j))support++})
 mesa82.vivo={m:s.m,jogo:s,v:votos,visto:false}
 const total=list.flat().length
 const security=k===1||k===2,seats=council.length+Number(!!g.seat),veto=security&&g.seat&&yes===1
 const ok=k===3?list[0].length>=2*total/3&&support>seats/2:list[0].length>list[1].length&&(!security||support>seats/2&&!veto)
 const title=resolutions49[k]+(k===3?'':' · '+cn(i))
 const summary=title+' · '+(ok?'Aprovada':'Rejeitada')+' · '+list.map(a=>a.length).join(' / ')
 let effect='A proposta não reuniu apoio.'
 if(ok){
  if(!k){s.safety.tension[i]=clamp(tension(i)-15);for(const w of world().wars)if([w.a,w.b].includes(i)&&w.stage)w.stage=3;effect='Tensão −15. Conflitos regionais em negociação.'}
  if(k===1){c.collective=s.m+6;s.countries[i][0]=round(Math.max(-8,s.countries[i][0]-1));effect='PIB do país −1 ponto e restrição comercial por seis meses.'}
  if(k===2){if(c.phase===2){c.phase=3;c.until=s.m};effect='Inspeções autorizadas. Construção militar em andamento suspensa.'}
  if(k===3){g.seat=true;s.a[5]=clamp(s.a[5]+10);effect='Brasil entra no Conselho. Apoio externo +10.'}
 }
 if(veto)effect='Brasil vetou a resolução.'
 if(k===3||security)effect+=' Conselho · '+support+' de '+seats+' votos favoráveis.'
 if(g.seat&&k!==3&&yes===1&&ok){s.a[5]=clamp(s.a[5]-2);effect+=' Dissidência no Conselho · apoio externo −2.'}
 g.votes.unshift({summary,month:s.m,list,effect});g.votes.length=Math.min(10,g.votes.length)
 if(text)post(12,'Tribuna internacional · '+title,text)
 headline('Assembleia mundial',summary+'. '+effect,'O que muda para o Brasil?')
 record46(title,effect);Diretor.notar('Assembleia mundial: '+summary+'. '+effect+(text?' Discurso do presidente: '+text.slice(0,200):''),true);Som.tocar(ok?'vitoria':'queda');persist();render();$('aside').scrollTop=0
}
function intelBrief49(){
 const h=state49().briefs.at(-1)
 return h?cn(h.i)+' · '+h.claim+' '+(h.result||'Ainda não confirmado.'):'Sem alertas recentes. Solicite um relatório reservado.'
}
function report49(i,auto=false){
 const g=state49()
 if(g.briefs.some(h=>h.i===i&&h.month===s.m))return toast('Relatório deste mês já recebido.')
 const actual=tension(i)>=55,truth=Math.random()>.3,claim='Uma fonte ligada ao governo de '+cn(i)+' relata '+((truth?actual:!actual)?'escalada na relação com o Brasil.':'clima diplomático estável.')
 g.briefs.push({i,month:s.m,actual,truth,claim})
 if(g.briefs.length>30)g.briefs.shift()
 incoming38(auto?-40:-41,claim+' Aguardamos confirmação.')
}
function verify49(j){
 const g=state49(),h=g.briefs[j]
 if(!h||h.result)return
 if(!done(6))return toast('Ative a ABIN para verificar.')
 const orbiting=orbit().observer?.i===h.i&&orbit().observer.arrived||noMundo130()&&ronda130().c[h.i]?.m>=s.m-1
 if(!orbiting&&!(g.double>s.m)&&!paySimple(1))return
 h.result=(orbiting?'Sentinela':g.double>s.m?'Agente duplo':'ABIN')+' · '+(h.truth?'Confirmado.':'Desinformação identificada.')+' Na data do informe a tensão era '+(h.actual?'alta.':'baixa.')
 incoming38(-41,h.result);persist();render()
}
function intruder49(double){
 const g=state49()
 if(!g.intruder||double&&!paySimple(2))return
 if(double)g.double=s.m+6
 g.intruder=false;republic().shield=s.m+3
 incoming38(-41,double?'Agente duplo ativo por seis meses. Verificação sem custo.':'Agente expulso. Proteção reforçada por três meses.')
 persist();render()
}
const tech49=[
 ['IA nacional',8,3,'Ciência +6'],['Sistema operacional brasileiro',6,3,'Ciência +4'],['Celular nacional',10,4,'Apoio empresarial +6'],['Computação quântica',16,6,'Ciência +12'],['Expansão internacional de empresas',12,4,'Exportações +3 bi/mês']]
const score49=()=>s.science+Object.values(state49().tech).filter(p=>p.done).length*8+[9,10,11,13].filter(built37).length*6+orbit().covered.length
function standings49(){
 const list=overseas.map((n,j)=>[n[2],n[6]+Math.floor((s.m+j%7)/6)])
 return [['Brasil',score49()],...list].sort((a,b)=>b[1]-a[1])
}
function scienceBrief49(){
 const table=standings49()
 return 'Brasil em '+(table.findIndex(x=>x[0]==='Brasil')+1)+'º entre '+table.length+' países com '+score49()+' pontos. Líder · '+table[0][0]+'.'
}
function fund49(j){
 const g=state49(),[n,c,d]=tech49[j]
 if(g.tech[j]||!paySimple(c))return
 g.tech[j]={end:s.m+d};record46('Investimento em tecnologia',n);persist();render()
}
const voices49=authors.push(['Cris na Rua','2,4 mi de seguidores','Povo'],['Beto Explica','1,3 mi de seguidores','Imprensa'])-2
function socialBrief49(){
 const g=state49()
 return 'Aprovação de '+approval()+'%. '+(g.boycott?'Boicote contra '+firms44[g.boycott.i][0]+' até '+date(g.boycott.end)+'.':'Sem boicote ativo.')+' '+(g.tag||'#BrasilEmPauta')
}
function poll49(){
 const g=state49(),u=republic().regions
 const needs=[['Saúde','health'],['Emprego','jobs'],['Educação','edu'],['Segurança','crime']].map(([n,k])=>[n,Math.round(u.reduce((v,r)=>v+(k==='crime'?r[k]:100-r[k]),0)/u.length)]).sort((a,b)=>b[1]-a[1])
 const result='Insatisfação por tema · '+needs.map(x=>x[0]+' '+x[1]+'%').join(' · ')
 if(g.poll!==s.m){g.poll=s.m;g.reports.unshift(date(s.m)+' · '+result);post(voices49+1,'#PesquisaNacional',result)}
 persist();render();show('Pesquisa nos estados','<p>'+result+'</p>')
}
