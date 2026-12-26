// O Congresso tem gente: 24 líderes, cada um com um grupo de deputados, um estado, um interesse e uma opinião sobre você.
const DEP110=[
 ['Rosa Lins',0,'PE','emprego','combativa, fala alto e cumpre o que promete','carteira assinada para quem trabalha por aplicativo'],
 ['Tião Marreco',0,'MA','agua','sertanejo esperto, conta causo antes de negociar','água encanada no interior'],
 ['Jurema Alves',0,'AM','ambiente','calma, técnica, não aceita ser apressada','proteção da floresta'],
 ['Padre Eliseu',0,'MG','saude','paciente e teimoso, cobra pelo exemplo','hospital para cidade pequena'],
 ['Lúcia Tamborim',0,'BA','educacao','professora, corrige o português dos colegas','creche em tempo integral'],
 ['Marcão da Estiva',0,'SP','emprego','sindicalista, abraça forte e grita mais ainda','aumento real do salário mínimo'],
 ['Nice Barreto',0,'RJ','seguranca','vereadora de favela que virou deputada','polícia que não entra atirando'],
 ['Davi Quilombola',0,'PA','ambiente','jovem, irônico, bom de rede social','terra e escola nas comunidades'],
 ['Alice Bragares',1,'DF','congresso','raposa velha, simpática, nunca responde de primeira','respeito ao Congresso e cargos'],
 ['Coronel Abdias',1,'GO','seguranca','formal, duro, odeia atraso','presídio federal e efetivo'],
 ['Zé Américo Neto',1,'PB','obras','coleciona inauguração, tira foto com todo mundo','estrada e ponte com o nome do avô'],
 ['Sônia Valadares',1,'TO','obras','prática, anota tudo, cobra em planilha','duplicar a rodovia'],
 ['Pastor Gideão',1,'ES','familia','voz mansa, bancada grande','programas para a família'],
 ['Beto Caixeta',1,'MT','agro','fazendeiro, direto, fala de safra','crédito para o campo'],
 ['Vilma Paranhos',1,'AL','saude','médica, impaciente com discurso','remédio e posto aberto à noite'],
 ['Netinho Falcão',1,'CE','obras','jovem herdeiro, vaidoso, some na hora do voto','parque tecnológico'],
 ['Paulo Meira',2,'SP','economia','economista, seco, gosta de número','gasto menor e imposto simples'],
 ['Helga Brandt',2,'SC','economia','empresária, objetiva, detesta rodeio','menos burocracia'],
 ['Caio Drumond',2,'MG','economia','liberal de internet, provocador','privatizar o que der'],
 ['Ivone Prates',2,'PR','agro','produtora rural, educada e firme','porto e ferrovia para a safra'],
 ['Júlio Serrano',2,'RS','economia','ex-prefeito, equilibrado, ouve antes','ajuda ao Sul contra enchente'],
 ['Delegado Moura',2,'RJ','seguranca','showman, vive ao vivo no celular','pena maior'],
 ['Patrícia Kono',2,'MS','agro','discreta, técnica, voto raro de mudar','segurança no campo'],
 ['Renan Vasques',2,'PR','educacao','ex-reitor, prolixo, vaidoso','universidade com dinheiro privado']]
