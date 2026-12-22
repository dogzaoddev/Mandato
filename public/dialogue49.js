// Memória e interpretação locais, independentes para cada conversa e partida.
function state49(){
 return s.live49??={memory:{},blocked:[],patrols:[],serial:0,alert:0,reserve:10000,tech:{},cities:{},votes:[],briefs:[],reports:[],calls:[],start:s.m,previous:s.countries.map(c=>c[1]),prior:s.a.slice(),influence:0}
}
const contacts49=[['Número desconhecido','Denúncia confidencial'],['Núcleo reservado','Grupo sigiloso'],['Gabinete de crise','Reunião emergencial']]
const special49=i=>i<=-40&&i>=-42
const muted49=i=>state49().blocked.includes(i)
const role49=i=>contacts49[-40-i]
const topics49={
 institution:'institu democrac confianca stf tribunal ditadura regime constituicao',
 patrol:'patrulh africa navio frota aeronave fragata aviao avioes marinha esquadra submarino recuperacao',
 crisis:'crise prioridade urgencia urgente risco situacao recomenda conselho alerta relatorio problema perigo',
 relations:'aliad diplom tensao guerra alianca fronteira externo internacional invasao conflito sancao',
 atom:'nuclear bomba atomica desarmamento',
 assembly:'assembleia ordem mundial onu cadeira resolucao votacao mundial',
 ballot:'congres bancada deputado impeachment votacao parlamentar oposicao',
 security:'seguranca faccao preso prisao policia criminalidade',
 economy:'tesouro saldo economia pib gasto receita orcamento dinheiro',
 company:'empresa isencao emprego vagas fabrica incentivo industria',
 works:'obras construir obra rodovia ferrovia porto cidade hospital escola',
 approval:'aprovacao popularidade protesto apoio popular povo pesquisa',
 science:'tecnolog ciencia inovacao satelite artificial ia celular quantico',
 army:'militar soldado tropas exercito divisao comandante general',
 intelligence:'abin espiao espionagem agente vazamento',
 law:'lei leis legislacao projeto pauta sugestao ideia decreto',
 social:'pulso meme boicote influenciador hashtag rede',
 promise:'promessa prometi compromiss compromisso'
}
function topic49(t){
 if(/ultima lei|leis em vigor|leis que|minha lei|ultimo decreto/.test(t))return 'law'
 if(/apoio (do |no )?congres/.test(t))return 'ballot'
 if(/apoio (externo|internacional)|aliados/.test(t))return 'relations'
 if(/o que mudou|balanco mensal|desde o mes/.test(t))return 'changes'
 if(/inteligencia(?! artificial)/.test(t))return 'intelligence'
 const words=t.split(/[^a-z0-9]+/).filter(Boolean)
 let best='',points=0
 for(const [key,vocabulary] of Object.entries(topics49)){
  const n=vocabulary.split(' ').reduce((sum,w)=>sum+(words.some(a=>a===w)?3:w.length>3&&words.some(a=>a.startsWith(w))?2:0),0)
  if(n>points){best=key;points=n}
 }
 return best
}
function country49(t){
 const line=' '+t.replace(/[^a-z0-9]+/g,' ')+' '
 if(/\b(eua|estados unidos)\b/.test(t))return neighbors.findIndex(n=>n[0]==='USA')
 return neighbors.map((n,i)=>[normalize(n[1]).replace(/[^a-z0-9]+/g,' '),i]).sort((a,b)=>b[0].length-a[0].length).find(([n])=>line.includes(' '+n+' '))?.[1]
}
function risks49(){
 const g=state49(),v=strategy46(),w=world(),risks=[]
 const add=(n,key,title,why,action,delay,cost,open,label,i)=>risks.push({n,key,title,why,action,delay,cost,open,label,i})
 if(w.challenge)add(110,'ballot','A oposição tenta afastar o governo.','A decisão será em '+date(w.challenge)+'. Aprovação de '+approval()+'% e apoio parlamentar de '+s.a[4]+'%.','Converse com uma bancada no Conselho.','Se a aprovação ficar abaixo de 45% e o apoio '+(s.reg>=2?'militar':'parlamentar')+' abaixo de 40%, haverá destituição.','Uma rodada de negociação custa 2 bi.','panel46()','Reunir o Conselho')
 if(v.ultimatum)add(108,'relations',cn(v.ultimatum.i)+' exige uma cúpula.','O prazo termina em '+date(v.ultimatum.due)+'.','Recomendo mediar a crise.','A recusa aumenta a tensão em 12 pontos.','A mediação custa 2 bi.','panel46(3)','Ver ultimato',v.ultimatum.i)
 if(defense().war)add(105,'army','Estamos em guerra com '+cn(defense().war.i)+'.','Há '+men(strength(defense().war.i))+' militares no país.','Revise as opções de paz.','As tropas continuarão expostas a perdas.','Consulte as condições de cada proposta.','peaceTalk()','Negociar paz')
 if(v.meeting)add(94,'army','O comando pede uma reunião.',advice46(),'Sugiro ouvir o comandante.','Ignorar o pedido custa quatro pontos de apoio militar.','A audiência não exige verba.','panel46()','Receber comando')
 if(s.a[6]<50)add(85,'institution','As instituições precisam de atenção.',advice44(),'Podemos publicar os contratos e despesas.','O regime atual '+(s.reg?'retira '+s.reg+' ponto(s) por mês.':'não tem penalidade mensal automática.'),'Publicar contratos é grátis. Audiência custa 1 bi e auditoria custa 3 bi.','trust44()','Ver ações')
 if(s.dev.scandal)add(81,'intelligence','Há uma denúncia pendente.',s.dev.scandal.subject+' está sob suspeita.','Confira as provas na Controladoria.','A crise pode reduzir o apoio parlamentar.','A apuração leva dois meses.','go(17)','Abrir Controladoria')
 const p=g.patrols.find(p=>p.phase===0&&p.hp<=50)
 if(p)add(78,'patrol','Uma patrulha precisa de revisão.',sea49[p.zone][0]+' · condição de '+p.hp+'%.','Recomendo chamar a unidade de volta.','Com desgaste alto, o comando inicia o retorno.','A recuperação na base é gratuita.','hub49(1)','Sala de guerra')
 const i=neighbors.map((_,i)=>i).sort((a,b)=>tension(b)-tension(a))[0]
 if(tension(i)>=50)add(82,'relations','Tensão com '+cn(i)+' em '+tension(i)+'%.',bilateral49(i),'Converse com o governo antes de assumir uma intenção hostil.','Não temos confirmação de ataque. Observe os próximos relatórios.','A ligação é gratuita.','call49('+i+')','Ligar para '+cn(i),i)
 const u=republic().regions.reduce((a,b)=>a.pop<b.pop?a:b)
 add(20,'approval','O menor apoio está em '+u.uf+'.','São '+u.pop+'% no estado, contra '+approval()+'% no país.','Sugiro '+(u.protest?'ouvir os manifestantes.':'priorizar '+(u.health<u.edu?'saúde.':'educação.')),'Sem investimento, os serviços podem continuar pesando na aprovação.','Uma obra estadual custa 3 bi.','regional('+provinces.indexOf(u.uf)+')','Abrir estado')
 return risks.sort((a,b)=>b.n-a.n)
}
function bilateral49(i){
 const g=state49(),pct=s.countries[i][1],diff=pct-((g.before||g.previous)[i]??pct)
 return cn(i)+' tem '+pct+'% de apoio ao Brasil'+(diff?' ('+signed(diff)+' pontos desde o último balanço)':'')+' e '+tension(i)+'% de tensão. '+(enemy(i)?'Estamos em conflito.':blocked(i)?'O comércio está bloqueado.':allied(i)?'É um aliado militar.':'Não há aliança militar.')+' '+(expansion().mem[i]?.events[0]||'')
}
function remember49(i,topic,lines,open,label,context={}){
 const g=state49(),old=g.memory[i]
 if(old?.first===lines[0]&&lines.length>1)lines=[lines[1],...lines.slice(2)]
 g.memory[i]={topic,first:lines[0],open,label,...context}
 return lines.filter(Boolean)
}
function maya49(t,id=-5){
 const g=state49(),m=g.memory[id]||{},target=country49(t)
 const firm=firms44.findIndex(([name])=>(' '+t.replace(/[^a-z0-9]+/g,' ')+' ').includes(' '+normalize(name)+' ')&&(name!=='Vale'||/a vale|empresa vale|mineradora/.test(t)))
 const next=firm>=0?'company':topic49(t),follow=/e se|esperar|adiar|demorar|ignorar|nao fizer|custa|custo|quanto|preco|detalhe|por que|porque|como|depois|alternativa|outra|prazo|quando|qual|mais|onde|isso|dele|dela|valor|explique|motivo|vale a pena|consequencia|impacto|sem incentivo|parcial|sem isencao/.test(t)
 const zone=[/angola/,/guine/,/boa esperanca/,/oriental|leste da africa/,/atlantico sul/,/brasileira|do brasil/,/caribe/,/pacifico/,/indico/,/japao/,/atlantico norte/,/tasmania/].findIndex(rule=>rule.test(t))
 let topic=m.selectZone&&zone>=0?'patrol':target!=null&&next!=='patrol'?'relations':next||((follow||/^(e |sim|continua|ok)/.test(t))&&m.topic)||'crisis'
 const risk=risks49(),reason=/por que|porque|motivo|detalhe|explic/.test(t),cost=/quanto|cust|preco|valor/.test(t),wait=/esperar|adiar|demorar|ignorar|nao fizer|e se/.test(t)
 const priority=topic==='crisis'||(!next&&target==null&&m.risk&&follow)
 let r=priority?(risk.find(x=>!next&&x.key===m.risk)||risk[0]):null
 if(priority&&/outr|proxim|alternativa/.test(t))r=risk[(risk.findIndex(x=>x.key===m.risk)+1)%risk.length]
 const answer=(lines,open,label,context)=>remember49(id,topic,lines,open,label,context)
 if(topic!=='patrol'&&!next&&target==null&&!follow&&!/^(e |sim|continua|ok)|ajud|fazer|maya|novidade|atencao|resumo|prioriz|sugere/.test(t))return ['Não entendi bem o pedido. Quer analisar uma lei, uma empresa ou a situação do governo?', 'Se for uma negociação, diga o nome do país ou da empresa.']
 if(topic==='changes'){
  const changes=s.a.map((v,j)=>({j,d:v-(g.baseline||g.prior)[j]})).filter(o=>o.d).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d))
  return answer([changes.length?'Desde o último balanço, as maiores mudanças foram em '+changes.slice(0,3).map(({j,d})=>groups[j]+' ('+signed(d)+' pontos)').join(', ')+'.':'Os índices de apoio continuam iguais ao último balanço.',risk[0].title+' '+risk[0].action],risk[0].open,risk[0].label,{risk:risk[0].key})
 }
 if(topic==='law'&&/ultima|ultimo|em vigor|minha|aprovad|publiquei|impacto|efeito|custa|consequencia/.test(t)){
  const l=/em vigor/.test(t)?s.laws.findLast(l=>l.status==='Em vigor'):s.laws.at(-1)
  if(!l)return answer(['Não encontrei uma medida com esse critério. Quer consultar a lista de leis?'],'go(1)','Ver leis')
  const detail=l.status==='Na Câmara'?'Apoio no Congresso em '+s.a[4]+'%. A votação será em '+date(s.m+1)+'.':l.status==='Em vigor'&&l.v?'Efeitos diretos da medida na publicação · '+(summary(l.v)||'sem mudança nos indicadores')+'.':l.body.slice(0,250)
  return answer([l.title+' · '+l.status+'.',detail],'go(1)','Ver legislação')
 }
 if(r)return answer(cost?[r.cost,'Temos R$ '+treasury()+' bi disponíveis.']:wait?[r.delay,r.action]:reason?[r.why,r.action]:[r.title,r.why,r.action],r.open,r.label,{risk:r.key,country:r.i})
 if(topic==='relations'){
  if(target==null&&/apoio externo|apoio internacional|aliados/.test(t))return answer([mayaReply44('aliados'),neighbors.map((_,i)=>i).filter(i=>allied(i)).map(cn).join(', ')],'go(3)','Relações')
  const i=target??m.country??neighbors.map((_,i)=>i).sort((a,b)=>tension(b)-tension(a))[0]
  const c=strategy46().countries[i]
  if(wait){
   const u=strategy46().ultimatum
   return answer([u?.i===i?'Temos até '+date(u.due)+' para responder ao ultimato de '+cn(i)+'.':enemy(i)?'Enquanto a guerra com '+cn(i)+' continuar, nossas forças ficam expostas.':tension(i)>=50?'Com '+tension(i)+'% de tensão, eu abriria diálogo com '+cn(i)+' ainda neste mês.':'Com '+tension(i)+'% de tensão, podemos aguardar o próximo balanço de '+cn(i)+'.',u?.i===i?'Recusar aumenta a tensão em 12 pontos.':'Vou acompanhar as mudanças no apoio. Hoje ele está em '+s.countries[i][1]+'%.'],'call49('+i+')','Ligar para '+cn(i),{country:i})
  }
  return answer([bilateral49(i),profiles46[c.profile]+' no poder. '+(cost?'Podemos propor 2, 4 ou 6 bi em investimento.':wait?'A tensão sozinha não confirma uma ofensiva.':blocked(i)?'Resolva o bloqueio antes de investir.':'Sugiro ouvir '+who37(i)+' por telefone.')],'call49('+i+')','Ligar para '+cn(i),{country:i})
 }
 if(topic==='institution')return answer([cost?'Contratos públicos +4 grátis, audiência +6 por 1 bi ou auditoria +9 por 3 bi.':advice44(),wait?'Se o regime continuar, a perda automática em três meses será de até '+s.reg*3+' pontos.':'O limite é uma ação de confiança por mês.'],'trust44()','Recuperar instituições')
 if(topic==='patrol'&&(zone>=0||/africa|patrulhar|enviar/.test(t))){
  if(zone<0&&!/africa/.test(t))return answer(['Qual é a região da missão? Temos '+sea49.length+' opções, incluindo Costa de Angola, Caribe e Mar do Japão.'],'hub49(1)','Escolher região',{selectZone:true})
  const z=Math.max(0,zone)
  const kind=/aviao|avioes|caca/.test(t)?1:/drone/.test(t)?3:/submarino/.test(t)?2:5
  const stock=republic().equipment[kind]
  return answer([sea49[z][0]+' · '+arsenal[kind]+'. '+(stock?'Temos '+stock+' disponíveis.':'Precisamos produzir antes do envio. Uma unidade custa '+productionOrder(kind,1).cost+' bi.'),'O envio custa 2 bi. Posso deixar a região e a unidade selecionadas para você revisar.'],'hub49(1)','Preparar patrulha',{zone:z,kind})
 }
 if(topic==='patrol')return answer([fleetBrief49(),cost?'Cada envio custa 2 bi. O retorno e os reparos são gratuitos.':'Cada missão dura até três meses, com retorno e manutenção antes de novo envio.'],'hub49(1)','Ver patrulhas')
 if(topic==='economy')return answer(['Tesouro de R$ '+treasury()+' bi. Saldo mensal de '+signed(balance())+' bi e PIB de '+signed(s.gdp)+'%.',balance()<0?'Se mantiver o ritmo, em três meses a variação será de '+(balance()*3)+' bi.':'O saldo permite planejar novos projetos.'],'go(6)','Orçamento')
 if(topic==='ballot')return answer(['Apoio no Congresso em '+s.a[4]+'%. A oposição mobiliza '+world().opposition+'%.',strategy46().bargain?'Há uma proposta de bancada no Conselho.':'Negociar apoio custa 2 bi e rende quatro pontos.'],'panel46()','Conselho')
 if(topic==='army')return answer([branches.map((n,j)=>n+' '+s.dev.readiness[j]+'%').join(' · '),advice46()],'hub49(1)','Sala de guerra')
 if(topic==='assembly')return answer([assemblyBrief49(),'Apoio bilateral, alianças e sanções pesam nos votos.'],'hub49(2)','Assembleia')
 if(topic==='intelligence')return answer([intelBrief49(),'Uma suspeita precisa de verificação antes de virar uma decisão.'],'hub49(3)','Relatórios')
 if(topic==='science')return answer([scienceBrief49(),'A posição mundial muda com cada entrega.'],'hub49(4)','Corrida tecnológica')
 if(topic==='social')return answer([socialBrief49(),'Posso abrir o estúdio para uma transmissão.'],'hub49(5)','Estúdio')
 if(topic==='promise'){
  const p=socialState().promises.find(p=>!p.result)
  return answer([p?p.label+' · prazo em '+date(p.due):'Não há compromissos do Pulso em aberto.'],'showPromises()','Compromissos')
 }
 if(topic==='company'){
  const i=firm>=0?firm:m.firm??gCompany49(),f=site44(i),name=firms44[i][0]
  const offer=/sem incentivo|sem isencao|zero/.test(t)?0:/parcial|reduz|menos/.test(t)?1:/total|integral/.test(t)?2:m.firm===i?m.offer??2:2
  const d=terms44(i,offer)
  const detail=f.stage==='open'?(d.ok?['Sem incentivo','Com incentivo parcial','Com incentivo integral'][offer]+', seriam '+men(d.jobs)+' vagas em '+d.months+' meses. Custo de R$ '+d.cost+' bi.':'A empresa exige ao menos 1 bi de incentivo.'):briefFirm44(i)
  return answer([name+' · '+provinces[f.r]+'. '+detail,f.stage==='open'?'Quer que eu abra a conversa para negociar?':''],'chat37('+firmID44(i)+')','Falar com '+name,{firm:i,offer})
 }
 const other={law:['lei','go(9)','Sugestões'],atom:['nuclear','panel46(2)','Programa nuclear'],security:['segurança','go(19)','Segurança'],works:['obra','hub37(2)','Megaprojetos'],approval:['apoio','desk(1)','Estados']}[topic]
 return answer([mayaReply44(other[0]),cost&&topic==='works'?'A obra estadual custa 3 bi. Megaprojetos têm preços próprios.':''],other[1],other[2])
}
function gCompany49(){return Math.max(0,council44().sites.findIndex(f=>!f.existing&&f.stage==='open'))}
function conversation49(i,t,fallback){
 const g=state49(),m=g.memory[i]||{}
 if(/^(ola|oi|bom dia|boa tarde|boa noite|tudo bem)[!.? ]*$/.test(t))return ['Olá, presidente '+s.name+'.',i===-5?risks49()[0].title:brief37(i)]
 if(/^(valeu|obrigad|ate logo)/.test(t))return ['Até mais, presidente.']
 if(i===-5||i===-42){
  if(/^(sim|pode|abra|abrir|quero|vamos|pode abrir)[!.? ]*$/.test(t)&&m.label)return ['Toque em “'+m.label+'” aqui na conversa para continuar.']
  if(/^(nao|deixa|agora nao|depois)[!.? ]*$/.test(t))return ['Tudo bem. Não vou encaminhar nada.']
  return maya49(t,i)
 }
 if(i===-40){
  const h=g.briefs.at(-1)
  return [h?'É sobre '+cn(h.i)+'. '+h.claim:'Tenho uma pista, mas ainda não consegui confirmar a fonte.','Peça à ABIN para verificar antes de falar em público.']
 }
 if(i===-41||i===-4)return [intelBrief49(),done(6)?'O próximo passo é cruzar os informes com os dados do Sentinela.':'Precisamos da ABIN ativa para verificar as fontes.']
 if(i===-2&&(/navio|patrul|mar|africa|aviao|frota/.test(t)||m.topic==='patrol'&&!topic49(t)))return remember49(i,'patrol',[fleetBrief49(),'Posso abrir a sala de guerra. Precisamos da sua confirmação para deslocar qualquer unidade.'],'hub49(1)','Abrir sala')
 if(i===-1||i===-3||i===-2)return maya49(i===-3&&!topic49(t)?'empresas':t,i)
 if(i>=0&&!blocked(i)){
  const c=strategy46().countries[i],last=expansion().mem[i]?.events[0],score=clamp(s.countries[i][1]+bond37(i)*4)
  const offer=t.match(/\b(2|4|6)\s*(?:bi|bilhoes|bilhao)\b/)
  const topic=offer||/invest|negoci|comerc|proposta/.test(t)?'deal':/pacto|cient|pesquisa|tecnologia/.test(t)?'pact':topic49(t)||m.topic
  const tone=['Podemos buscar uma saída juntos.','Preciso defender os interesses de '+cn(i)+'.','Vamos aos termos.','Segurança vem em primeiro lugar.'][c.profile]
  if(topic==='deal'&&!(council44().pitches[i]>s.m)){
   const value=offer?+offer[1]:m.value,weight=s.countries[i][1]+bond37(i)*3+stance46(i)
   const min=weight>=70?2:weight>=50?4:weight>=35?6:0
   const reply=!min?'Antes de falar de valores, precisamos reconstruir a confiança. Podemos marcar uma visita?':value>=min?'Os '+value+' bi são aceitáveis. Aguardo a proposta oficial pelo botão de negociação.':value?'Por '+value+' bi ainda não consigo o apoio do gabinete. Podemos fechar por '+min+' bi?':'Para nós, o acordo precisa de pelo menos '+min+' bi. O que o Brasil propõe?'
   return remember49(i,topic,[tone,reply],null,null,{value})
  }
  const lines=topic==='deal'?[tone,council44().pitches[i]>s.m?'Nosso acordo vale até '+date(council44().pitches[i])+'.':'Avaliamos aportes de 2, 4 ou 6 bi. '+(last?'Levarei em conta nosso último contato. '+last:'Uma visita ajudaria a construir confiança.')]:
   topic==='pact'?[tone,score>=60?'Nossa confiança está em '+score+'%. Podemos firmar o pacto científico por 3 bi.':'A confiança está em '+score+'%. Precisamos de 60% para o pacto. Que tal uma visita?']:
   topic==='atom'?['Nossa posição é '+stages46[c.phase].toLowerCase()+'.',c.phase===4?'Queremos garantias de segurança antes de aceitar inspeções.':'Podemos discutir o tema na Assembleia.']:
   topic==='assembly'?[tone,'Nossa posição depende da resolução. '+(allied(i)?'Somos aliados, mas cada voto é independente.':'O apoio ao Brasil está em '+s.countries[i][1]+'%.')]:
   topic==='relations'||topic==='army'?[tone,tension(i)>65?'A tensão chegou a '+tension(i)+'%. Precisamos de diálogo antes de qualquer novo pacto.':allied(i)?'Temos um acordo de defesa em vigor.':'Podemos estudar uma aliança na próxima rodada.',last||'']:
   [fallback,last?'Ainda lembro do nosso último contato. '+last:'']
  return remember49(i,topic,lines)
 }
 if(business48(i)){
  const j=firmIndex44(i),f=site44(j)
  if(f.stage==='open'&&/prazo|quanto tempo|quantas vagas|quanto custa|e se/.test(t)&&m.offer!=null&&!/total|parcial|sem incentivo/.test(t)){
   const d=terms44(j,m.offer)
   return ['Pelas condições que discutimos, seriam '+men(d.jobs)+' vagas em '+d.months+' meses.','O custo para o governo seria de R$ '+d.cost+' bi.']
  }
  g.memory[i]={offer:/reduz|menos|parcial|menor/.test(t)?1:/zero|sem incentivo|sem isenc/.test(t)?0:2}
 }
 return [fallback]
}
function animate49(count){
 const el=$('#history38')
 if(!el||!count||!moving())return
 const bubbles=[...el.querySelectorAll('.bubble38')].slice(-count)
 const wait=document.createElement('div')
 wait.className='bubble38 writing46';wait.textContent='Digitando…'
 bubbles.forEach(b=>b.hidden=true)
 bubbles[0].before(wait)
 el.scrollTop=el.scrollHeight
 bubbles.forEach((b,j)=>setTimeout(()=>{
  if(!el.isConnected)return
  b.hidden=false;b.after(wait)
  if(j===bubbles.length-1)wait.remove()
  el.scrollTop=el.scrollHeight
 },550+j*900))
}
function chatTools49(i){
 const m=state49().memory[i]
 return (m?.label?btn(escapeText(m.label),'follow49('+i+')'):'')+(i===-40?btn('Verificar pista','hub49(3)'):i===-41?btn('Analisar dossiês','hub49(3)'):i===-42?btn('Convocar reunião','meeting49()'):'')
}
function follow49(i){
 const m=state49().memory[i],op=m?.open
 if(!op)return
 modal.close()
 const key=op.match(/^(go|panel46|hub49|hub37|chat37|desk|regional|call49)\((-?\d+)\)$/)
 if(op==='hub49(1)'&&sea49[m.zone]&&craft49.includes(m.kind)){
  hub49(1);$('#sea49').value=m.zone;$('#craft49').value=m.kind
  $('#sea49').scrollIntoView({block:'center'});return
 }
 if(key)return ({go,panel46,hub49,hub37,chat37,desk,regional,call49})[key[1]](+key[2])
 if(op==='trust44()')trust44()
 if(op==='peaceTalk()')peaceTalk()
 if(op==='showPromises()')showPromises()
}
function options49(i){
 const msg=expansion().threads[i].findLast(m=>m.mine&&!m.removed)
 const opts=btn(muted49(i)?'Desbloquear contato':'Bloquear contato','block49('+i+')','wide')+
 (msg?btn('Apagar minha última mensagem','erase49('+i+','+msg.seq+')','wide'):'')+
 (i>=0||i>=-5&&i<0?btn('Fazer ligação','call49('+i+')','wide'):'')+btn('Voltar à conversa','chat37('+i+')','link')
 show(who37(i),'<p>Bloquear silencia mensagens desse contato. Apagar não desfaz decisões nem repercussões.</p>'+opts)
}
function block49(i){
 const g=state49()
 if(muted49(i))g.blocked=g.blocked.filter(k=>k!==i)
 else g.blocked.push(i)
 persist();chat37(i)
}
function erase49(i,seq){
 const msg=expansion().threads[i].find(m=>m.seq===seq&&m.mine)
 if(msg){msg.t='Mensagem apagada';msg.removed=true}
 persist();chat37(i)
}
function call49(i,ring=false){
 if(muted49(i))return toast('Contato bloqueado.')
 const g=state49()
 if(ring)g.ringing=i
 else{
  delete g.ringing
  const r=risks49()[0]
  const msg=i>=0?'Presidente, aqui é '+who37(i)+'. '+(enemy(i)?'Precisamos negociar a paz. Podemos abrir o canal diplomático?':blocked(i)?'Quero discutir as restrições ao nosso comércio.':tension(i)>50?'A tensão entre nossos governos chegou a '+tension(i)+'%. Podemos conversar antes que piore?':allied(i)?'Gostaria de rever nossa cooperação militar. Tem um minuto?':'Podemos conversar sobre um investimento bilateral?'):i===-4?intelBrief49():i===-2?fleetBrief49():i===-5?r.title+' '+r.action:brief37(i)
  note37(i,'Ligação · '+msg)
  g.calls.unshift({i,m:s.m,msg});g.calls.length=Math.min(15,g.calls.length)
 }
 persist()
 phoneFrame('<div class="call49"><small>WHATSAPP · LIGAÇÃO SIMULADA</small>'+avatar38(i)+'<h2>'+escapeText(who37(i))+'</h2>'+(ring?'<p>Ligação recebida…</p>'+actions(btn('Atender','call49('+i+')','gold'),btn('Recusar','decline49('+i+')')):'<p>'+escapeText(g.calls[0].msg)+'</p>'+btn(i>=0?'Negociar por mensagem':'Responder por mensagem','chat37('+i+')','wide')+btn('Encerrar','modal.close()','danger wide'))+'</div>','wall38')
}
function decline49(i){
 delete state49().ringing;note37(i,'Chamada recusada');persist();modal.close()
}
function meeting49(){
 const g=state49()
 if(g.met===s.m)return toast('A equipe já se reuniu neste mês.')
 g.met=s.m
 note37(-42,'Convoco uma reunião de emergência.',true)
 for(const r of risks49().slice(0,3))note37(-42,'Maya · '+r.title+' '+r.action)
 note37(-42,'Comando · '+fleetBrief49())
 note37(-42,'Casa Civil · Congresso em '+s.a[4]+'%. Temos '+s.inbox.length+' pedidos no Gabinete.')
 persist();chat37(-42);animate49(Math.min(3,risks49().length)+2)
}
function messages49(){
 const g=state49(),r=risks49()[0]
 if(r.n>=78&&g.lastRisk!==r.key){
  g.lastRisk=r.key;g.memory[-5]={topic:'crisis',risk:r.key,open:r.open,label:r.label}
  incoming38(-5,r.title);incoming38(-5,r.why+' '+r.action)
 }else if(r.n<78)delete g.lastRisk
 if((s.m-g.start)%4===1){
  const i=s.m%3===1?-5:s.m%3===2?-2:pick(neighbors.map((_,j)=>j).filter(j=>!blocked(j)))
  if(i!=null&&!muted49(i)){g.ringing=i;incoming38(i,'Tentei ligar. Podemos conversar?')}
 }
 if(g.ringing!=null&&!muted49(g.ringing))g.callPending=true
 g.before=g.previous;g.baseline=g.prior;g.previous=s.countries.map(c=>c[1]);g.prior=s.a.slice()
}
function ring49(){
 const g=state49(),i=g.ringing
 if(!g.callPending||i==null||muted49(i)||$('#alert44'))return
 g.callPending=false
 alert44(i,'Ligação recebida · Toque para atender ou recusar')
 $('#alert44 button').onclick=()=>{$('#alert44')?.remove();call49(i,true)}
}
