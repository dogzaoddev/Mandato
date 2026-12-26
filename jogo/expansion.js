// IDs do mapa e do Pulso são persistentes. Novos perfis sempre no fim.
const overseas=[
 [5,'GBR','Reino Unido',0,51.5,'Robin Wells',85],[5,'FRA','França',2.35,48.85,'Alix Monet',83],[5,'DEU','Alemanha',13.4,52.5,'Nina Wolf',87],[5,'ESP','Espanha',-3.7,40.4,'Ana Díaz',72],[5,'PRT','Portugal',-9.1,38.7,'Rui Vaz',62],[5,'ITA','Itália',12.5,41.9,'Luca Mori',74],[5,'RUS','Rússia',37.6,55.75,'Irina Orlova',86],[5,'POL','Polônia',21,52.2,'Ola Nowak',69],
 [6,'EGY','Egito',31.2,30,'Nour Amir',60],[6,'NGA','Nigéria',7.5,9,'Femi Ade',58],[6,'ZAF','África do Sul',28.2,-25.7,'Thandi Dube',67],[6,'AGO','Angola',13.2,-8.8,'Luís Sá',49],[6,'KEN','Quênia',36.8,-1.3,'Amani Kamau',52],[6,'MAR','Marrocos',-6.8,34,'Ali Karim',56],
 [7,'CHN','China',116.4,39.9,'Li Wen',94],[7,'IND','Índia',77.2,28.6,'Asha Rao',82],[7,'JPN','Japão',139.7,35.7,'Sora Mori',86],[7,'KOR','Coreia do Sul',127,37.5,'Min Seo',81],[7,'IDN','Indonésia',106.8,-6.2,'Budi Putra',65],[7,'SAU','Arábia Saudita',46.7,24.7,'Sami Aziz',74],[7,'TUR','Turquia',32.9,39.9,'Ece Kaya',71],[7,'PAK','Paquistão',73,33.7,'Amir Ali',62],
 [8,'AUS','Austrália',149.1,-35.3,'Jess Lane',78],[8,'NZL','Nova Zelândia',174.8,-41.3,'Aria King',63]]
