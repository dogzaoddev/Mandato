const resolutions49=['Mediação de paz','Sanções coletivas','Inspeções nucleares','Cadeira permanente para o Brasil']
const council49=()=>neighbors.map((n,i)=>i).filter(i=>['USA','CHN','RUS','GBR','FRA'].includes(neighbors[i][0]))
function assemblyBrief49(){
 const g=state49()
 return 'Brasil · '+(g.seat?'cadeira permanente':'candidato ao Conselho')+'. '+(g.votes[0]?.summary||'Nenhuma resolução votada.')
}
function assembly49(){
 const g=state49()
 return '<h2>Organização Mundial</h2><article class="focus46"><small>CONSELHO DE SEGURANÇA</small><h3>'+council49().map(cn).concat(g.seat?['Brasil']:[]).join(' · ')+'</h3><p>'+assemblyBrief49()+'</p></article>'+
 chooseCountry()+'<p>Escolha um país para a pauta. A Assembleia exige maioria simples. Sanções e inspeções também exigem maioria no Conselho, onde o Brasil pode vetar se tiver cadeira. Para conquistar uma cadeira, obtenha dois terços e maioria no Conselho.</p>'+
 '<label>Resolução<select id="res49">'+resolutions49.map((n,j)=>'<option value="'+j+'">'+n+'</option>').join('')+'</select></label>'+
 '<label>Seu voto<select id="vote49"><option>Favorável</option><option>Contrário</option><option>Abstenção</option></select></label>'+
 '<label>Discurso na tribuna<textarea maxlength="500" id="speech49" placeholder="Explique as razões do seu voto"></textarea></label>'+
 (g.session===s.m?'<p>Nova sessão em '+date(s.m+1)+'</p>':btn('Discursar e votar','vote49()','gold wide'))+
 g.votes.slice(0,10).map(v=>'<article><small>'+date(v.month)+'</small><h3>'+escapeText(v.summary)+'</h3><p>'+escapeText(v.effect)+'</p><details><summary>Votos por país</summary>'+v.list.map((a,j)=>'<p>'+['Favoráveis','Contrários','Abstenções'][j]+' · '+a.join(', ')+'</p>').join('')+'</details></article>').join('')
}
function vote49(){
 const g=state49(),i=counterpart,k=+$('#res49').value,text=$('#speech49').value.trim(),list=[[],[],[]],yes=$('#vote49').selectedIndex
 if(g.session===s.m||k===3&&g.seat)return toast('Pauta indisponível.')
 g.session=s.m;list[yes].push('Brasil')
 const c=strategy46().countries[i],council=council49().filter(j=>!annexed(j))
 let support=g.seat&&yes===0?1:0
 const argument=text&&/paz|dialog|direito|cooper|acordo|seguranca|diploma/.test(normalize(text))?4:0
 neighbors.forEach((n,j)=>{
  if(annexed(j))return
  let score=s.countries[j][1]+bond37(j)*2+stance46(j)+(allied(j)?12:0)+(yes===0?argument:yes===1?-argument:0)
  if(k===1)score+=tension(i)/3-20+(c.phase===4?14:0)
  if(k===2)score+=c.phase>=2&&c.phase<=4?10:-15
  if(k===3)score+=(s.a[5]-60)/2-(strategy46().br.phase===4?20:0)
  if(j===i&&(k===1||k===2)||enemy(j))score=0
  const v=score>=55?0:score>=45?2:1
  list[v].push(cn(j))
  if(v===0&&council.includes(j))support++
 })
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
 record46(title,effect);persist();render()
}
function intelBrief49(){
 const h=state49().briefs.at(-1)
 return h?cn(h.i)+' · '+h.claim+' '+(h.result||'Ainda não confirmado.'):'Sem alertas recentes. Solicite um relatório reservado.'
}
function intel49(){
 const g=state49()
 return '<h2>Central de inteligência</h2>'+btn('ABIN · agentes e contraespionagem','desk(3)','worldLink')+btn('Satélite Sentinela','agencyTab(3)','worldLink')+
 (g.intruder?'<article><h3>Agente estrangeiro identificado</h3><p>Há um informante infiltrado no governo. O risco de vazamento aumenta até a resolução.</p>'+actions(btn('Expulsar','intruder49(false)'),btn('Agente duplo · 2 bi','intruder49(true)'))+'</article>':'')+
 chooseCountry()+btn('Solicitar informe','report49(counterpart);persist();render()','gold wide')+btn('Grupo reservado','chat37(-41)','wide')+
 [...g.briefs].reverse().map(h=>'<article><small>'+date(h.month)+' · '+(h.leak?'VAZOU':'RESERVADO')+'</small><h3>'+cn(h.i)+'</h3><p>'+h.claim+'</p>'+(h.result?'<p>'+h.result+'</p>':btn('Verificar fontes','verify49('+g.briefs.indexOf(h)+')','wide'))+'</article>').join('')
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
 const orbiting=orbit().observer?.i===h.i&&orbit().observer.arrived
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
function science49(){
 return '<h2>Corrida tecnológica</h2><article class="focus46"><p>'+scienceBrief49()+'</p>'+standings49().slice(0,4).map(([n,x],i)=>'<p>'+(i+1)+'º　'+n+' · '+x+'</p>').join('')+'</article>'+
 btn('Rede de satélites Cruzeiro','go(25)','worldLink')+btn('Estação orbital, Lua e Marte','hub37(3)','worldLink')+
 tech49.map(([name,c,d,b],j)=>{
 const p=state49().tech[j]
 return '<article><h3>'+name+'</h3><p>'+b+'</p>'+(p?p.done?'Concluído':meter('Entrega em '+date(p.end),clamp(100*(1-(p.end-s.m)/d))):btn('Investir '+c+' bi · '+d+' meses','fund49('+j+')','wide'))+'</article>'
 }).join('')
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
function studio49(){
 const g=state49()
 return '<h2>Estúdio do Pulso</h2><article class="focus46"><small>NAS REDES</small><p>'+socialBrief49()+'</p>'+meter('Apoio popular',approval())+btn('Ver publicações','go(8)','wide')+'</article>'+
 '<h3>Transmissão presidencial</h3><textarea id="live49" maxlength="420" placeholder="O que você quer dizer ao país?"></textarea>'+btn('Entrar ao vivo','broadcast49()','gold wide')+
 '<h3>Pesquisa de opinião</h3>'+btn('Pesquisar prioridade da população','poll49()','worldLink')+
 g.reports.slice(0,8).map(r=>'<article>'+escapeText(r)+'</article>').join('')
}
function broadcast49(){
 const g=state49(),text=$('#live49').value.trim()
 if(!text||g.live===s.m)return toast('Escreva sua fala. Uma transmissão por mês.')
 g.live=s.m
 const q=topic49(normalize(text)),v=approval()
 const viewers=Math.round((v+20)*13500)
 post(12,'Ao vivo da Presidência',text)
 g.tag=q?'#BrasilAoVivo':'#FalaPresidente'
 const comment=q==='company'?'Quantas vagas sairão do papel?':q==='army'||q==='patrol'?'Quanto custa manter as forças no exterior?':q==='security'?'Quando vamos sentir isso nas ruas?':q==='works'?'Qual é o prazo da primeira entrega?':'Vou cobrar resultados depois dessa fala.'
 post(voices49,g.tag,comment,date(s.m),null,{priority44:true})
 g.reports.unshift(date(s.m)+' · '+men(viewers)+' espectadores · '+text)
 persist();render()
 show('Transmissão ao vivo','<article class="focus46"><small>🔴 AO VIVO · '+men(viewers)+' assistindo</small><p>'+escapeText(text)+'</p></article>'+btn('Encerrar transmissão','modal.close()','wide'))
}
function poll49(){
 const g=state49(),u=republic().regions
 const needs=[['Saúde','health'],['Emprego','jobs'],['Educação','edu'],['Segurança','crime']].map(([n,k])=>[n,Math.round(u.reduce((v,r)=>v+(k==='crime'?r[k]:100-r[k]),0)/u.length)]).sort((a,b)=>b[1]-a[1])
 const result='Insatisfação por tema · '+needs.map(x=>x[0]+' '+x[1]+'%').join(' · ')
 if(g.poll!==s.m){g.poll=s.m;g.reports.unshift(date(s.m)+' · '+result);post(voices49+1,'#PesquisaNacional',result)}
 persist();render();show('Pesquisa nos estados','<p>'+result+'</p>')
}
