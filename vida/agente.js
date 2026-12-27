// A Maya como agente: “pede pro ministro me chamar”, “avisa minha mãe”, “marca um jantar com a Bia”.
// O que ela promete acontece: a pessoa certa escreve logo depois, sabendo do recado.
const VERBO129='pede|peca|pedir|pecam|manda|mande|mandar|fala|fale|falar|diz|diga|dizer|avisa|avise|avisar|chama|chame|chamar|faz|faca|bota|coloca|solicita|solicite|cobra|cobre|cobrar|quero que|preciso que|queria que|ve se|pergunta|pergunte|liga|ligue|ligar'
const MECHAMA129=/\b(me (chama|chamar|chame|chamem|chamarem|liga|ligar|ligue|liguem|ligarem|procura|procurar|procure|procurem|responda|responder|retorna|retornar|retorne|escreve|escrever|escreva)|me (manda|mandar|mande|mandem) (uma |um )?(mensagem|msg|zap|oi|alo|whats\w*)|(falar|fale|falem|conversar|converse|conversem) comigo|(entrar|entra|entre|entrem) em contato|(vir|venha|venham|vem) (aqui|ca|ate|no|falar|me ver))\b/
const QUERFALAR129=/\b(quero|preciso|queria|precisava|tenho que|gostaria de) (urgente(mente)? )?(falar|conversar|trocar uma ideia)\b.*?\bcom\b/
const CHAMAR129=/^(?:(?:maya|oi|ei|ok|certo|entao|ah|e|por favor|pfv|agora|urgente|pode|consegue|da para) )*(?:me )?(chama|chame|chamar|convoca|convoque|convocar|reune|reuna|reunir|aciona|acione|localiza|localize|poe|passa|coloca|liga|ligue|ligar|traz|traga)\b/
const RECADO129=/^(?:(?:maya|oi|ei|ok|certo|entao|ah|e|por favor|pfv|agora|urgente|pode|consegue|da para) )*(avisa|avise|avisar|fala|fale|falar|diz|diga|dizer|pede|peca|pedir|manda|mande|mandar|cobra|cobre|cobrar|pergunta|pergunte|perguntar|agradece|agradeca|agradecer|responde|responda)\b/
const MARCAR129=/\b(marca|marcar|marque|agenda|agendar|agende|combina|combinar|combine|organiza|organizar|organize|convida|convidar|convide)\b/
const NAO129=/\bnao (quero|precisa|preciso|deixa|deixe|chama|chame|fala|fale|pede|peca|avisa|avise|manda|marca)\b/
const PASTAS129=[[/defesa/,'m0'],[/seguranca|justica/,'m1'],[/educacao/,'m2'],[/tecnologia|ciencia/,'m3'],[/saude/,'m4'],[/espac\w+/,'m5'],[/inteligencia/,'m6'],[/energia|minas/,'m7']]
const FAMILIA129=[[/\bma(e|mae)\b/,['mae']],[/\bpa(i|pai)\b/,['pai']],[/\birm(a|ao|as|aos)\b/,['irma']],[/\b(esposa|marido|mulher)\b/,['conjuge']],[/\bnamorad[oa]\b/,['namoro','ficando']],[/\bnoiv[oa]\b/,['noivo']],[/\bfilh[oa]s?\b|\bcriancas\b/,['filho']],[/\bnet[oa]s?\b/,['neto']],[/\bcunhad[oa]\b/,['cunhado']],[/\bex\b/,['ex','exn']]]
// ---- Quem é a pessoa citada ----
let notaAlvo129=''
function alvos129(n){
 const A=[],V=vivos95(),poe=(i,pos,fim)=>{if(i!=null&&i!==-5)A.push([pos,fim,i])},acha=(r,f)=>{for(const m of n.matchAll(new RegExp(r.source,'g')))f(m)}
 notaAlvo129=''
 // Família pelo parentesco.
 for(const [r,rel] of FAMILIA129)acha(r,m=>{const w=m[0].replace(/s$/,''),l=V.filter(([f])=>rel.includes(f.rel)),g=l.filter(([f])=>/s$|crianc/.test(m[0])||normalize(rotulo95(f)).split(/[^a-z]+/).includes(w));for(const [,i] of g.length?g:rel[0]==='irma'||rel[0]==='filho'?[]:l)poe(i,m.index,m.index+m[0].length)})
 acha(/\b(a|minha) familia\b|\btodo mundo la de casa\b/,m=>{for(const [f,i] of V)if(!ehEx95(f)&&f.rel!=='amigo')poe(i,m.index,m.index+m[0].length)})
 // Pastas e cargos.
 const cargo=/\b(ministr|secretari)/.test(n)
 for(const [r,c] of PASTAS129)acha(new RegExp((cargo?'\\b':'\\b(?:o|a|pro|pra|ao) d[aeo] ')+'(?:'+r.source+')\\b'),m=>{if(s.dev?.staff?.[c])poe(idMinistro(c),m.index,m.index+m[0].length);else notaAlvo129='O cargo de Ministério '+PASTA104[+c[1]]+' está VAGO, não há quem chamar.'})
 if(cargo)acha(/\b(economia|fazenda|financas|planejamento|relacoes exteriores|itamaraty)\b/,m=>{poe(-1,m.index,m.index+m[0].length);notaAlvo129='Neste governo não há Ministério dessa área: quem cuida é '+nome126(-1)+', da Casa Civil. Diga isso.'})
 if(!A.some(a=>ministro62(a[2])||a[2]===-1))acha(/\b(os (meus )?ministros|ministerio todo|(o )?gabinete todo|todos os ministros)\b/,m=>poe(-6,m.index,m.index+m[0].length))
 acha(/\b(os|todos os) governadores\b/,m=>poe(-7,m.index,m.index+m[0].length))
 for(const [r,i] of [[/\bcasa civil\b/,-1],[/\b(o |pro |ao )general\b|\balto comando\b|\bexercito\b|\bforcas armadas\b/,-2],[/\babin\b/,-4],[/\bvice\b/,monarquia()?null:ID116],[/\bpresidente do (meu )?partido\b/,IP116],[/\badvogad[oa]\b/,-34]])acha(r,m=>poe(i,m.index,m.index+m[0].length))
 if(/\bgovernador/.test(n))provinces.forEach((_,k)=>{const e=normalize(nomeEst87(k));acha(new RegExp('\\b'+e+'\\b'),m=>{if(!(e==='para'&&!/\b(do|governador do) para\b/.test(n))&&!(e==='mato grosso'&&/mato grosso do sul/.test(n)))poe(idGov87(k),m.index,m.index+m[0].length)})})
 // Nome próprio: vale quem bate mais, e a turma de perto ganha no empate.
 const P={},perto=i=>familia95(i)?0:i>-5?1:ministro62(i)||vicep116(i)?2:3
 for(const i of [...new Set([...phoneContacts(),ID116,IP116])].filter(i=>i<0&&i!==-5&&!group46(i)&&!special49(i))){
  let w;try{w=normalize(who37(i)).split(' · ')[0].split(/[^a-z]+/)}catch{continue}
  w=w.filter(x=>x.length>2&&!/^(dep|gen|gov|dra|dona|dos|das|vago|cargo)$/.test(x));const hit=[];for(const x of w)acha(new RegExp('\\b'+x+'\\b'),m=>hit.push([x,m.index]))
  const q=new Set(hit.map(h=>h[0])).size;for(const [x,pos] of hit){const o=P[pos],nota=q*10+(x===w[0]?4:0)-perto(i);if(!o||nota>o.nota)P[pos]={nota,i,fim:pos+x.length}}
 }
 for(const [pos,x] of Object.entries(P))poe(x.i,+pos,x.fim)
 neighbors.forEach((x,i)=>{const e=normalize(x[1]).replace(/[^a-z0-9]+/g,' ');if(!annexed(i)&&e.length>3)acha(new RegExp('\\b'+e+'\\b'),m=>poe(i,m.index,m.index+m[0].length))})
 // Só a primeira lista de pessoas da frase: “avisa minha mãe e a Bia que o Pedro chegou” não chama o Pedro.
 A.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);const out=[];let fim=null
 for(const [pos,f,i] of A){if(fim!=null&&pos>fim){const meio=n.slice(fim,pos);if(meio.length>42||/\b(que|para|pra|pro|sobre|porque|me|vir|falar)\b/.test(meio)&&!/\be (que |fala |pede |avisa |chama )?(o|a|para|pra|pro|com)\b/.test(meio))break}if(!out.includes(i))out.push(i);fim=Math.max(fim??0,f)}
 return out.slice(0,6)
}
// “Pede pra ele me chamar”: ele é quem foi citado por último na conversa.
function citados129(){
 const q=(expansion().threads[-5]||[]).slice(-9,-1).reverse()
 for(const m of q){if(!m.mine&&(vida().recadoQ||[]).includes(m.t))continue;const l=alvos129(normalize(m.t));if(l.length===1||l.length&&m.mine)return l}
 const u=vida().ult129;return u&&u.m===s.m?u.l:[]
}
const lista129=l=>{const n=l.map(i=>i>=0?lid118(i):group46(i)?'os '+who37(i).toLowerCase():nome126(i));return n.length>1?n.slice(0,-1).join(', ')+' e '+n.at(-1):n[0]}
// ---- A ordem ----
const PROG129=[[/jant/,'cozinhar','Jantar','🍽'],[/almoc/,'cozinhar','Almoço','🍲'],[/churrasc/,'churrasco','Churrasco','🍖'],[/cinema|filme/,'cinema','Filme','🍿'],[/praia/,'praia','Praia','🏖️'],[/\bshow\b/,'show','Show','🎤'],[/missa|culto|igreja/,'igreja','Missa','⛪'],[/parque/,'parque','Parque','🎡'],[/pesca/,'pescaria','Pescaria','🎣'],[/futebol|estadio/,'futebol','Jogo no estádio','⚽'],[/boteco|\bbar\b|cerveja|chopp?/,'boteco','Boteco','🍻'],[/fazenda|sitio/,'fazenda','Dia na fazenda','🐄'],[/\bcafe\b|livraria/,'livros','Café','☕'],[/caminhad/,'caminhada','Caminhada','🚶']]
const dia129=n=>n.match(/\b(hoje( a noite| de noite)?|amanha|(na |no |neste |nesse )?(segunda|terca|quarta|quinta|sexta|sabado|domingo)( feira|-feira)?|(neste |nesse |no )?(fim|final) de semana)\b(?! semana)/)?.[0]
function quando129(n){
 const d=data127(n);if(d)return d
 return dia129(n)?{m:s.m,w:sem127(),semana:true}:null
}
const livre129=()=>{for(let a=abs127()+1;a<abs127()+12;a++){const m=Math.floor(a/4),w=a%4+1;if(!abertos127().some(c=>c.m===m&&c.w===w&&c.tipo!=='nota'))return {m,w}}const a=abs127()+1;return {m:Math.floor(a/4),w:a%4+1}}
const urg129=n=>/\b(urgent\w*|agora|ja|imediat\w*|correndo|rapido|logo)\b/.test(n)
function assunto129(texto){return limpo(texto.match(/\b(?:sobre|a respeito d[eoa]|pra (?:falar|tratar) d[eoa]|para (?:falar|tratar) d[eoa])\s+(.{3,140})/i)?.[1]?.replace(/[.!?]+$/,'')||'',140)}
function chamar129(l,o){
 const v=vida(),F=v.chama129??=[],ok=[],nao=[]
 for(const i of l){
  if(muted49(i)){nao.push(i);continue}
  const x=fila126().find(x=>x.i===i),sobre=o.sobre||'',k=F.findIndex(c=>c.i===i);if(k>=0)F.splice(k,1)
  if(x)tira126(i)
  passe126()[i]=s.m;if(i>=0&&!(v.chegou??=[]).includes(i))v.chegou.push(i)
  F.push({...o,i,sobre,fila:x?resumo126(x.falas):'',proposta:x?.proposta,ate:Date.now()+(o.urg?2500:6000)+ok.length*5000,m:s.m});ok.push(i)
 }
 v.ult129={l:ok.length?ok:l,m:s.m};persist();return {ok,nao}
}
async function agente129(texto){
 const n=normalize(texto).replace(/[^a-z0-9?\s-]+/g,' ').replace(/\s+/g,' ').trim(),q=/\?\s*$/.test(texto)
 if(n.length<2||NAO129.test(n)&&!MECHAMA129.test(n))return false
 // “Quer que eu peça para ele te chamar?” “Sim.”
 if(n.length<28&&/^(sim|pode|quero|isso|ok|claro|bora|manda|faz isso|por favor|beleza|blz|chama|marca)\b/.test(n)&&!alvos129(n).length){
  const b=(expansion().threads[-5]||[]).slice(0,-1).filter((m,k,a)=>!m.mine&&k>=a.length-4),t=b.map(m=>m.t).join(' ');if(!b.length||b.some(m=>(vida().recadoQ||[]).includes(m.t))||!/\?/.test(t))return false
  const f=normalize(t).split(/(?<=[?.!])\s/).find(x=>/\?/.test(x)&&/\b(quer que eu|posso|eu|ja)\b.*\b(chame|chamo|chamar|peca|peco|pedir|avise|aviso|avisar|fale|falo|falar|ligue|marque|marco|marcar)\b/.test(x)),l=f?alvos129(f):[];if(!l.length)return false
  return /\bmarqu?/.test(f)?marcar129(l,f,t):chama129(l,{tipo:'chamar',urg:urg129(f),sobre:''})
 }
 const me=MECHAMA129.test(n)&&new RegExp('\\b('+VERBO129+')\\b').test(n)&&!/\b(pediu|falou|disse|avisou|chamou|ligou|mandou)\b/.test(n),quer=QUERFALAR129.test(n)&&!q,marca=MARCAR129.test(n)&&!/\b(remarca\w*|desmarca\w*|cancela\w*|adia\w*|lembra|lembrete)\b/.test(n),cham=CHAMAR129.test(n),rec=RECADO129.test(n)&&!/^(maya )?(me|nos) /.test(n)
 if(!me&&!quer&&!marca&&!cham&&!rec)return false
 if(q&&!/^(maya )?(pode|consegue|da para|tem como|voce pode|voce consegue)\b/.test(n))return false
 let l=alvos129(quer?n.slice(n.search(QUERFALAR129)):n),nota=notaAlvo129
 if(marca&&!me){
  if(!l.length&&/\b(com|convida\w*) (ela|ele|eles|elas)\b/.test(n))l=citados129()
  if(!l.length)l=/\b(com|convida\w*)\b/.test(n)&&citado94(texto)<0?await quem129(texto):[]
  // Viagem e pedido que já está na fila seguem o caminho de sempre.
  if(!l.length||l.some(i=>i>=0||group46(i))||l.length===1&&prontos126().some(x=>x.i===l[0]))return false
  return marcar129(l,n,texto)
 }
 if(!l.length&&!nota&&(me||/\b(ele|ela|eles|elas)\b/.test(n)))l=citados129()
 if(!l.length&&!nota&&me)l=await quem129(texto)
 if(!l.length){if(nota){fatos126.push('NÃO DEU: '+nota);return true}if(!me)return false;fatos126.push('NÃO DEU: ele quer que alguém o chame, mas não ficou claro quem. Pergunte o nome');return true}
 // Resposta à fila: “fala você com ele” quer dizer que a Maya resolve.
 if(!me&&prontos126().some(x=>l.includes(x.i))&&(/\b(voce|tu|resolve|depois|espera|segura|meses|mes)\b/.test(n)||rec))return false
 const so=me||quer||cham,d=so?data127(n):null
 if(so&&d&&abs127(d.m,d.w)>abs127()&&l.every(i=>!group46(i)))return marcar129(l,n,texto,d)
 const r=chama129(l,{tipo:so?'chamar':'recado',urg:urg129(n),sobre:assunto129(texto),texto:limpo(texto,240)});if(nota)fatos126.push(nota);return r
}
function chama129(l,o){
 const {ok,nao}=chamar129(l,o);if(ok.length)fatos126.push((o.tipo==='recado'?'RECADO DADO: ':'AVISOU: ')+lista129(ok)+(o.tipo==='recado'?(ok.length>1?' já receberam o recado e vão responder a ele':' já recebeu o recado e vai responder a ele'):(ok.length>1||group46(ok[0])?' vão':' vai')+' chamar ele AGORA'+(o.urg?', com urgência':'')+(ok.length>1?', um de cada vez':'')))
 if(nao.length)fatos126.push('NÃO DEU: '+lista129(nao)+' está bloqueado no celular dele. Ele precisa desbloquear na conversa')
 return true
}
function marcar129(l,n,texto,data=null){
 const d=data||quando129(n),x=d||livre129(),dia=dia129(n)||'',fam=l.filter(familia95),P=PROG129.find(([r])=>r.test(n)),sobre=assunto129(texto),nomes=l.map(i=>nome126(i).replace(/^(Dep|Gen|Gov)\. /,'').split(' ')[0]),quem=nomes.length>1?nomes.slice(0,-1).join(', ')+' e '+nomes.at(-1):nomes[0]
 const p=P||(fam.length?[0,'churrasco',/aniversario/.test(n)?'Aniversário':/reuni/.test(n)?'Reunião de família':'Encontro','👨‍👩‍👧']:null),t=(p?p[2]:'Reunião')+' com '+(fam.length||l.length>1?quem:nome126(l[0]))
 const c=marca127({tipo:'reuniao',i:l[0],m:x.m,w:x.w,sobre,t,...(l.length>1?{com:l}:{}),...(p?{prog:p[1],pn:p[2],ico:p[3]}:{})});Object.assign(c,{t,sobre:sobre||c.sobre,...(l.length>1?{com:l}:{})});if(dia)c.dia=dia
 chamar129(l,{tipo:'confirma',comp:c.id,urg:false,sobre,texto:limpo(texto,200)})
 fatos126.push('COMBINADO: '+t+', '+quando127(c.m,c.w)+(dia?' ('+dia+')':'')+(d?'':', data que VOCÊ escolheu por estar livre, diga isso')+'. Você já falou com '+(l.length>1?'todos':'a pessoa')+', e '+(l.length>1?'cada um vai':'ela vai')+' chamar ele para confirmar');return true
}
// Quando o jeito de falar não bate com nenhum nome, a IA procura na agenda dele.
async function quem129(texto){
 if(!IA.viva())return []
 const l=[...new Set([...contatosFam95(),-1,-2,-3,-4,ID116,IP116,...contatosMinistros(),...contatosEx104(),...contatosDep110(),...voices53.map((_,k)=>contact53(k)),...provinces.map((_,k)=>idGov87(k))])].filter(i=>i!==ID116||!monarquia())
 try{
  const r=await IA.json(`Jogo de presidente. Ele pediu para a assessora falar com alguém. Diga quem é, pela agenda.
AGENDA: ${JSON.stringify(l.map((i,k)=>k+':'+who37(i)))}
ÚLTIMAS MENSAGENS: ${JSON.stringify((expansion().threads[-5]||[]).slice(-7).map(m=>(m.mine?'ele: ':'Maya: ')+m.t.slice(0,160)))}
PEDIDO: ${JSON.stringify(texto.slice(0,300))}
Responda só com JSON: {"quem":[0]}. Lista vazia se não der para saber quem é ou se ele não pediu isso.`,14000,null,200,true,'conversa')
  return (Array.isArray(r.quem)?r.quem:[]).map(k=>l[+k]).filter(i=>i!=null).slice(0,4)
 }catch{return []}
}
// ---- A pessoa chama ----
function nota129(x){
 const c=x.comp&&comps127().find(c=>c.id===x.comp),fim=' Ele ainda não escreveu nada agora: quem começa é você. Não trate como se ele já tivesse contado o assunto.'
 if(x.tipo==='confirma'&&c)return 'A Maya, assessora dele, acabou de falar com você e combinou: '+c.t+', '+quando127(c.m,c.w)+(c.dia?' ('+c.dia+')':'')+(c.sobre?', sobre '+c.sobre:'')+(c.com?'. Vão também: '+c.com.filter(i=>i!==x.i).map(nome126).join(', '):'')+'. Chame ele agora para CONFIRMAR que vai, com alegria ou manha do teu jeito, e acerte um detalhe concreto (horário, o que levar, onde sentar, quem busca). Não proponha outra semana.'+fim
 if(x.tipo==='recado')return 'A Maya, assessora dele, acabou de te passar um recado dele: “'+x.texto+'”. A frase foi dita para ela e fala de você. Escreva para ele reagindo ao recado: responda, confirme o que vai fazer ou reclame, com algo concreto.'+fim
 return (group46(x.i)?'A Maya avisou no grupo que ele quer falar com todos'+(x.urg?' com urgência':'')+'. Cada um aparece do seu jeito.':'A Maya, assessora dele, acabou de te ligar: ele pediu para você chamar'+(x.urg?' COM URGÊNCIA. Você largou o que fazia':'')+'.')+(x.sobre?' O assunto é '+x.sobre+': já chegue com o que você sabe ou pensa disso.':' Ela não disse o assunto: pergunte o que houve, com um palpite ou preocupação do teu mundo.')+(x.fila?' Você também queria falar com ele sobre isto: '+x.fila+'.':'')+fim
}
function reserva129(x){
 const i=x.i,f=familia95(i)&&parente95(i),n=s.name.split(' ')[0],c=x.comp&&comps127().find(c=>c.id===x.comp)
 if(group46(i))return [{t:'A Maya avisou aqui. Estamos todos na linha.'},{t:'Pode falar'+(x.sobre?' sobre '+x.sobre:'')+', a gente está ouvindo.'}]
 if(x.tipo==='confirma'&&c)return (f?[['A Maya me ligou!','Oi, a Maya falou comigo agora.','Ouvi dizer que tem programa em família?'][-i%3],c.pn+' na '+quando127(c.m,c.w)+(c.dia?', '+c.dia:'')+''+[', né? Tô dentro 💛','? Já anotei aqui na geladeira.','? Eu vou, com certeza.'][-i%3],f.id<14?'Posso escolher a sobremesa?':['Que horas eu chego?','Só não vale cancelar em cima da hora, hein.','Quer que eu leve alguma coisa?'][-i%3]]:['A Maya me avisou da nossa reunião.','Confirmado para a '+quando127(c.m,c.w)+'.',c.sobre?'Vou levar tudo o que tenho sobre '+c.sobre+'.':'Tem algum assunto que você quer que eu prepare?']).map(t=>({t}))
 if(x.tipo==='recado')return (f?['A Maya me deu o teu recado.','Pode deixar, '+n+'. Tá tudo certo aí?']:['Recebi o teu recado pela Maya.','Já estou vendo isso. Te dou retorno por aqui.']).map(t=>({t}))
 return (f?[f.id<14?'Oiii! A Maya disse que era para eu te chamar!':'Oi, '+n+'. A Maya falou que você queria falar comigo.',x.urg?'Aconteceu alguma coisa? Fiquei preocupad'+(ela89(f.n)?'a':'o')+'.':'O que foi?']:[pick(['A Maya me disse para te chamar'+(x.urg?' com urgência.':'.'),x.urg?'Larguei tudo aqui, a Maya disse que era urgente.':'A Maya me ligou, vim direto.']),x.sobre?'É sobre '+x.sobre+', certo? Me diz o que você precisa.':'Estou na linha. O que você precisa?']).map(t=>({t}))
}
async function entra129(x){
 const i=x.i,jogo=s,k=chave60(i),n=++vez60,atual=()=>s===jogo&&digitando60.get(k)===n&&!muted49(i)
 digitando60.set(k,n);pintarChat(i);if(familia95(i)&&ehEx95(parente95(i)))vida().exVez={m:s.m,ate:Date.now()+600000}
 let falas=null
 try{
  if(x.tipo==='recado'&&pega131(i))try{await manda131(i,x.texto)}catch(e){console.warn(e)}
  if(IA.viva()){const antes=nota122.get(i);nota122.set(i,nota129(x));try{const r=await falar99(i,()=>{});falas=r.falas;if(r.r)falas=aplicarChat(i,r.r,'')}catch{}finally{antes==null?nota122.delete(i):nota122.set(i,antes)}}
  if(!atual())return
  if(!falas?.length&&dito132.has(i)){notas131.set(i,dito132.get(i));dito132.delete(i)}
  if(!falas?.length)falas=reserva131(i)?.map(t=>({t}))||reserva129(x)
  let foi=false
  for(const [j,f] of falas.slice(0,5).entries()){
   if(j)await new Promise(ok=>setTimeout(ok,Math.min(4000,900+f.t.length*28)));if(!atual())return
   if(j===falas.length-1)digitando60.delete(k)
   if(!receber(i,f.t,j===0,j?'resposta':'urgente')&&!j)return
   if(f.voz)expansion().threads[i].at(-1).voz=f.voz
   if(!foi){foi=true;(vida().memoria[i]??=[]).unshift('Em '+date(s.m)+' a Maya me procurou a pedido dele'+(x.sobre?', sobre '+x.sobre:'')+(x.tipo==='confirma'?', e eu confirmei o que ele marcou':'')+'.');if(x.proposta&&i>-5)guardarProposta(i,x.proposta)}
   pintarChat(i)
  }
 }finally{if(digitando60.get(k)===n)digitando60.delete(k);persist();pintarChat(i)}
}
// A Maya responde primeiro. Depois, um por vez, cada um chama.
let entrando129=false
setInterval(async()=>{
 const F=s?.vida?.chama129;if(!F?.length||entrando129||document.hidden||document.body.classList.contains('opening')||digitando60.has(chave60(-5)))return
 if(s.fora){s.vida.chama129=[];return}
 const x=F.find(x=>Date.now()>=x.ate&&!digitando60.has(chave60(x.i)));if(!x)return
 F.splice(F.indexOf(x),1);entrando129=true;try{await entra129(x)}catch(e){console.warn(e)}finally{entrando129=false}
},900)
// Se a Maya prometeu sozinha “já avisei o ministro”, a promessa vale.
function promessa129(texto,falas){
 if(s.fora||feito126.length||!texto||!falas?.length)return
 const n=normalize(falas.map(f=>f.t).join('\n')).split(/\n|(?<=[.!?])\s/).filter(t=>!/\?/.test(t)&&!/\bnao (vou|posso|consigo|avisei|chamei)\b/.test(t)&&/\b(ja (avisei|pedi|chamei|falei|mandei|liguei)|(vou|to|estou) (pedir|avisar|chamar|chamando|avisando|ligar|ligando|mandar)|(ele|ela) (ja )?(vai|ta|esta) te (chamar|chamando|ligar|ligando))\b/.test(t));if(!n.length)return
 let l=[];for(const t of n){l=alvos129(t);if(l.length)break}
 if(!l.length)l=alvos129(normalize(texto));if(!l.length||l.length>3)return
 l=l.filter(i=>!(vida().chama129||[]).some(x=>x.i===i)&&!prontos126().some(x=>x.i===i));if(l.length)chamar129(l,{tipo:'chamar',urg:urg129(normalize(texto)),sobre:assunto129(texto),texto:limpo(texto,200)})
}
// ---- Encontro com a família: vira programa de verdade, com foto ----
function encontro129(c){
 const l=(c.com||[c.i]).filter(familia95);if(!c.prog||!l.length)return false
 podeFolga95();const p=pessoal95();p.folgas=Math.min(2,p.folgas);c.st='feito';fato('Cumpriu: '+c.t);modal.open&&modal.close()
 const par=par95()?.[1],a2=c.pn==='Jantar'&&l.length===1&&l[0]===par;folga95={k:a2?'jantar':c.prog,com:l.slice(0,3),n:c.pn,e:c.ico,h:a2?'':c.pn==='Jantar'||c.pn==='Almoço'||c.pn==='Encontro'?'A mesa ficou cheia, todo mundo falou ao mesmo tempo e ninguém olhou o celular. Fazia tempo que você não ria assim.':''}
 for(const i of l)(vida().memoria[i]??=[]).unshift('Ele cumpriu o combinado: '+c.t+', em '+date(s.m)+'.')
 persist();fazerFolga95();return true
}
