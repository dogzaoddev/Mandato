// Vice e partido. Na democracia eles têm poder e vontade. Na ditadura e na monarquia existem, mas não apitam.
const VICES116=[['Marlene Quadros',1,'articulador','ex-senadora, conhece todo mundo, nunca se irrita em público',62],['Rogério Tavares',2,'ambicioso','jovem, bonito na TV, já ensaia o discurso de posse',88],['Dona Cícera Lins',0,'popular','ex-merendeira que virou prefeita, o povo a abraça na rua',34],['General Otto Prestes',2,'leal','militar da reserva, fala pouco e cumpre tudo',28],['Fernanda Brites',1,'ambicioso','advogada brilhante, sorri enquanto conta os votos',82],['Tadeu Marinho',0,'leal','sindicalista antigo, teu amigo de campanha',36],['Lígia Montenegro',2,'articulador','empresária, resolve no telefone',58],['Pastor Elias Rocha',1,'popular','voz mansa, estádio cheio',55]]
const PARTIDOS116=[['Movimento Trabalho e Terra','MTT',0],['Partido da Esperança Nacional','PEN',1],['União Verde-Amarela','UVA',1],['Aliança Renovadora','AR',2]]
const ESTILO116={leal:'Leal: raramente conspira',articulador:'Articula votos no Congresso',popular:'Anima a rua',ambicioso:'Rende muito, e quer a tua cadeira'}
const apita116=()=>!!s?.vida&&!s.fora&&s.reg<2&&!monarquia()
const vice116=()=>{const v=vida();if(!v.vice){const l=VICES116.filter(x=>x[0]!==s.name&&!exNome104(x[0])),[n,p,e,j,a]=l[semente89('vice'+s.name+(v.mand?.ini||0))%l.length];v.vice={n,p,e,j,amb:a,af:e==='leal'?74:e==='ambicioso'?52:62,m:s.m,mis:s.m}}return v.vice}
const partido116=()=>vida().partido??=(()=>{const [n,sg,p]=PARTIDOS116[semente89('part'+s.name)%4];return {n,sg,p,af:64,pres:nomeNovo104(semente89('pres'+s.name)%64),ped:s.m}})()
const nomePartido116=()=>apita116()?partido116().n:monarquia()?'Conselho da Coroa':'Partido da Ordem Nacional'
const nomeVice116=()=>s?.vida&&!s.fora&&!monarquia()?vice116().n:''
const ID116=-180,IP116=-181,vicep116=i=>(i===ID116||i===IP116)&&!!s?.vida
const camposVice116=m=>{
 if(m.form===2)return ''
 const l=[...VICES116].sort(()=>Math.random()-.5).slice(0,4)
 return '<label for="vice116">Teu vice</label><select id="vice116">'+l.map(x=>'<option value="'+VICES116.indexOf(x)+'">'+x[0]+' · '+{leal:'lealdade',articulador:'bom de articulação',popular:'querido na rua',ambicioso:'talento e ambição'}[x[2]]+'</option>').join('')+'</select>'+(m.reg>=2?'<p><small>Neste governo o vice é decorativo: aparece na foto e não apita. O partido é um só, e obedece.</small></p>':'<label for="part116">Teu partido</label><select id="part116">'+PARTIDOS116.map((x,k)=>'<option value="'+k+'">'+x[0]+' ('+x[1]+') · '+['mais à esquerda','de centro','mais à direita'][x[2]]+'</option>').join('')+'</select>')
}
const lerVice116=()=>[$('#vice116')?.value,$('#part116')?.value]
function aplicarVice116([a,b]){
 const v=vida();if(a!=null&&a!==''){const [n,p,e,j,m]=VICES116[+a];v.vice={n,p,e,j,amb:m,af:e==='leal'?74:e==='ambicioso'?52:62,m:s.m,mis:s.m}}
 if(b!=null&&b!==''){const [n,sg,p]=PARTIDOS116[+b];v.partido={n,sg,p,af:64,pres:nomeNovo104(semente89('pres'+n)%64),ped:s.m}}
}
function telaVice116(){
 if(s.fora)return toast('Isso ficou com quem está no governo.')
 const p=partido116(),ap=apita116(),x=monarquia()?null:vice116(),t=(e,n,d,f)=>btn('<strong>'+e+' '+n+'</strong><small>'+d+'</small>',f)
 show('Vice e partido',(x?'<div class="chama96">'+avatar38(ID116)+'<p><b>'+escapeText(x.n)+' · Vice</b>'+escapeText(x.j[0].toUpperCase()+x.j.slice(1))+'. '+(ap?ESTILO116[x.e]+'.':'Cargo decorativo: sai na foto e não apita.')+'</p></div>':'<p>Na monarquia não há vice. O herdeiro espera, e o Conselho só aconselha.</p>')+
 (x&&ap?meter('Lealdade',x.af)+(x.mis===s.m&&x.fez?'<p>Neste mês: '+escapeText(x.fez)+'</p>':'<h3>Dar uma missão neste mês</h3><div class="saidas92">'+t('✈️','Representar o Brasil','Visita um país amigo e volta com apoio.',"missao116('viagem')")+t('🏛','Articular no Congresso','Conversa com quem está em dúvida.',"missao116('votos')")+t('📣','Rodar o país','Vai aonde você não consegue ir.',"missao116('rua')")+'</div>')+btn('💬 Conversar','chat37('+ID116+')','wide'):'')+
 '<h3>'+escapeText(nomePartido116())+'</h3>'+(ap?'<p>Presidido por <b>'+escapeText(p.pres)+'</b>. Os deputados da '+PARTIDO110[p.p]+' seguem o humor do partido.</p>'+meter('Partido contigo',p.af)+(p.rompeu?'<p class="alerta95">O partido rompeu com você.</p>'+btn('Fazer as pazes · 2 bi em emendas','paz116()','wide'):'')+(p.pede?cartaoPartido116():'')+btn('💬 Falar com '+escapeText(p.pres.split(' ')[0]),'chat37('+IP116+')','wide'):'<p>Aqui o partido não cobra nada: repete o que você diz.</p>')+btn('Fechar','modal.close()','link wide'))
}
function missao116(k){
 const x=vice116();if(x.mis===s.m&&x.fez)return
 const bom=k==='votos'&&x.e==='articulador'||k==='rua'&&x.e==='popular'||k==='viagem'&&x.e!=='popular'||x.e==='ambicioso';let t
 if(k==='viagem'){const i=neighbors.map((_,i)=>i).filter(i=>!annexed(i)&&!enemy(i)).sort((a,b)=>s.countries[b][1]-s.countries[a][1])[Math.floor(Math.random()*8)];s.countries[i][1]=clamp(s.countries[i][1]+(bom?7:4));remember37(i,1,'Recebeu '+x.n);t='foi a '+cn(i)+' e voltou com '+(bom?'um abraço e uma promessa de negócio':'uma foto protocolar')}
 else if(k==='votos'){const l=pendentes110()[0];if(l)DEP110.map((_,j)=>[j,inclina110(j,l)]).filter(([,n])=>n<58).sort((a,b)=>b[1]-a[1]).slice(0,bom?5:3).forEach(([j])=>ganha110(j,l,9,1));else cam110().d.forEach(d=>{if(Math.random()<.4)d.af=clamp(d.af+(bom?3:2))});t='jantou com '+(bom?'cinco':'três')+' líderes'+(l?' para falar de “'+l.title+'”':'')}
 else{const l=republic().regions.slice().sort((a,b)=>a.pop-b.pop).slice(0,bom?5:3);for(const u of l)u.pop=clamp(u.pop+(bom?5:3));t='rodou '+l.map(u=>u.uf).join(', ')+' e ouviu o que você não ouve'}
 x.mis=s.m;x.fez=t;x.af=clamp(x.af+5);if(x.e==='ambicioso')x.amb=clamp(x.amb+2);fato('Vice '+x.n+' '+t);Diretor.notar('Vice '+x.n+' '+t+'.');persist();telaVice116()
}
// O partido apoia e cobra. Cada pedido tem preço.
const PEDIDOS116=[
 {k:'cargo',t:p=>'Queremos um ministério para o partido.',ok:'Entregar uma pasta',faz(){const r=['m5','m7','m6','m3'].find(r=>!s.dev.staff[r])||'m4',sai=s.dev.staff[r];s.dev.staff[r]={name:nomeNovo104(s.m*7+3),skill:58,loyalty:66,salary:34,style:'Político'};if(sai)chamarEx104(registrarSaida104(r,sai,'troca'));vigiar104();crachas104();return s.dev.staff[r].name+' assume: '+roleName(r)+'. Entende mais de voto do que da pasta.'}},
 {k:'verba',t:p=>'A base precisa de 2 bi em emendas antes do fim do mês.',ok:'Liberar 2 bi',faz(){if(!canPay(2))return null;transfer(-2);return 'Dinheiro liberado. Quarenta prefeitos ligaram para agradecer.'}},
 {k:'palanque',t:p=>'O partido quer você no comício da nossa convenção.',ok:'Ir ao comício',faz(){pessoal95().energia=clamp(pessoal95().energia-10);s.a[0]=clamp(s.a[0]+(approval()>45?1:-1));return 'Você falou por quarenta minutos. A militância cantou o teu nome.'}},
 {k:'pauta',t:p=>'Queremos que o governo segure críticas ao Congresso por um tempo.',ok:'Topar a trégua',faz(){s.a[4]=clamp(s.a[4]+2);s.a[2]=clamp(s.a[2]-1);return 'Trégua feita. Os jovens acharam covardia, os deputados adoraram.'}}]
