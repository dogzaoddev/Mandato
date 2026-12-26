// Países com plano próprio. Cada um persegue um objetivo secreto, faz alianças, pressiona e pode atacar.
const planos64=()=>vida().planos??={}
const eixos64=()=>vida().eixos??=[]
const exige64=()=>vida().exige??={}
const POTENCIAS64=['USA','CHN','RUS','ARG','VEN','FRA','GBR','IND','BOL','PRY']
const MODELOS64=[
 [['Virar o país mais respeitado da região sem disparar um tiro',['Oferecer ajuda aos vizinhos','Sediar uma cúpula','Ocupar o lugar do Brasil nas negociações']],['Montar um bloco comercial que não dependa do Brasil',['Sondar parceiros em segredo','Assinar o primeiro acordo','Baixar tarifas só para o bloco']]],
 [['Tirar o Brasil do comando da região',['Culpar o Brasil pelos próprios problemas','Juntar vizinhos insatisfeitos','Fechar mercados aos produtos brasileiros']],['Recuperar o orgulho nacional às custas do Brasil',['Reabrir uma disputa antiga','Fazer exercícios na fronteira','Exigir uma compensação']]],
 [['Lucrar com a instabilidade brasileira',['Atrair empresas que estão no Brasil','Comprar terras e portos','Cobrar caro por apoio']],['Ficar bem com todos até saber quem vence',['Negociar com os dois lados','Vender informação','Escolher o lado mais forte']]],
 [['Ganhar território e recursos pela força',['Modernizar o exército','Testar a reação de Brasília','Dar um ultimato']],['Cercar o Brasil com bases aliadas',['Espionar as forças brasileiras','Fechar um pacto militar','Pressionar a fronteira']]]]
