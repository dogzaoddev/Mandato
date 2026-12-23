// Todas as obras em uma tela só: por estado, nas grandes cidades, grandes obras nacionais, megaobras e fora do Brasil.
let filtro88='tudo',obra88=null
const FILTROS88=[['tudo','Tudo'],['estado','Por estado'],['cidade','Grandes cidades'],['nacional','Indústria e energia'],['mega','Megaobras'],['fora','Fora do Brasil']]
const EMOJI88={local:['🏥','🏫','🚓','💼','🏘'],bairro:['💡','🚆','☀️','🛩','🏬','🎓'],cidade:['🏥','🚂','🛫','🌊'],nacional:{4:'🚗',5:'✈️',6:'🔌',7:'⚛️',8:'☢️'},mega:['🚄','🛣','🌆','🏛','','🔌','🛡','📶']}
function abrirObras88(f='tudo',modo=0){filtro88=f;modal.close();tab=32;filter=11;modo80=modo;render();$('aside').scrollTop=0}
// Endereços antigos das telas de obras.
function desviar88(){
 const f=filter,a=tab===12?['tudo',0]:tab===13?['nacional',0]:tab===31&&f===6?['estado',0]:tab===27&&f===3||tab===34&&f===MEGA80?['mega',0]:null
 if(a){tab=32;filter=11;filtro88=a[0];modo80=a[1]}
}
const megas88=()=>builds37.map((_,i)=>i).filter(i=>i!==4&&(i<8||i>=14))
const cartao88=(emoji,nome,preco,frase,estado,botao,cls='',extra='')=>'<article class="obra88 '+cls+'"'+extra+'><i>'+emoji+'</i><div><h3>'+nome+'</h3><small>'+preco+'</small><p>'+frase+'</p>'+(estado?'<b>'+estado+'</b>':'')+'</div>'+botao+'</article>'
function lote88(tipo,j,emoji){
 const o=obra84(tipo,j),q=o.todos.filter(o.tem).length,e=o.obra?o.todos.filter(o.obra).length:0,n=livres84(o).length,tudo=q===o.todos.length,T=o.todos.length,pa=o.parada?o.todos.filter(o.parada).length:0,amplia=o.repete&&o.todos.some(i=>o.livre(i)),pr=tipo==='turma'?o.todos.filter(i=>!o.tem(i)&&!o.obra(i)&&o.ocupado(i)).length:0
 const est=tipo==='exterior'?(q?'✓ '+q+(q>1?' bases':' base')+' · ':'')+(n?n+(n>1?' países aceitam hoje':' país aceita hoje'):'Nenhum país aceita hoje'):[tudo?'✓ Já tem em todos':q?'✓ '+q+' de '+T+' já têm':e?'':'Ainda não tem em nenhum',e?'🏗 Em obra em '+(e===T?'todos':e):'',pa?'⚠️ '+pa+(pa>1?' paradas':' parada'):'',pr?pr+' com emprego pleno':'',!tudo&&n-pa>0&&(q||e||pa)?(n-pa>1?'Faltam ':'Falta ')+(n-pa):''].filter(Boolean).join(' · ')
 return cartao88(emoji,o.t,o.c+' bi por obra · '+o.prazo,o.frase.replace(' Muitos contratos ao mesmo tempo aumentam o risco de corrupção.',''),est,btn(tipo==='exterior'?'Construir':n?n===pa?'Retomar':'Construir':amplia?'Ampliar':'Ver',"escolher84('"+tipo+"',"+(j??'null')+')',n?'gold':''),tudo?'feita88':e?'indo88':'')
}
function nacional88(id){
 const [n,c,t,ef]=plans[id],b=s.dev.build.find(b=>b.id===id),req={8:7}[id],anec=id>=7&&!s.dev.atomic
 return cartao88(EMOJI88.nacional[id],n,c+' bi · '+t+' meses',ef,b?b.left?'🏗 Faltam '+b.left+(b.left>1?' meses':' mês'):'✓ Pronta':anec?'Precisa fundar a ANEC no app Nuclear':req&&!finished(req)?'Precisa antes de: '+plans[req][0]:'',b||req&&!finished(req)&&!anec?'':anec?btn('Fundar','ir80(NUC80,1)'):btn('Construir','buildPlan('+id+',0)','gold'),b?b.left?'indo88':'feita88':'')
}
function mega88(i,k){
 const [n,,,c,d,b,req]=builds37[i],p=expansion().works[i],ok=built37(i)
 return cartao88(EMOJI88.mega[i]||['🏥','🌬','⚓','💧','🛳','🏙','🚢'][i-14]||'🏗','<span class="num88">'+k+'</span> '+n,c+' bi · '+d+' meses',b+' · PIB +0,2',ok?'✓ Pronta':p?'🏗 Entrega em '+date(p.end):req!=null&&!built37(req)?'Precisa antes de: '+builds37[req][0]:'',ok?btn('No mapa','locate37('+i+')'):p||req!=null&&!built37(req)?'':btn('Construir','start37('+i+')','gold'),(ok?'feita88':p?'indo88':'')+(obra88===i?' foco88':''),' id="mega88-'+i+'"')
}
function mapa88(){
 const q=i=>resumido84(i),max=Math.max(1,...provinces.map((_,i)=>q(i))),e=expansion()
 return '<section class="planta82"><small>TOQUE EM UM ESTADO OU NÚMERO</small><svg viewBox="50 53 715 720" aria-label="Mapa das obras">'+provinces.map((u,i)=>'<path d="'+states[u]+'" style="fill:rgba(255,191,97,'+(.05+.5*q(i)/max).toFixed(2)+')" onclick="regional('+i+')"><title>'+u+' · '+q(i)+' obras</title></path>').join('')+megas88().map((i,k)=>{const [x,y]=place44(i);return x?'<g class="'+(built37(i)?'feita82':e.works[i]?'indo82':'')+(obra88===i?' on82':'')+'" transform="translate('+x+' '+y+')" onclick="irMega88('+i+')"><circle r="28" fill="transparent"/><circle r="17"/><text y="7" text-anchor="middle">'+(k+1)+'</text></g>':''}).join('')+'</svg></section>'
}
function irMega88(i){obra88=i;if(!['tudo','mega'].includes(filtro88))filtro88='mega';mexer82();document.getElementById('mega88-'+i)?.scrollIntoView({block:'center'})}
const emoji85=o=>EMOJI88[o.tipo]?.[o.j]||ICONE85[o.tipo]||'🏗'
function filtrar88(f){filtro88=f;const el=$('aside'),y=el.scrollTop;render();el.scrollTop=y}
const resumido84=i=>localWorks.filter((_,j)=>feitas84(i,'local'+j)).length+districts49.filter((_,j)=>state49().cities[i*10+j]?.done).length+(republic().bases.includes(i)?1:0)
function construir88(){
 const v=f=>filtro88==='tudo'||filtro88===f,g=(f,t,h)=>v(f)?'<h3 class="grupo88">'+t+'</h3>'+h:''
 return '<div class="chips80 chips88">'+FILTROS88.map(([k,t])=>'<button aria-pressed="'+(filtro88===k)+'" onclick="filtrar88(\''+k+'\')">'+t+'</button>').join('')+'</div>'+mapa88()+
 g('estado','Obras por estado',localWorks.map((_,j)=>lote88('local',j,EMOJI88.local[j])).join('')+districts49.map((_,j)=>lote88('bairro',j,EMOJI88.bairro[j])).join('')+lote88('base',null,'🪖')+lote88('turma',null,'🧑‍🏭'))+
 g('cidade','Nas 12 grandes cidades',[0,1,2,3].map(j=>lote88('cidade',j,EMOJI88.cidade[j])).join(''))+
 g('nacional','Indústria e energia',[4,5,6,7,8].map(nacional88).join(''))+
 g('mega','Megaobras',megas88().map((i,k)=>mega88(i,k+1)).join(''))+
 g('fora','Fora do Brasil',lote88('exterior',null,'🌍'))+
 '<div class="par61">'+btn('Governadores','desk(1)')+btn('Clima e alertas','hub37(6)')+'</div>'
}
function paradas88(){
 return Object.entries(state49().cities).filter(([,p])=>p.abandoned).map(([k,p])=>cartao88('⚠️',districts49[p.j]+' · '+provinces[p.i],'Obra parada','Suspeita de corrupção travou o contrato.','',btn('Retomar · 1 bi','restart49('+k+')','gold'))).join('')
}
function paginaObras88(m){
 const n=vivas85().length,v=vida(),novas=v.prontasNovas||0
 return tabs52(['Construir','Andamento'+(n?' · '+n:''),'Prontas'+(novas?' · '+novas:'')])+(m===2?prontas85():m?paradas88()+andamento85():construir88())
}