for(const n of ['nice','ivone'])ELAS89.add(n)
const PESO110=k=>k<9?22:21
const KW110={emprego:/empreg|trabalh|salario|carteira|jornada|aposent/,agua:/agua|saneament|esgoto|seca|cisterna/,ambiente:/ambient|florest|amazon|clima|indigen|desmat|energia limpa/,saude:/saude|hospital|medic|\bsus\b|remedio/,educacao:/educa|escola|creche|profess|universi|ensino/,seguranca:/seguranc|crime|policia|presid|arma|faccao/,obras:/obra|rodovia|estrada|ponte|ferrovia|infraestrut|construc/,agro:/agro|campo|rural|safra|fazend|alimento/,economia:/impost|gasto|privatiz|empresa|burocrac|tribut|investiment|credito/,familia:/famil|crianc|mae|igreja|relig/,congresso:/congresso|camara|deputad|emenda/}
const PARTIDO110=['Frente Popular','União Cívica','Aliança Liberal']
const idDep110=k=>-300-k,dep110=i=>i<=-300&&i>=-323,kDep110=i=>-300-i
function cam110(){const v=vida();return v.cam??={d:DEP110.map(([n])=>({af:36+semente89('dep'+n+s.name)%34})),pres:8+semente89('pres'+s.name)%8,ac:{m:-1,n:0}}}
const contatosDep110=()=>s?.vida?DEP110.map((_,k)=>idDep110(k)).filter(i=>expansion().threads[i]?.length):[]
const acoes110=()=>{const a=cam110().ac;if(a.m!==s.m){a.m=s.m;a.n=0;delete a.cc}return 5+extra121(2)-a.n}
const gasta110=(n=1)=>{if(acoes110()<n){toast('Tua articulação deste mês acabou. Volta no mês que vem.');return false}cam110().ac.n+=n;return true}
const controlado110=()=>s.reg>=2||charter().house===1
const pendentes110=()=>s.laws.filter(l=>l.status==='Na Câmara')
const req110=l=>Math.max(l.required??50,charter().house===2?65:50),falta110=l=>req110(l)>=60?308:257
const nomeLei110=l=>l.title||l.ideaTitle||''
// Quanto o deputado se inclina a votar a favor, de 0 a 100. Passa de 50, vota sim.
function inclina110(k,l){
 const [n,p,uf,tema]=DEP110[k],d=cam110().d[k],v=l.v||[],t=normalize([nomeLei110(l),l.ementa,l.provisions,l.body].filter(Boolean).join(' ')),u=uf84(provinces.indexOf(uf)),req=req110(l)
 const lado=[(v[1]||0)*1.5+(v[3]||0)*.5,(v[5]||0)*1.2+(d.af-50)*.12,(v[2]||0)*1.5+(v[0]||0)*.25][p]
 const pena=req>=60?req-55:Math.max(0,req-50)
 return clamp(s.a[4]-pena+(d.af-50)*.45+Math.max(-18,Math.min(18,lado))+(KW110[tema].test(t)?8:0)+(t.includes(normalize(nomeEst87(provinces.indexOf(uf))))?8:0)+(u.pop-45)*.1+(trab125(l)[k]||0)+bonusPartido116(k)+semente89(n+normalize(nomeLei110(l)))%47-23)
}
const placarDe110=l=>DEP110.reduce((r,_,k)=>{const c=inclina110(k,l);r[c>=58?'sim':c<=42?'nao':'ind']+=PESO110(k);if(c>=50)r.prev+=PESO110(k);return r},{sim:0,nao:0,ind:0,prev:0})
const previsao110=l=>controlado110()&&charter().house!==2?(s.reg>=2?' • Votação controlada pelo governo':''):' • Previsão na Câmara: '+placarDe110(l).prev+' votos de '+falta110(l)+' necessários'
// ---- A votação ----
function votar110(l){
 if(!s.vida||charter().house===1||s.reg>=2)return true
 const c=cam110(),q=[],tr=[];let sim=0
 // Presidente da Câmara contrariado pode segurar a pauta uma vez.
 if(!l.gaveta&&c.d[c.pres].af<25&&!l.lote&&Math.random()<.4){l.gaveta=1;incoming38(-1,'Dep. '+DEP110[c.pres][0]+' segurou a votação de “'+l.title+'”. Só entra na pauta no mês que vem.');return null}
 DEP110.forEach(([n],k)=>{let x=inclina110(k,l)+Math.random()*12-6;const f=l.fechou?.includes(k);if(f&&x>=44)x=Math.max(x,60);if(f&&c.d[k].af<30&&Math.random()<.3){x=10;tr.push(k)}const y=x>=50;q.push(+y);if(y)sim+=PESO110(k)})
 l.votos={s:sim,n:513-sim,l:q,tr};for(const k of tr)c.d[k].af=clamp(c.d[k].af-6)
 const ok=sim>=falta110(l);if(l.lote)return ok;if(!ok)marco115('voto','A Câmara derruba “'+l.title+'” por '+(513-sim)+' a '+sim);vida().placar={i:s.laws.indexOf(l),ok,m:s.m};delete l.trab
 Diretor.notar('A Câmara '+(ok?'aprovou':'rejeitou')+' “'+l.title+'” por '+sim+' a '+(513-sim)+'.'+(tr.length?' Dep. '+tr.map(k=>DEP110[k][0]).join(' e ')+' prometeu voto e traiu o governo.':''),true,'A Câmara '+(ok?'aprovou':'rejeitou')+' “'+l.title+'”: '+sim+' a '+(513-sim))
 return ok
}
function mapaVotos110(cor){
 const p=[];for(const [r,n] of [[52,14],[68,20],[84,24],[100,28],[116,34]])for(let a=0;a<n;a++){const g=Math.PI*(1-a/(n-1));p.push([160+Math.cos(g)*r,128-Math.sin(g)*r,g])}
 p.sort((a,b)=>b[2]-a[2]||a[1]-b[1]);const ordem=[...DEP110.keys()].sort((a,b)=>cor(a).o-cor(b).o)
 return '<svg class="plenario110" viewBox="30 4 260 132" role="img" aria-label="Plenário da Câmara">'+p.map(([x,y],n)=>{const k=ordem[Math.min(23,Math.floor(n*24/p.length))],c=cor(k);return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" fill="'+c.c+'" style="animation-delay:'+(n*14)+'ms"/>'}).join('')+'</svg>'
}
const CORES110={sim:'#2fae74',nao:'#d9534a',ind:'#e3b341'}
function telaPlacar110(i){
 const l=s.laws[i],r=l?.votos;if(!r)return telaCongresso110()
 delete vida().placar;$('#aviso110')?.remove();const ok=r.s>=falta110(l),fora=DEP110.map((_,k)=>k).filter(k=>l.fechou?.includes(k)&&!r.tr.includes(k)&&r.l[k])
 show('Votação no plenário','<h3>'+escapeText(l.title)+'</h3><div class="anima110">'+mapaVotos110(k=>r.l[k]?{c:CORES110.sim,o:0}:{c:CORES110.nao,o:1})+'</div><div class="conta110"><span><b>'+r.s+'</b>a favor</span><span><b>'+r.n+'</b>contra</span></div><p><b>'+(ok?'✅ Aprovada':'❌ Rejeitada')+'</b> · precisava de '+falta110(l)+'</p>'+
 (r.tr.length?'<p class="alerta95">🗡️ Traição: '+r.tr.map(k=>'Dep. '+escapeText(DEP110[k][0])).join(', ')+' prometeu o voto e votou contra.</p>':'')+(fora.length?'<p>🤝 Cumpriram a palavra: '+fora.map(k=>escapeText(DEP110[k][0])).join(', ')+'.</p>':'')+
 '<details><summary>Como cada líder votou</summary><div class="lista110">'+DEP110.map((_,k)=>linha110(k,r.l[k]?'sim':'nao',i)).join('')+'</div></details>'+(!ok&&l.status==='Rejeitada'&&!l.volta?btn('🔁 Negociar e tentar de novo','reapresenta110('+i+')','gold wide'):'')+btn('Fechar','modal.close()',ok?'gold wide':'wide'))
}
function reapresenta110(i){const l=s.laws[i];l.volta=1;l.status='Na Câmara';l.trab={};log(l.title,'O governo reapresentou a proposta.');persist();telaCongresso110(i)}
// ---- Painel ----
const linha110=(k,e,i)=>{const [n,p,uf]=DEP110[k];return '<button class="dep110" onclick="deputado110('+k+','+(i??'null')+')">'+avatar38(idDep110(k))+'<span><strong>'+escapeText(n)+'</strong><small>'+PARTIDO110[p]+' · '+uf+' · fala por '+PESO110(k)+'</small></span><em class="'+e+'110">'+({sim:'A favor',nao:'Contra',ind:'Em dúvida'}[e]||e)+'</em></button>'}
let filtro110='ind'
function telaCongresso110(i=null,f=filtro110){
 filtro110=f;const c=cam110(),l=pendentes110();if(i==null&&l.length)i=s.laws.indexOf(l[0])
 const v=vida();if(v.guia)v.guia.cam=1
 const lei=i!=null?s.laws[i]:null,pr=DEP110[c.pres]
 if(charter().house===1)return show('Congresso','<p>A Câmara está fechada neste governo. As leis saem por decreto.</p>'+btn('Fechar','modal.close()','wide'))
 if(!lei||lei.status!=='Na Câmara')return show('Congresso','<div class="anima110">'+mapaVotos110(k=>{const a=c.d[k].af;return a>=55?{c:CORES110.sim,o:0}:a<40?{c:CORES110.nao,o:2}:{c:CORES110.ind,o:1}})+'</div><p>Presidente da Câmara: <b>Dep. '+escapeText(pr[0])+'</b> ('+PARTIDO110[pr[1]]+'). Nenhuma lei na pauta agora.</p>'+(s.reg>=2?'<p>Neste governo a votação é controlada, mas os deputados ainda falam.</p>':'')+btn('＋ Criar lei','modal.close();createLaw()','gold wide')+'<h3>Líderes</h3><div class="lista110">'+DEP110.map((_,k)=>[k,c.d[k].af]).sort((a,b)=>b[1]-a[1]).map(([k,a])=>linha110(k,a>=55?'Aliado':a<40?'Oposição':'Neutro')).join('')+'</div>')
 const x=placarDe110(lei),g=DEP110.map((_,k)=>[k,inclina110(k,lei)]).map(([k,n])=>[k,n,n>=58?'sim':n<=42?'nao':'ind']),falta=falta110(lei),n=acoes110()
 show('Votos para a lei',(l.length>1?'<div class="chips80">'+l.map(q=>{const j=s.laws.indexOf(q);return '<button aria-pressed="'+(j===i)+'" onclick="telaCongresso110('+j+')">'+escapeText(q.title.slice(0,26))+'</button>'}).join('')+'</div>':'')+'<h3>'+escapeText(lei.title)+'</h3>'+mapaVotos110(k=>({c:CORES110[g[k][2]],o:{sim:0,ind:1,nao:2}[g[k][2]]}))+
 '<div class="conta110"><span><b>'+x.prev+'</b>previsão</span><span><b>'+falta+'</b>precisa</span></div><p>'+(s.reg>=2?'Votação controlada: passa de qualquer jeito.':x.prev>=falta?'✅ Hoje passaria. Quem está em dúvida ainda pode mudar.':'⚠️ Faltam '+(falta-x.prev)+' votos. Converse com quem está em dúvida.')+' Vota em '+date(s.m+1)+'.</p>'+
 '<p><b>'+n+'</b> '+(n===1?'articulação restante':'articulações restantes')+' neste mês.</p>'+(c.ac.cc?'':btn('🗂 Pedir para a Casa Civil articular','casaCivil110('+i+')','wide'))+btn('🍽 Jantar com uma bancada','bancada110('+i+')','wide')+
 '<div class="chips80">'+[['ind','Em dúvida'],['nao','Contra'],['sim','A favor']].map(([k,t])=>'<button aria-pressed="'+(f===k)+'" onclick="telaCongresso110('+i+",'"+k+"')\">"+t+' · '+g.filter(q=>q[2]===k).length+'</button>').join('')+'</div><div class="lista110">'+(g.filter(q=>q[2]===f).sort((a,b)=>b[1]-a[1]).map(([k,,e])=>linha110(k,lei.fechou?.includes(k)?'🤝 Fechado':e,i)).join('')||'<p>Ninguém aqui.</p>')+'</div>')
}
function porque110(k,l){
 const [,p,uf,tema]=DEP110[k],v=l.v||[],t=normalize([nomeLei110(l),l.ementa,l.provisions,l.body].join(' ')),d=cam110().d[k],r=[]
 if(KW110[tema].test(t))r.push('o assunto é a bandeira dele'.replace('dele',ela89(DEP110[k][0])?'dela':'dele'))
 if(p===0&&(v[1]||0)<-1)r.push('acha que a lei tira do trabalhador');if(p===0&&(v[1]||0)>1)r.push('vê ganho para o trabalhador')
 if(p===2&&(v[2]||0)<-1)r.push('acha que pesa para as empresas');if(p===2&&(v[2]||0)>1)r.push('gosta do que faz pela economia')
 if(d.af<40)r.push('não confia em você');if(d.af>=60)r.push('confia em você')
 if(uf84(provinces.indexOf(uf)).pop<38)r.push('teu apoio está baixo '+na105({uf}));if((trab125(l)[k]||0)>10)r.push('já conversou contigo sobre isso')
 return r.slice(0,3).join(', ')||'espera para ver de que lado sopra o vento'
}
function deputado110(k,i=null){
 const [n,p,uf,,j,q]=DEP110[k],c=cam110(),d=c.d[k],l=i!=null&&s.laws[i]?.status==='Na Câmara'?s.laws[i]:null,x=l?inclina110(k,l):0,fe=l?.fechou?.includes(k),est=nomeEst87(provinces.indexOf(uf))
 show('Dep. '+escapeText(n),'<div class="chama96">'+avatar38(idDep110(k))+'<p><b>'+PARTIDO110[p]+' · '+escapeText(est)+(k===c.pres?' · Presidente da Câmara':'')+'</b>'+escapeText(j[0].toUpperCase()+j.slice(1))+'. Quer '+escapeText(q)+'. Leva '+PESO110(k)+' votos.</p></div>'+meter('Confiança em você',d.af)+
 (l?'<p><b>'+(fe?'🤝 Voto fechado contigo':x>=58?'✅ Vota a favor':x<=42?'❌ Vota contra':'🤔 Está em dúvida')+':</b> '+escapeText(porque110(k,l))+'.</p>':'')+
 btn('💬 Conversar no WhatsApp','chamaDep110('+k+')','gold wide')+
 (l&&!fe?'<div class="saidas92">'+btn('<strong>🏗 Emenda para '+escapeText(est)+'</strong><small>Custa 1 bi. Ajuda o estado e ganha a pessoa.</small>','emenda110('+k+','+i+')')+btn('<strong>✍️ Aceitar uma mudança no texto</strong><small>A lei perde um pouco de força.</small>','cede110('+k+','+i+')')+btn('<strong>🪑 Oferecer um cargo</strong><small>Funciona quase sempre. Se vazar, pega mal.</small>','cargo110('+k+','+i+')')+btn('<strong>📣 Pressionar em público</strong><small>Pode dobrar ou virar inimigo.</small>','pressiona110('+k+','+i+')')+'</div>':'')+btn('Voltar','telaCongresso110('+(i??'')+')','link wide'))
}
// Soma na lei e fecha o voto quando a pessoa passa do ponto.
function ganha110(k,l,n,af=0){const T=trab125(l);T[k]=(T[k]||0)+n;const d=cam110().d[k];d.af=clamp(d.af+af);if(inclina110(k,l)>=62&&!l.fechou?.includes(k))(l.fechou??=[]).push(k);return l.fechou?.includes(k)}
function depois110(k,i,t){persist();const l=s.laws[i],x=inclina110(k,l);show('Dep. '+escapeText(DEP110[k][0]),'<div class="chama96">'+avatar38(idDep110(k))+'<p>'+escapeText(t)+'</p></div><p><b>'+(l.fechou?.includes(k)?'🤝 Voto fechado':x>=50?'Está mais perto do sim':'Ainda não convenceu')+'</b> · previsão: '+placarDe110(l).prev+' de '+falta110(l)+'</p>'+btn('Seguir articulando','telaCongresso110('+i+')','gold wide')+btn('Falar mais','deputado110('+k+','+i+')','link wide'))}
function emenda110(k,i){if(!canPay(1))return toast('Falta dinheiro no Tesouro.');if(!gasta110())return;transfer(-1);const u=uf84(provinces.indexOf(DEP110[k][2]));u.jobs=clamp(u.jobs+2);u.pop=clamp(u.pop+2);ganha110(k,s.laws[i],24,6);depois110(k,i,'“Isso eu consigo explicar lá no meu estado. Pode contar comigo.”')}
function cede110(k,i){if(!gasta110())return;const l=s.laws[i];const m=(l.v||[]).slice(0,8),g=m.indexOf(Math.max(...m));if(m[g]>1)l.v[g]--;(l.mudou??=[]).push(DEP110[k][0]);ganha110(k,l,19,4);depois110(k,i,'“Com essa mudança, meu grupo assina embaixo. Obrigado por ouvir.”')}
function cargo110(k,i){
 if(!gasta110())return;const vaza=Math.random()<.25;ganha110(k,s.laws[i],32,8);s.a[6]=clamp(s.a[6]-1)
 if(vaza){mexer92({trabalhadores:-2,instituicoes:-2});recordNews('Cargo em troca de voto','Aliado de Dep. '+DEP110[k][0]+' é nomeado às vésperas da votação.',null,'Política');Diretor.notar('Vazou que o presidente deu um cargo a um aliado de Dep. '+DEP110[k][0]+' antes de uma votação.',true)}
 depois110(k,i,vaza?'“Fechado. Só que… já saiu no jornal.”':'“Meu sobrinho é muito competente. Fechado.”')
}
function pressiona110(k,i){if(!gasta110())return;const ok=Math.random()<.35+approval()/250;ganha110(k,s.laws[i],ok?22:-16,ok?-2:-10);naFila92({author:pessoa(DEP110[k][0],'Deputad'+(ela89(DEP110[k][0])?'a':'o')+' · '+PARTIDO110[DEP110[k][1]],'Política'),topic:'Congresso',text:ok?'Ouvi o povo do meu estado e vou votar com o governo.':'Não voto com faca no pescoço. O presidente que me respeite.',when:date(s.m),ia:1},4000);depois110(k,i,ok?'“Meu telefone não para. Tá bom, você venceu desta vez.”':'“Você me expôs para o país. Agora é que eu não voto mesmo.”')}
function casaCivil110(i){const l=s.laws[i],c=cam110();if(!l||c.ac.cc)return;c.ac.cc=1;const q=DEP110.map((_,k)=>[k,inclina110(k,l)]).filter(([k,n])=>n<58&&!l.fechou?.includes(k)).sort((a,b)=>Math.abs(50-a[1])-Math.abs(50-b[1])).slice(0,3);for(const [k] of q)ganha110(k,l,11,1);persist();telaCongresso110(i);toast(nome89(-1).split(' ')[0]+' falou com '+q.map(([k])=>DEP110[k][0].split(' ')[0]).join(', '))}
function bancada110(i){show('Jantar com uma bancada','<p>Usa 2 articulações e melhora o clima com o partido inteiro.</p>'+PARTIDO110.map((n,p)=>btn(n+' · '+DEP110.filter(d=>d[1]===p).length+' líderes','jantar110('+p+','+i+')','card')).join('')+btn('Voltar','telaCongresso110('+i+')','link wide'))}
function jantar110(p,i){if(!gasta110(2))return;DEP110.forEach((d,k)=>{if(d[1]===p)ganha110(k,s.laws[i],9,3)});persist();telaCongresso110(i);toast('O jantar com '+PARTIDO110[p]+' foi longe')}
// ---- Conversa ----
function chamaDep110(k){const i=idDep110(k);if(!expansion().threads[i]?.length)note37(i,pick(['Presidente. Pode falar.','Boa tarde, presidente. Estou em plenário, mas leio.','Oi. Imagino o assunto.']));persist();modal.close();chat37(i)}
function papelDep110(i){
 const k=kDep110(i),[n,p,uf,,j,q]=DEP110[k],d=cam110().d[k],l=pendentes110()[0],x=l&&inclina110(k,l)
 return {quem:'Dep. '+n,papel:'Líder na Câmara, '+PARTIDO110[p]+', '+nomeEst87(provinces.indexOf(uf))+(k===cam110().pres?', presidente da Câmara':'')+'. Jeito: '+j+'. Quer: '+q+'. Fala por '+PESO110(k)+' votos. Confiança no presidente: '+d.af+' de 100.'+(l?' LEI NA PAUTA: “'+l.title+'”: '+(l.ementa||l.body||'').slice(0,300)+'. HOJE VOCÊ '+(l.fechou?.includes(k)?'JÁ PROMETEU VOTAR A FAVOR':x>=58?'VOTARIA A FAVOR':x<=42?'VOTARIA CONTRA':'ESTÁ EM DÚVIDA')+', porque '+porque110(k,l)+'. Só mude se ele te convencer com argumento, compromisso concreto com teu estado ou respeito. Promessa vazia te irrita.':' Não há lei na pauta agora.')+' Fala como político brasileiro no zap: jogo de cintura, sem discurso.',dados:{estado:uf,apoio_no_estado:Math.round(uf84(provinces.indexOf(uf)).pop)}}
}
function reservaDep110(i,texto){
 if(!dep110(i))return null
 const k=kDep110(i),q=DEP110[k][5],l=pendentes110()[0],t=normalize(texto||''),x=l&&inclina110(k,l)
 if(OFENSA95.test(t)){depConversa110(i,-3);return ['Vou fingir que não li isso.','Mas os meus votos leram.']}
 if(/emenda|obra|verba|estado|hospital|estrada|prometo|garanto|compromisso/.test(t)){depConversa110(i,2);return ['Agora a gente está conversando. Quero ver '+q+'.',l?'Se isso andar, meu grupo olha a lei com carinho.':'Guardei a tua palavra.']}
 if(/voto|lei|apoio|votar|projeto/.test(t)){depConversa110(i,1);return !l?['Manda a proposta que eu leio com calma.']:l.fechou?.includes(k)?['Já te dei minha palavra. Voto a favor.']:x>=58?['Pode contar. Já falei com o meu pessoal.']:x<=42?['Do jeito que está, não dá.','Sabe por quê? '+porque110(k,l)[0].toUpperCase()+porque110(k,l).slice(1)+'.']:['Ainda estou pesando.','O que o meu estado ganha com isso?']}
 return [variar('dep'+k,['Diga, presidente. Aqui em Brasília até parede vota.','Estou entrando em reunião. Resume para mim?','O senhor lembrou do que eu pedi? '+q[0].toUpperCase()+q.slice(1)+'.'])]
}
function depConversa110(i,h){const k=kDep110(i),l=pendentes110()[0],c=cam110().d[k];c.af=clamp(c.af+h*3);if(l&&h){const a=l.fechou?.includes(k);if(ganha110(k,l,h*5)&&!a)toast('🤝 Dep. '+DEP110[k][0]+' fechou o voto')}}
// ---- Mês ----
function mesCongresso110(){
 if(s.fora||charter().house===1)return
 const c=cam110();c.d.forEach(d=>d.af=clamp(d.af+(d.af>62?-1:d.af<28?1:0)+(Math.random()<.3?Math.sign(approval()-45):0)))
 // De vez em quando um líder procura com um pedido do estado dele.
 if(s.m-(c.ped??-1)>=3&&Math.random()<.6){
  c.ped=s.m;const k=pick([...DEP110.keys()].filter(k=>!muted49(idDep110(k)))),[n,,uf,,,q]=DEP110[k],est=nomeEst87(provinces.indexOf(uf)),i=idDep110(k)
  puxarAssunto(i,['Presidente, aqui é '+n+'.','Meu estado está me cobrando '+q+'.','Dá para o governo entrar com 2 bi? Eu não esqueço quem me ajuda na hora do voto.'],{titulo:q[0].toUpperCase()+q.slice(1)+' · '+est,custo_bi:2,congresso:2},'')
  const pr=vida().propostas[i];if(!expansion().threads[i]?.length)delete vida().propostas[i];else if(pr)pr.dep=1
 }
}
function fechouDep110(i){const k=kDep110(i),c=cam110().d[k],u=uf84(provinces.indexOf(DEP110[k][2]));c.af=clamp(c.af+16);u.pop=clamp(u.pop+4);u.jobs=clamp(u.jobs+3)}
// Aviso discreto quando sai o resultado. A tela só abre se ele tocar.
setInterval(()=>{
 const p=s?.vida?.placar;let el=$('#aviso110')
 if(!p||!livre96()||modal.open||s.brief||!s.laws[p.i]?.votos){el?.remove();return}
 if(s.m-p.m>1){delete s.vida.placar;return}
 if(el)return
 const l=s.laws[p.i];el=document.createElement('div');el.id='aviso110';el.className=p.ok?'ok110':'';el.innerHTML=btn('<small>🏛 VOTAÇÃO NA CÂMARA</small><strong>'+escapeText(l.title.slice(0,46))+' '+(p.ok?'aprovada':'rejeitada')+' · '+l.votos.s+' a '+l.votos.n+'</strong>','telaPlacar110('+p.i+')')+'<button class="fecha110" aria-label="Fechar" onclick="delete vida().placar;this.parentNode.remove()">×</button>';(device52?.host||document.body).append(el)
},1000)
const extraLei110=l=>{const i=s.laws.indexOf(l);return l.status==='Na Câmara'&&charter().house!==1?'<p>'+previsao110(l).slice(3)+'</p>'+btn('🏛 Negociar votos','telaCongresso110('+i+')','gold wide'):l.votos?btn('Ver votação · '+l.votos.s+' a '+l.votos.n,'telaPlacar110('+i+')','link'):''}
const retrato110=()=>{if(charter().house===1)return 'fechado';const l=pendentes110()[0],c=cam110();return {presidente_da_camara:'Dep. '+DEP110[c.pres][0],aliados:c.d.map((d,k)=>[d.af,DEP110[k][0]]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]),criticos:c.d.map((d,k)=>[d.af,DEP110[k][0]]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]),votacao_do_mes:l?{lei:l.title,previsao:placarDe110(l).prev,precisa:falta110(l)}:undefined}}