function atores64(){
 const p=planos64(),vivos=Object.keys(p).map(Number).filter(i=>!annexed(i))
 const tensos=neighbors.map((_,i)=>i).filter(i=>!annexed(i)&&tension(i)>=35).sort((a,b)=>tension(b)-tension(a)).slice(0,4)
 return [...new Set([...vivos,...tensos,...POTENCIAS64.map(paisDe).filter(i=>i>=0&&!annexed(i))])].slice(0,9)
}
function criarPlano64(i,objetivo,passos,alvo='brasil',motivo=''){
 planos64()[i]={obj:objetivo,passos,passo:0,alvo,motivo,desde:s.m,sabe:0,agiu:s.m-1}
}
function planosReserva64(){
 for(const i of atores64())if(!planos64()[i]){const [o,p]=pick(MODELOS64[profile46(i)]||MODELOS64[2]);criarPlano64(i,o,p)}
}
let planejando64=false
async function planejar64(){
 if(planejando64||!s.vida)return
 const faltam=atores64().filter(i=>!planos64()[i])
 if(!faltam.length)return
 if(!IA.viva())return planosReserva64()
 planejando64=true;const jogo=s
 try{
  const r=await IA.json(`Você cria a estratégia secreta de governos em um jogo de política mundial. ${REGRAS}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
GOVERNOS: ${JSON.stringify(faltam.map(i=>({pais:neighbors[i][0],nome:cn(i),lider:who37(i),perfil:profiles46[profile46(i)],apoio_ao_brasil:s.countries[i][1],tensao:tension(i),pib_pct:s.countries[i][0]})))}
Dê a cada governo um objetivo próprio, concreto e diferente dos outros. Alguns querem algo do Brasil, outros têm rixa entre si, alguns querem ser amigos por interesse. Nem todos são inimigos. O governo brasileiro é avaliado pelo que faz: os primeiros passos são de conhecer, sondar e se aproximar, e só o último pode endurecer, se o Brasil der motivo.
Responda só com JSON: {"planos":[{"pais":"código","objetivo":"1 frase","motivo":"por que quer isso, 1 frase","alvo":"brasil ou código de outro país","passos":["3 passos, do mais discreto ao mais ousado"]}]}`,60000)
  if(s!==jogo)return
  for(const p of Array.isArray(r.planos)?r.planos:[]){
   const i=paisDe(p?.pais),passos=(Array.isArray(p?.passos)?p.passos:[]).map(t=>limpo(t,110)).filter(Boolean).slice(0,4),j=paisDe(p?.alvo)
   if(faltam.includes(i)&&limpo(p.objetivo)&&passos.length>1)criarPlano64(i,limpo(p.objetivo,170),passos,j>=0&&j!==i?j:'brasil',limpo(p.motivo,170))
  }
 }catch{}finally{planejando64=false}
 if(s===jogo){planosReserva64();persist()}
}
const planosIA64=()=>Object.entries(planos64()).filter(([i])=>!annexed(+i)).map(([i,p])=>({pais:neighbors[i][0],nome:cn(+i),lider:who37(+i).split(' · ')[0],voz_do_lider:jeito99(+i),quer:p.obj,alvo:p.alvo==='brasil'?'Brasil':cn(p.alvo),passo_atual:p.passos[Math.min(p.passo,p.passos.length-1)],passo:p.passo+1+' de '+p.passos.length,apoio_ao_brasil:s.countries[i][1],tensao:tension(+i),exigencia_aberta:exige64()[i]?.texto}))
const planoDe64=i=>{const p=planos64()[i];return p?' PLANO SECRETO DO SEU GOVERNO: '+p.obj+' Passo atual: '+p.passos[Math.min(p.passo,p.passos.length-1)]+'. Persiga isso na conversa sem confessar. Só deixe escapar por deslize, raiva ou confiança alta.'+(exige64()[i]?' VOCÊ FEZ UMA EXIGÊNCIA E ESPERA RESPOSTA: '+exige64()[i].texto:''):''}
const eixoDe64=i=>eixos64().find(e=>e.m.includes(i))
function aliar64(i,j,nome,contra){
 const e=eixoDe64(i)||eixoDe64(j)
 if(e){for(const n of [i,j])if(!e.m.includes(n)&&e.m.length<6&&!eixoDe64(n))e.m.push(n);if(contra)e.contra=true}
 else if(eixos64().length<5)eixos64().push({nome:limpo(nome,40)||'Pacto '+cn(i)+' e '+cn(j),m:[i,j],contra:!!contra,em:s.m})
}
// Uma exigência de cada vez, com folga entre elas. Uma potência é pressionada menos vezes.
const exigeDemais64=()=>meses123()<CALMA123||Object.keys(exige64()).length>0||s.m-(vida().exigiu??-9)<(potencia()?5:3)
const podeAtacar64=i=>!defense().war&&!s.fora&&!annexed(i)&&!allied(i)&&!(defense().truce[i]>s.m)&&s.m>=4
// Uma jogada de cada vez. O efeito é do jogo, a história é da IA.
function jogada64(m){
 const i=paisDe(m?.pais),p=planos64()[i],texto=limpo(m?.texto,230)
 if(i<0||annexed(i)||enemy(i)||!texto||falaDeRombo(texto+' '+m.fala)||semMotivo70(i,texto+' '+m.fala))return
 // Sem motivo dado por este governo, ninguém pressiona o Brasil.
 if(!motivo70(i)){if(['chantagem','ultimato','sancao','exercicio'].includes(m.acao)||m.acao==='guerra'&&paisDe(m.com)<0)return;m.contra_brasil=false}
 let acao=m.acao;const j=paisDe(m.com),mexe=(a,t)=>{s.countries[i][1]=clamp(s.countries[i][1]+a);s.safety.tension[i]=clamp(tension(i)+t)}
 if(['chantagem','ultimato','guerra'].includes(acao)&&(s.fora||exige64()[i]||enemy(i)||exigeDemais64()))acao='exercicio'
 // Ninguém ataca do nada: primeiro vem o ultimato, e só com a relação já ruim.
 if(acao==='guerra')acao=j>=0?'conflito':'ultimato'
 if(acao==='ultimato'&&(tension(i)<50||!podeAtacar64(i)))acao=tension(i)<35?'exercicio':'chantagem'
 if(['acordo','convite'].includes(acao)&&!chega123(i))acao='publico'
 let publico=true
 if(acao==='alianca'&&j>=0&&j!==i&&!annexed(j)){aliar64(i,j,m.nome_do_bloco,m.contra_brasil===true);if(m.contra_brasil===true)for(const n of [i,j])s.safety.tension[n]=clamp(tension(n)+4)}
 else if(acao==='romper'){const e=eixoDe64(i);if(e){e.m=e.m.filter(n=>n!==i);if(e.m.length<2)eixos64().splice(eixos64().indexOf(e),1)}}
 else if(acao==='acordo'&&!s.fora){mexe(2,-3);guardarProposta(i,{titulo:limpo(m.exigencia,90)||'Acordo com '+cn(i),custo_bi:entre(m.preco_bi,0,12),apoio:6,tensao:-6,empresarios:1})}
 else if(acao==='convite'&&!s.fora){mexe(1,-2);guardarProposta(i,{titulo:limpo(m.exigencia,90)||'Visita a '+cn(i),custo_bi:0,apoio:5,tensao:-5,convite:1})}
 else if(acao==='chantagem'||acao==='ultimato')exigir64(i,acao,limpo(m.exigencia,220)||texto,entre(m.preco_bi,0,40),entre(m.prazo_meses,1,4)||2)
 else if(acao==='sancao'){mexe(-6,5);apply([0,-1,-3,0,0,0,-1,0,-.1],'Sanção · '+cn(i))}
 else if(acao==='exercicio')mexe(-2,7)
 else if(acao==='conflito'&&j>=0&&j!==i&&!annexed(j)&&!enemy(j)&&!world().wars.some(c=>c.stage&&[c.a,c.b].some(n=>n===i||n===j))&&world().wars.filter(c=>c.stage).length<2)world().wars.push({a:i,b:j,stage:1,age:0,cause:limpo(m.exigencia,60)||'Disputa territorial',heat:68,decision:-1,updated:world().seconds})
 else if(acao==='espionagem'||acao==='secreto'){
  publico=Math.random()*100<25+s.budget[6]*6
  if(acao==='espionagem'){s.security=clamp(s.security-2);mexe(0,2)}
  if(publico&&p){p.sabe=Math.min(2,p.sabe+1);receber(-4,'Pegamos um movimento de '+cn(i)+' que era para ser escondido. '+texto);publicar68(i,'',0,2,texto).tipo='Espionagem descoberta'}
 }
 if(p){p.agiu=s.m;if(m.passo_concluido===true&&p.passo<p.passos.length)p.passo++;if(p.passo>=p.passos.length){fato(cn(i)+' alcançou o que queria: '+p.obj);p.fim=true}}
 if(!publico)return
 remember37(i,['alianca','acordo'].includes(acao)?1:['publico','convite','secreto','romper','conflito'].includes(acao)?0:-1,texto)
 if(acao!=='espionagem'&&acao!=='secreto'){recordNews(cn(i),texto,'country'+i,'Mundo Vivo');fato(cn(i)+': '+texto);const c=cupula()[0];if(c?.i===i&&c.q){c.tipo={alianca:'Acordo',romper:'Rompimento',acordo:'Acordo',chantagem:'Exigência',ultimato:'Ultimato',sancao:'Sanção',exercicio:'Militar',conflito:'Guerra'}[acao]||c.tipo;[c.a,c.n]={acordo:[2,-3],sancao:[-6,5],exercicio:[-2,7],chantagem:[0,5],ultimato:[0,10]}[acao]||[0,0];torcida68(c)}}
 const fala=limpo(m.fala,600)
 if(fala){reagir61(i,fala,...({acordo:[2,-3],sancao:[-6,5],exercicio:[-2,7],chantagem:[0,5],ultimato:[0,10]}[acao]||[0,0]),texto)}
 return acao
}
function exigir64(i,tipo,texto,preco,meses){
 vida().exigiu=s.m;exige64()[i]={tipo,texto,preco,ate:s.m+meses}
 s.safety.tension[i]=clamp(tension(i)+(tipo==='ultimato'?10:5));Som.tocar('alerta')
 receber(i,(tipo==='ultimato'?'Este é um ultimato. ':'')+texto+(preco?' O valor é de R$ '+preco+' bi.':'')+' Espero a sua resposta até '+date(s.m+meses)+'.',true,'urgente')
}
function cartaoExige64(i){
 const e=exige64()[i]
 return e&&!s.fora?'<div class="acordo60 '+(e.tipo==='ultimato'?'ultimato64':'')+'"><small>'+(e.tipo==='ultimato'?'Ultimato':'Exigência')+' de '+escapeText(cn(i))+' · até '+date(e.ate)+'</small><b>'+escapeText(e.texto)+'</b><span>'+(e.preco?'Custa R$ '+e.preco+' bi. ':'')+(e.tipo==='ultimato'?'Recusar pode acabar em guerra.':'Recusar piora a relação.')+'</span><div>'+btn('Ceder','ceder64('+i+')')+btn('Recusar','recusar64('+i+')')+'</div></div>':''
}
const faixaExige64=()=>Object.keys(exige64()).map(i=>btn('<b>'+(exige64()[i].tipo==='ultimato'?'⚠ Ultimato':'Exigência')+' · '+escapeText(cn(+i))+'</b><br><small>Responder até '+date(exige64()[i].ate)+'</small>','chat37('+i+')','card exige64')).join('')
function ceder64(i){
 const e=exige64()[i];if(!e)return
 if(!canPay(e.preco))return toast('Faltam recursos no Tesouro.')
 delete exige64()[i];const p=planos64()[i];if(p&&p.passo<p.passos.length)p.passo++
 s.countries[i][1]=clamp(s.countries[i][1]+8);s.safety.tension[i]=clamp(tension(i)-18)
 respond('Brasil cede a '+cn(i),[-e.preco,-1,0,0,e.tipo==='ultimato'?-4:-2,-2,-2,0,0],{text:'O governo aceitou a exigência de '+cn(i)+': '+e.texto})
 semear('Você cedeu à exigência de '+cn(i)+' ('+e.texto+'). Outros países perceberam que pressão funciona',4,cn(i))
 Diretor.notar('O Brasil cedeu à exigência de '+cn(i)+': '+e.texto,true)
 note37(i,'O Brasil aceita.',true);persist();responder60(i,'O Brasil aceita.')
}
function recusar64(i){
 const e=exige64()[i];if(!e)return
 delete exige64()[i];s.countries[i][1]=clamp(s.countries[i][1]-5);s.safety.tension[i]=clamp(tension(i)+(e.tipo==='ultimato'?14:8))
 s.a[3]=clamp(s.a[3]+2);s.a[0]=clamp(s.a[0]+1)
 Diretor.notar('O Brasil recusou '+(e.tipo==='ultimato'?'o ultimato':'a exigência')+' de '+cn(i)+': '+e.texto,true)
 note37(i,'O Brasil não aceita.',true)
 if(e.tipo==='ultimato'&&decideGuerra64(i,e))return
 semear('Você recusou '+(e.tipo==='ultimato'?'o ultimato':'a exigência')+' de '+cn(i)+' e ele guardou rancor',5,cn(i))
 persist();responder60(i,'O Brasil não aceita.')
}
// Blefe ou guerra? Depende da tensão, dos aliados dele e da prontidão do Brasil.
function chanceGuerra64(i){
 const e=eixoDe64(i),amigos=neighbors.filter((_,n)=>allied(n)).length
 return Math.max(5,Math.min(85,tension(i)-28+(e?.contra?e.m.length*6:0)+(profile46(i)===3?12:0)-s.dev.readiness[0]/4-amigos*3+(s.dif==='dificil'?8:s.dif==='facil'?-12:0)))
}
function decideGuerra64(i,e){
 if(!podeAtacar64(i)||Math.random()*100>=chanceGuerra64(i))return false
 invadir64(i,e?.texto||'');return true
}
function invadir64(i,motivo){
 const d=defense(),w=world(),c=d.land[i]||0
 if(foreignSite(i))withdrawBase(i)
 w.treaties=w.treaties.filter(t=>t.i!==i);w.members=w.members.filter(n=>n!==i);delete s.dev.pacts[i];delete exige64()[i];delete vida().propostas[i]
 s.countries[i][1]=0;s.safety.tension[i]=100;s.a[5]=clamp(s.a[5]+5);s.a[0]=clamp(s.a[0]+4)
 d.war={i,seconds:0,round:0,control:c,start:c,loss:0,helpers:[],lados:{},defesa:true,invasao:18,last:cn(i)+' atacou o Brasil. Tropas inimigas cruzaram a fronteira.',power:Math.round(30+w.stability[i]/2)}
 const e=eixoDe64(i);if(e?.contra)for(const n of e.m)if(n!==i&&!annexed(n)&&!allied(n))d.war.lados[n]='inimigo'
 headline('Brasil sob ataque • '+cn(i),d.war.last,'O que o governo vai fazer agora?')
 remember37(i,-5,'Atacou o Brasil');reportArmy(cn(i)+' atacou o Brasil');semear(cn(i)+' atacou o Brasil em '+date(s.m),9,cn(i))
 Diretor.notar(cn(i)+' atacou o Brasil de surpresa.'+(motivo?' O estopim: '+motivo:''),true);Som.tocar('guerra');setTimeout(()=>scene40(2,cn(i)),60)
 persist()
 const jogo=s,abrir=()=>{if(s!==jogo||defense().war?.i!==i||defense().war.cena||document.body.classList.contains('opening'))return;if(modal.open)return setTimeout(abrir,1500);exit52(false);narrar62()}
 if(modal.open&&modal.querySelector('.handset'))modal.close()
 setTimeout(abrir,900)
}
let ultimoMundo64=0,movendo64=false
async function moverMundo64(){
 if(movendo64)return
 if(!Object.keys(planos64()).length)return planejar64()
 const pausa=Math.max(100,(IA.cfg.ritmo||150))*1000
 if(!IA.viva())return moverReserva64()
 if(Date.now()-ultimoMundo64<pausa)return
 movendo64=true;ultimoMundo64=Date.now();const jogo=s
 try{
  const r=await IA.json(`Você joga por todos os governos estrangeiros em um jogo de política mundial. Cada um persegue o próprio plano e reage ao que o Brasil faz. ${REGRAS}
PLANOS SECRETOS: ${JSON.stringify(planosIA64())}
BLOCOS QUE JÁ EXISTEM: ${JSON.stringify(eixos64().map(e=>({nome:e.nome,membros:e.m.map(n=>neighbors[n][0]),contra_o_brasil:e.contra})))}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
LEMBRANÇAS LIGADAS: ${JSON.stringify(lembrar62(planosIA64().map(p=>p.nome).join(' '),5))}
Escolha de 1 a 3 governos para agir agora, de preferência quem está há mais tempo parado, e faça cada um dar um passo coerente do próprio plano. Varie: nem tudo é contra o Brasil.
Ações: alianca (com outro país), romper (sai do bloco), convite (visita, cúpula ou evento com o presidente, com o título em "exigencia"), acordo (oferta boa ao Brasil), chantagem (exige algo do Brasil), ultimato (exige sob ameaça de guerra, só com tensão alta), sancao, exercicio (militar), conflito (contra outro país, em "com"), espionagem, secreto (passo escondido), publico (ação aberta qualquer).
Responda só com JSON: {"movimentos":[{"pais":"código","acao":"","com":"código ou vazio","contra_brasil":false,"nome_do_bloco":"","texto":"o que o governo fez, 1 frase concreta","fala":"declaração pública do líder, ou vazio se foi escondido","exigencia":"o que quer do Brasil, em 1 frase, se for chantagem, ultimato ou acordo","preco_bi":0,"prazo_meses":2,"passo_concluido":false}]}
No máximo uma exigência ao Brasil por vez.`,60000)
  if(s!==jogo)return
  let pediu=Object.keys(exige64()).length
  for(const m of (Array.isArray(r.movimentos)?r.movimentos:[]).slice(0,3)){
   if(!m||typeof m!=='object')continue
   if(['chantagem','ultimato'].includes(m.acao)&&pediu++>1)continue
   jogada64(m)
  }
  persist();atualizarTopo()
 }catch{}finally{movendo64=false}
}
function moverReserva64(){
 planosReserva64()
 if(Math.random()<.45)return
 const i=pick(atores64().filter(n=>planos64()[n]&&!enemy(n)));if(i==null)return
 const p=planos64()[i],t=tension(i),outro=pick(atores64().filter(n=>n!==i&&!enemy(n)))
 const a=t>65?pick(['ultimato','exercicio','sancao']):t>40?pick(['chantagem','exercicio','espionagem','alianca']):abertura70()?pick(['acordo','convite','alianca']):pick(['alianca','acordo','convite','secreto'])
 const T={ultimato:['Governo exige que o Brasil recue e dá prazo.','Exigimos uma compensação e um pedido público de desculpas.'],chantagem:['Governo condiciona o comércio a uma ajuda brasileira.','Queremos crédito brasileiro para manter os contratos.'],convite:['Governo convida o presidente do Brasil para uma visita de Estado.','Visita de Estado a '+cn(i)],acordo:['Governo propõe uma aproximação com o Brasil.','Acordo de cooperação e crédito'],exercicio:['Forças armadas fazem manobras perto da rota brasileira.',''],sancao:['Governo sobretaxa produtos brasileiros.',''],espionagem:['Agentes tentaram acessar documentos do governo brasileiro.',''],secreto:[p.passos[Math.min(p.passo,p.passos.length-1)]+'.',''],alianca:['Governo fecha um pacto com '+cn(outro)+'.','']}[a]
 jogada64({pais:neighbors[i][0],acao:a,com:a==='alianca'?neighbors[outro][0]:'',contra_brasil:t>50,texto:T[0],exigencia:T[1],preco_bi:['chantagem','ultimato','acordo'].includes(a)?4+Math.floor(Math.random()*9):0,prazo_meses:2,passo_concluido:Math.random()<.35})
}
function planosMes64(){
 for(const [k,e] of Object.entries(exige64())){
  const i=+k
  if(annexed(i)||enemy(i)||s.fora){delete exige64()[k];continue}
  if(s.m<=e.ate)continue
  delete exige64()[k];s.countries[i][1]=clamp(s.countries[i][1]-6);s.safety.tension[i]=clamp(tension(i)+12)
  Diretor.notar('O prazo dado por '+cn(i)+' venceu sem resposta do Brasil: '+e.texto,true)
  if(e.tipo==='ultimato'){if(!decideGuerra64(i,e)){recordNews(cn(i),'O prazo do ultimato passou e '+cn(i)+' recuou. Era blefe.','country'+i,'Mundo Vivo');fato(cn(i)+' blefou no ultimato')}}
  else apply([0,-1,-2,0,0,0,-1,0,-.1],'Pressão de '+cn(i))
 }
 // Plano cumprido ou velho dá lugar a outro.
 for(const [k,p] of Object.entries(planos64()))if(p.fim||s.m-p.desde>30||annexed(+k))delete planos64()[k]
 if(Object.keys(planos64()).length<6)planejar64()
 moverMundo64()
}
// O que a inteligência brasileira sabe.
function telaPlanos(){
 const v=vida(),p=Object.entries(planos64()).filter(([i])=>!annexed(+i)).sort((a,b)=>tension(+b[0])-tension(+a[0]))
 show('O que os países querem','<p>Todo governo tem um plano. A ABIN descobre aos poucos, e um orçamento maior de inteligência ajuda.</p>'+
 (eixos64().length?'<h3>Blocos e pactos</h3>'+eixos64().map(e=>'<article class="'+(e.contra?'contra64':'')+'"><b>'+escapeText(e.nome)+'</b><p>'+e.m.map(n=>escapeText(cn(n))).join(', ')+(e.contra?' · contra o Brasil':'')+'</p></article>').join(''):'')+
 '<h3>Governos</h3>'+(p.map(([i,x])=>'<article><div class="row"><b>'+escapeText(cn(+i))+'</b><small>tensão '+tension(+i)+'%</small></div><p>'+(x.sabe?escapeText(x.obj):'Intenção desconhecida.')+'</p>'+(x.sabe>1?'<p><small>Agora: '+escapeText(x.passos[Math.min(x.passo,x.passos.length-1)])+'</small></p>':'')+(x.sabe<2&&!s.fora?btn(x.sabe?'Descobrir o próximo passo · 2 bi':'Investigar · 2 bi','investigar64('+i+')',v.investigou===s.m?'link':'wide'):'')+'</article>').join('')||'<p>Os analistas ainda estão montando os dossiês.</p>'))
}
function investigar64(i){
 const v=vida(),p=planos64()[i]
 if(v.investigou===s.m)return toast('A equipe já está em uma investigação neste mês.')
 if(!p||!canPay(2))return toast('Faltam recursos no Tesouro.')
 transfer(-2);v.investigou=s.m
 if(Math.random()*100<45+s.budget[6]*6+s.safety.agents.length*3){p.sabe++;fato('A ABIN descobriu o que '+cn(i)+' quer: '+p.obj);persist();telaPlanos();toast('A ABIN conseguiu.')}
 else{s.safety.tension[i]=clamp(tension(i)+6);remember37(i,-1,'Descobriu espionagem brasileira');Diretor.notar(cn(i)+' descobriu que o Brasil estava espionando.',true);persist();telaPlanos();toast(cn(i)+' percebeu e está furioso.')}
}
