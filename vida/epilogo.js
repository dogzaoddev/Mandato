// Linha do tempo, fim de mandato, eleição do sucessor e legado.
const POP115={SP:22,MG:10,RJ:8.5,BA:7.4,PR:5.6,RS:5.6,PE:4.6,CE:4.4,PA:4,SC:3.8,GO:3.5,MA:3.3,AM:2,ES:1.9,PB:2,RN:1.7,MT:1.8,AL:1.5,PI:1.6,DF:1.4,MS:1.4,SE:1.1,RO:.8,TO:.8,AC:.4,AP:.4,RR:.3}
const ICOM115={posse:'🎖',lei:'📜',voto:'🏛',obra:'🏗',guerra:'⚔️',paz:'🕊',mundo:'🌍',equipe:'🪑',amor:'❤️',rua:'📢',escandalo:'💣',festa:'🏆',cpi:'🔎',eleicao:'🗳',crise:'🚨'}
const linha115=()=>vida().linha??=[]
function marco115(k,t,peso=1){if(!s?.vida)return;const l=linha115(),x=limpo(t,150);if(!x||l.at(-1)?.t===x)return;l.push({m:s.m,k,t:x,p:peso});if(l.length>160){const i=l.findIndex(q=>q.p<2);l.splice(i<0?1:i,1)}}
const mand115=()=>vida().mand??={ini:0,n:1}
function mesLinha115(){
 const v=vida(),h=v.hist??=[];h.push([s.m,approval(),s.gdp]);if(h.length>240)h.shift()
 const a=approval();if(a>=75&&!v.pico){v.pico=1;marco115('festa','Aprovação chega a '+a+'%, o ponto mais alto do governo',2)}else if(a<60)delete v.pico
 if(a<=22&&!v.fundo){v.fundo=1;marco115('crise','Aprovação cai para '+a+'%',2)}else if(a>35)delete v.fundo
 // Quatro anos no cargo: a Maya lembra, sem obrigar.
 const d=mand115();if(!s.fora&&s.reg<2&&!monarquia()&&!d.livre&&s.m-d.ini===45)puxarAssunto(-5,['Ó, faltam três meses para completar quatro anos de mandato.','Dá para tentar a reeleição, escolher um sucessor ou seguir o baile sem prazo.','Quando quiser decidir, é no Gabinete, em “Encerrar mandato”.'],null,'urgente')
}
const grafico115=()=>{const h=vida().hist||[];if(h.length<3)return '';const a=h[0][0],b=h.at(-1)[0]-a||1,p=h.map(([m,n])=>(8+304*(m-a)/b).toFixed(1)+' '+(92-n*.84).toFixed(1));return '<svg class="graf115" viewBox="0 0 320 100" role="img" aria-label="Aprovação ao longo do governo"><path d="M8 50H312" stroke="#7e98a4" stroke-dasharray="3 5" opacity=".5"/><path d="M8 92L'+p.join('L')+'L312 92Z" fill="#e8c987" opacity=".18"/><path d="M'+p.join('L')+'" fill="none" stroke="#e8c987" stroke-width="2.500"/><text x="10" y="14" font-size="10" fill="currentColor">Aprovação</text></svg>'}
function htmlLinha115(so=0){
 const l=linha115().filter(x=>x.p>=so);if(!l.length)return '<p>O governo está começando. O que você fizer de marcante aparece aqui.</p>'
 let ano=-1;return '<div class="linha115">'+l.map(x=>{const a=2027+Math.floor(x.m/12),h=a!==ano?'<h3>'+a+'</h3>':'';ano=a;return h+'<div class="p'+x.p+'115"><i>'+(ICOM115[x.k]||'•')+'</i><p><small>'+date(x.m)+'</small>'+escapeText(x.t)+'</p></div>'}).join('')+'</div>'
}
function telaLinha115(){
 const f=(vida().clique?.posts||[]).filter(p=>p.q.eu).slice(0,6)
 show('Linha do tempo',(vida().capa?btn('📰 Reler o jornal da posse','relerCapa128()','wide'):'')+grafico115()+htmlLinha115()+(f.length?'<h3>Teu álbum</h3><div class="cenas111">'+f.map(p=>'<div>'+foto95(p.cena,p.g,p.b)+'<small>'+escapeText(p.d)+'</small></div>').join('')+'</div>':'')+btn('Encerrar mandato','telaEncerrar115()','wide')+btn('Fechar','modal.close()','link wide'))
}
// ---- Encerrar mandato ----
function telaEncerrar115(){
 if(s.fora)return encerrar62()
 const d=mand115(),anos=Math.floor((s.m-d.ini)/12),t='<p>'+escapeText(s.name)+' governa há '+(s.m-d.ini)+(s.m-d.ini===1?' mês':' meses')+' neste mandato, com <b>'+approval()+'%</b> de aprovação.</p>',o=(e,n,x,f)=>btn('<strong>'+e+' '+n+'</strong><small>'+x+'</small>',f)
 let h
 if(monarquia())h=o('👑','Abdicar em favor do herdeiro','Você passa a coroa e vê como o reino te lembra.','abdicar115()')+o('🗳','Convocar eleições','A coroa vira história e o povo escolhe quem governa.','campanha115(false)')+o('⏳','Reinar até o fim da vida','O tempo passa, e a tua história chega ao último capítulo.','vitalicio115()')
 else if(s.reg>=2)h=o('🎖','Escolher o sucessor','Você aponta o nome. Os quartéis precisam aceitar.','indicar115()')+o('🗳','Abrir eleições livres','Encerra a ditadura pelo voto. Pode ser o teu maior legado.','campanha115(false)')+o('⏳','Governar até o fim da vida','Sem eleição e sem saída. O país decide o que lembrar.','vitalicio115()')
 else h=(d.n<2?o('🗳','Tentar a reeleição','Você entra na disputa. Se vencer, continua com tudo.','campanha115(true)'):'')+o('🤝','Ir para as eleições e passar a faixa','Escolha quem apoiar, faça campanha e veja quem assume.','campanha115(false)')+o('✉️','Renunciar hoje',(typeof nomeVice116==='function'&&nomeVice116()?escapeText(nomeVice116())+' assume.':'O vice assume.')+' Vai direto para o legado.','renunciar115()')
 show('Encerrar mandato',t+'<div class="saidas92">'+h+'</div><p><small>Antes de decidir, o jogo guarda uma cópia desta partida.</small></p>'+btn('🕰 Ver a linha do tempo','telaLinha115()','wide')+(!d.livre&&s.reg<2&&!monarquia()?btn('Seguir governando sem prazo','mand115().livre=1;persist();modal.close();toast(\'Sem prazo. A história segue.\')','link wide'):'')+btn('Voltar','modal.close()','link wide'))
}
const guardaPonto115=()=>{if(vida().ponto115!==s.m){vida().ponto115=s.m;gravarCopia(s,'Antes do fim · '+date(s.m))}}
// ---- Campanha ----
let camp115=null
function candidatos115(eu){
 const g=republic().regions.filter(u=>u.ally).sort((a,b)=>b.pop-a.pop)[0],m=Object.entries(s.dev.staff).map(([r,p])=>[p,r]).sort((a,b)=>b[0].loyalty+b[0].skill-a[0].loyalty-a[0].skill)[0],dep=cam110().d.map((d,k)=>[d.af,k]).sort((a,b)=>b[0]-a[0])[0][1],vi=typeof nomeVice116==='function'&&nomeVice116()
 const l=[...(vi?[{n:vi,q:'Vice-presidente',f:4,x:'Conhecido, mas o partido quer mandar junto.'}]:[]),...(m?[{n:m[0].name,q:roleName(m[1]),f:Math.round((m[0].skill-70)/3),x:'Técnico respeitado, pouco conhecido.'}]:[]),...(g?[{n:g.gov,q:'Governa '+nomeEst87(provinces.indexOf(g.uf)),f:3,uf:g.uf,x:'Forte no próprio estado.'}]:[]),{n:DEP110[dep][0],q:'Líder na Câmara',f:1,uf:DEP110[dep][2],x:'Tem palanque e deputados.'}]
 return eu?[{n:s.name,q:'Você, buscando a reeleição',f:6,eu:1}]:l
}
function campanha115(eu,k=null){
 const c=candidatos115(eu)
 if(k==null&&!eu)return show('Quem você apoia?','<p>Teu apoio pesa pelo que o povo acha de você. O candidato leva junto o bom e o ruim.</p><div class="lista110">'+c.map((x,j)=>'<button class="dep110" onclick="campanha115(false,'+j+')"><span class="face38">'+retrato89(x.n)+'</span><span><strong>'+escapeText(x.n)+'</strong><small>'+escapeText(x.q)+' · '+x.x+'</small></span></button>').join('')+'</div>'+btn('Não apoiar ninguém','campanha115(false,-1)','wide')+btn('Voltar','telaEncerrar115()','link wide'))
 guardaPonto115()
 const op=exs104().find(e=>e.lado==='oposicao'),inf=media53().people.map((p,j)=>[p.score,j]).sort((a,b)=>a[0]-b[0])[0][1],l=[]
 const meu=k===-1?null:c[k??0];if(meu)l.push({...meu,seu:1,cor:'#e8c987',base:0})
 l.push({n:republic().rival,q:'Oposição',cor:'#d9534a',base:0,op:1},{n:voiceName53(inf),q:'Influenciador · '+CRIADORES92[inf].show,cor:'#4c9be8',base:-9,fora:1},{n:op?op.n:nomeNovo104(33),q:op?'Ex-'+curto104(op.r)+' do teu governo':'Terceira via',cor:'#9a7bd0',base:-11,terc:1})
 camp115={eu,l,sem:0,turno:1,jogo:s,sujo:0,log:[],r:Math.floor(Math.random()*1e9)}
 marco115('eleicao',eu?'Entra na disputa pela reeleição':meu?'Apoia '+meu.n+' para a sucessão':'Fica neutro na eleição do sucessor',2)
 Diretor.notar('Começou a eleição presidencial. Candidatos: '+l.map(x=>x.n+' ('+x.q+')').join('; ')+'.',true);telaCampanha115()
}
// Força de cada candidato em cada estado. Sai da aprovação local, dos aliados e do que aconteceu na campanha.
function forca115(x,i,c=camp115){
 const u=uf84(i),a=approval(),r=sorteio89(c.r+i*97+semente89(x.n))()
 return (x.base||0)+(x.f||0)+(x.seu?(u.pop-46)*.5+(a-46)*.4+(x.eu?3:-2)+(x.uf===u.uf?14:0):x.op?(48-u.pop)*.4+4+world().opposition*.12:x.fora?4:(x.uf===u.uf?10:2))+(x.bonus||0)+(x.reg?.[ZONAS84.findIndex(z=>z[1].includes(u.uf))]||0)+(r-.5)*13
}
function votos115(c=camp115){
 const por=provinces.map((uf,i)=>{const e=c.l.map(x=>Math.exp(forca115(x,i,c)/17)),t=e.reduce((a,b)=>a+b,0);return {uf,i,p:e.map(n=>n/t*100)}}),T=provinces.reduce((a,u)=>a+POP115[u],0)
 return {por,tot:c.l.map((_,j)=>por.reduce((a,q)=>a+q.p[j]*POP115[q.uf],0)/T)}
}
const barras115=(c,v)=>'<div class="barras115">'+c.l.map((x,j)=>[x,v[j]]).sort((a,b)=>b[1]-a[1]).map(([x,n])=>'<div><span class="face38">'+(x.eu?eu89():retrato89(x.n))+'</span><p><b>'+escapeText(x.n)+'</b><small>'+escapeText(x.q)+'</small><i><u style="width:'+Math.min(100,n)+'%;background:'+x.cor+'"></u></i></p><strong>'+n.toFixed(1).replace('.',',')+'%</strong></div>').join('')+'</div>'
const ACOES115=[
 ['comicio','🎤 Comício em uma região','Ganha força onde você for.'],['tv','📺 Programa de TV','Mostra as obras e as leis. Vale mais com aprovação alta.'],['debate','🗣 Debate ao vivo','Pode virar a eleição para qualquer lado.'],['ataque','🧨 Atacar o rival','Tira voto dele. Pode sujar a tua mão.'],['maquina','🏦 Usar a máquina do governo','Dá muito voto e é ilegal. Se descobrirem, acabou.']]
