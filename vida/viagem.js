// Viagem de Estado: chegada, jantar, imprevisto, conversa a sós e assinatura, tudo ao vivo.
const ETAPAS73=['Chegada','Jantar oficial','Imprevisto','Conversa a sós','Mesa de acordo']
const METAS73={amizade:'Aproximar os dois países',comercio:'Abrir comércio',defesa:'Pacto de defesa',ciencia:'Ciência e tecnologia',base:'Base militar brasileira',bloco:'Trazer para um bloco nosso'}
const PRESENTES73=['Uma camisa da seleção com o nome do líder','Café especial do sul de Minas','Uma escultura de madeira da Amazônia','Uma viola caipira feita à mão','Cachaça envelhecida','Uma rede do Ceará bordada','Um livro raro de fotografias do Brasil','Doces de Pelotas']
const viagens73=()=>{const v=vida();if(v.viagens?.m!==s.m)v.viagens={m:s.m,n:0};return v.viagens}
const convidado73=i=>(vida().convites?.[i]??-99)>=s.m-6
const podeIr73=i=>!annexed(i)&&!enemy(i)&&!blocked(i)
let mala73=null
function telaViagem(i=null){
 if(s.fora)return toast('Só quem governa faz viagem de Estado.')
 const resta=3-viagens73().n
 if(resta<1&&!mala73?.comp)return show('Viagem de Estado','<p>Você já fez três visitas neste mês. O avião volta a decolar no mês que vem.</p>')
 const abrir=l=>{mala73={rota:l,meta:'amizade',leva:'',presente:0,presentes:PRESENTES73.slice().sort(()=>Math.random()-.5).slice(0,3)};arrumarMala73()}
 if(i!=null&&podeIr73(i))return abrir([i])
 escolherPaises72({titulo:'Viagem de Estado',texto:'Escolha até '+resta+' '+(resta>1?'países. Com mais de um, vira um giro, um depois do outro.':'país.')+' Quem te convidou paga a viagem.',max:resta,lista:neighbors.map((_,k)=>k).filter(podeIr73).sort((a,b)=>convidado73(b)-convidado73(a)||s.countries[b][1]-s.countries[a][1]),detalhe:k=>(convidado73(k)?'✉ Te convidou · ':'')+opiniao70(k)+' · apoio '+s.countries[k][1]+'%',botao:n=>n>1?'Montar giro por '+n+' países':'Preparar a viagem',ok:abrir})
}
const custo73=()=>mala73.rota.filter(i=>!convidado73(i)).length*2
function arrumarMala73(){
 const m=mala73,op=(k,v,t,sub='')=>'<button aria-pressed="'+(m[k]===v)+'" onclick="mala73.'+k+'='+JSON.stringify(v).replaceAll('"',"'")+';arrumarMala73()"><span>'+escapeText(t)+'</span>'+(sub?'<small>'+escapeText(sub)+'</small>':'')+'</button>',y=modal.scrollTop
 show('Preparar a viagem','<p><b>'+m.rota.map(i=>escapeText(cn(i))).join(' → ')+'</b>. '+(custo73()?'Custa R$ '+custo73()+' bi.':'Por conta de quem convidou.')+'</p><h3>O que você busca</h3><div class="opcoes73">'+Object.entries(METAS73).filter(([k])=>k!=='bloco'||blocos74().length).map(([k,t])=>op('meta',k,t)).join('')+'</div><h3>Quem vai junto</h3><div class="opcoes73">'+op('leva','','Só a equipe da Maya','Discreta e franca')+Object.entries(s.dev.staff).slice(0,6).map(([r,p])=>op('leva',r,p.name,roleName(r).split(' · ')[1])).join('')+'</div><h3>Presente</h3><div class="opcoes73">'+m.presentes.map((t,k)=>op('presente',k,t)).join('')+'</div>'+(m.guarda?btn('Guardar o preparo','guardaMala127()','gold wide'):btn('✈ Decolar','decolar73()','gold wide')+(m.comp?'':btn('📅 Marcar para outra data','marcaMala127()','wide')))+(m.comp?btn('Voltar','telaCal127()','link wide'):''))
 modal.scrollTop=y
}
function decolar73(){
 const m=mala73,c=custo73();if(!m?.rota.length)return
 if(!canPay(c))return toast('Faltam recursos no Tesouro.')
 transfer(-c);if(m.comp)decolou127();viagemEm73(m.rota.shift())
}
function viagemEm73(i){
 const m=mala73,leva=m.leva&&s.dev.staff[m.leva],q=quem68(i)
 viagens73().n++;delete vida().convites?.[i]
 const p=abrirPalco72({tipo:'viagem',i,titulo:cn(i),quem:q.nome,etapas:ETAPAS73,cor:corPais72(i),rotulo:'Clima',clima:clamp(34+s.countries[i][1]*.35-tension(i)*.15+(m.meta==='amizade'?4:0)+(m.comp?6:0)+(m.comp&&comps127().find(c=>c.id===m.comp)?.prep?4:0)),meta:m.meta,leva:leva?leva.name+', '+roleName(m.leva):'a equipe da Maya',presente:m.presentes[m.presente],
  cena:p=>['aeroporto','jantar','rua','sala','assinatura'][Math.min(p.turno,4)],livre:'Ou faça do seu jeito',aviso:'Voltar para casa agora? O anfitrião vai notar.',
  pedido:pedidoViagem73,ler:lerViagem73,reserva:reservaViagem73,acabar:acordoViagem73})
 Som.tocar('mes');falaPalco72('narra72','O avião presidencial pousa em '+cn(i)+'. '+(p.leva[0].toUpperCase()+p.leva.slice(1))+' desce logo atrás de você.')
 turnoPalco72('')
}
function pedidoViagem73(p,texto,tom){
 const k=p.turno+(texto?1:0),fim=k>=ETAPAS73.length
 return `Você dirige uma VIAGEM DE ESTADO ao vivo em um jogo. O presidente do Brasil está em ${cn(p.i)} com ${p.quem}. ${REGRAS}
ANFITRIÃO: ${JSON.stringify(papel60(p.i))}
O QUE O PRESIDENTE BUSCA: ${METAS73[p.meta]}. LEVOU: ${p.leva}. PRESENTE: ${p.presente}.
CLIMA (0 a 100): ${p.clima}. ESTADO DO JOGO: ${JSON.stringify(retrato())}
ATÉ AQUI: ${JSON.stringify(p.falas.slice(-12))}
${texto?'O PRESIDENTE ACABOU DE FAZER OU DIZER: '+JSON.stringify(texto)+(tom&&tom!=='livre'?' ('+tom+')':'')+'. Primeiro reaja a isso de verdade: agradou, ofendeu, surpreendeu, virou piada?':''}
${fim?'É O FIM DA VISITA. Conte como o anfitrião reage e o que ele topa assinar, conforme o clima. Clima abaixo de 40: ele não oferece quase nada.':'AGORA COMEÇA: '+ETAPAS73[k]+'. '+['Tapete, hino, clima, primeira impressão, imprensa olhando.','Comida típica, brinde, conversa de mesa, alguém inconveniente.','Algo inesperado e específico: microfone aberto, protesto, gafe de protocolo, convite estranho, ministro que falou demais, foto comprometedora. Precisa de reação rápida.','Só os dois. O anfitrião fala aberto o que quer e o que teme, e puxa o assunto que interessa.','Os papéis estão na mesa. Últimos ajustes, com uma cláusula que incomoda.'][k]}
Seja concreto, vivo e com humor. Detalhes inventados do lugar, cheiros, gente, protocolo.
Responda só com JSON: {"narracao":"1 ou 2 frases do que acontece","fala":"o que o anfitrião diz, 1 a 3 frases, com personalidade","clima":0${fim?',"acordo":{"titulo":"3 a 8 palavras","texto":"o que cada lado dá, 1 frase","tipo":"'+Object.keys(METAS73).join('|')+'"}':',"opcoes":[{"texto":"o que o presidente faz ou diz, em 1ª pessoa, até 16 palavras","tom":"seguro|ousado|arriscado"}]'}}
clima é a mudança causada pela última atitude, de -16 a 16.${fim?'':' 3 opções bem diferentes entre si.'}`
}
const opcoesLer72=(x,n=3)=>(Array.isArray(x)?x:[]).map(o=>({texto:limpo(o?.texto,170),tom:limpo(o?.tom,24)})).filter(o=>o.texto).slice(0,n)
function lerViagem73(r,p){
 const o=opcoesLer72(r.opcoes),x={narracao:limpo(r.narracao,420),fala:limpo(r.fala,480),clima:entre(r.clima,-16,16),opcoes:o}
 if(!x.fala&&!x.narracao)throw {code:'formato'}
 if(o.length<2)x.opcoes=RESERVA73[Math.min(4,p.turno+(p.falas.at(-1)?.[0]==='jogador'?1:0))].o
 const a=r.acordo;if(limpo(a?.titulo))x.acordo={titulo:limpo(a.titulo,90),texto:limpo(a.texto,240),tipo:Object.hasOwn(METAS73,a.tipo)?a.tipo:p.meta}
 return x
}
const RESERVA73=[
 {n:'Tapete estendido, banda desafinada e vento forte. As câmeras já estão ligadas.',f:'Bem-vindo! Fizeram boa viagem? Aqui o protocolo é longo, mas a comida compensa.',o:[{texto:'Aperto a mão com firmeza e elogio a recepção.',tom:'seguro'},{texto:'Quebro o protocolo e dou um abraço.',tom:'ousado'},{texto:'Faço uma piada sobre a banda.',tom:'arriscado'}]},
 {n:'O salão está cheio. Servem um prato típico que você nunca viu na vida.',f:'Esse é o prato da minha avó. Ninguém sai daqui sem repetir. E então, o que achou?',o:[{texto:'Repito e pergunto a receita.',tom:'seguro'},{texto:'Levanto e proponho um brinde aos dois povos.',tom:'ousado'},{texto:'Digo que no Brasil a gente faz melhor.',tom:'arriscado'}]},
 {n:'Um microfone ficou aberto e a imprensa ouviu você cochichar sobre o anfitrião.',f:'Parece que o país inteiro ouviu a sua opinião sobre mim. Quer repetir olhando nos meus olhos?',o:[{texto:'Peço desculpa na hora, em público.',tom:'seguro'},{texto:'Rio e digo que era um elogio mal traduzido.',tom:'ousado'},{texto:'Confirmo cada palavra.',tom:'arriscado'}]},
 {n:'As portas se fecham. Só vocês dois e um café forte.',f:'Sem assessor agora. Eu preciso mostrar resultado em casa. O que você consegue me dar de verdade?',o:[{texto:'Conto o que o Brasil pode oferecer e o que espera.',tom:'seguro'},{texto:'Pergunto primeiro do que ele tem medo.',tom:'ousado'},{texto:'Deixo claro que quem dita os termos sou eu.',tom:'arriscado'}]},
 {n:'Os papéis estão na mesa e a caneta também. Um assessor aponta uma cláusula estranha.',f:'É só um detalhe técnico. Assinamos?',o:[{texto:'Peço para ler a cláusula em voz alta.',tom:'seguro'},{texto:'Risco a cláusula e assino o resto.',tom:'ousado'},{texto:'Digo que ou é do meu jeito ou não tem acordo.',tom:'arriscado'}]}]
