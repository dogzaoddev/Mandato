// Governadores no WhatsApp: defendem o que o estado produz, pedem investimento, subsídio, exportação e socorro.
const gov87=i=>i<=-200&&i>-200-provinces.length
const idGov87=k=>-200-k,ufGov87=i=>-200-i
const nomeEst87=k=>NOMES87[provinces[k]][0],doEst87=k=>NOMES87[provinces[k]][1]+' '+nomeEst87(k)
const nomeGov87=i=>{const k=ufGov87(i);return uf84(k).gov+' · Gov. '+provinces[k]}
const contatosGov87=()=>provinces.map((_,k)=>idGov87(k))
const idGovPorNome87=n=>{const t=normalize(String(n||''));if(!t)return undefined;const k=republic().regions.findIndex((u,k)=>normalize(u.gov)===t||t==='governador '+normalize(doEst87(k))||t==='governadora '+normalize(doEst87(k)));return k<0?undefined:idGov87(k)}
const eco87=()=>vida().eco87??={n:Object.fromEntries(provinces.map(u=>[u,PRODUCAO87[u].map(x=>x[3])])),obras:[],sub:[],exp:[],ped:[],serie:0,feitos:0,sim:{}}
const setores87=k=>PRODUCAO87[provinces[k]].map(([n,e,t],j)=>({n,e,t,j,nivel:eco87().n[provinces[k]][j]}))
const setor87=(k,j)=>setores87(k)[j]
const mexeNivel87=(k,j,d)=>{const l=eco87().n[provinces[k]];l[j]=Math.max(1,Math.min(10,l[j]+d))}
const mexePovo87=(k,p,e=0)=>{const u=uf84(k);u.pop=clamp(u.pop+p);if(e)u.jobs=clamp(u.jobs+e)}
// Entra no saldo mensal: exportação rende conforme a força do setor, subsídio custa 1 bi por mês.
const receitaEstados87=()=>{const e=s.vida?.eco87;return e?Math.floor(e.exp.reduce((a,x)=>a+e.n[provinces[x.i]][x.j],0)/15)-e.sub.length:0}
const VERBOS87={investir:'Investimento',subsidio:'Subsídio',ampliar:'Ampliação',exportar:'Exportação',socorro:'Socorro'}
const CUSTO87={investir:3,subsidio:1,ampliar:8,exportar:1,socorro:4}
const resumoPed87=p=>{const x=setor87(p.i,p.j);return {investir:p.c+' bi · produção +1 em 2 meses',subsidio:'1 bi por mês, por 4 meses · emprego sobe',ampliar:p.c+' bi · produção +2 em 4 meses',exportar:'1 bi por país · rende todo mês por 1 ano',socorro:p.c+' bi · evita queda na produção'}[p.tipo]+' · '+x.e+' '+x.n}

