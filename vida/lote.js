// Construir em lote: toda obra que se repete por estado pergunta se é só ali, em todos ou nos escolhidos.
const ZONAS84=[['Norte','AC AP AM PA RO RR TO'],['Nordeste','AL BA CE MA PB PE PI RN SE'],['Centro-Oeste','DF GO MT MS'],['Sudeste','ES MG RJ SP'],['Sul','PR RS SC']].map(([n,u])=>[n,u.split(' ')])
// O que cada estado já recebeu fica guardado na partida, com a quantidade.
// Cada estado pode ter várias obras diferentes ao mesmo tempo. Antes era uma só, em u.work.
function em84(u){u.obras??=[];if(u.work!=null){if(!u.obras.includes(u.work))u.obras.push(u.work);delete u.work}return u.obras}
function marcar84(i,k,n=1){const f=uf84(i).feitas??={};f[k]=(f[k]||0)+n}
const feitas84=(i,k)=>{recuperar84();return uf84(i).feitas?.[k]||0}
// Partidas de antes desta versão: recupera das entregas, das notícias e do diário o que dá para saber.
function recuperar84(){
 const v=vida();if(v.obrasSalvas)return
 v.obrasSalvas=1
 const poe=(i,k)=>{if(i>=0){const f=republic().regions[i].feitas??={};f[k]??=1}}
 for(const o of v.prontas||[])if(!o.parou&&['local','turma'].includes(o.tipo))for(const u of o.l)poe(provinces.indexOf(u),o.tipo==='turma'?'turma':'local'+o.j)
 const textos=[...republic().news.map(n=>n.title+' '+n.text),...s.log.map(l=>l[1]+' '+l[2]),...(v.fatos||[]).map(String)]
 for(const t of textos){
  const m=t.match(/^([A-Z]{2}) · (.+?) entregue/);if(m){const j=localWorks.indexOf(m[2]);if(j>=0)poe(provinces.indexOf(m[1]),'local'+j)}
  // Pacote antigo: se pegou quase o país todo, vale para todos que não estão em obra dele agora.
  const p=t.match(/(Hospital|Escola|Delegacia|Polo de empregos|Praça e moradias|Turma de formação) em (\d+) estados: ([^.]*)/)
  if(p){const j=localWorks.indexOf(p[1]),k=j<0?'turma':'local'+j;provinces.forEach((u,i)=>{const r=republic().regions[i];if((+p[2]>=20||p[3].includes(u))&&!(j>=0?em84(r).includes(j):r.training51!=null))poe(i,k)})}
 }
}
function resumo84(i){
 const l=[]
 localWorks.forEach((n,j)=>{const q=feitas84(i,'local'+j);if(q)l.push(n+(q>1?' ×'+q:''))})
 if(i===9||republic().bases.includes(i))l.push('Base militar')
 districts49.forEach((n,j)=>{if(state49().cities[i*10+j]?.done)l.push(n)})
 if(feitas84(i,'turma'))l.push('Turmas ×'+feitas84(i,'turma'))
 return '<div class="tem84"><b>Já construído aqui</b>'+(l.length?l.map(t=>'<span>✓ '+t+'</span>').join(''):'<em>Nada ainda</em>')+'</div>'
}
const uf84=i=>republic().regions[i],nomeUf84=i=>CAPITAIS61[provinces[i]]?provinces[i]+' · '+CAPITAIS61[provinces[i]]:provinces[i]
const INDICE84=[['Saúde','health'],['Educação','edu'],['Criminalidade','crime'],['Emprego','jobs'],['Aprovação','pop']]
// livre: ainda cabe ali. falta: quem mais precisa vem primeiro. fazer: aplica sem cobrar.
function obra84(tipo,j){
 const porUf=o=>({onde:'estado',nome:nomeUf84,zonas:ZONAS84.map(([n],z)=>[n,z]),zonaDe:i=>ZONAS84.findIndex(z=>z[1].includes(provinces[i])),selo:i=>'<b class="uf84">'+provinces[i]+'</b>',todos:provinces.map((_,i)=>i),...o})
 if(tipo==='base')return porUf({t:'Base militar',c:5,prazo:'2 meses',livre:i=>i!==9&&!republic().bases.includes(i)&&!service().works.some(b=>b.i===i),tem:i=>i===9||republic().bases.includes(i)?1:0,obra:i=>service().works.some(b=>b.i===i),falta:i=>uf84(i).pop,det:i=>'Aprovação '+uf84(i).pop+'%',fazer:i=>service().works.push({i,end:s.m+2}),um:i=>confirmBase(i),frase:'Permite enviar forças a partir do estado.'})
 if(tipo==='local'){const [n,k]=INDICE84[j],ruim=k==='crime';return porUf({t:localWorks[j],c:3,prazo:'1 mês',tem:i=>feitas84(i,'local'+j),obra:i=>em84(uf84(i)).includes(j),repete:1,livre:i=>!em84(uf84(i)).includes(j),falta:i=>ruim?-uf84(i)[k]:uf84(i)[k],det:i=>n+' '+uf84(i)[k]+'%',fazer:i=>{em84(uf84(i)).push(j)},um:i=>investRegion(i,j),frase:['Saúde +14','Educação +14','Criminalidade −15','Emprego +16','Aprovação local +15',...FRASE107][j]+' em cada estado.'})}
 if(tipo==='bairro')return porUf({t:districts49[j],c:4,prazo:'2 meses',tem:i=>state49().cities[i*10+j]?.done?1:0,obra:i=>{const p=state49().cities[i*10+j];return !!p&&!p.done&&!p.abandoned},parada:i=>!!state49().cities[i*10+j]?.abandoned,preco:i=>state49().cities[i*10+j]?.abandoned?1:4,livre:i=>{const p=state49().cities[i*10+j];return !p||!!p.abandoned},falta:i=>uf84(i).jobs,det:i=>state49().cities[i*10+j]?.abandoned?'⚠️ Obra parada · retomar por 1 bi':'Emprego '+uf84(i).jobs+'% · aprovação '+uf84(i).pop+'%',fazer:i=>{const p=state49().cities[i*10+j];if(p?.abandoned)Object.assign(p,{abandoned:false,checked:true,end:s.m+1});else state49().cities[i*10+j]={i,j,end:s.m+2}},um:i=>state49().cities[i*10+j]?.abandoned?restart49(i*10+j):district49(j,i),frase:['Ciência +4','Emprego +8','Energia +4','Prontidão aérea +5','Emprego +10','Educação +12'][j]+' por obra.'})
 if(tipo==='turma')return porUf({t:'Turma de formação',c:1,prazo:'2 meses',tem:i=>feitas84(i,'turma'),obra:i=>uf84(i).training51!=null,ocupado:i=>uf84(i).jobs>=100?'Emprego pleno':'',repete:1,livre:i=>uf84(i).training51==null&&uf84(i).jobs<100,falta:i=>uf84(i).jobs,det:i=>'Desemprego '+(100-uf84(i).jobs)+'%',fazer:i=>{uf84(i).training51=s.m+2},um:i=>train51(i),frase:'Emprego até +4 em cada estado.'})
 if(tipo==='cidade'){const [n,c,left,ef]=plans[j];return {onde:'cidade',nome:i=>hubs[i][0],zonas:[],zonaDe:()=>0,selo:()=>'<b class="uf84">🏗</b>',todos:hubs.map((_,i)=>i),t:n,c,prazo:left+' meses',tem:i=>s.dev.build.some(b=>b.id===j&&b.city===i&&!b.left)?1:0,obra:i=>s.dev.build.some(b=>b.id===j&&b.city===i&&b.left),livre:i=>!s.dev.build.some(b=>b.id===j&&b.city===i),falta:i=>i,det:i=>s.dev.build.filter(b=>b.id<4&&b.city===i).length+' obras na cidade',fazer:i=>s.dev.build.push({id:j,city:i,left}),um:i=>construct(j,i),frase:ef+' por obra. Muitos contratos ao mesmo tempo aumentam o risco de corrupção.'}}
 if(tipo==='producao'){const x=i=>setores87(i).filter(x=>x.t===j&&!eco87().obras.some(o=>o.i===i&&o.j===x.j)).sort((a,b)=>a.nivel-b.nivel)[0],tem=i=>PRODUCAO87[provinces[i]].some(a=>a[2]===j);return porUf({t:'Investir em '+TIPOS87[j].nome.toLowerCase(),c:3,prazo:'2 meses',todos:provinces.map((_,i)=>i).filter(tem),livre:i=>!!x(i)&&x(i).nivel<10,tem:()=>0,obra:i=>!x(i),ocupado:i=>x(i)?.nivel>=10?'No máximo':'',falta:i=>x(i)?.nivel??99,det:i=>x(i)?x(i).e+' '+x(i).n+' · '+x(i).nivel+' de 10':'',fazer:i=>obrar87(i,x(i).j,1,2),um:i=>investir87(i,x(i).j),frase:'Produção +1 em cada estado.'})}
 if(tipo==='exterior'){const min=i=>60-(allied(i)?15:0)-(unlocked(2)?10:0);return {onde:'país',t:'Base no exterior',c:4,prazo:'na hora',todos:neighbors.map((_,i)=>i),tem:i=>foreignSite(i)?1:0,livre:i=>!foreignSite(i)&&!blocked(i)&&!annexed(i)&&!enemy(i)&&s.countries[i][1]>=min(i),falta:i=>-s.countries[i][1],det:i=>(allied(i)?'Aliado · ':'')+'apoio '+s.countries[i][1]+'%',fazer:i=>defense().sites.push({i,capacity:2,end:s.m+12}),um:i=>signBase(i,0),frase:'2 divisões por 12 meses em cada país. Só aparecem os países que aceitam hoje.'}}
}
const plural84=(o,n)=>n+' '+(n>1?{estado:'estados',cidade:'cidades','país':'países'}[o.onde]:o.onde)
// Onde ainda não existe. É o que conta como "todos os estados".
const livres84=o=>o.todos.filter(i=>o.livre(i)&&!o.tem(i)).sort((a,b)=>o.falta(a)-o.falta(b))
const custo84=(o,l)=>l.reduce((a,i)=>a+(o.preco?.(i)??o.c),0)
const cabem84=o=>unlimited()?99:Math.floor(s.cash/o.c)
// A pergunta: só aqui, em todos ou escolher.
function perguntar84(tipo,j,i){
 const o=obra84(tipo,j),l=livres84(o),n=Math.min(l.length,cabem84(o)),q="'"+tipo+"',"+(typeof j==='string'?"'"+j+"'":j??'null')
 if(!o.livre(i)||o.tem(i)&&!o.repete)return toast(o.obra?.(i)?'Essa obra já está em andamento aí.':o.ocupado?.(i)?o.ocupado(i)+'.':'Já existe essa obra aí.')
 if(!canPay(o.c))return show(o.t,'<p>São necessários R$ '+o.c+' bi. O Tesouro tem R$ '+treasury()+' bi.</p>')
 const nome=o.nome(i).split(' · ')[0],fem=o.onde==='cidade'
 show(o.t,'<p>'+o.frase+' Entrega: '+o.prazo+'.</p>'+(o.tem(i)?'<p><b>'+escapeText(o.nome(i).split(' · ')[0])+' já tem.</b> Construir de novo amplia o que existe.</p>':'')+btn((o.tem(i)?'Ampliar em ':'Só em ')+escapeText(nome)+' · '+o.c+' bi',"modal.close();obra84("+q+').um('+i+')','gold wide')+
 (l.length>1||l.length===1&&l[0]!==i?'<h3>Quer construir onde ainda não tem?</h3>'+(n>=l.length&&n>1?btn((fem?'Em todas as ':'Em todos os ')+plural84(o,l.length)+' · '+custo84(o,l)+' bi','fazer84('+q+',livres84(obra84('+q+')))','wide'):n>1?'<p>Fazer em '+plural84(o,l.length)+' custa '+custo84(o,l)+' bi. O dinheiro dá para '+n+'.</p>'+btn((fem?'Nas ':'Nos ')+n+' que mais precisam · '+custo84(o,l.slice(0,n))+' bi','fazer84('+q+',livres84(obra84('+q+')).slice(0,'+n+'))','wide'):'<p>'+(l.length===1?'Falta só em '+escapeText(o.nome(l[0]))+'.':'O dinheiro só dá para uma obra agora.')+'</p>')+(n>1?btn('Escolher '+(fem?'as cidades':'os estados'),'escolher84('+q+','+i+')','wide'):''):'<p>✓ Já tem em '+(fem?'todas as cidades':'todos os estados')+' ou está em obra.</p>'+btn('Ver '+(fem?'todas as cidades':'todos os estados'),'escolher84('+q+')','wide'))+btn('Cancelar','modal.close()','link wide'))
}
function escolher84(tipo,j,i){
 const o=obra84(tipo,j),falta=livres84(o),fora=o.onde==='país',l=fora?[...falta,...o.todos.filter(o.tem)]:[...falta,...o.todos.filter(i=>!falta.includes(i)).sort((a,b)=>!!o.tem(a)-!!o.tem(b))],max=cabem84(o)
 const trava=i=>o.obra?.(i)?'🏗 Em obra':o.tem(i)&&!o.repete?'✓ Já tem':o.ocupado?.(i)||(o.livre(i)?'':'Indisponível'),tem=i=>o.tem(i)?'✓ Já tem'+(o.tem(i)>1?' '+o.tem(i):''):''
 if(!l.length)return toast('Nenhum país aceita agora.')
 escolherPaises72({titulo:o.t,texto:o.frase+' '+o.c+' bi por obra. Tesouro: '+(unlimited()?'livre':'R$ '+s.cash+' bi')+'. '+(fora?'':'Já tem em '+o.todos.filter(o.tem).length+' de '+o.todos.length+'.'),lista:l,max,trava,tem,marcados:i!=null?[i]:[],detalhe:o.det,nome:o.nome,zonas:o.zonas,zonaDe:o.zonaDe,selo:o.selo,oque:{estado:'estado',cidade:'cidade','país':'país'}[o.onde],cheio:max?'O dinheiro do Tesouro só dá para '+max+'.':'Falta dinheiro: cada obra custa R$ '+o.c+' bi e o Tesouro tem R$ '+treasury()+' bi.',botao:n=>'Construir em '+plural84(o,n)+' · '+custo84(o,[...escolha72.marcados])+' bi',ok:ids=>fazer84(tipo,j,ids)})
}
function fazer84(tipo,j,ids){
 const o=obra84(tipo,j),l=[...new Set(ids)].filter(o.livre),c=custo84(o,l)
 if(!l.length)return modal.close()
 if(l.length===1&&tipo!=='exterior'){modal.close();return o.um(l[0])}
 if(!canPay(c))return toast('São necessários R$ '+c+' bi.')
 transfer(-c);l.forEach(o.fazer)
 const nomes=l.length>8?l.slice(0,6).map(i=>(o.onde==='estado'?provinces[i]:(o.nome||cn)(i))).join(', ')+' e mais '+(l.length-6):l.map(i=>(o.onde==='estado'?provinces[i]:(o.nome||cn)(i))).join(', '),t=o.t+' em '+plural84(o,l.length)+': '+nomes+'. Investimento de R$ '+c+' bi.'
 recordNews('Pacote de obras · '+o.t,t,null,tipo==='base'||tipo==='exterior'?'Defesa':'Obras');log('Pacote de obras • '+o.t,t);Diretor.notar('O governo lançou de uma vez: '+t,true)
 Som.tocar('vitoria');modal.close();persist();const el=$('aside'),y=el.scrollTop;render();el.scrollTop=y;toast(plural84(o,l.length)+(tipo==='exterior'?' com base nova · ':' em obra · ')+c+' bi')
}