function telaCampanha115(msg=''){
 const c=camp115;if(!c||c.jogo!==s)return
 const v=votos115().tot,m=c.l.some(x=>x.seu)
 if(c.sem>=3||!m)return show(c.turno>1?'Segundo turno':'Véspera da eleição',(msg?'<p>'+escapeText(msg)+'</p>':'')+'<h3>Última pesquisa</h3>'+barras115(c,v)+btn('🗳 Ir para a apuração','apurar115()','gold wide'))
 show('Campanha · semana '+(c.sem+1)+' de 3',(msg?'<p><b>'+escapeText(msg)+'</b></p>':'')+barras115(c,v)+'<h3>O que fazer nesta semana?</h3><div class="saidas92">'+ACOES115.filter(([k])=>!c.log.includes(k)||k==='comicio').map(([k,n,t])=>btn('<strong>'+n+'</strong><small>'+t+'</small>',"acaoCamp115('"+k+"')")).join('')+'</div>')
}
function acaoCamp115(k,z=null){
 const c=camp115,x=c.l.find(q=>q.seu),r=c.l.find(q=>q.op)||c.l.find(q=>!q.seu),n=x.eu?'Você':x.n
 if(k==='comicio'&&z==null)return show('Onde vai ser?','<div class="saidas92">'+ZONAS84.map(([nome,u],j)=>btn('<strong>'+nome+'</strong><small>Teu apoio médio: '+Math.round(u.reduce((a,q)=>a+uf84(provinces.indexOf(q)).pop,0)/u.length)+'%</small>',"acaoCamp115('comicio',"+j+')')).join('')+'</div>')
 let t='';const rol=Math.random()
 if(k==='comicio'){(x.reg??={})[z]=(x.reg[z]||0)+(rol<.8?9:3);t=rol<.8?'Praça lotada no '+ZONAS84[z][0]+'. '+n+' saiu sem voz.':'Choveu no '+ZONAS84[z][0]+' e veio metade do povo.'}
 if(k==='tv'){const g=Math.round((approval()-35)/7);x.bonus=(x.bonus||0)+g;t=g>2?'O programa mostrou obra e gente de verdade. Funcionou.':g>0?'O programa ajudou um pouco.':'O programa irritou quem está sem emprego.'}
 if(k==='debate'){const g=rol<.55?7:rol<.75?1:-7;x.bonus=(x.bonus||0)+g;t=g>5?n+' deixou '+r.n+' sem resposta. O corte já tem 40 milhões.':g>0?'Debate morno. Ninguém mudou de voto.':r.n+' perguntou o preço do arroz, e '+n+' errou.'}
 if(k==='ataque'){const ok=rol<.6;(ok?r:x).bonus=((ok?r:x).bonus||0)-6;t=ok?'A denúncia contra '+r.n+' pegou.':'A denúncia era falsa e voltou contra '+n+'.'}
 if(k==='maquina'){x.bonus=(x.bonus||0)+10;c.sujo=1;s.a[6]=clamp(s.a[6]-5);t='Carros, dinheiro e prefeitos do governo entraram na campanha. Por enquanto, em silêncio.'}
 c.log.push(k);c.sem++
 if(c.sujo&&k!=='maquina'&&Math.random()<.28){c.sujo=0;x.bonus-=20;t+=' E estourou: a imprensa provou o uso da máquina pública na campanha.';marco115('escandalo','Uso da máquina pública na campanha vem à tona',3)}
 Diretor.notar('Campanha presidencial: '+t);telaCampanha115(t)
}
// ---- Noite da apuração ----
let apura115=null
function apurar115(){
 const c=camp115,R=votos115(),ordem=[...R.por].sort((a,b)=>(sorteio89(c.r+a.i)()-sorteio89(c.r+b.i)()));c.R=R
 show('Apuração'+(c.turno>1?' · 2º turno':''),'<div class="mapa115"><svg viewBox="50 53 715 720" aria-label="Resultado por estado">'+provinces.map((u,i)=>'<path id="ap115-'+i+'" d="'+states[u]+'"/>').join('')+'</svg></div><p id="cont115" role="status">Urnas apuradas: 0%</p><div id="bar115"></div>'+btn('Pular','fimApura115()','link wide'))
 clearInterval(apura115);let k=0,peso=0;const s0=c.l.map(()=>0);Som.tocar('alerta')
 apura115=setInterval(()=>{
  if(!$('#bar115')){clearInterval(apura115);return}
  const q=ordem[k++];if(!q)return fimApura115()
  peso+=POP115[q.uf];q.p.forEach((n,j)=>s0[j]+=n*POP115[q.uf]);const w=q.p.indexOf(Math.max(...q.p));$('#ap115-'+q.i).style.fill=c.l[w].cor
  $('#cont115').textContent='Urnas apuradas: '+Math.round(100*k/27)+'% · chegou '+nomeEst87(q.i);$('#bar115').innerHTML=barras115(c,s0.map(n=>n/peso))
 },moving()?300:60)
}
function fimApura115(){
 clearInterval(apura115);const c=camp115,t=c.R.tot,o=c.l.map((x,j)=>[x,t[j]]).sort((a,b)=>b[1]-a[1])
 if(c.turno===1&&o[0][1]<50){
  const tem=o.slice(0,2).some(([x])=>x.seu),fora=o.slice(2).map(([x])=>x);c.turno=2;c.l=o.slice(0,2).map(([x])=>x);c.sem=3
  return show('Vai ter segundo turno',barras115({l:o.map(q=>q[0])},o.map(q=>q[1]))+'<p>'+escapeText(o[0][0].n)+' e '+escapeText(o[1][0].n)+' disputam a final.</p>'+(tem?'<h3>'+escapeText(fora[0].n)+' quer conversar</h3><div class="saidas92">'+btn('<strong>🤝 Dar dois ministérios</strong><small>Traz os votos, e a conta chega depois.</small>','alianca115(1)')+btn('<strong>📜 Aceitar uma pauta dele</strong><small>Traz parte dos votos.</small>','alianca115(2)')+btn('<strong>Seguir sozinho</strong><small>Sem dever nada a ninguém.</small>','alianca115(0)')+'</div>':btn('Ver o segundo turno','telaCampanha115()','gold wide')))
 }
 const v=o[0][0];c.venceu=v;marco115('eleicao',v.n+' vence a eleição com '+o[0][1].toFixed(1).replace('.',',')+'% dos votos',3);fato('Eleição presidencial: '+v.n+' venceu')
 Som.tocar(v.seu?'vitoria':'queda');persist()
 show(v.eu?'Reeleito!':escapeText(v.n)+' venceu',barras115({l:o.map(q=>q[0])},o.map(q=>q[1]))+'<p>'+(v.eu?'O povo te deu mais quatro anos.':v.seu?'Teu candidato venceu. O projeto continua com outro rosto.':c.l.some(x=>x.eu)?'Você perdeu nas urnas. A ligação para '+escapeText(v.n)+' durou quarenta segundos.':'A oposição e os outros nomes também contam a tua história. '+escapeText(v.n)+' assume.')+'</p>'+(v.eu?btn('Começar o segundo mandato','reeleito115()','gold wide'):btn('Passar a faixa','faixa115()','gold wide')))
}
function alianca115(k){const c=camp115,x=c.l.find(q=>q.seu);if(x)x.bonus=(x.bonus||0)+[0,9,5][k];if(k===1){s.a[6]=clamp(s.a[6]-2);semear('Prometeu dois ministérios em troca de apoio no segundo turno',4,'aliados')}telaCampanha115(k?'A aliança foi anunciada no mesmo dia.':'Sem acordo. Cada voto vai ser teu.')}
function reeleito115(){
 const d=mand115();vida().mand={ini:s.m,n:d.n+1};camp115=null;s.a=s.a.map((n,i)=>clamp(n+(i<6?4:0)));world().challenge=null
 if(s.reg>=2){s.reg=0;delete s.mandato}
 marco115('posse','Toma posse para o segundo mandato',3);Diretor.notar('O presidente foi reeleito e começa um novo mandato.',true);persist();modal.close();go(0);momento103('assinatura','Segundo mandato',s.name+' sobe a rampa de novo.')
}
function faixa115(){const c=camp115;vida().sucessor={n:c.venceu.n,q:c.venceu.q,seu:!!c.venceu.seu,como:'eleição',dita:s.reg>=2};camp115=null;persist();telaLegado('encerrado','Passou a faixa para '+vida().sucessor.n+'.')}
function renunciar115(){guardaPonto115();const n=(typeof nomeVice116==='function'&&nomeVice116())||pick(candidates);vida().sucessor={n,q:'Vice que assumiu',seu:true,como:'renúncia'};marco115('eleicao','Renuncia ao cargo. '+n+' assume',3);persist();telaLegado('encerrado','Renunciou ao cargo.')}
function indicar115(k=null){
 const l=candidatos115(false);l.unshift({n:'Gen. '+nomeNovo104(51),q:'Alto Comando',x:'Os quartéis aceitam sem discutir.',mil:1})
 if(k==null)return show('Quem herda o poder?','<div class="lista110">'+l.map((x,j)=>'<button class="dep110" onclick="indicar115('+j+')"><span class="face38">'+retrato89(x.n,x.mil?FARDA89:{})+'</span><span><strong>'+escapeText(x.n)+'</strong><small>'+escapeText(x.q)+' · '+x.x+'</small></span></button>').join('')+'</div>'+btn('Voltar','telaEncerrar115()','link wide'))
 guardaPonto115();const x=l[k],ok=x.mil||Math.random()*100<s.a[3]+15,n=ok?x.n:'Gen. '+nomeNovo104(47)
 vida().sucessor={n,q:ok?x.q:'Tomou o lugar do indicado',seu:ok,como:ok?'indicação':'golpe interno'};marco115('eleicao',ok?'Entrega o poder a '+n:'Os quartéis rejeitam '+x.n+' e colocam '+n+' no poder',3);persist()
 show(ok?'Sucessão feita':'Os quartéis disseram não','<p>'+escapeText(ok?n+' recebeu a faixa em uma cerimônia sem perguntas.':x.n+' nunca chegou ao palácio. De madrugada, '+n+' assumiu.')+'</p>'+btn('Ver o teu legado','telaLegado(\'encerrado\')','gold wide'))
}
function abdicar115(){
 guardaPonto115();const f=vivos95().map(([f])=>f).filter(f=>f.rel==='filho').sort((a,b)=>b.id-a.id)[0]||vivos95().map(([f])=>f).find(f=>f.rel==='irma'),n=(f?(ela89(f.n)?'Dona ':'Dom ')+f.n:'Dom '+nomeNovo104(12).split(' ')[0])
 vida().sucessor={n,q:f?rotulo95(f)+' do monarca':'Primo distante',seu:true,como:'abdicação'};marco115('posse','Abdica em favor de '+n,3);persist();telaLegado('encerrado','Abdicou em favor de '+n+'.')
}
function vitalicio115(){
 show('Até o fim','<p>Não há volta: a história pula para o último dia do teu governo.</p>'+actions(btn('Voltar','telaEncerrar115()'),btn('Seguir até o fim',"guardaPonto115();vida().sucessor={n:pick(candidates),q:'Assumiu depois da tua morte',seu:false,como:'morte no cargo',anos:"+(12+Math.floor(Math.random()*20))+"};marco115('posse','Governa até o último dia de vida',3);persist();telaLegado('encerrado','Governou até morrer.')",'danger')))
}
// ---- Legado ----
const notas115=()=>{const u=republic().regions,med=k=>Math.round(u.reduce((a,x)=>a+x[k],0)/u.length);return [['Povo',approval()],['Economia',clamp(50+s.gdp*9)],['Saúde e escola',Math.round((med('health')+med('edu'))/2)],['Segurança',s.security],['Ciência',s.science],['Democracia',s.a[6]],['No mundo',s.a[5]]]}
function titulo115(){const a=approval(),n=Object.fromEntries(notas115());if(vida().sucessor?.como==='morte no cargo')return 'O governante que não soube sair';if(vida().sucessor?.dita&&vida().sucessor.como==='eleição')return 'Quem devolveu o voto ao povo';if(a>=70)return 'O governo que deixou saudade';if(n.Economia>=80)return 'O presidente do crescimento';if(n['Ciência']>=80)return 'O governo do futuro';if(linha115().some(x=>x.k==='guerra'))return 'O presidente da guerra';if(a>=45)return 'Um governo que dividiu o país';if(n.Democracia<25)return 'Os anos de chumbo';return 'Os anos difíceis'}
function vozes115(){
 const a=approval(),l=[['Maya','A Maya',a>=50?'Eu vi ele errar, consertar e seguir. Pouca gente aguenta isso.':'Eu avisei várias vezes. Mas fiquei até o fim, e ficaria de novo.']],par=par95(),fam=vivos95().find(([f])=>['mae','filho','irma'].includes(f.rel)&&f.id>6),op=exs104().find(e=>e.lado==='oposicao'),bons=neighbors.map((_,i)=>i).filter(i=>!annexed(i)).sort((x,y)=>s.countries[y][1]-s.countries[x][1])
 if(par)l.push([par[0].n,rotulo95(par[0]),'O país dividiu ele comigo. Agora é a minha vez.']);if(fam)l.push([fam[0].n,rotulo95(fam[0]),'Para mim ele nunca foi presidente. Foi quem me ligava tarde e mesmo assim ligava.'])
 if(op)l.push([op.n,'Ex-'+curto104(op.r),'Ele me demitiu. A história vai dizer qual de nós dois estava certo.'])
 l.push([who37(bons[0]).split(' · ')[0],cn(bons[0]),'O Brasil dele atendia o telefone. Sinto falta disso.'],[who37(bons.at(-1)).split(' · ')[0],cn(bons.at(-1)),'Não vou fingir tristeza.'],pick([['Dona Ivete','Aposentada',a>=50?'O posto do meu bairro abriu no governo dele. Isso eu não esqueço.':'Prometeu muito. O ônibus continua atrasando.'],['Cleiton Ramos','Motoboy',a>=50?'Falava com a gente. Os outros só falam da gente.':'Para mim, tanto faz quem senta lá.']]))
 return l.slice(0,6)
}
async function telaLegado(r,motivo=''){
 const jogo=s,o=objetivo(),su=vida().sucessor
 show('O teu legado','<div class="espera61"><i></i><p>Os historiadores estão escrevendo…</p></div>');const marca=modal.querySelector('.espera61');let x=null
 const vz=vozes115()
 if(IA.viva())try{x=await IA.json(`Você é um historiador escrevendo, décadas depois, sobre um governo em um jogo. ${REGRAS}
RESULTADO: ${r==='vitoria'?'cumpriu o objetivo':r==='derrota'?'não cumpriu o objetivo. '+motivo:'o mandato terminou. '+motivo}
OBJETIVO: ${JSON.stringify(o&&o.id!=='livre'?{nome:o.nome,enredo:o.enredo||'',capitulos:o.capitulos||[]}:'jogo livre')}
QUEM ASSUMIU: ${JSON.stringify(su||'ainda não definido')}
LINHA DO TEMPO: ${JSON.stringify(linha115().slice(-60).map(x=>date(x.m)+': '+x.t))}
NOTAS (0 a 100): ${JSON.stringify(notas115())}. ESTADO FINAL: ${JSON.stringify(retrato())}
PESSOAS QUE VÃO DEPOR: ${JSON.stringify(vz.map(v=>v.slice(0,2)))}
Conte pelo que realmente aconteceu, com nomes e viradas, sem bajular e sem lição de moral. Responda só com JSON: {"titulo":"como ficou conhecido","texto":"3 parágrafos curtos","vozes":[{"nome":"nome exato","fala":"o que diz dele hoje, 1 frase com a voz da pessoa"}],"depois":[{"quando":"1 ano depois","texto":"o que aconteceu com o Brasil e o sucessor, 1 ou 2 frases"},{"quando":"10 anos depois","texto":""},{"quando":"50 anos depois","texto":""}],"frase":"frase final de livro de história"}`,70000,t=>{const p=marca.querySelector('p'),x=campoAoVivo(t,'texto');if(p&&x)p.textContent=x},3000,false,'lei')}catch{}
 if(s!==jogo||!marca.isConnected||!modal.open)return
 const l=legadoLocal(r),a=approval(),ok=limpo(x?.texto,20),V=vz.map(v=>[...v.slice(0,2),limpo((Array.isArray(x?.vozes)?x.vozes:[]).find(q=>normalize(q?.nome)===normalize(v[0]))?.fala,240)||v[2]]),D=(Array.isArray(x?.depois)?x.depois:[]).map(d=>[limpo(d?.quando,30),limpo(d?.texto,320)]).filter(d=>d[1]).slice(0,3)
 if(!D.length)D.push(['1 ano depois',su?su.n+(su.seu?' manteve quase tudo e mudou os quadros da parede.':' desfez metade das leis e culpou o governo anterior pela outra metade.'):'O país ainda discute o que mudou.'],['10 anos depois',republic().projects>10?'As obras continuam de pé, e quase ninguém lembra quem cortou a fita.':'Teu nome aparece em prova de escola, na questão que todo mundo erra.'],['50 anos depois',a>=55?'Uma avenida, duas escolas e um time de várzea levam o teu nome.':'Um livro de 700 páginas tenta explicar o que aconteceu. Ninguém chega ao fim.'])
 s.legado={titulo:ok?limpo(x.titulo,90)||titulo115():titulo115(),texto:ok?limpar61(x.texto,1800):l.texto,m:s.m,r,vozes:V,depois:D,notas:notas115(),frase:limpo(x?.frase,200)||l.frase,suc:su||null,marcos:l.marcos};guardaHist115();persist();verLegado115()
}
const HALL115='mandato.governos'
function guardaHist115(){const l=lerJSON(HALL115,[])||[],g=s.legado;l.unshift({n:s.name,t:g.titulo,tipo:nomeMandato(s),meses:s.m,a:approval(),suc:g.suc?.n||'',em:Date.now(),k:slot});porJSON(HALL115,l.filter((x,i)=>i===l.findIndex(y=>y.k===x.k&&y.n===x.n)).slice(0,20))}
function verLegado115(){
 const g=s.legado,su=g.suc
 show(escapeText(g.titulo),'<div class="legado61 '+(g.r==='vitoria'?'venceu61':'')+'"><small>'+(g.r==='vitoria'?'Objetivo cumprido':g.r==='derrota'?'Objetivo não cumprido':'Fim do mandato')+' · '+escapeText(nomeMandato(s))+'</small><div class="retrato115">'+eu89()+'<p><b>'+escapeText(s.name)+'</b>'+date(mand115().ini)+' a '+date(g.m)+'</p></div><p class="pre">'+escapeText(g.texto)+'</p>'+grafico115()+'<h3>As notas do governo</h3>'+g.notas.map(([n,v])=>meter(n,v)).join('')+
 '<h3>O que ficou de pé</h3><p>'+s.laws.filter(l=>l.status==='Em vigor').length+' leis em vigor, '+republic().projects+' obras entregues e '+linha115().filter(x=>x.k==='festa').length+' grandes festas.</p><h3>O que dizem de você</h3><div class="vozes115">'+g.vozes.map(([n,q,f])=>'<div><span class="face38">'+retrato89(n)+'</span><p><b>'+escapeText(n)+'</b><small>'+escapeText(q)+'</small>“'+escapeText(f)+'”</p></div>').join('')+'</div><h3>E depois?</h3>'+g.depois.map(([q,t])=>'<p><b>'+escapeText(q)+'.</b> '+escapeText(t)+'</p>').join('')+'<blockquote>'+escapeText(g.frase)+'</blockquote><details><summary>Linha do tempo completa</summary>'+htmlLinha115()+'</details></div>'+
 (su?btn('▶ Continuar governando como '+escapeText(su.n),'seguirComo115()','gold wide')+(su.seu?'':btn('✊ Virar líder da oposição','oposicao115()','wide')):btn('Continuar jogando livre',"s.obj={id:'livre',nome:'Jogo livre',metas:[],inicio:s.m};persist();modal.close();map()",'gold wide'))+btn('Começar outro mandato','persist();modal.close();newGame()','wide')+btn('Meus governos','telaHall115()','link wide'))
}
function telaHall115(){const l=lerJSON(HALL115,[])||[];show('Meus governos',l.map(x=>'<article><small>'+escapeText(x.tipo)+' · '+x.meses+' meses</small><h3>'+escapeText(x.n)+'</h3><p>'+escapeText(x.t)+' · '+x.a+'% de aprovação'+(x.suc?' · passou para '+escapeText(x.suc):'')+'</p></article>').join('')||'<p>Quando você encerrar um mandato, ele fica guardado aqui.</p>',btn('Fechar','modal.close()','wide'))}
let trans115=false
function seguirComo115(){
 const su=vida().sucessor,antigo=s.name;if(!su)return
 trans115=true;try{succession('Fim de mandato',su.n)}finally{trans115=false}
 const v=vida();if(su.como==='eleição'){s.reg=0;delete s.mandato;if(monarquia())charter().form=0}
 v.mand={ini:s.m,n:1};delete v.sucessor;delete s.fora;delete s.legado;v.ultimoAntigo=antigo;delete v.rosto;zerarOpinioes70(true);world().challenge=null
 criarPessoal95(Math.floor(Math.random()*PERFIS95.length),{ela:ela89(su.n)});s.dev.staff={};montarEquipe();s.a=s.a.map((n,i)=>clamp(n+(50-n)*(su.seu?.25:.5)));for(const i of [-180,-181])delete expansion().threads[i];delete v.vice;delete v.partido;delete v.cpi;delete v.confM;delete v.boas;delete v.chegou;delete v.porta;delete v.fila126;delete v.passe;delete v.comp;delete v.marcar127
 if(s.obj)s.obj={id:'livre',nome:'Jogo livre',metas:[],inicio:s.m}
 marco115('posse',su.n+' toma posse no lugar de '+antigo,3);fato(su.n+' assumiu a presidência depois de '+antigo);Diretor.notar(su.n+' tomou posse. O antecessor foi '+antigo+'.',true);persist();modal.close();go(0);setTimeout(boasVindas70,2500);momento103('assinatura','Nova presidência',su.n+' recebe a faixa de '+antigo+'.');delete v.capa;edicao128(antigo)
}
function oposicao115(){const su=vida().sucessor;delete vida().sucessor;delete s.legado;cair62('Fim de mandato',su.n);const nome=s.fora.nome;s.name=su.n;s.reg=0;s.fora.nome=nome;modal.close();seguir62('oposicao')}
const telaAvisos115=()=>show('Avisos recentes',(vida().avisos||[]).slice(0,30).map(a=>'<p><small>'+date(a.m)+'</small> '+escapeText(a.t)+'</p>').join('')||'<p>Nada por aqui.</p>')
// Denúncia nova chega pelo celular, com o caminho para responder.
function avisaDenuncia115(n){puxarAssunto(-1,['Presidente, chegou uma denúncia de superfaturamento contra '+n+'.','Se a gente não responder este mês, vira desgaste. Está em Governo, Poder e crises, Auditoria. Investiga ou arquiva?'],null,'urgente')}