// ---- Pedidos ----
function novoPedido87(tipo,k,j){
 const e=eco87(),ab=e.ped.map(p=>p.i)
 k??=pick(provinces.map((_,i)=>i).filter(i=>!ab.includes(i)&&(e.sim[i]?.m??-9)<s.m-2))
 if(k==null)return null
 const l=setores87(k).filter(x=>!e.obras.some(o=>o.i===k&&o.j===x.j))
 const x=j!=null?setor87(k,j):pick(l);if(!x)return null
 tipo??=pick(['investir','investir','investir','exportar','exportar','subsidio','subsidio','socorro',x.nivel>=5?'ampliar':'investir'])
 if(tipo==='subsidio'&&e.sub.some(z=>z.i===k&&z.j===x.j))tipo='investir'
 if(x.nivel>=10&&['investir','ampliar'].includes(tipo))tipo='exportar'
 const alvo=tipo==='exportar'?pick(neighbors.map((_,i)=>i).filter(podeIr73).sort((a,b)=>s.countries[b][1]-s.countries[a][1]).slice(0,14)):null
 const p={id:++e.serie,i:k,j:x.j,tipo,c:CUSTO87[tipo],alvo,motivo:tipo==='exportar'?'tem comprador de fora querendo fechar ('+cn(alvo)+'), mas depende de o governo abrir a porta':pick(TIPOS87[x.t][tipo]),m:s.m,ate:s.m+(tipo==='socorro'?2:4)}
 e.ped.push(p);(e.sim[k]??={}).m=s.m;persist();return p
}
function falasPed87(p){
 const x=setor87(p.i,p.j),g=uf84(p.i).gov.split(' ')[0],oi=pick(['Presidente, tudo bem? '+g+' aqui, '+NOMES87[provinces[p.i]][1]+' '+nomeEst87(p.i),'Opa, presidente! É '+g+', do governo '+doEst87(p.i),'Presidente, um minutinho? Aqui é '+g+', governo '+doEst87(p.i)]),n=x.n[0].toLowerCase()+x.n.slice(1)
 return {investir:[oi,'Você sabe que muita gente aqui vive de '+n+'. Só que '+p.motivo,'Com R$ '+p.c+' bi a gente resolve e ainda abre vaga. Dá pra contar com você?'],
 subsidio:[oi,'Tô preocupado com o pessoal de '+n+'. '+p.motivo[0].toUpperCase()+p.motivo.slice(1),'Se o governo segurar R$ 1 bi por mês, por 4 meses, ninguém fecha a porta. Topa?'],
 ampliar:[oi,'Vim com proposta grande: '+p.motivo,'São R$ '+p.c+' bi em '+n+'. Em 4 meses você corta a fita comigo'],
 exportar:[oi,'Sobre '+n+': '+p.motivo,'Você liga pra lá? Quanto mais país abrir, mais entra dinheiro pra todo mundo'],
 socorro:[oi+'. É urgente',p.motivo[0].toUpperCase()+p.motivo.slice(1)+'. É gente de '+n+' que não tem outra renda','Preciso de R$ '+p.c+' bi até '+date(p.ate)+'. Depois disso a conta fica bem maior']}[p.tipo]
}
async function chamarGov87(p){
 const jogo=s,id=idGov87(p.i);p.avisado=1;let f=null
 if(IA.viva())try{
  const x=setor87(p.i,p.j),r=await IA.json(`Um governador manda WhatsApp para o presidente em um jogo. ${REGRAS}
${TOM67}
VOCÊ É: ${JSON.stringify(papelGov87(id))}
O PEDIDO: ${VERBOS87[p.tipo]} para "${x.n}" (${TIPOS87[x.t].nome}). MOTIVO: ${p.motivo}. ${p.tipo==='exportar'?'Quer que o presidente negocie a venda com '+cn(p.alvo)+' e outros países.':p.tipo==='subsidio'?'Custa R$ 1 bi por mês, por 4 meses.':'Custa R$ '+p.c+' bi.'} PRAZO: ${date(p.ate)}.
ÚLTIMAS MENSAGENS ENTRE VOCÊS: ${JSON.stringify((expansion().threads[id]||[]).slice(-5).map(m=>[m.mine?'presidente':'você',m.t]))}
Conte com detalhe do lugar: cidade, produtor, estrada, festa, clima. Jeito de falar da região, sem caricatura. Diga o valor uma vez só.
Responda só com JSON: {"mensagens":["3 ou 4 mensagens curtas em sequência, que terminam no pedido"]}`,35000,null,undefined,false,'conversa')
  f=(Array.isArray(r.mensagens)?r.mensagens:[]).map(t=>limpo(t,300)).filter(t=>t&&!falaDeRombo(t)).slice(0,4)
 }catch{}
 if(s!==jogo||!eco87().ped.includes(p))return
 if(!f?.length)f=falasPed87(p)
 puxarAssunto(id,f)
}
function papelGov87(id){
 const k=ufGov87(id),u=uf84(k),e=eco87(),p=e.ped.find(p=>p.i===k)
 return {quem:u.gov,papel:'Governa '+nomeEst87(k)+'. É '+(u.ally?'da base do presidente':'da oposição, mas precisa de verba')+'. Defende o próprio estado antes de tudo, conhece produtor pelo nome, barganha apoio político por obra e investimento, compara com o que outros estados receberam e cobra promessa. Fala com jeito da região, sem caricatura. Investimento, subsídio e exportação só se fecham pelos botões do jogo.',
 dados:{estado:provinces[k],aprovacao_do_presidente_no_estado:u.pop,saude:u.health,educacao:u.edu,emprego:u.jobs,crime:u.crime,produz:setores87(k).map(x=>({setor:x.n,forca_de_1_a_10:x.nivel})),pedido_aberto:p?{tipo:VERBOS87[p.tipo],setor:setor87(k,p.j).n,motivo:p.motivo,custo_bi:p.c,prazo:date(p.ate)}:null,em_obra:e.obras.filter(o=>o.i===k).map(o=>setor87(k,o.j).n),exporta_para:e.exp.filter(x=>x.i===k).map(x=>setor87(k,x.j).n+' para '+cn(x.p)),ja_recebeu:resumido84(k)}}
}
function cartaoPed87(id){
 const p=eco87().ped.find(p=>p.i===ufGov87(id));if(!p||s.fora)return ''
 return '<div class="acordo60"><small>'+VERBOS87[p.tipo]+' · até '+date(p.ate)+'</small><b>'+escapeText(setor87(p.i,p.j).n)+'</b><span>'+escapeText(resumoPed87(p).split(' · ').slice(0,-1).join(' · '))+'</span><div>'+(p.tipo==='exportar'?btn('Escolher países','exportar87('+p.i+','+p.j+','+p.id+')'):btn('Aprovar','aceitar87('+p.id+')'))+btn('Recusar','negar87('+p.id+')')+'</div></div>'
}
const botoesGov87=id=>{const k=ufGov87(id),p=eco87().ped.find(p=>p.i===k);return (p&&p.c>1&&p.tipo!=='exportar'?btn('Oferecer metade','metade87('+p.id+')'):'')+btn('O que o estado produz','telaEstado87('+k+')')+btn('Obras no estado','modal.close();regional('+k+')')}
const pega87=id=>eco87().ped.find(p=>p.id===id)
function falar87(k,t){const id=idGov87(k);modal.close();note37(id,t,true);persist();chat37(id);responder60(id,t)}
function fimPed87(p,ok,txt){
 const e=eco87(),u=uf84(p.i),v=vida(),id=idGov87(p.i),x=setor87(p.i,p.j);e.ped=e.ped.filter(q=>q!==p)
 v.humor[id]=entre((v.humor[id]||0)+(ok?2:-2),-10,10);const h=e.sim[p.i]??={};h.s=(h.s||0)+(ok?1:-1)
 if(ok&&!u.ally&&h.s>=2&&Math.random()<.5){u.ally=true;recordNews(u.gov+' passa para a base','O governo '+doEst87(p.i)+' agora apoia o presidente.',p.i,'Política')}
 if(!ok&&u.ally&&h.s<=-2&&Math.random()<.5){u.ally=false;recordNews(u.gov+' rompe com o governo',u.gov+' reclama de falta de atenção com '+x.n+'.',p.i,'Política')}
 v.memoria[id]=[(ok?'Atendeu':'Negou')+' em '+date(s.m)+': '+VERBOS87[p.tipo].toLowerCase()+' para '+x.n,...(v.memoria[id]||[])].slice(0,30)
 Diretor.notar('O governo '+(ok?'atendeu':'recusou')+' o pedido do governador '+u.gov+' ('+provinces[p.i]+'): '+VERBOS87[p.tipo].toLowerCase()+' para '+x.n+', porque '+p.motivo+'.',true)
 persist();if(txt)falar87(p.i,txt)
}
function obrar87(k,j,mais,meses){eco87().obras.push({i:k,j,mais,fim:s.m+meses})}
function subsidiar87(k,j,meses=4){eco87().sub.push({i:k,j,ate:s.m+meses})}
function aceitar87(id){
 const p=pega87(id);if(!p)return
 if(!canPay(p.c))return toast('Faltam recursos no Tesouro.')
 const x=setor87(p.i,p.j)
 if(p.tipo!=='subsidio')transfer(-p.c)
 if(p.tipo==='investir')obrar87(p.i,p.j,1,2)
 if(p.tipo==='ampliar')obrar87(p.i,p.j,2,4)
 if(p.tipo==='subsidio')subsidiar87(p.i,p.j)
 mexePovo87(p.i,p.tipo==='socorro'?8:5,p.tipo==='socorro'?4:2);Som.tocar('vitoria')
 fimPed87(p,true,{investir:'Aprovado. Vai ter investimento em '+x.n+'.',ampliar:'Fechado, vamos ampliar '+x.n+'.',subsidio:'O subsídio para '+x.n+' sai por 4 meses.',socorro:'A ajuda para '+x.n+' está liberada. Cuida do teu povo.'}[p.tipo])
}
function metade87(id){
 const p=pega87(id);if(!p)return
 const c=Math.ceil(p.c/2);if(!canPay(c))return toast('Faltam recursos no Tesouro.')
 const x=setor87(p.i,p.j),aceita=p.tipo==='socorro'||Math.random()<.65+(uf84(p.i).ally?.15:0)
 if(!aceita){p.recusouMetade=1;vida().humor[idGov87(p.i)]=entre((vida().humor[idGov87(p.i)]||0)-1,-10,10);persist();return falar87(p.i,'Consigo metade: R$ '+c+' bi para '+x.n+'. Fecha?')}
 transfer(-c)
 if(p.tipo==='socorro'){if(Math.random()<.4)mexeNivel87(p.i,p.j,-1)}else obrar87(p.i,p.j,p.tipo==='ampliar'?1:1,p.tipo==='ampliar'?3:4)
 mexePovo87(p.i,2,1);fimPed87(p,true,'Fechado em metade: R$ '+c+' bi para '+x.n+', e o estado entra com o resto.')
}
function negar87(id){const p=pega87(id);if(!p)return;mexePovo87(p.i,-4);if(p.tipo==='socorro')mexeNivel87(p.i,p.j,-1);fimPed87(p,false,'Agora não vai dar para atender '+setor87(p.i,p.j).n+'.')}