const oldCount=neighbors.length,leaderIDs=presidents.map((_,i)=>executiveBase+i),leaderID=i=>leaderIDs[i]??lider94(i)
overseas.push(...MUNDO94)
areas.push('Europa','África','Ásia','Oceania','Mundo')
centers.push([1540,-640,1],[1550,170,.56],[2780,-340,.39],[3570,596,.64],[1280,40,.137])
const inZone=(i,z)=>z===9||z===4&&i<oldCount||z===regionOf(i)
for(const [zone,code,name,a,b,leader] of overseas){
 const point=[(a+80)*16,(10-b)*16]
 neighbors.push([code,name,2+neighbors.length%4,48+neighbors.length%22,...point])
 capitals.push(point);presidents.push(leader)
 // Os números dos perfis do Pulso já estão gravados nas partidas. País novo não pode empurrar ninguém.
 if(neighbors.length>BASE94)continue
 authors.push(['Delegação • '+name,'Diplomacia','Exterior'])
 leaderIDs.push(authors.length);authors.push([leader,'Presidência · '+name,'Exterior'])
}
pontosPequenos94()
flashpoints.push([34,35],[40,41],[42,47],[48,50],[49,55],[56,57])
function expansion(){
 const w=world()
 while(w.stability.length<neighbors.length)w.stability.push(68)
 return s.expansion??={rules:{name:'',flag:'🇧🇷',form:0,term:48,vote:0,house:0,court:0},ministries:[],uniform:'#456942',ensign:'★',works:{},mem:{},threads:{},last:{},papers:[],sides:{},alert:null,night:true,teams:[],tech:[],launch:s.m,unread:0}
}
const charter=()=>expansion().rules,advisory=()=>s.reg===3||charter().court===1
const clean37=t=>t.replace(/[^\p{L}\p{N} .'-]/gu,'').trim().slice(0,29)
const section37=['Jornal da República','Celular · WhatsApp','Megaprojetos','Exploração espacial','Identidade militar','Constituição','Clima e alertas','Potências mundiais','Memória política']
function hub37(i=-1){if(i===1)return phoneHome();modal.close();tab=27;filter=i+1;render();$('aside').scrollTop=0}
function expansionPage(){
 if(!filter)return launcher51()
 return '<h2>'+section37[filter-1]+'</h2>'+[paper37,phoneHome,()=>works37(false),()=>works37(true),forces37,constitution37,climate37,ranking37,memory37][filter-1]()
}
const forms37=['República','Monarquia constitucional','Monarquia absoluta','Federação parlamentar']
const country37=()=>charter().name||'Brasil'
function options37(items,value){return items.map((t,i)=>'<option value="'+i+'" '+(i===value?'selected':'')+'>'+t+'</option>').join('')}
function select37(id,title,items,v){return '<label>'+title+'<select id="'+id+'37">'+options37(items,v)+'</select></label>'}
const flags37=['🇧🇷','🟩','🟦','🟨','🟥','🏴','🏳️','🚩']
function constitution37(){
 const c=charter()
 return '<label>Nome no mapa e na presidência<input id="nation37" maxlength="24" value="'+country37()+'"></label>'+select37('flag','Bandeira',flags37,flags37.indexOf(c.flag))+select37('form','Estado',forms37,c.form)+select37('titulo','Título na monarquia',['Rei','Rainha'],s.titulo==='Rainha'?1:0)+select37('house','Congresso',['Normal','Consultivo · promulgação direta','Forte · exige 65% na Câmara'],c.house)+select37('court','STF',['Revisão judicial','Apenas pareceres'],c.court)+'<p>Monarquia absoluta inicia em mão de ferro, parlamentarismo em democracia com Congresso forte. Mão de ferro sempre limita o STF a pareceres. A presidência não tem calendário eleitoral.</p>'+btn('Promulgar Constituição','ratify37()','gold wide')+'<h3>Ministérios</h3>'+expansion().ministries.map(m=>'<article>'+m.name+' · '+groups[m.i]+'</article>').join('')+'<input id="office37" placeholder="Nome do ministério" maxlength="28">'+select37('focus','Público atendido · +1 por trimestre',groups,0)+btn('Criar ministério · 2 bi','office37add()')
}
const value37=id=>+$('#'+id+'37').value
function ratify37(){
 const c=charter()
 c.name=clean37($('#nation37').value)||'Brasil';c.flag=flags37[value37('flag')]
 for(const k of ['form','house','court'])c[k]=value37(k)
 s.titulo=(vida().imperio?.proclamado?['Imperador','Imperatriz']:['Rei','Rainha'])[value37('titulo')]

 delete s.mandato
 if(c.form===2)s.reg=3
 if(c.form===3){s.reg=0;c.house=2}
 releaseCourtCases()
 headline('Nova Constituição',country37()+' · '+forms37[c.form]+'. '+'Governo contínuo'+'.','O que muda na atuação do Congresso?')
 save('Constituição promulgada',27);hub37(5)
}
function office37add(){
 const name=clean37($('#office37').value),i=value37('focus'),list=expansion().ministries
 if(!name||list.some(m=>m.i===i||m.name===name))return toast('Use um nome e um público ainda disponíveis.')
 if(paySimple(2)){list.push({name,i});persist();render()}
}
function remember37(i,delta,text){
 record46(cn(i),text)
 const m=expansion().mem[i]??={score:0,events:[]}
 m.score=Math.max(-10,Math.min(10,m.score+delta))
 m.events.unshift(date(s.m)+' · '+text);m.events.length=Math.min(m.events.length,10)
}
const bond37=i=>expansion().mem[i]?.score||0
const affinity37=i=>(bond37(i)>=3?'Amizade':bond37(i)<=-3?'Rivalidade':'Neutro')+' '+signed(bond37(i))
const contactButton=i=>btn('Linha direta · '+affinity37(i),'chat37('+i+')','card')
function memory37(){
 const r=republic(),e=expansion()
 return '<h3>Bancadas</h3>'+partiesNames.map((n,i)=>'<p>'+n+' · '+(e.sides[i]||'Independente')+' · '+world().parties[i]+'%</p>').join('')+'<h3>Governos anteriores</h3>'+(r.press.map(h=>'<p>'+escapeText(h.name)+' · '+h.score+'% de aprovação · '+h.laws+' leis</p>').join('')||'<p>Primeiro mandato</p>')+'<h3>Relações pessoais</h3><p>Acordos, ajuda e rupturas pesam nas negociações privadas e no apoio anual.</p>'+Object.keys(e.mem).map(i=>'<article>'+cn(i)+' · '+(world().leaders[i]||presidents[i])+contactButton(+i)+e.mem[i].events.join('<br>')+'</article>').join('')
}
const aides37=['Helena Prates · Casa Civil','Gen. Otávio Rangel · Alto Comando','Renato Sá · Empresários','Íris Moura · ABIN']
const who37=i=>vicep116(i)?(i===ID116?vice116().n+' · Vice':partido116().pres+' · '+nomePartido116()):dep110(i)?'Dep. '+DEP110[kDep110(i)][0]+' · '+PARTIDO110[DEP110[kDep110(i)][1]]:ex104(i)?exDe104(i).n+' · Ex-'+curto104(exDe104(i).r):i<=-120&&i>=-179?'Contato antigo · Saiu do governo':familia95(i)?nomeFam95(i):gov87(i)?nomeGov87(i):ministro62(i)?nomeMinistro(i):creator53(i)?voiceName53(-60-i):special49(i)?role49(i)[0]:private48(i)?people48[index48(i)][0]:group46(i)?groupNames46[-i-6]:i===-5?'Maya · Assessora':i<=-10?firms44[firmIndex44(i)][0]:i<0?aides37[-i-1]:(world().leaders[i]||presidents[i])+' · '+cn(i)
function note37(i,t,mine=false){
 const e=expansion(),q=e.threads[i]??=[]
 e.phoneSeq=(e.phoneSeq||0)+1
 q.push({t,mine,em:Date.now(),seq:e.phoneSeq,time:phoneTime(),date:date(s.m),who:mine?'Presidência':who37(i)})
 if(q.length>60)q.shift()
}
function brief37(i){
 if(ex104(i))return reservaEx104(i,'')[0]
 if(dep110(i)||i===ID116||i===IP116)return 'Presidente. Pode falar.'
 if(familia95(i))return 'Quando der, me liga.'
 if(gov87(i)){const x=setores87(ufGov87(i))[0];return 'Aqui o forte é '+x.n.toLowerCase()+'. Quando quiser conversar, estou à disposição.'}
 if(ministro62(i))return pessoa62(i)?.report||'Às ordens. A área de '+departments[+cargo62(i)[1]]+' precisa de uma conversa.'
 if(creator53(i))return shows53[-60-i]+' · Vamos conversar sobre uma entrevista?'
 if(special49(i))return [intelBrief49(),'Sala protegida · acesso restrito aos informes da Presidência.',advice46()][-40-i]
 if(private48(i))return i===-34?people48[4][2]:i===contact48(backstage().offer)&&backstage().offer!=null?people48[index48(i)][2]:people48[index48(i)][1]+" · Toque para conversar"
 if(group46(i))return groupBrief46(i)
 if(i===-5)return mayaReply44('')
 if(i<=-10)return briefFirm44(firmIndex44(i))
 if(i>=0)return 'Canal reservado aberto. '+(expansion().mem[i]?.events[0]||'Podemos conversar sobre cooperação.')
 const j=s.safety.tension.indexOf(Math.max(...s.safety.tension))
 return ['Solicito reunião sobre '+(s.inbox[0]?.[1]||'a agenda nacional')+'. Apoio no Congresso em '+s.a[4]+'%.','Temos '+defense().units.length+' divisões. Prontidão do Exército em '+s.dev.readiness[0]+'%. Recomendo um exercício.','Podemos abrir vagas de formação industrial em troca de 2 bi em incentivos.','Reservado · '+cn(j)+' tem a maior tensão bilateral ('+tension(j)+'%). Recomendo abrir diálogo.'][-i-1]
}
function answer37(i,k){
 const e=expansion()
 if(e.last[i]===s.m)return
 let text='Entendido. Encerramos por aqui.',action='Recusar'
 if(i>=0){
  const c=s.countries[i],ok=!enemy(i)&&!blocked(i)&&c[1]+bond37(i)*4>=60
  action=['Vamos agendar uma visita.','Proponho pesquisa conjunta sigilosa.','Precisamos de concessões.','Recusar'][k]
  if(k===1&&ok&&!paySimple(3))return
  const d=k===0&&!enemy(i)?2:k===1&&ok?3:k===2?-3:k===3?-1:0
  if(k===1&&ok)s.science=clamp(s.science+5)
  text=[d?'Visita confirmada. Agradecemos a iniciativa.':'Em guerra, visitas ficam suspensas.',ok?'Pesquisa autorizada. Ciência +5.':'Sem acordo. Confira a confiança, embargos e conflitos.','Rejeitamos a pressão. A tensão aumentou.',text][k]
  c[1]=clamp(c[1]+d);s.safety.tension[i]=clamp(tension(i)-d)
  if(k===0&&d)visit46(i)
  if(k===1&&ok)strategy46().secret={m:s.m,text:'Acordo sigiloso de ciência com '+cn(i)}
  remember37(i,Math.sign(d),text)
 }else if(k!==3){
  if((i===-2||i===-3)&&!paySimple(2))return
  action='Autorizado.'
  if(i===-1)s.a[4]=clamp(s.a[4]+3)
  if(i===-2)s.dev.readiness[0]=clamp(s.dev.readiness[0]+6)
  if(i===-3){s.a[1]=clamp(s.a[1]+4);s.science=clamp(s.science+2)}
  const j=s.safety.tension.indexOf(Math.max(...s.safety.tension))
  if(i===-4)s.safety.tension[j]=clamp(tension(j)-8)
  text=['Reunião concluída. Apoio parlamentar +3.','Treino concluído. Prontidão +6.','Vagas abertas. Empresários +4 e ciência +2.','Mediação com '+cn(j)+' concluída. Tensão −8.'][-i-1]
 }
 e.last[i]=s.m;note37(i,action,true);note37(i,text);render();chat37(i)
}
function edition37(){
 const e=expansion(),when=date(s.m)
 const articles=s.log.filter(a=>a[0]===when).map(a=>({title:a[1],text:a[2]}))
 const pool=[...republic().news.filter(a=>a.when===when&&a.kind!=='Sigiloso'),...articles]
 const lead=pool.filter((a,i)=>pool.findIndex(b=>a.title===b.title)===i)
 const j=world().wars.find(c=>c.stage),i=(s.m*7+12)%neighbors.length
 const foreign=j?{title:crisisName(j),text:stages[j.stage]+' · '+j.cause}:{title:'Exterior · '+cn(i),text:'Apoio ao Brasil em '+s.countries[i][1]+'%. Crescimento de '+signed(s.countries[i][0])+'%.'}
 const news=[lead.find(a=>/lei|vigor|acordo|obra|missão/i.test(a.title))||lead[0]||{title:'Balanço da presidência',text:'Aprovação em '+approval()+'%.'},foreign,...lead]
 const issue={when,score:approval(),news:news.filter((a,k)=>news.findIndex(b=>a.title===b.title)===k).slice(0,6).map(a=>({title:a.title,text:a.text}))}
 if(e.papers[0]?.ia&&e.papers[0].when===when)return
 if(e.papers[0]?.when===when)e.papers.shift()
 e.papers.unshift(issue);e.papers.length=Math.min(24,e.papers.length)
}
function paper37(){
 edition37();escreverJornal()
 return '<select aria-label="Edição" onchange="document.getElementById(\'paper37\').innerHTML=print37(+this.value)">'+options37(expansion().papers.map(a=>a.when),0)+'</select><div id="paper37">'+print37(0)+'</div>'+btn('Convocar coletiva','pressRoom()','gold wide')
}
function print37(i){
 const p=expansion().papers[i]
 return '<section class="gazette37"><h2>Correio Nacional</h2><small>'+p.when+'　/　Aprovação '+p.score+'%</small><svg viewBox="0 0 320 95"><rect width="320" height="95" fill="#86b4b8"/><circle cx="'+(45+i*8)+'" cy="36" r="25" fill="#f7d279"/><path fill="#23515a" d="M0 74H320V95H0ZM136 14H151V76H136ZM155 14H170V76H155Z"/><path fill="ivory" d="M28 68H292V77H28ZM52 65Q87 15 122 65ZM182 42Q225 95 268 42Z"/></svg>'+p.news.map((a,k)=>(a.fonte?'<small class="fonte61">'+escapeText(a.fonte)+'</small>':'')+'<h3>'+escapeText(a.title)+'</h3><p>'+escapeText(a.text)+'</p>'+btn(k?'Responder matéria':'Dar entrevista','pressRoom(expansion().papers['+i+'].news['+k+'].title)','link')).join('')+'</section>'
}
const builds37=[
 ['Trem-bala Rio–SP',534,537,14,4,'Trabalhadores +6'],['Transamazônica',375,238,12,5,'Empresários +6'],['Cidades inteligentes',659,372,11,3,'Segurança +7'],['Nova capital no Cerrado',475,347,24,8,'Sede federal e Congresso +8'],['Centro espacial de Alcântara',548,201,15,4,'Ciência +6'],['Fábrica de chips',333,190,14,5,'Ciência +8'],['Complexo de defesa',440,522,16,5,'10 drones e produção a 2 bi por unidade'],['Internet nacional gratuita',698,290,18,5,'Estudantes +10'],
 ['Corpo de astronautas',560,185,6,2,'Ciência +3',4],['Estação orbital',609,129,14,5,'Ciência +6',8],['Expedição lunar',672,65,18,6,'Prestígio +8',9],['Expedição a Marte',763,22,28,9,'Prestígio +12',10],['Telescópio espacial',447,126,8,3,'Ciência +5',4],['Constelação Aurora',333,91,13,4,'Ciência +7',12]]
const legacy37=i=>s.dev.build.find(b=>b.id===({4:9,8:10,10:11}[i]))
const built37=i=>expansion().works[i]?.done||({4:9,8:10,10:11}[i]!=null&&finished({4:9,8:10,10:11}[i]))
function works37(space){
 return (space?spaceAccess(5)+'<p>Parceria com tratado de pesquisa reduz o prazo em um mês.</p>':'<p>Pagamento único. Cada obra concluída aumenta o PIB em 0,2 ponto.</p>')+builds37.map(([n,x,y,c,d,b,req],i)=>{
 if(space!==(i===4||i>=8&&i<14))return ''
 const p=expansion().works[i]
 if(legacy37(i)?.left)return '<article>'+n+' · em andamento · '+legacy37(i).left+' meses</article>'
 return '<article><h3>'+n+'</h3><p>'+b+'</p>'+(built37(i)?btn('Concluído · localizar','locate37('+i+')'):p?meter('Entrega em '+date(p.end),clamp(100*(s.m-p.start)/(p.end-p.start))):space&&!spaceReady(5)?'Requer AEB ativa':req!=null&&!built37(req)?'Requer '+builds37[req][0]:btn(c+' bi · '+d+' meses','start37('+i+')','gold'))+'</article>'
 }).join('')
}
function start37(i){
 const [n,x,y,c,d,b,req]=builds37[i],e=expansion()
 if(legacy37(i)||built37(i)||e.works[i]||i>=8&&i<14&&!spaceReady(5)||req!=null&&!built37(req)||!paySimple(c))return
 const partner=i>=8&&i<14&&neighbors.findIndex((_,j)=>pact(j,3)&&!enemy(j)&&!blocked(j))
 e.works[i]={start:s.m,end:s.m+d-(partner!==false&&partner>=0?1:0)}
 if(i>=14&&i<=17)placeExtra44(i,e.works[i])
 if(partner!==false&&partner>=0)remember37(partner,2,n)
 headline('Início · '+n,'Entrega prevista para '+date(e.works[i].end)+(partner!==false&&partner>=0?' em parceria com '+cn(partner):''))
 persist();render()
}
function locate37(i){modal.close();resetView();layer=3;zoom=1.7;x=(420-place44(i)[0])*zoom;y=(420-place44(i)[1])*zoom;go(0)}
function complete37(i){
 const [n,x,y,c,d,b]=builds37[i]
 if(i>=8&&i<14)s.launchMonth=s.m;expansion().works[i].done=true;republic().projects++
 if(i<8||i>=14)s.gdp=round(Math.min(12,s.gdp+.2))
 if(i===2)s.security=clamp(s.security+7)
 if(i===3)seats[9]=[475,347]
 if(i===6)republic().equipment[3]+=10
 const a=[0,1,null,4,null,null,null,2,null,null,5,5][i],gain=+b.match(/\d+/)[0]
 if(i>=BASE107)entregaMega107(i)
 else if(i===18){s.a[1]=clamp(s.a[1]+8);s.a[5]=clamp(s.a[5]+4)}
 else if(i===19){s.science=clamp(s.science+10);republic().regions[3].jobs=clamp(republic().regions[3].jobs+15)}
 else if(i===20){s.a[5]=clamp(s.a[5]+8)}
 else if(i>=14){
  const r=republic().regions[expansion().works[i].region]
  if(i===15)s.science=clamp(s.science+gain)
  else {const key=i===14?'health':i===16?'jobs':'pop';r[key]=clamp(r[key]+gain)}
  r.growth++
 }else if(a!=null)s.a[a]=clamp(s.a[a]+gain)
 else if(i!==2&&i!==6)s.science=clamp(s.science+gain)
 marco115('obra','Inaugura '+n,2);headline('Inauguração · '+n,b+'.','Como acompanhar os resultados de '+n+'?')
}
const palette37=['#456942','#195889','#943b38','#282a32','#bf9131'],symbols37=['★','⚓','◆','✦']
function forces37(){
 const e=expansion(),r=republic()
 return btn('Patentes do Exército','panel46(1)','worldLink')+btn('Criar e equipar divisões','barracks()','worldLink')+btn('Mapa de tropas','troopMap()','link')+select37('color','Uniforme',['Verde','Azul','Bordô','Grafite','Areia'],palette37.indexOf(e.uniform))+select37('badge','Estandarte',symbols37,symbols37.indexOf(e.ensign))+defense().units.map(u=>'<label>'+u.id+'ª Divisão<input maxlength="28" id="div37'+u.id+'" value="'+(u.alias||'')+'"></label>').join('')+btn('Salvar identidade','uniform37()','gold wide')+'<h3>Frotas e esquadrões</h3><p>Reserve uma unidade para patrulha. Cada formação soma 2 pontos em campanha, até 12.</p>'+e.teams.map((t,j)=>btn(t.name+' · '+arsenal[t.i]+' · Desmobilizar','disband37('+j+')','card')).join('')+'<input placeholder="Nome da nave ou formação" maxlength="28" id="team37">'+select37('gear','Equipamento',arsenal.map((n,i)=>n+' · '+r.equipment[i]),4)+actions(btn('Formar patrulha','team37add()'),btn('Produção','go(24)','link'))+'<h3>Pesquisa nacional</h3><p>Cada protótipo libera duas unidades e +2 em ciência.</p>'+arsenal.map((n,i)=>e.tech.includes(i)?'<p>✓ '+n+'</p>':btn(n+' · 6 bi','research37('+i+')','card')).join('')
}
function uniform37(){
 const e=expansion();e.uniform=palette37[value37('color')];e.ensign=symbols37[value37('badge')]
 for(const u of defense().units)u.alias=clean37($('#div37'+u.id).value)
 persist();render();toast('Identidade atualizada')
}
function team37add(){
 const i=value37('gear'),name=clean37($('#team37').value)
 if(!name||!republic().equipment[i])return toast('Informe o nome e escolha equipamento em estoque.')
 republic().equipment[i]--;expansion().teams.push({name,i});persist();render()
}
function disband37(j){republic().equipment[expansion().teams.splice(j,1)[0].i]++;persist();render()}
function research37(i){
 const e=expansion()
 if(e.tech.includes(i)||!paySimple(6))return
 e.tech.push(i);republic().equipment[i]+=2;s.science=clamp(s.science+2);persist();render()
}
const weather37=[['Temporal em Manaus',320,211,'🌧'],['Furacão no Caribe',75,-142,'🌀'],['Terremoto no Chile',144,605,'⚠'],['Incêndio no Pantanal',370,453,'🔥'],['Seca no Nordeste',631,284,'☀'],['Enchente no Sul',460,638,'🌊']]
function climate37(){
 const e=expansion(),a=e.alert
 return btn('Iluminação do mapa · '+modes43[light43().mode],'clockMap43()','card')+(a?'<article><h3>'+weather37[a.i][0]+'</h3><p>Até '+date(a.end)+' · '+(a.help?'Equipes mobilizadas.':'Sem auxílio, perda de 3 pontos de apoio '+(a.i===1||a.i===2?'externo':'popular')+'.')+'</p>'+btn('Ver no mapa','weatherFocus()')+(a.help?'':btn('Enviar ajuda · 2 bi','help37()','gold'))+'</article>':'<p>Sem alertas climáticos ativos. A Defesa Civil também coordena missões de resgate.</p>')+btn('Socorro e missões','go(26)','worldLink')
}
function help37(){
 const a=expansion().alert
 if(!a||a.help||!paySimple(2))return
 a.help=true
 if([1,2].includes(a.i))remember37(a.i===1?21:7,3,weather37[a.i][0]+' · ajuda enviada')
 persist();render()
}
function weatherFocus(){
 const [,a,b]=weather37[expansion().alert.i]
 resetView();layer=0;x=420-a;y=420-b;go(0)
}
function power37(){
 const e=expansion(),r=republic()
 return [clamp((s.a[5]+approval())/2+r.projects*2),s.science,clamp(s.dev.readiness[0]*.55+defense().units.length*4+e.tech.length*3+e.teams.length*2+Math.sqrt(r.equipment.reduce((a,b)=>a+b,0))),clamp((done(5)?10:0)+builds37.slice(8,14).filter((_,i)=>built37(i+8)).length*15),clamp(s.a[5]*.65+world().treaties.length*5+world().members.length*5)]
}
const average37=a=>Math.round(a.reduce((n,v)=>n+v,0)/a.length)
const tier37=()=>['Potência emergente','Potência regional','Potência global','Superpotência'][[45,65,85].filter(t=>average37(power37())>=t).length]
function ranking37(){
 const p=power37(),keys=['Influência','Tecnologia','Defesa','Espaço','Diplomacia']
 return '<article><h3>'+tier37()+' · '+average37(p)+'/100</h3>'+keys.map((n,i)=>meter(n,p[i])).join('')+'<p>Metas de média · 45 regional, 65 global, 85 superpotência. Conclua obras, desenvolva ciência, forme tropas, lance missões e assine tratados.</p></article>'+select37('rank','Classificação',['Geral',...keys],0)+'<div id="scores37">'+scores37(0)+'</div>'
}
function scores37(k){
 const list=neighbors.map((n,i)=>{
 const base=overseas[i-oldCount]?.[6]??(i===12?96:i===11?77:34+i*13%30)
 return [i,Array.from({length:5},(_,j)=>clamp(base+(world().stability[i]-65)/6+(s.countries[i][0]-2)*2+(i*11+j*7)%17-8-(j===3&&base<70?25:0)))]
 })
 list.push([-1,power37()])
 return list.map(([i,p])=>[i,k?p[k-1]:average37(p)]).sort((a,b)=>b[1]-a[1]).map(([i,v],j)=>btn('<div class="row">'+(j+1)+' · '+(i<0?country37():cn(i))+'<b>'+v+'</b></div>',i<0?'hub37(2)':'partner('+i+')',i<0?'gold wide':'card')).join('')
}
function expansionMonth(){
 const e=expansion(),w=world()
 for(const [i,p] of Object.entries(e.works))if(!p.done&&p.end<=s.m)complete37(+i)
 if(s.m%3===0){
  for(const m of e.ministries)s.a[m.i]=clamp(s.a[m.i]+1)
  const i=-(s.m/3%4+1)
  if(!IA.viva()&&(i!==-4||done(6))){incoming38(i,brief37(i))}
  if(s.m%6===0){
   const j=neighbors.findIndex((_,k)=>bond37(k)>=3&&!blocked(k)&&!enemy(k))
   if(j>=0){incoming38(j,'Nossa equipe lembra de '+e.mem[j].events.at(-1)+'. Podemos retomar as conversas sobre ciência?')}
  }
  w.parties.forEach((v,j)=>{
   const side=v>=60?'Governo':v<=40?'Oposição':'Independente'
   if(e.sides[j]&&side!==e.sides[j]){
    s.a[4]=clamp(s.a[4]+(side==='Governo'?2:side==='Oposição'?-2:0))
    recordNews(partiesNames[j]+' muda de posição',parties[j]+' · '+side+' com '+v+'% de apoio ao governo.')
   }
   e.sides[j]=side
  })
 }
 if(s.m%12===0){
  for(const i in e.mem)s.countries[i][1]=clamp(s.countries[i][1]+Math.trunc(bond37(i)/3))
  const old=republic().press[0]
  if(old)post(0,'Balanço anual','A gestão de '+old.name+' terminou com '+old.score+'% de apoio. Agora são '+approval()+'%.')
 }
 for(const l of s.laws)if(l.status==='Em vigor'&&s.m>l.start&&(s.m-l.start)%12===0){
  const j=l.v.slice(1,8).reduce((a,b,i)=>Math.abs(b)>Math.abs(l.v[a+1])?i:a,0),d=Math.sign(l.v[j+1])
  s.a[j]=clamp(s.a[j]+d)
  recordNews(l.title+' · '+(s.m-l.start)/12+' ano(s)',groups[j]+' · '+signed(d)+' ponto de apoio na avaliação anual.')
 }
 if(e.alert&&e.alert.end<=s.m){
  const a=e.alert,j=[1,2].includes(a.i)?5:0
  s.a[j]=clamp(s.a[j]+(a.help?2:-3))
  recordNews(weather37[a.i][0],a.help?'Ajuda entregue · apoio +2':'Fim do alerta sem ajuda · apoio −3')
  e.alert=null
 }
 if((s.m-e.launch)%5===2){
  const i=Math.floor((s.m-e.launch)/5)%6
  e.alert={i,end:s.m+2}
  headline(weather37[i][0],'Ajuda disponível em Mundo e presidência → Clima e alertas por dois meses.')
 }
 edition37()
}
function expansionArt(){
 const e=expansion()
 let out=scenery46()+pins44()
 if([0,3,4].includes(layer))builds37.forEach(([n,a,b],i)=>{
 if(!built37(i)&&!e.works[i])return
 if(i<2&&built37(i))out+='<path d="'+(i?'M190 320L375 238L580 245L707 295':'M534 537L589 514')+'" fill="none" stroke="#956237" stroke-width="5" stroke-dasharray="8 3"/>'

 })
 if([0,4,14].includes(layer))e.teams.forEach(({i,name},j)=>{
 const sea=[2,4,5].includes(i)
 out+='<g class="country" onclick="hub37(4)" transform="translate('+((sea?649:245)+j%4*58)+' '+((sea?550:248)+Math.floor(j/4)*50)+')"><title>'+name+'</title>'+movingEvent('M-14 0H14H-14',unitArt(i),6+j%4)+'<text y="25" font-size="13" text-anchor="middle">'+e.ensign+' '+name.slice(0,9)+'</text></g>'
 })
 if(e.alert){
 const [n,a,b,icon]=weather37[e.alert.i]
 out+='<g class="country" onclick="hub37(6)" transform="translate('+a+' '+b+')"><title>'+n+'</title><circle r="32" fill="#da672a" opacity=".3">'+(moving()?'<animate attributeName="r" values="20;44;20" dur="2s" repeatCount="indefinite"/>':'')+'</circle><text y="13" font-size="38" text-anchor="middle">'+icon+(moving()?'<animateTransform attributeName="transform" type="'+(e.alert.i===1?'rotate" values="0;360':'translate" values="-3 0;3 3;-3 0')+'" dur="1.2s" repeatCount="indefinite"/>':'')+'</text></g>'
 }
 if(layer===14)for(const [i,units] of troopStations()){
 const [a,b]=seats[i]
 out+='<g pointer-events="none" transform="translate('+(i===9?423:a)+' '+(i===9?405:b)+')">'+units.map((u,j)=>'<g transform="translate(0 '+j*20+')"><rect x="-65" y="-14" width="130" height="19" rx="5" fill="'+e.uniform+'"/><text text-anchor="middle" style="font:14px Arial;fill:white;stroke:none">'+e.ensign+' '+(u.alias||u.id+'ª Divisão').slice(0,15)+'</text></g>').join('')+'</g>'
 }
 return out
}
