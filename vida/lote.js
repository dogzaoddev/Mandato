// Construir em lote: toda obra que se repete por estado pergunta se é só ali, em todos ou nos escolhidos.
const ZONAS84=[['Norte','AC AP AM PA RO RR TO'],['Nordeste','AL BA CE MA PB PE PI RN SE'],['Centro-Oeste','DF GO MT MS'],['Sudeste','ES MG RJ SP'],['Sul','PR RS SC']].map(([n,u])=>[n,u.split(' ')])
const uf84=i=>republic().regions[i],nomeUf84=i=>CAPITAIS61[provinces[i]]?provinces[i]+' · '+CAPITAIS61[provinces[i]]:provinces[i]
const INDICE84=[['Saúde','health'],['Educação','edu'],['Criminalidade','crime'],['Emprego','jobs'],['Aprovação','pop']]
// livre: ainda cabe ali. falta: quem mais precisa vem primeiro. fazer: aplica sem cobrar.
function obra84(tipo,j){
 const porUf=o=>({onde:'estado',nome:nomeUf84,zonas:ZONAS84.map(([n],z)=>[n,z]),zonaDe:i=>ZONAS84.findIndex(z=>z[1].includes(provinces[i])),selo:i=>'<b class="uf84">'+provinces[i]+'</b>',todos:provinces.map((_,i)=>i),...o})
 if(tipo==='base')return porUf({t:'Base militar',c:5,prazo:'2 meses',livre:i=>i!==9&&!republic().bases.includes(i)&&!service().works.some(b=>b.i===i),falta:i=>uf84(i).pop,det:i=>'Aprovação '+uf84(i).pop+'%',fazer:i=>service().works.push({i,end:s.m+2}),um:i=>confirmBase(i),frase:'Permite enviar forças a partir do estado.'})
 if(tipo==='local'){const [n,k]=INDICE84[j],ruim=k==='crime';return porUf({t:localWorks[j],c:3,prazo:'1 mês',livre:i=>uf84(i).work==null,falta:i=>ruim?-uf84(i)[k]:uf84(i)[k],det:i=>n+' '+uf84(i)[k]+'%',fazer:i=>{uf84(i).work=j},um:i=>investRegion(i,j),frase:['Saúde +14','Educação +14','Criminalidade −15','Emprego +16','Aprovação local +15'][j]+' em cada estado.'})}
 if(tipo==='bairro')return porUf({t:districts49[j],c:4,prazo:'2 meses',livre:i=>!state49().cities[i*10+j],falta:i=>uf84(i).jobs,det:i=>'Emprego '+uf84(i).jobs+'% · aprovação '+uf84(i).pop+'%',fazer:i=>{state49().cities[i*10+j]={i,j,end:s.m+2}},um:i=>district49(j,i),frase:['Ciência +4','Emprego +8','Energia +4','Prontidão aérea +5','Emprego +10','Educação +12'][j]+' por obra.'})
 if(tipo==='turma')return porUf({t:'Turma de formação',c:1,prazo:'2 meses',livre:i=>uf84(i).training51==null&&uf84(i).jobs<100,falta:i=>uf84(i).jobs,det:i=>'Desemprego '+(100-uf84(i).jobs)+'%',fazer:i=>{uf84(i).training51=s.m+2},um:i=>train51(i),frase:'Emprego até +4 em cada estado.'})
 if(tipo==='cidade'){const [n,c,left,ef]=plans[j];return {onde:'cidade',nome:i=>hubs[i][0],zonas:[],zonaDe:()=>0,selo:()=>'<b class="uf84">🏗</b>',todos:hubs.map((_,i)=>i),t:n,c,prazo:left+' meses',livre:i=>!s.dev.build.some(b=>b.id===j&&b.city===i),falta:i=>i,det:i=>s.dev.build.filter(b=>b.id<4&&b.city===i).length+' obras na cidade',fazer:i=>s.dev.build.push({id:j,city:i,left}),um:i=>construct(j,i),frase:ef+' por obra. Muitos contratos ao mesmo tempo aumentam o risco de corrupção.'}}
 if(tipo==='exterior'){const min=i=>60-(allied(i)?15:0)-(unlocked(2)?10:0);return {onde:'país',t:'Base no exterior',c:4,prazo:'na hora',todos:neighbors.map((_,i)=>i),livre:i=>!foreignSite(i)&&!blocked(i)&&!annexed(i)&&!enemy(i)&&s.countries[i][1]>=min(i),falta:i=>-s.countries[i][1],det:i=>(allied(i)?'Aliado · ':'')+'apoio '+s.countries[i][1]+'%',fazer:i=>defense().sites.push({i,capacity:2,end:s.m+12}),um:i=>signBase(i,0),frase:'2 divisões por 12 meses em cada país. Só aparecem os países que aceitam hoje.'}}
}
const plural84=(o,n)=>n+' '+(n>1?{estado:'estados',cidade:'cidades','país':'países'}[o.onde]:o.onde)
const livres84=o=>o.todos.filter(o.livre).sort((a,b)=>o.falta(a)-o.falta(b))
const cabem84=o=>unlimited()?99:Math.floor(s.cash/o.c)
// A pergunta: só aqui, em todos ou escolher.
function perguntar84(tipo,j,i){
 const o=obra84(tipo,j),l=livres84(o),n=Math.min(l.length,cabem84(o)),q="'"+tipo+"',"+(j??'null')
 if(!o.livre(i))return toast('Já existe essa obra aí.')
 if(!canPay(o.c))return show(o.t,'<p>São necessários R$ '+o.c+' bi. O Tesouro tem R$ '+treasury()+' bi.</p>')
 const nome=o.nome(i).split(' · ')[0],fem=o.onde==='cidade'
 show(o.t,'<p>'+o.frase+' Entrega: '+o.prazo+'.</p>'+btn('Só em '+escapeText(nome)+' · '+o.c+' bi',"modal.close();obra84("+q+').um('+i+')','gold wide')+
 (l.length>1?'<h3>Quer construir em mais lugares?</h3>'+(n>=l.length?btn((fem?'Em todas as ':'Em todos os ')+plural84(o,l.length)+' · '+l.length*o.c+' bi','fazer84('+q+',livres84(obra84('+q+')))','wide'):n>1?'<p>Fazer em '+plural84(o,l.length)+' custa '+l.length*o.c+' bi. O dinheiro dá para '+n+'.</p>'+btn((fem?'Nas ':'Nos ')+n+' que mais precisam · '+n*o.c+' bi','fazer84('+q+',livres84(obra84('+q+')).slice(0,'+n+'))','wide'):'<p>O dinheiro só dá para uma obra agora.</p>')+(n>1?btn('Escolher '+(fem?'as cidades':'os estados'),'escolher84('+q+','+i+')','wide'):''):'')+btn('Cancelar','modal.close()','link wide'))
}
function escolher84(tipo,j,i){
 const o=obra84(tipo,j),l=livres84(o),max=cabem84(o)
 if(!l.length)return toast('Não há mais lugar para essa obra agora.')
 if(!max)return toast('Faltam recursos no Tesouro.')
 escolherPaises72({titulo:o.t,texto:o.frase+' '+o.c+' bi por obra. Tesouro: '+(unlimited()?'livre':'R$ '+s.cash+' bi, dá para '+Math.min(max,l.length))+'.',lista:l,max,marcados:i!=null?[i]:[],detalhe:o.det,nome:o.nome,zonas:o.zonas,zonaDe:o.zonaDe,selo:o.selo,oque:{estado:'estado',cidade:'cidade','país':'país'}[o.onde],cheio:'O dinheiro do Tesouro só dá para '+max+'.',botao:n=>'Construir em '+plural84(o,n)+' · '+n*o.c+' bi',ok:ids=>fazer84(tipo,j,ids)})
}
function fazer84(tipo,j,ids){
 const o=obra84(tipo,j),l=[...new Set(ids)].filter(o.livre),c=l.length*o.c
 if(!l.length)return modal.close()
 if(l.length===1&&tipo!=='exterior'){modal.close();return o.um(l[0])}
 if(!canPay(c))return toast('São necessários R$ '+c+' bi.')
 transfer(-c);l.forEach(o.fazer)
 const nomes=l.length>8?l.slice(0,6).map(i=>(o.onde==='estado'?provinces[i]:(o.nome||cn)(i))).join(', ')+' e mais '+(l.length-6):l.map(i=>(o.onde==='estado'?provinces[i]:(o.nome||cn)(i))).join(', '),t=o.t+' em '+plural84(o,l.length)+': '+nomes+'. Investimento de R$ '+c+' bi.'
 recordNews('Pacote de obras · '+o.t,t,null,tipo==='base'||tipo==='exterior'?'Defesa':'Obras');log('Pacote de obras • '+o.t,t);Diretor.notar('O governo lançou de uma vez: '+t,true)
 Som.tocar('vitoria');modal.close();persist();const el=$('aside'),y=el.scrollTop;render();el.scrollTop=y;toast(plural84(o,l.length)+(tipo==='exterior'?' com base nova · ':' em obra · ')+c+' bi')
}
function menu84(){
 const op=(t,sub,q)=>'<button class="card tipo74" onclick="escolher84('+q+')"><strong>'+t+'</strong><span>'+sub+'</span></button>',linha=(tipo,j)=>{const o=obra84(tipo,j),n=livres84(o).length;return op(o.t+' · '+o.c+' bi',o.frase+' '+(n?plural84(o,n)+(n>1?' disponíveis.':' disponível.'):'Nenhum lugar disponível.'),"'"+tipo+"',"+(j??'null'))}
 show('Construir em vários lugares','<p>Escolha a obra e depois marque os lugares.</p><h3>Nos estados</h3>'+localWorks.map((_,j)=>linha('local',j)).join('')+linha('base')+linha('turma')+districts49.map((_,j)=>linha('bairro',j)).join('')+'<h3>Nas grandes cidades</h3>'+[0,1,2,3].map(j=>linha('cidade',j)).join('')+'<h3>Fora do Brasil</h3>'+linha('exterior'))
}