// ---- Exportar para vários países ----
const chanceExp87=(k,j,p)=>Math.max(5,Math.min(95,Math.round(18+s.countries[p][1]*.75-tension(p)*.3+setor87(k,j).nivel*2+(pact(p,0)?15:0)+(potencia()?8:0))))
function exportar87(k,j,ped){
 const e=eco87(),x=setor87(k,j),l=neighbors.map((_,i)=>i).filter(i=>podeIr73(i)&&!e.exp.some(q=>q.i===k&&q.j===j&&q.p===i)),p=ped&&pega87(ped)
 escolherPaises72({titulo:x.e+' Vender '+escapeText(x.n),texto:'Produção '+doEst87(k)+' para o mundo. Cada país custa 1 bi para negociar e, se fechar, compra por um ano. Quanto mais forte o setor, mais rende.',lista:l.sort((a,b)=>chanceExp87(k,j,b)-chanceExp87(k,j,a)),max:unlimited()?20:Math.max(1,Math.min(20,s.cash)),marcados:p?.alvo!=null&&l.includes(p.alvo)?[p.alvo]:[],chance:i=>chanceExp87(k,j,i),botao:n=>'Negociar com '+n+(n>1?' países · ':' país · ')+n+' bi',ok:ids=>vender87(k,j,ids,ped)})
}
function vender87(k,j,ids,ped){
 if(!canPay(ids.length))return toast('Faltam recursos no Tesouro.')
 transfer(-ids.length)
 const e=eco87(),x=setor87(k,j),r=ids.map(p=>[p,Math.random()*100<chanceExp87(k,j,p)]),sim=r.filter(a=>a[1]).map(a=>a[0]),antes=receitaEstados87()
 for(const p of sim){e.exp.push({i:k,j,p,ate:s.m+12});s.countries[p][1]=clamp(s.countries[p][1]+2)}
 const t=sim.length?nomeEst87(k)+' vai vender '+x.n.toLowerCase()+' para '+lugares85(sim.map(cn))+'.':'Nenhum país quis comprar '+x.n.toLowerCase()+' '+doEst87(k)+' agora.'
 if(sim.length){mexePovo87(k,4,3);recordNews('Novo mercado para '+provinces[k],t,k,'Economia');Diretor.notar(t,true);publicar68(sim[0],pick(['Produto bom e preço justo. Que venha o próximo navio.','Assinamos com o Brasil. Nossa mesa agradece.','Bom negócio para os dois lados.']),2,-1,'Fechou compra de '+x.n.toLowerCase()+' do Brasil')}
 Som.tocar(sim.length?'vitoria':'alerta');const p=ped&&pega87(ped);if(p)fimPed87(p,!!sim.length)
 persist();const g=receitaEstados87()-antes
 show('Resultado da negociação','<p><b>'+escapeText(t)+'</b></p>'+(sim.length?'<p>Entrada no saldo mensal: '+signed(g)+' bi.'+(g?'':' O valor soma com as próximas vendas.')+'</p>':'')+r.map(([p,ok])=>'<div class="voto74 '+(ok?'sim74':'nao74')+'">'+selo68(p,'mini68')+'<div><strong>'+escapeText(cn(p))+' <em>'+(ok?'✓ Vai comprar':'✕ Não quis')+'</em></strong></div></div>').join('')+btn('Falar com '+escapeText(uf84(k).gov),"falar87("+k+",'"+(sim.length?'Fechei a venda com '+sim.length+(sim.length>1?' países. ':' país. ')+'Agora é produzir!':'Tentei lá fora, mas ninguém fechou agora.')+"')",'gold wide')+btn('Ver o estado','telaEstado87('+k+')','wide'))
}

