// Império: blocos do Brasil. Vários países de uma vez, nome criado na hora, coesão, moeda, bases e rebeliões.
const TIPOS74={
 militar:{nome:'Bloco militar',icone:'⚔',dif:-4,frase:'Defesa mútua. Membros lutam ao teu lado e a prontidão sobe todo mês.'},
 economico:{nome:'Bloco econômico',icone:'◈',dif:8,frase:'R$ 1 bi por parceiro ao mês. Com 4 ou mais membros, o PIB cresce.'},
 cientifico:{nome:'Bloco científico',icone:'✦',dif:12,frase:'Pesquisa conjunta. Ciência sobe todo mês.'},
 politico:{nome:'Bloco político',icone:'⚖',dif:4,frase:'Votam juntos lá fora. O apoio externo sobe todo mês.'},
 esfera:{nome:'Esfera de influência',icone:'♛',dif:-26,frase:'Países seguem as ordens de Brasília. Vale mais influência, mas podem se rebelar.'}}
const imperio74=()=>vida().imperio??={blocos:[],serie:0,rebeldes:[],proclamado:false}
function blocos74(){
 const v=imperio74(),w=world(),g=strategy46()
 // Partidas antigas trazem o que já tinham criado.
 if(!v.migrou){v.migrou=true
  if(w.bloc||w.members.length)v.blocos.push({id:++v.serie,tipo:'militar',nome:w.bloc||'Aliança de Brasília',sigla:sigla74(w.bloc||'Aliança de Brasília'),m:[...w.members],em:s.m,coesao:60})
  if(g.name||g.union.length)v.blocos.push({id:++v.serie,tipo:'economico',nome:g.name||'Mercado de Brasília',sigla:sigla74(g.name||'Mercado de Brasília'),m:[...g.union],em:s.m,coesao:60})}
 return v.blocos
}
// O resto do jogo lê aliados e parceiros das listas antigas.
function sincronizar74(){
 const de=t=>[...new Set(blocos74().filter(b=>t.includes(b.tipo)).flatMap(b=>b.m))]
 const w=world(),g=strategy46(),mil=blocos74().find(b=>b.tipo==='militar'||b.tipo==='esfera'),eco=blocos74().find(b=>b.tipo==='economico')
 w.members=de(['militar','esfera']);w.bloc=mil?.nome||'';g.union=de(['economico','esfera']);g.name=eco?.nome||(g.union.length?mil?.nome||'':'')
}
function limparBlocos74(){
 for(const b of blocos74())b.m=b.m.filter(i=>!annexed(i)&&!enemy(i)&&(!['militar','esfera'].includes(b.tipo)||world().members.includes(i)))
 imperio74().blocos=blocos74().filter(b=>b.m.length);sincronizar74()
}
// ---- Nomes ----
const REAIS74=/mercosul|brics|\botan\b|\bnato\b|unasul|nafta|uni[ãa]o europeia|commonwealth|\bopep\b|liga [áa]rabe|na[çc][õo]es unidas|pacto de vars[óo]via|uni[ãa]o africana|asean|\bg7\b|\bg20\b|alian[çc]a do pac[íi]fico/i
const sigla74=n=>{const p=n.split(/\s+/).filter(x=>/^\p{Lu}/u.test(x));return (p.length>2?p.map(x=>x[0]).join(''):p.map(x=>x.slice(0,2)).join('')).toUpperCase().slice(0,5)}
function nomes74(tipo,ids,n=4){
 const z=ids.map(regionOf),so=k=>z.length&&z.every(x=>x===k)
 const lugar=so(0)?['Austral','do Cone Verde','das Três Bacias','do Quinto Rio','do Planalto','da Serra ao Mar']:z.every(x=>x<4)?['do Novo Mundo','das Duas Américas','do Istmo','dos Dois Hemisférios','do Grande Arco']:['do Cruzeiro','da Aurora','do Horizonte','das Quatro Marés','do Meridiano','da Rosa dos Ventos','do Atlântico Profundo','da Estrela do Sul','dos Sete Portos']
 const base={militar:['Pacto','Escudo','Liga','Baluarte','Sentinela','Falange'],economico:['Mercado','União','Rota','Zona','Consórcio','Celeiro'],cientifico:['Rede','Observatório','Programa','Laboratório','Farol'],politico:['Concerto','Fórum','Conselho','Frente','Mesa'],esfera:['Ordem','Domínio','Constelação','Órbita','Coroa']}[tipo],out=new Set()
 for(let k=0;k<60&&out.size<n;k++)out.add(pick(base)+' '+pick(lugar))
 // Uma palavra inventada com pedaços dos países, como os blocos de verdade.
 if(ids.length>1){const p=ids.map(i=>normalize(cn(i)).match(/[bcdfgjlmnprstvz][aeiou]/)?.[0]).filter(Boolean);if(p.length>1)out.add('Bra'+[...new Set(p)].slice(0,2).join('')+pick(['sur','mar','nor','via','sul']))}
 return [...out].filter(x=>!REAIS74.test(x)&&!blocos74().some(b=>b.nome===x))
}
async function nomesIA74(tipo,ids){
 if(!IA.viva())return []
 try{
  const r=await IA.json(`Invente nomes fictícios para um bloco internacional em um jogo. TIPO: ${TIPOS74[tipo].nome}. MEMBROS: Brasil, ${ids.map(cn).join(', ')}. FUNDADOR: ${s.name}, governo do tipo ${nomeMandato(s)}.
Os nomes precisam soar reais, imponentes e diferentes entre si: um clássico, um poético, um curto inventado a partir de sílabas dos países e um ousado. Nunca use nomes que existem (Mercosul, BRICS, OTAN e afins).
Responda só com JSON: {"nomes":["4 nomes, até 36 caracteres cada"]}`,20000)
  return (Array.isArray(r.nomes)?r.nomes:[]).map(x=>limpo(x,36)).filter(x=>x.length>2&&!REAIS74.test(x)).slice(0,4)
 }catch{return []}
}
const MOEDAS74=['Áurea','Solar','Atlante','Estelar','Vera','Ibirá','Cruz','Meridiano','Tupã','Aurora']
// ---- Força do império ----
const peso74=i=>GRANDES61.includes(neighbors[i][0])?3:1
function influencia74(){
 const m={};for(const b of blocos74())for(const i of b.m)m[i]=Math.max(m[i]||0,peso74(i)*(b.tipo==='esfera'?1.8:1))
 const anexos=neighbors.filter((_,i)=>annexed(i)).length
 return Math.min(100,Math.round((Object.values(m).reduce((a,b)=>a+b,0)+anexos*4+defense().sites.length+blocos74().filter(b=>b.moeda).length*3)*1.2))
}
const POSTOS74=[[0,'País sem bloco'],[4,'Articulador'],[14,'Líder regional'],[30,'Potência'],[52,'Superpotência'],[75,'Império']]
const posto74=n=>POSTOS74.filter(([k])=>n>=k).at(-1)[1]
function chance74(i,tipo,b=null){
 const e=eixoDe64(i)
 let c=s.countries[i][1]+TIPOS74[tipo].dif+(potencia()?10:0)+bond37(i)*2-tension(i)*.25-(e?.contra?14:0)+(allied(i)?8:0)
 if(tipo==='militar')c+=[-6,2,0,6][profile46(i)]||0
 if(tipo==='esfera')c-=peso74(i)*6
 if(['USA','CHN','RUS'].includes(neighbors[i][0]))c-=tipo==='esfera'?40:12
 if(b)c+=Math.min(10,b.m.length*1.5)
 c+={divertido:14,facil:7,dificil:-9}[s.dif]||0
 return Math.max(3,Math.min(96,Math.round(c)))
}
// ---- Telas ----
function telaImperio(){
 if(s.fora)return toast('Os blocos agora são assunto de '+s.name+'.')
 limparBlocos74()
 const v=imperio74(),n=influencia74(),reb=v.rebeldes,prox=POSTOS74.find(([k])=>k>n)
 show(v.proclamado?'Império do Brasil':'Império','<div class="trono74"><small>'+posto74(n)+'</small><strong>'+n+'<i>/100</i></strong><span>de influência no mundo</span><b style="--v:'+n+'%"></b>'+(prox?'<em>Faltam '+(prox[0]-n)+' para virar '+prox[1]+'</em>':'')+'</div>'+
 reb.map((r,k)=>{const b=v.blocos.find(b=>b.id===r.b);return b?'<article class="rebelde74"><b>'+escapeText(cn(r.i))+' quer sair do bloco '+escapeText(b.nome)+'</b><p>“'+escapeText(r.fala)+'”</p><div class="par61">'+btn('Dar autonomia','rebeldia74('+k+',\'autonomia\')')+btn('Pagar R$ 5 bi','rebeldia74('+k+',\'pagar\')')+btn('Reprimir','rebeldia74('+k+',\'reprimir\')','danger')+btn('Deixar sair','rebeldia74('+k+',\'sair\')')+'</div></article>':''}).join('')+
 btn('＋ Criar bloco','criarBloco74()','gold wide')+
 v.blocos.map(b=>'<article class="bloco74"><div class="row"><b>'+TIPOS74[b.tipo].icone+' '+escapeText(b.nome)+'</b><small>'+escapeText(b.sigla)+'</small></div><small>'+TIPOS74[b.tipo].nome+' · desde '+date(b.em)+(b.moeda?' · moeda '+escapeText(b.moeda):'')+'</small><div class="membros74">'+selo68(-1,'mini68')+b.m.slice(0,9).map(i=>selo68(i,'mini68')).join('')+(b.m.length>9?'<span>+'+(b.m.length-9)+'</span>':'')+'</div>'+meter('Coesão',b.coesao)+'<div class="par61">'+btn('Convidar países','convidar74('+b.id+')')+btn('Administrar','gerir74('+b.id+')')+'</div></article>').join('')+
 (v.blocos.length?'':'<p>Você ainda não tem blocos. Crie um e escolha vários países de uma vez.</p>')+
 (n>=75&&!v.proclamado?btn('♛ Proclamar o Império','proclamar74()','gold wide'):'')+btn('Ver países aliados no mapa','modal.close();exit52(false);layer=7;go(0)','link wide'))
}
let novo74=null
function criarBloco74(){
 show('Criar bloco','<p>Que tipo de bloco você quer fundar?</p>'+Object.entries(TIPOS74).map(([k,t])=>'<button class="card tipo74" onclick="novo74={tipo:\''+k+'\'};membros74()"><strong>'+t.icone+' '+t.nome+'</strong><span>'+t.frase+'</span></button>').join('')+btn('Voltar','telaImperio()','link wide'))
}
const livres74=(tipo,b)=>neighbors.map((_,i)=>i).filter(i=>podeIr73(i)&&!blocos74().some(x=>x.tipo===tipo&&x.m.includes(i))).sort((x,y)=>chance74(y,tipo,b)-chance74(x,tipo,b))
function membros74(){
 const t=novo74.tipo,l=livres74(t)
 if(!l.length)return toast('Todos os países disponíveis já estão em um bloco desse tipo.')
 escolherPaises72({titulo:TIPOS74[t].nome,texto:'Marque todos os países que quer convidar. A porcentagem é a chance de aceitarem.',lista:l,chance:i=>chance74(i,t),marcados:(novo74.ids||[]).filter(i=>l.includes(i)),max:24,botao:n=>'Continuar com '+n+(n>1?' países':' país'),ok:ids=>{novo74.ids=ids;novo74.nomes=nomes74(t,ids);novo74.nome=novo74.nomes[0];batizar74();maisNomes74()}})
}
async function maisNomes74(){
 const n=novo74,l=await nomesIA74(n.tipo,n.ids)
 if(novo74!==n||!$('#nomes74')||!l.length)return
 const mexeu=$('#nome74').value!==n.nome;n.nomes=[...new Set([...l,...n.nomes])].slice(0,8);if(!mexeu)n.nome=l[0];else n.nome=$('#nome74').value
 pintarNomes74()
}
function pintarNomes74(){
 $('#nomes74').innerHTML=novo74.nomes.map((x,k)=>'<button aria-pressed="'+(x===novo74.nome)+'" onclick="novo74.nome=novo74.nomes['+k+'];pintarNomes74()">'+escapeText(x)+'</button>').join('');$('#nome74').value=novo74.nome
}
function batizar74(){
 show('Nome do bloco','<p>'+TIPOS74[novo74.tipo].nome+' com '+novo74.ids.length+(novo74.ids.length>1?' países convidados':' país convidado')+'. Escolha um nome ou escreva o seu.</p><div class="nomes74" id="nomes74"></div>'+btn('↻ Criar outros nomes','novo74.nomes=nomes74(novo74.tipo,novo74.ids);novo74.nome=novo74.nomes[0];pintarNomes74();maisNomes74()','wide')+'<label for="nome74">Nome</label><input id="nome74" maxlength="36" oninput="novo74.nome=this.value">'+btn('Convocar a reunião de fundação','fundar74()','gold wide')+btn('Voltar aos países','membros74()','link wide'))
 pintarNomes74()
}
function fundar74(){
 const n=limpo($('#nome74').value,36);if(!n)return $('#nome74').focus()
 if(REAIS74.test(n))return toast('Esse bloco já existe no mundo real. Escolha outro nome.')
 reuniao74({tipo:novo74.tipo,nome:n,ids:novo74.ids})
}
function convidar74(id){
 const b=blocos74().find(b=>b.id===id),l=livres74(b.tipo,b)
 if(!l.length)return toast('Não há mais países para convidar.')
 escolherPaises72({titulo:'Convidar para '+escapeText(b.nome),texto:'Marque quantos quiser.',lista:l,chance:i=>chance74(i,b.tipo,b),max:24,botao:n=>'Convidar '+n+(n>1?' países':' país'),ok:ids=>reuniao74({tipo:b.tipo,nome:b.nome,ids,id})})
}
// Todos respondem na mesma reunião, um depois do outro.
let mesa74=null
const FALAS74={sim:['Contem conosco desde o primeiro dia.','Assinamos. Que seja o começo de algo grande.','Estávamos esperando esse convite.','Entramos, e entramos de cabeça.'],quer:['Topamos, mas não de graça.','Aceitamos se houver uma garantia para o nosso povo.','Quase lá. Falta um gesto do Brasil.'],nao:['Agradecemos, mas preferimos seguir sozinhos.','Hoje, não. Talvez quando nos conhecermos melhor.','Nosso parlamento não aceitaria isso.']}
function reuniao74(o){
 const b=o.id&&blocos74().find(b=>b.id===o.id),m=mesa74={...o,jogo:s,r:o.ids.map(i=>{const c=chance74(i,o.tipo,b),x=Math.random()*100,v=x<c?'sim':x<c+24?'quer':'nao';return {i,v,custo:v==='quer'?2+Math.floor(Math.random()*5):0,fala:pick(FALAS74[v]),c}}),vistos:0}
 show(o.id?'Novos membros':'Reunião de fundação','<div class="cena72 mesa74">'+cena72('assinatura','#b98a2e')+'</div><p class="titulo74"><b>'+escapeText(o.nome)+'</b></p><div id="mesa74"></div><div id="fim74"></div>')
 if(IA.viva())IA.json(`Reunião para ${o.id?'entrar em':'fundar'} o bloco "${o.nome}" (${TIPOS74[o.tipo].nome}), liderado pelo Brasil, em um jogo. ${REGRAS}
Cada governo já decidiu. Escreva a fala de cada líder na mesa, com personalidade e motivo próprio: ${JSON.stringify(m.r.map(r=>({pais:neighbors[r.i][0],nome:cn(r.i),decisao:{sim:'aceita',quer:'aceita se receber algo em troca de R$ '+r.custo+' bi',nao:'recusa'}[r.v],relacao:opiniao70(r.i)})))}
Responda só com JSON: {"falas":[{"pais":"código","fala":"1 frase, até 130 caracteres"}]}`,30000).then(x=>{
  if(mesa74!==m)return
  for(const f of Array.isArray(x.falas)?x.falas:[]){const r=m.r.find(r=>r.i===paisDe(f?.pais)),t=limpo(f?.fala,180);if(r&&t)r.fala=t}
  pintarMesa74()
 }).catch(()=>{})
 const passo=()=>{if(mesa74!==m||!$('#mesa74'))return;m.vistos++;pintarMesa74();Som.tocar(m.r[m.vistos-1].v==='nao'?'post':'msg');if(m.vistos<m.r.length)setTimeout(passo,m.r.length>10?260:520)}
 setTimeout(passo,500)
}
function pintarMesa74(){
 const m=mesa74,el=$('#mesa74');if(!el)return
 el.innerHTML=m.r.slice(0,m.vistos).map((r,k)=>'<div class="voto74 '+r.v+'74">'+selo68(r.i,'mini68')+'<div><strong>'+escapeText(cn(r.i))+' <em>'+{sim:'✓ Aceita',quer:'Quer algo em troca',nao:'✕ Recusa'}[r.v]+'</em></strong><p>'+escapeText(r.fala)+'</p>'+(r.v==='quer'?'<div class="par61">'+btn('Pagar R$ '+r.custo+' bi','trato74('+k+',true)')+btn('Deixar de fora','trato74('+k+',false)')+'</div>':'')+'</div></div>').join('')
 if(m.vistos<m.r.length)return
 const s1=m.r.filter(r=>r.v==='sim').length,q=m.r.filter(r=>r.v==='quer').length
 $('#fim74').innerHTML='<p><b>'+s1+'</b> de '+m.r.length+' '+(s1===1?'aceitou':'aceitaram')+(q?', '+q+' à espera da tua resposta':'')+'.</p>'+(s1?btn((m.id?'Receber ':'Fundar com ')+s1+(s1>1?' países':' país'),'assinar74()','gold wide'):'<p>Sem ninguém, não há bloco. Melhore a relação e tente de novo.</p>')+btn('Voltar','telaImperio()','link wide')
}
function trato74(k,paga){const r=mesa74.r[k];if(paga){if(!canPay(r.custo))return toast('Faltam recursos no Tesouro.');transfer(-r.custo);r.v='sim';r.fala='Agora sim. Estamos dentro.'}else{r.v='nao';r.fala='Fica para outra hora, então.'}pintarMesa74()}
function entrarBloco74(b,ids){
 for(const i of ids){
  if(b.m.includes(i))continue
  b.m.push(i);const e=eixoDe64(i)
  if(e?.contra){e.m=e.m.filter(n=>n!==i);if(e.m.length<2)eixos64().splice(eixos64().indexOf(e),1)}
  s.countries[i][1]=clamp(s.countries[i][1]+3);s.safety.tension[i]=clamp(tension(i)-8);remember37(i,2,'Entrou no bloco '+b.nome)
 }
 sincronizar74()
}
function assinar74(){
 const m=mesa74;if(!m||m.jogo!==s)return
 const ids=m.r.filter(r=>r.v==='sim').map(r=>r.i),media=Math.round(m.r.filter(r=>r.v==='sim').reduce((a,r)=>a+r.c,0)/ids.length)
 let b=m.id&&blocos74().find(b=>b.id===m.id)
 if(!b){b={id:++imperio74().serie,tipo:m.tipo,nome:m.nome,sigla:sigla74(m.nome),m:[],em:s.m,coesao:clamp(Math.max(40,media))};blocos74().push(b)}
 entrarBloco74(b,ids);mesa74=null
 const t=m.id?ids.map(cn).join(', ')+' '+(ids.length>1?'entraram':'entrou')+' no bloco '+b.nome+'.':'O Brasil fundou o bloco '+b.nome+' ('+TIPOS74[b.tipo].nome.toLowerCase()+') com '+ids.map(cn).join(', ')+'.'
 recordNews(m.id?b.nome+' cresce':'Nasce o bloco '+b.nome,t,null,'Mundo Vivo');Diretor.notar(t+(m.r.some(r=>r.v==='nao')?' Recusaram: '+m.r.filter(r=>r.v==='nao').map(r=>cn(r.i)).join(', ')+'.':''),true)
 vida().acertos=[...(vida().acertos||[]),t].slice(-20)
 for(const r of m.r.filter(r=>r.v!=='quer').slice(0,3))publicar68(r.i,r.fala,r.v==='sim'?3:0,r.v==='sim'?-8:0,r.v==='sim'?'Entrou no bloco '+b.nome+', liderado pelo Brasil':'Recusou o convite para o bloco '+b.nome)
 Som.tocar('vitoria');persist();telaImperio();toast(t)
}
function gerir74(id){
 const b=blocos74().find(b=>b.id===id);if(!b)return telaImperio()
 const mil=['militar','esfera'].includes(b.tipo),semBase=b.m.filter(i=>!foreignSite(i)).length
 show(escapeText(b.nome),'<p>'+TIPOS74[b.tipo].frase+'</p>'+meter('Coesão',b.coesao)+btn('Reunir os líderes'+(b.reuniu>s.m-3?' · volta em '+date(b.reuniu+3):' · coesão +12'),'reunir74('+id+')','gold wide')+
 (['economico','esfera'].includes(b.tipo)?(b.moeda?'<p>Moeda comum: <b>'+escapeText(b.moeda)+'</b>. PIB sobe todo mês.</p>':btn('Criar moeda comum · 3 membros e coesão 60','moeda74('+id+')','wide')):'')+
 (mil?btn('Abrir bases em '+semBase+(semBase===1?' membro':' membros')+' · '+semBase*2+' bi','bases74('+id+')','wide'):'')+btn('Trocar o nome','renomear74('+id+')','wide')+btn('Convidar países','convidar74('+id+')','wide')+
 '<h3>Membros</h3>'+b.m.map(i=>'<div class="membro74">'+selo68(i,'mini68')+'<span><strong>'+escapeText(cn(i))+'</strong><small>'+opiniao70(i)+' · apoio '+s.countries[i][1]+'%'+(foreignSite(i)?' · base BR':'')+'</small></span>'+btn('Expulsar','expulsar74('+id+','+i+')','link')+'</div>').join('')+btn('Dissolver o bloco','dissolver74('+id+')','danger wide')+btn('Voltar','telaImperio()','link wide'))
}
function reunir74(id){
 const b=blocos74().find(b=>b.id===id);if(b.reuniu>s.m-3)return toast('Os líderes se reuniram há pouco.')
 b.reuniu=s.m;b.coesao=clamp(b.coesao+12);for(const i of b.m)s.countries[i][1]=clamp(s.countries[i][1]+2)
 const t='O '+b.nome+' reuniu '+b.m.length+' líderes em Brasília.';recordNews('Cúpula do bloco '+b.nome,t,null,'Mundo Vivo');Diretor.notar(t,true);Som.tocar('vitoria');persist();gerir74(id);toast('Coesão +12')
}
function moeda74(id){
 const b=blocos74().find(b=>b.id===id);if(b.m.length<3||b.coesao<60)return toast('Precisa de 3 membros e coesão de 60%.')
 b.moeda=pick(MOEDAS74.filter(x=>!blocos74().some(k=>k.moeda===x)));const t='O '+b.nome+' lançou uma moeda comum: '+b.moeda+'.'
 s.a[1]=clamp(s.a[1]+3);recordNews('Nasce a moeda '+b.moeda,t,null,'Mundo Vivo');Diretor.notar(t,true);Som.tocar('vitoria');persist();gerir74(id);toast(t)
}
function bases74(id){
 const b=blocos74().find(b=>b.id===id),l=b.m.filter(i=>!foreignSite(i)&&s.countries[i][1]>=(b.tipo==='esfera'?30:45)),c=l.length*2
 if(!l.length)return toast('Nenhum membro aceita base agora.')
 if(!canPay(c))return toast('Faltam recursos no Tesouro.')
 transfer(-c);for(const i of l)defense().sites.push({i,capacity:2,end:s.m+12});b.coesao=clamp(b.coesao-3)
 const t='O Brasil abriu bases em '+l.map(cn).join(', ')+'.';recordNews('Bases do bloco '+b.nome,t,null,'Defesa');Diretor.notar(t,true);persist();gerir74(id);toast(l.length+(l.length>1?' bases abertas':' base aberta'))
}
function renomear74(id){
 const b=blocos74().find(b=>b.id===id);novo74={tipo:b.tipo,ids:b.m,nomes:nomes74(b.tipo,b.m),nome:b.nome}
 show('Novo nome','<div class="nomes74" id="nomes74"></div>'+btn('↻ Criar outros nomes','novo74.nomes=nomes74(novo74.tipo,novo74.ids);novo74.nome=novo74.nomes[0];pintarNomes74();maisNomes74()','wide')+'<label for="nome74">Nome</label><input id="nome74" maxlength="36" oninput="novo74.nome=this.value">'+btn('Salvar nome','salvarNome74('+id+')','gold wide'))
 pintarNomes74();maisNomes74()
}
function salvarNome74(id){const n=limpo($('#nome74').value,36),b=blocos74().find(b=>b.id===id);if(!n)return;if(REAIS74.test(n))return toast('Esse bloco já existe no mundo real.');b.nome=n;b.sigla=sigla74(n);sincronizar74();persist();gerir74(id)}
function sairBloco74(b,i,t){b.m=b.m.filter(n=>n!==i);imperio74().rebeldes=imperio74().rebeldes.filter(r=>!(r.b===b.id&&r.i===i));recordNews(cn(i)+' deixa o bloco '+b.nome,t,'country'+i,'Mundo Vivo');Diretor.notar(t,true);if(!b.m.length)imperio74().blocos=blocos74().filter(x=>x!==b);sincronizar74()}
function expulsar74(id,i){const b=blocos74().find(b=>b.id===id);s.countries[i][1]=clamp(s.countries[i][1]-12);s.safety.tension[i]=clamp(tension(i)+12);b.coesao=clamp(b.coesao-5);sairBloco74(b,i,'O Brasil expulsou '+cn(i)+' do bloco '+b.nome+'.');persist();gerir74(id)}
function dissolver74(id){const b=blocos74().find(b=>b.id===id);show('Dissolver '+escapeText(b.nome)+'?','<p>Os '+b.m.length+' membros ficam livres e perdem um pouco da confiança.</p>'+actions(btn('Cancelar','gerir74('+id+')'),btn('Dissolver','fimBloco74('+id+')','danger')))}
function fimBloco74(id){const b=blocos74().find(b=>b.id===id);for(const i of b.m)s.countries[i][1]=clamp(s.countries[i][1]-4);imperio74().blocos=blocos74().filter(x=>x!==b);imperio74().rebeldes=imperio74().rebeldes.filter(r=>r.b!==id);sincronizar74();Diretor.notar('O Brasil dissolveu o bloco '+b.nome+'.',true);persist();telaImperio()}
function rebeldia74(k,como){
 const r=imperio74().rebeldes[k],b=r&&blocos74().find(b=>b.id===r.b);if(!b)return telaImperio()
 const n=cn(r.i),mexe=(a,t)=>{s.countries[r.i][1]=clamp(s.countries[r.i][1]+a);s.safety.tension[r.i]=clamp(tension(r.i)+t)}
 if(como==='pagar'&&!canPay(5))return toast('Faltam recursos no Tesouro.')
 imperio74().rebeldes.splice(k,1)
 if(como==='autonomia'){mexe(12,-12);b.coesao=clamp(b.coesao+6);if(b.tipo==='esfera')b.coesao=clamp(b.coesao-4);Diretor.notar('O Brasil deu mais autonomia a '+n+' dentro do bloco '+b.nome+'.',true)}
 if(como==='pagar'){transfer(-5);mexe(9,-8);b.coesao=clamp(b.coesao+4)}
 if(como==='sair'){b.coesao=clamp(b.coesao-4);sairBloco74(b,r.i,n+' deixou o bloco '+b.nome+' em paz.')}
 if(como==='reprimir'){const deu=Math.random()*100<45+s.dev.readiness[0]/4;mexe(-16,deu?14:34);b.coesao=clamp(b.coesao+(deu?5:-12));s.a[5]=clamp(s.a[5]-4);if(deu)Diretor.notar('O Brasil reprimiu a revolta de '+n+' e o manteve no bloco '+b.nome+'.',true);else sairBloco74(b,r.i,n+' resistiu à repressão brasileira e rompeu com o bloco '+b.nome+'.');Som.tocar(deu?'guerra':'queda');semear('O Brasil reprimiu '+n+' dentro do bloco '+b.nome,6,n)}
 persist();telaImperio()
}
function proclamar74(){show('Proclamar o Império?','<p>O país passa a se chamar Império do Brasil e você ganha a coroa. O governo vira uma monarquia absoluta.</p>'+btn('Coroar-me Imperador','coroar74(\'Imperador\')','gold wide')+btn('Coroar-me Imperatriz','coroar74(\'Imperatriz\')','gold wide')+btn('Ainda não','telaImperio()','link wide'))}
function coroar74(t){
 imperio74().proclamado=true;s.titulo=t;s.reg=3;s.mandato='Império';Object.assign(charter(),{form:2,house:0});if(!charter().name||charter().name==='Brasil')charter().name='Império do Brasil'
 s.a[3]=clamp(s.a[3]+6);s.a[6]=clamp(s.a[6]-8);for(const b of blocos74())b.coesao=clamp(b.coesao+8)
 Diretor.notar('MARCO HISTÓRICO: '+s.name+' se proclamou '+t+' e fundou o Império do Brasil.',true);headline('Nasce o Império do Brasil',s.name+' foi coroado '+t.toLowerCase()+' diante de líderes de '+new Set(blocos74().flatMap(b=>b.m)).size+' países.');scene40(0,t+' '+s.name);Som.tocar('vitoria');persist();render();telaImperio()
}
// ---- Virada do mês ----
function mesImperio74(){
 if(s.fora||!blocos74().length)return
 limparBlocos74()
 const v=imperio74()
 for(const r of [...v.rebeldes])if(r.ate<=s.m){const b=v.blocos.find(b=>b.id===r.b);if(b){b.coesao=clamp(b.coesao-10);sairBloco74(b,r.i,'Sem resposta de Brasília, '+cn(r.i)+' rompeu com o bloco '+b.nome+'.')}}
 for(const b of [...v.blocos]){
  if(b.tipo==='militar'&&b.m.length>1)s.dev.readiness=s.dev.readiness.map(n=>clamp(n+1))
  if(b.tipo==='economico'&&b.m.length>=4||b.moeda)s.gdp=round(Math.min(12,s.gdp+.1))
  if(b.tipo==='cientifico')s.science=clamp(s.science+1)
  if((b.tipo==='politico'||b.tipo==='esfera')&&s.m%2===0)s.a[5]=clamp(s.a[5]+(b.tipo==='politico'?1:0))
  const media=b.m.reduce((a,i)=>a+s.countries[i][1],0)/b.m.length
  // Tende ao apoio médio dos membros. Bloco grande é mais difícil de manter unido.
  const alvo=media+6-Math.max(0,b.m.length-6)*1.2-(b.tipo==='esfera'?12:0),d=(alvo-b.coesao)/9
  b.coesao=clamp(b.coesao+(Math.abs(d)<.4?0:Math.sign(d)*Math.max(1,Math.round(Math.abs(d)))))
  // Só se rebela quem está mal, e um de cada vez.
  if(!v.rebeldes.length&&s.m-b.em>3){
   const x=b.m.filter(i=>s.countries[i][1]<(b.tipo==='esfera'?46:36)||b.coesao<30).sort((a,c)=>s.countries[a][1]-s.countries[c][1])[0]
   if(x!=null&&Math.random()<.35){
    const fala=pick(['Entramos como parceiros e somos tratados como província.','Meu povo pergunta todo dia o que ganhamos com isso.','Ou as regras mudam, ou nós saímos.','Não assinamos aquele papel para obedecer.'])
    v.rebeldes.push({b:b.id,i:x,fala,ate:s.m+2});publicar68(x,fala,-2,6,'Ameaça deixar o bloco '+b.nome);Som.tocar('alerta');receber(x,'Presidente, precisamos falar sobre o bloco '+b.nome+'. '+fala+' Espero uma resposta até '+date(s.m+2)+'.',true,'urgente')
    Diretor.notar(cn(x)+' ameaça deixar o bloco '+b.nome+'.',true)
   }
  }
 }
 if(!v.blocos.length)sincronizar74()
}
const faixaImperio74=()=>s.fora?'':imperio74().rebeldes.map(r=>{const b=imperio74().blocos.find(b=>b.id===r.b);return b?btn('<b>Rebelião · '+escapeText(cn(r.i))+'</b><br><small>Quer sair do bloco '+escapeText(b.nome)+' até '+date(r.ate)+'</small>','telaImperio()','card exige64'):''}).join('')
const retratoImperio74=()=>s?.world&&blocos74().length?{posto:posto74(influencia74()),blocos:blocos74().map(b=>({nome:b.nome,tipo:TIPOS74[b.tipo].nome,membros:b.m.map(cn),coesao:b.coesao,...(b.moeda?{moeda:b.moeda}:{})}))}:undefined