function cartaoPartido116(){const p=partido116(),q=PEDIDOS116[p.pede.k];return '<div class="papel73"><small>O partido pede</small><strong>'+q.t(p)+'</strong></div><div class="saidas92">'+btn('<strong>'+q.ok+'</strong>',"partidoResp116(1)")+btn('<strong>Enrolar</strong><small>Ganha um mês.</small>','partidoResp116(0)')+btn('<strong>Dizer não</strong><small>Você manda no governo. Eles anotam.</small>','partidoResp116(-1)')+'</div>'}
function partidoResp116(n){
 const p=partido116(),q=PEDIDOS116[p.pede?.k];if(!q)return;let t
 if(n>0){t=q.faz();if(!t)return toast('Falta dinheiro no Tesouro.');p.af=clamp(p.af+14)}
 else if(!n){t=p.pede.enr?'“De novo essa conversa?”':'“Tá. Mas volto no mês que vem.”';p.af=clamp(p.af-(p.pede.enr?7:2));if(!p.pede.enr){p.pede.enr=1;p.pede.m=s.m;persist();return telaVice116(),toast(t)}}
 else{t='“O partido vai lembrar disso.”';p.af=clamp(p.af-13);mexer92({instituicoes:1})}
 delete p.pede;p.ped=s.m;fato('Partido '+p.sg+': '+(n>0?'governo aceitou: '+q.ok:'governo recusou um pedido'));persist();telaVice116();toast(t)
}
function paz116(){const p=partido116();if(!canPay(2))return toast('Falta dinheiro no Tesouro.');transfer(-2);delete p.rompeu;p.af=42;persist();telaVice116();toast('O partido voltou, de cara fechada.')}
const bonusPartido116=k=>apita116()&&s.vida.partido&&DEP110[k][1]===partido116().p?(partido116().rompeu?-11:(partido116().af-50)*.16):0
function mesVice116(){
 if(s.fora||!apita116())return
 const x=vice116(),p=partido116()
 delete x.fez
 if(s.m-x.mis>3)x.af=clamp(x.af-2)
 if(x.af<34&&x.amb>55&&s.m-(x.con??-9)>=3){
  x.con=s.m;world().opposition=clamp(world().opposition+5);const sabe=Math.random()<.65;if(world().challenge)s.a[4]=clamp(s.a[4]-4)
  if(sabe)puxarAssunto(-5,['Ó. Teu vice jantou com a oposição ontem.','Até meia-noite. Sem assessor.','Ou dá atenção para '+x.n.split(' ')[0]+' ou fica de olho. Um dos dois.'],null,'urgente')
  Diretor.notar('Bastidor: o vice '+x.n+' conversou em segredo com a oposição.')
 }
 if(p.pede&&s.m-p.pede.m>=2){delete p.pede;p.ped=s.m;p.af=clamp(p.af-9)}
 if(!p.pede&&!p.rompeu&&s.m-p.ped>=5){const k=Math.floor(Math.random()*4);p.pede={k,m:s.m};puxarAssunto(IP116,['Presidente, é '+p.pres.split(' ')[0]+', do '+p.sg+'.',PEDIDOS116[k].t(p),'Me responde ainda este mês? Está em Equipe, Vice e partido.'],null,'urgente')}
 if(p.af<16&&!p.rompeu){p.rompeu=1;marco115('voto',p.n+' rompe com o governo',2);recordNews(p.n+' rompe com o governo',p.pres+' disse que a paciência acabou.',null,'Política');puxarAssunto(IP116,['Acabou, presidente.','O partido saiu do governo hoje de manhã.'],null,'urgente')}
 else if(!p.rompeu)p.af=clamp(p.af+(approval()>=55?1:approval()<35?-2:0))
}
function papelVice116(i){
 if(s.fora)return {quem:i===ID116?vice116().n:partido116().pres,papel:(i===ID116?'Foi vice-presidente dele':'Presidia o partido dele')+'. Ele saiu do governo, e a conversa agora é de gente que já teve poder. Fala com franqueza, mede as palavras e pensa no próprio futuro.',dados:{}}
 const x=vice116(),p=partido116(),ap=apita116()
 return i===ID116?{quem:x.n,papel:'Vice-presidente. '+x.j+'. Lealdade '+x.af+' de 100, ambição '+x.amb+' de 100. '+(ap?(x.af<34&&x.amb>55?'Você já conversa em segredo com a oposição, e nega se ele perguntar.':'Quer espaço, missão e respeito.'):'Neste regime teu cargo é decorativo: você não decide nada, sabe disso e tem medo de falar demais.')+(x.fez?' Neste mês você '+x.fez+'.':''),dados:{estilo:x.e}}:
 {quem:p.pres,papel:'Preside o partido do presidente, '+nomePartido116()+'. '+(ap?'Humor do partido com o governo: '+p.af+' de 100'+(p.rompeu?', e vocês ROMPERAM':'')+'. Cobra cargo, verba e lealdade com sorriso.'+(p.pede?' PEDIDO EM ABERTO: '+PEDIDOS116[p.pede.k].t(p):''):'É partido único: você obedece, bajula e não cobra nada.'),dados:{}}
}
function reservaVice116(i,t){
 if(!vicep116(i))return null
 const x=vice116(),p=partido116()
 if(s.fora)return ['Agora a gente conversa sem ata. O que você pretende fazer?']
 if(!apita116())return [i===ID116?'O que o senhor decidir está decidido.':'O partido aplaude, como sempre.']
 if(i===IP116)return p.rompeu?['Conversa agora só com proposta na mesa.']:p.pede?['Primeiro me responde aquilo que eu pedi.']:[variar('part116',['A base está tranquila. Por enquanto.','Lembra que voto não cai do céu, hein.','O pessoal reclama que você some.'])]
 return x.af<34?[variar('vice116f',['Estou ótimo. Por quê, falaram alguma coisa?','Agenda cheia. Depois a gente conversa.'])]:[variar('vice116',['Me dá uma missão. Ficar parado aqui me deixa louco.','Conta comigo. Só não me deixa saber das coisas pelo jornal.','O povo pergunta por você na rua. Eu digo que você trabalha demais.'])]
}
const mexeVice116=(i,h)=>{const o=i===ID116?vice116():partido116();o.af=clamp(o.af+h*3)}
const retratoVice116=()=>s.fora?{}:{...(monarquia()?{}:{vice:vice116().n+(apita116()?' (lealdade '+vice116().af+', ambição '+vice116().amb+')':' (cargo decorativo, não apita)')}),partido_do_presidente:nomePartido116()+(apita116()?', presidido por '+partido116().pres+', humor '+partido116().af+(partido116().rompeu?', ROMPIDO com o governo':''):', partido único, só obedece'),...(cpi117()?{crise_em_curso:{denuncia:cpi117().t,citado:cpi117().alvo,fase:FASES117[cpi117().f],calor:cpi117().calor,o_que_o_governo_fez:cpi117().log.slice(-4)}}:{})}
for(const n of ['marlene','ligia','fernanda','cicera'])ELAS89.add(n)