// ---- Mês e relógio ----
function mesEstados87(){
 if(s.fora)return
 const e=eco87()
 for(const o of e.obras.filter(o=>o.fim<=s.m)){
  mexeNivel87(o.i,o.j,o.mais);mexePovo87(o.i,4*o.mais,5*o.mais);e.feitos+=o.mais;if(e.feitos>=3){e.feitos-=3;s.gdp=round(Math.min(12,s.gdp+.1))}
  const x=setor87(o.i,o.j);recordNews(provinces[o.i]+' · '+x.n+' cresce','A produção subiu para o nível '+x.nivel+' de 10.',o.i,'Economia')
 }
 e.obras=e.obras.filter(o=>o.fim>s.m)
 for(const z of e.sub){mexePovo87(z.i,1,1);if(z.ate<=s.m)mexeNivel87(z.i,z.j,1)}
 e.sub=e.sub.filter(z=>z.ate>s.m)
 for(const x of [...e.exp])if(x.ate<=s.m||enemy(x.p)||blocked(x.p)||annexed(x.p)){
  e.exp=e.exp.filter(q=>q!==x);const corte=x.ate>s.m
  if(corte){mexePovo87(x.i,-4,-3);(e.recados??=[]).push([x.i,'Presidente, com essa briga '+cn(x.p)+' parou de comprar '+setor87(x.i,x.j).n.toLowerCase()+' daqui. Tem produtor com carga parada. O que eu digo pra eles?'])}
  else recordNews(provinces[x.i]+' · contrato encerrado','A venda de '+setor87(x.i,x.j).n.toLowerCase()+' para '+cn(x.p)+' completou um ano. Dá para renovar.',x.i,'Economia')
 }
 for(const p of e.ped.filter(p=>p.ate<=s.m)){
  if(p.tipo==='socorro')mexeNivel87(p.i,p.j,-1)
  mexePovo87(p.i,p.tipo==='socorro'?-7:-3);(e.recados??=[]).push([p.i,p.tipo==='socorro'?'O prazo passou e a ajuda não veio, presidente. '+setor87(p.i,p.j).n+' vai sentir por muito tempo, e o povo aqui também.':'Fiquei sem resposta sobre '+setor87(p.i,p.j).n.toLowerCase()+', presidente. Vou ter que explicar isso pro meu povo.']);fimPed87(p,false)
 }
 e.prox=Math.min(e.prox??1e15,Date.now()+12000)
}
function vigiar87(){
 if(!s?.vida||!s.name||s.fora||document.hidden||document.body.classList.contains('opening')||$('#palco72')||s.m-posse70()<0)return
 const e=eco87()
 e.prox??=Date.now()+90000
 const pend=e.ped.find(p=>!p.avisado)
 if(pend){if(podeChamar(idGov87(pend.i)))chamarGov87(pend);return}
 if(e.recados?.length){const [k,t]=e.recados[0];if(podeChamar(idGov87(k))){e.recados.shift();puxarAssunto(idGov87(k),[t])}return}
 if(Date.now()<e.prox||e.ultimo===s.m||e.ped.length>=3)return
 e.ultimo=s.m;e.prox=Date.now()+300000;novoPedido87()
}
setInterval(vigiar87,4000)
function reservaGov87(i,texto){
 if(!gov87(i))return null
 const t=normalize(texto),k=ufGov87(i),p=eco87().ped.find(p=>p.i===k),x=setores87(k).sort((a,b)=>b.nivel-a.nivel)[0],n=x.n.toLowerCase()
 if(/aprovad|fechado|sai por|liberada|fechei/.test(t))return [pick(['Presidente, você não imagina o que isso significa pra '+nomeEst87(k)+'. Obrigado!','Isso aí! Vou anunciar hoje mesmo, com o seu nome.','Fechado. O povo daqui não esquece quem ajuda.'])]
 if(/nao vai dar|recus/.test(t))return [pick(['Entendo, mas vou ter que falar isso pro produtor olhando no olho dele.','Tá bom. Só não me peça voto no Congresso amanhã.','Que pena. A gente vai se virando, como sempre.'])]
 if(/metade/.test(t))return [p?'Metade não resolve, presidente. Melhora isso aí que a gente fecha.':'Metade já ajuda. O estado corre atrás do resto.']
 if(/ninguem fechou/.test(t))return ['Valeu por tentar. Me avisa quando for falar com eles de novo.']
 if(/precisa|pedido|quer|ajud/.test(t))return [p?'Preciso resolver '+setor87(k,p.j).n.toLowerCase()+': '+p.motivo+'.':'Hoje o que mais puxa a gente é '+n+'. Todo investimento ali volta em emprego.']
 return [pick(['Aqui em '+nomeEst87(k)+' o assunto é '+n+'. Quando quiser vir ver de perto, a porta está aberta.','Anotado, presidente. Vou conversar com o pessoal daqui.','O povo aqui te dá '+uf84(k).pop+'% hoje. Dá pra melhorar com obra e trabalho.'])]
}