const sorteTom72=t=>({seguro:4,ousado:Math.random()<.62?10:-6,arriscado:Math.random()<.38?15:-13,'silêncio':-9,livre:3}[t]??2)
function reservaViagem73(p,texto,tom){
 const k=p.turno+(texto?1:0),c=texto?sorteTom72(tom):0,x=RESERVA73[Math.min(k,4)],reage=!texto?'':c>5?'O anfitrião ri alto e a comitiva relaxa. ':c>0?'O gesto cai bem. ':'O sorriso do anfitrião some por um segundo. '
 if(k>=5)return {clima:c,narracao:reage+'A visita chega ao fim.',fala:p.clima+c>=45?'Foi melhor do que eu esperava. Vamos colocar isso no papel.':'Agradeço a visita. Os nossos técnicos conversam depois.',opcoes:[],acordo:{titulo:METAS73[p.meta]+' com '+cn(p.i),texto:'Os dois países assinam um compromisso de cooperação.',tipo:p.meta}}
 return {clima:c,narracao:reage+x.n,fala:x.f,opcoes:x.o}
}
function acordoViagem73(p,r){
 pintarPalco72()
 if(p.cedo)return saldoViagem73(p,null)
 const a=r.acordo||{titulo:METAS73[p.meta]+' com '+cn(p.i),texto:'Compromisso de cooperação entre os dois países.',tipo:p.meta};p.acordo=a
 if(p.clima<40)return finalPalco72('<p>'+escapeText(p.quem)+' não quis assinar nada. O clima não ajudou.</p>'+btn('Embarcar de volta','saldoViagem73(palco72,null)','gold wide'))
 finalPalco72('<div class="papel73"><small>Acordo na mesa</small><strong>'+escapeText(a.titulo)+'</strong><p>'+escapeText(a.texto)+'</p><p><b>'+efeitoAcordo73(a.tipo,p.i,true)+'</b></p></div>'+btn('Assinar','saldoViagem73(palco72,palco72.acordo)','gold wide')+(p.pediuMais?'':btn('Pedir mais · '+Math.min(90,p.clima)+'% de chance','pedirMais73()','wide'))+btn('Sair sem assinar','saldoViagem73(palco72,null)','link wide'))
}
function pedirMais73(){
 const p=palco72,deu=Math.random()*100<Math.min(90,p.clima);p.pediuMais=true;p.dobro=deu;p.clima=clamp(p.clima+(deu?2:-14))
 falaPalco72('eu72','Isso ainda é pouco para o Brasil.');falaPalco72('outro72',deu?'Você é osso duro, hein? Está bem. Mas a foto eu escolho.':'Aí você já está abusando da minha hospitalidade.',p.quem);Som.tocar(deu?'vitoria':'alerta');acordoViagem73(p,{acordo:p.acordo})
}
// Efeito real de cada tipo. Com mostrar=true, só descreve.
function efeitoAcordo73(tipo,i,mostrar=false,dobro=false){
 const x=dobro||palco72?.dobro?2:1
 if(tipo==='bloco'&&!blocos74().some(b=>!b.m.includes(i)))tipo='amizade'
 if(tipo==='base'&&foreignSite(i))tipo='defesa'
 if(tipo==='defesa'&&pact(i,1))tipo='amizade'
 if(mostrar)return {amizade:'Apoio +'+6*x+' e tensão −'+8*x,comercio:'PIB +'+String(.3*x).replace('.',',')+' e livre comércio em vigor',defesa:'Defesa mútua em vigor'+(x>1?' e prontidão +5':''),ciencia:'Ciência +'+6*x,base:'Base brasileira com '+(2*x)+' divisões por 12 meses',bloco:cn(i)+' entra em um bloco brasileiro'}[tipo]
 const w=world(),t=j=>{if(!pact(i,j))w.treaties.push({i,j})}
 if(tipo==='amizade'){s.countries[i][1]=clamp(s.countries[i][1]+6*x);s.safety.tension[i]=clamp(tension(i)-8*x)}
 if(tipo==='comercio'){s.gdp=round(Math.min(12,s.gdp+.3*x));s.countries[i][3]=s.m;t(0)}
 if(tipo==='defesa'){t(1);if(x>1)s.dev.readiness=s.dev.readiness.map(n=>clamp(n+5))}
 if(tipo==='ciencia'){s.science=clamp(s.science+6*x);t(3)}
 if(tipo==='base')defense().sites.push({i,capacity:2*x,end:s.m+12})
 if(tipo==='bloco'){const b=blocos74().find(b=>!b.m.includes(i));entrarBloco74(b,[i])}
}
function saldoViagem73(p,a){
 const i=p.i,d=Math.round((p.clima-48)/5),n=cn(i)
 p.pronto=true
 if(a)efeitoAcordo73(a.tipo,i,false,p.dobro)
 s.countries[i][1]=clamp(s.countries[i][1]+d);s.safety.tension[i]=clamp(tension(i)-d)
 s.a[5]=clamp(s.a[5]+(p.clima>=62?2:p.clima<30?-2:0));if(p.clima>=75)s.a[0]=clamp(s.a[0]+1)
 const momento=p.falas.filter(f=>f[0]==='jogador').map(f=>f[1]).at(2)||p.falas.find(f=>f[0]==='jogador')?.[1]||'',t='Viagem de Estado a '+n+': clima '+climaNome72(p.clima).toLowerCase()+(a?', com acordo assinado ('+a.titulo+')':', sem acordo')+'.'
 if(a)marco115('mundo','Assina com '+n+': '+a.titulo,2);visit46(i);remember37(i,d>0?2:d<0?-2:0,t);if(a)vida().acertos=[...(vida().acertos||[]),'Visitou '+n+' e assinou: '+a.titulo].slice(-20)
 vida().memoria[i]=[t+(momento?' Ele não esqueceu quando o presidente disse ou fez: '+momento.slice(0,120):''),...(vida().memoria[i]||[])].slice(0,30)
 recordNews(a?'Acordo com '+n:'Visita a '+n,t,'country'+i,'Política');Diretor.notar('O presidente voltou de uma '+t+(momento?' Momento que repercutiu: “'+momento.slice(0,160)+'”':''),true)
 const fala=p.falas.filter(f=>f[0]!=='jogador'&&f[0]!=='cena').at(-1)?.[1];if(fala)publicar68(i,p.clima>=62?'Recebemos o presidente do Brasil. '+fala:fala,d,-d,'Recebeu o presidente do Brasil em visita de Estado')
 if(d<-3)semear('A visita a '+n+' terminou mal: '+momento.slice(0,120),5,n)
 Som.tocar(p.clima>=62?'vitoria':'mes');persist()
 const prox=mala73?.rota[0]
 finalPalco72('<h3>'+(p.clima>=80?'Visita histórica':p.clima>=62?'Boa visita':p.clima>=42?'Visita morna':'Desastre diplomático')+'</h3><p>'+escapeText(t)+'</p><p>Apoio de '+escapeText(n)+' '+signed(d)+(d?' · tensão '+signed(-d):'')+'</p>'+(prox!=null?btn('Seguir para '+escapeText(cn(prox)),'viagemEm73(mala73.rota.shift())','gold wide')+btn('Voltar para casa','fecharPalco72()','link wide'):btn('Voltar para casa','fecharPalco72()','gold wide')))
}