// ---- App Estados ----
let tipo87='',sit87='approval'
function paginaEstados87(m){
 const e=eco87()
 return tabs52(['Produção','Pedidos'+(e.ped.length?' · '+e.ped.length:''),'Situação'])+[producao87,pedidos87,()=>'<div class="chips80 chips88">'+[['approval','Apoio'],['work','Desemprego'],['crime','Crime'],['health','Saúde'],['edu','Educação']].map(([k,t])=>'<button aria-pressed="'+(sit87===k)+'" onclick="sit87=\''+k+'\';mexer82()">'+t+'</button>').join('')+'</div>'+geo52(sit87)+btn('Ver no mapa grande','resetView();layer=13;go(0)','gold wide')][m]()
}
function producao87(){
 const e=eco87(),tipos=Object.entries(TIPOS87),r=receitaEstados87(),melhor=k=>setores87(k).filter(x=>!tipo87||x.t===tipo87).sort((a,b)=>b.nivel-a.nivel)[0]
 return '<div class="chips80 chips88"><button aria-pressed="'+!tipo87+'" onclick="tipo87=\'\';mexer82()">Tudo</button>'+tipos.map(([k,t])=>'<button aria-pressed="'+(tipo87===k)+'" onclick="tipo87=\''+k+'\';mexer82()"><i style="background:'+t.cor+'"></i>'+t.nome+'</button>').join('')+'</div>'+
 '<section class="mapa87"><svg viewBox="50 53 715 720" aria-label="Mapa da produção">'+provinces.map((u,k)=>{const x=melhor(k);return '<path d="'+states[u]+'" fill="'+(x?TIPOS87[x.t].cor:'#24404a')+'" opacity="'+(x?.45+x.nivel*.055:.5)+'" onclick="telaEstado87('+k+')"><title>'+nomeEst87(k)+'</title></path>'}).join('')+'<g pointer-events="none">'+provinces.map((u,k)=>{const x=melhor(k),[a,b]=centro87(k);return x?'<text x="'+a+'" y="'+(b+9)+'" text-anchor="middle" font-size="'+(['SE','AL','PB','RN','DF','PE','ES'].includes(u)?19:29)+'">'+x.e+'</text>':''}).join('')+'</g></svg></section>'+
 (tipo87?btn('Investir em '+TIPOS87[tipo87].nome.toLowerCase()+' em vários estados · 3 bi cada',"escolher84('producao','"+tipo87+"')",'gold wide'):'')+
 '<p>Saldo dos estados: <b>'+signed(r)+' bi por mês</b> · '+e.exp.length+(e.exp.length===1?' venda':' vendas')+' para fora · '+e.sub.length+(e.sub.length===1?' subsídio':' subsídios')+'</p>'+
 provinces.map((_,k)=>k).filter(melhor).sort((a,b)=>nomeEst87(a).localeCompare(nomeEst87(b))).map(k=>'<button class="linha87" onclick="telaEstado87('+k+')"><b class="uf84">'+provinces[k]+'</b><span><strong>'+nomeEst87(k)+(e.ped.some(p=>p.i===k)?' <em>pedido</em>':'')+'</strong><small>'+setores87(k).filter(x=>!tipo87||x.t===tipo87).map(x=>x.e+' '+x.n+' '+x.nivel).join(' · ')+'</small></span></button>').join('')
}
// Centro visual de cada estado, para o símbolo não cair na capital.
const centros87={}
function centro87(k){
 if(centros87[k])return centros87[k]
 const n=(states[provinces[k]].match(/-?[\d.]+,-?[\d.]+/g)||[]).map(p=>p.split(',').map(Number)),X=n.map(p=>p[0]),Y=n.map(p=>p[1])
 return centros87[k]=[(Math.min(...X)+Math.max(...X))/2,(Math.min(...Y)+Math.max(...Y))/2]
}
function pedidos87(){
 const e=eco87()
 return (e.ped.map(p=>{const x=setor87(p.i,p.j);return '<article class="ped87"><small>'+VERBOS87[p.tipo].toUpperCase()+' · ATÉ '+date(p.ate).toUpperCase()+'</small><h3>'+x.e+' '+x.n+' · '+provinces[p.i]+'</h3><p>'+escapeText(uf84(p.i).gov)+': '+escapeText(p.motivo)+'.</p><p><b>'+escapeText(resumoPed87(p))+'</b></p>'+(p.tipo==='exportar'?btn('Escolher países','exportar87('+p.i+','+p.j+','+p.id+')','gold wide'):btn('Aprovar','aceitar87('+p.id+')','gold wide'))+'<div class="par61">'+btn('Conversar','chat37('+idGov87(p.i)+')')+btn('Recusar','negar87('+p.id+')')+'</div></article>'}).join('')||'<p>Nenhum pedido aberto. Os governadores chamam no WhatsApp quando precisam.</p>')+
 (e.obras.length?'<h3>Investimentos em andamento</h3>'+e.obras.map(o=>'<p>'+setor87(o.i,o.j).e+' '+provinces[o.i]+' · '+setor87(o.i,o.j).n+' · pronto em '+date(o.fim)+'</p>').join(''):'')+
 (e.sub.length?'<h3>Subsídios · 1 bi por mês cada</h3>'+e.sub.map((z,n)=>'<div class="membro74"><b class="uf84">'+provinces[z.i]+'</b><span><strong>'+setor87(z.i,z.j).n+'</strong><small>até '+date(z.ate)+'</small></span>'+btn('Cortar','cortar87('+n+')','link')+'</div>').join(''):'')+
 (e.exp.length?'<h3>Vendas para fora</h3>'+e.exp.map(x=>'<div class="membro74"><b class="uf84">'+provinces[x.i]+'</b><span><strong>'+setor87(x.i,x.j).n+' → '+escapeText(cn(x.p))+'</strong><small>até '+date(x.ate)+'</small></span><i></i></div>').join(''):'')
}
function cortar87(n){const z=eco87().sub.splice(n,1)[0];if(!z)return;mexePovo87(z.i,-5,-2);Diretor.notar('O governo cortou o subsídio de '+setor87(z.i,z.j).n+' em '+provinces[z.i]+'.',true);persist();mexer82();toast('Subsídio cortado')}
function telaEstado87(k){
 const e=eco87(),u=uf84(k),p=e.ped.find(p=>p.i===k)
 show(nomeEst87(k),'<p class="dono90">'+avatar38(idGov87(k))+escapeText(u.gov)+' · '+(u.ally?'base do governo':'oposição')+' · apoio '+u.pop+'% · emprego '+u.jobs+'%</p>'+btn('💬 Conversar com '+escapeText(u.gov),'chat37('+idGov87(k)+')','wide')+(p?'<article class="ped87"><small>PEDIDO ABERTO · ATÉ '+date(p.ate).toUpperCase()+'</small><p>'+escapeText(p.motivo[0].toUpperCase()+p.motivo.slice(1))+'.</p><p><b>'+escapeText(resumoPed87(p))+'</b></p>'+(p.tipo==='exportar'?btn('Escolher países','exportar87('+k+','+p.j+','+p.id+')','gold wide'):btn('Aprovar','aceitar87('+p.id+')','gold wide'))+'</article>':'')+
 '<h3>O que o estado produz</h3>'+setores87(k).map(x=>{const o=e.obras.find(o=>o.i===k&&o.j===x.j),z=e.sub.find(z=>z.i===k&&z.j===x.j),v=e.exp.filter(q=>q.i===k&&q.j===x.j);return '<article class="setor87" style="--c:'+TIPOS87[x.t].cor+'"><div class="row"><strong>'+x.e+' '+x.n+'</strong><b>'+x.nivel+'/10</b></div><i class="nivel87">'+Array.from({length:10},(_,n)=>'<u class="'+(n<x.nivel?'on87':'')+'"></u>').join('')+'</i>'+(o?'<p>🏗 Investimento pronto em '+date(o.fim)+'</p>':'')+(z?'<p>Subsídio até '+date(z.ate)+'</p>':'')+(v.length?'<p>Vende para '+escapeText(lugares85(v.map(q=>cn(q.p)),4))+'</p>':'')+'<div class="acoes87">'+(o||x.nivel>=10?'':btn('Investir · 3 bi','investir87('+k+','+x.j+')'))+(z?'':btn('Subsidiar · 1 bi/mês','ajudar87('+k+','+x.j+')'))+btn('Exportar','exportar87('+k+','+x.j+')')+'</div></article>'}).join('')+btn('Obras e situação do estado','regional('+k+')','link wide'))
}
function investir87(k,j){if(!paySimple(3))return;obrar87(k,j,1,2);const x=setor87(k,j);Diretor.notar('O governo investiu em '+x.n+' em '+nomeEst87(k)+'.',true);persist();telaEstado87(k);toast('Pronto em '+date(s.m+2))}
function ajudar87(k,j){subsidiar87(k,j);mexePovo87(k,3,2);Diretor.notar('O governo criou um subsídio para '+setor87(k,j).n+' em '+nomeEst87(k)+'.',true);persist();telaEstado87(k);toast('Subsídio por 4 meses')}
const retratoEstados87=()=>{const e=s.vida?.eco87;return e?{pedidos_de_governadores:e.ped.map(p=>uf84(p.i).gov+' ('+provinces[p.i]+'): '+VERBOS87[p.tipo]+' para '+setor87(p.i,p.j).n),vendas_para_fora:e.exp.slice(-6).map(x=>setor87(x.i,x.j).n+' de '+provinces[x.i]+' para '+cn(x.p))}:undefined}
