// A Maya é a porteira: todo mundo fala com ela primeiro, e o presidente decide quem chama, quando e se ela resolve.
// Passam direto só a família, guerra e ultimato, emergência de governo e quem o próprio presidente chamou.
const AREAS124={
 governo:{ic:'🪑',n:'Ministros e assessores',de:0},
 politica:{ic:'🏛',n:'Governadores e deputados',de:1},
 midia:{ic:'🎙',n:'Podcasts e influenciadores',de:2},
 empresas:{ic:'💼',n:'Empresas e bastidores',de:3},
 paises:{ic:'🌍',n:'Presidentes de outros países',de:4}}
const porta124=()=>{const v=vida();if(v.porta?.v!==3){const a=v.porta||{};v.porta={v:3};for(const k of Object.keys(AREAS124))v.porta[k]=a[k]?.st==='espera'?{st:'espera',ate:a[k].ate}:{st:'pede'}}return v.porta}
const areas124=()=>Object.keys(AREAS124)
const area124=i=>i>=0?'paises':creator53(i)?'midia':business48(i)||private48(i)&&i!==-34?'empresas':gov87(i)||dep110(i)?'politica':i<=-1&&i>=-4||ministro62(i)||ex104(i)||vicep116(i)?'governo':null
const aberta124=a=>!!s.fora||porta124()[a].st==='aberta'
// Já pode aparecer nos pedidos: passou o começo do mandato e a área não está segurada.
const passa124=a=>aberta124(a)||porta124()[a].st==='pede'&&meses123()>=AREAS124[a].de
const passe126=()=>vida().passe??={}
const recente126=i=>{const m=expansion().threads[i]?.findLast(m=>m.mine);return !!m&&[date(s.m),date(s.m-1)].includes(m.date)}
const crise126=i=>[-1,-2,-4].includes(i)&&(!!defense().war||!!world().challenge||!!vida().cpi)
function livre124(i){
 if(!s?.vida||s.fora||i===-5||familia95(i)||group46(i))return true
 const a=area124(i);if(!a||i>=0&&(enemy(i)||exige64()[i]||motivo70(i))||crise126(i))return true
 return aberta124(a)||passe126()[i]>=s.m-2||recente126(i)
}
const chega123=livre124
// ---- Fila de pedidos ----
const fila126=()=>vida().fila126??=[]
const pronto126=x=>passa124(area124(x.i)||'governo')&&!(x.ate>s.m)
const prontos126=()=>s.fora?[]:fila126().filter(pronto126)
function resumo126(falas){
 const l=falas.map(t=>String(t).replace(/\s+/g,' ').trim()).filter(t=>!/^(oi|ola|olá|presidente|bom dia|boa tarde|e a[ií]|chefe)[^a-z]*$/i.test(t)),nota=t=>(/\?/.test(t)?22:0)+(/\d|bi\b|verba|obra|lei|acordo|visita|convite|gravar|invest|apoio|voto|hospital|escola/i.test(t)?18:0)+Math.min(t.length,70)*.3-(/^(oi|ol[áa]|bom dia|presidente, aqui|aqui é)/i.test(t)?25:0)
 let t=l.sort((a,b)=>nota(b)-nota(a))[0]||falas[0]||'quer conversar';t=t.replace(/^(presidente|chefe)[,.!]\s*/i,'');return t.length>86?t.slice(0,83).replace(/\s\S*$/,'').replace(/[.,;:]+$/,'')+'…':t
}
function pede126(i,falas,proposta,tipo=''){
 if(s.fora||muted49(i)||!falas?.length)return false
 const f=fila126(),x=f.find(x=>x.i===i),l=falas.map(t=>String(t).slice(0,400)).slice(0,5)
 if(x){if(l.every(t=>x.falas.includes(t)))return false;if(tipo==='cobranca')return false;Object.assign(x,{falas:l,proposta:proposta||undefined,m:s.m});if(!x.ate)x.nova=1}
 else{if(f.length>=16){const k=f.findIndex(x=>!x.nova&&!x.ate);if(k<0&&f.length>=30)return false;if(k>=0)f.splice(k,1)}f.push({i,falas:l,...(proposta?{proposta}:{}),m:s.m,nova:1,em:Date.now()})}
 persist();return true
}
const nome126=i=>who37(i).split(' · ')[0]
const cargo126=i=>i>=0?cn(i):creator53(i)?shows53[-60-i]:gov87(i)?'governo '+doEst87(ufGov87(i)):dep110(i)?PARTIDO110[DEP110[kDep110(i)][1]]:vicep116(i)?i===ID116?'vice':'presidente do partido':(who37(i).split(' · ')[1]||'')
// A Maya junta os pedidos em uma mensagem só, no máximo uma vez por semana do jogo.
function recado126(forca=false){
 if(!s?.vida||s.fora||muted49(-5)||digitando60.has(chave60(-5)))return
 const v=vida(),N=prontos126().filter(x=>x.nova);if(!N.length)return
 if(!forca&&(v.recadoSem===abs127()||Date.now()-(v.recadoEm||0)<(expansion().threads[-5]?.at(-1)?.mine===false&&v.recadoEm?420000:180000)||N.some(x=>Date.now()-(x.em||0)<15000)||abs127()<2||$('#palco72')||document.body.classList.contains('opening')))return
 const L=N.slice(0,4),um=L.length===1,volta=L.some(x=>x.volta)
 v.recadoSem=abs127();v.recadoEm=Date.now();v.lista126=L.map(x=>x.i);for(const x of L){x.nova=0;delete x.volta}
 const linha=(x,k)=>(um?'':(k+1)+'. ')+nome126(x.i)+(cargo126(x.i)?' ('+cargo126(x.i)+')':'')+': “'+resumo126(x.falas)+'”'
 const msg=[um?pick(['Tem uma pessoa querendo falar contigo.','Chegou um pedido aqui.']):pick(['Chefe, juntei os pedidos da semana.','Tem gente querendo falar contigo 📋','Fila de hoje, já filtrei os chatos.'])+(volta?' Tem gente que você pediu para esperar.':''),L.map(linha).join('\n'),um?pick(['Passo, marco ou deixo para depois?','Quer falar agora ou eu seguro?']):pick(['Quem eu passo? Pode ser tipo “falo com a 1, os outros daqui 2 meses”.','Me diz quem pode chamar, quem espera e quem eu resolvo.'])]
 v.recadoQ=msg;persist();puxarAssunto(-5,msg,null,'urgente')
}
setInterval(()=>{if(!document.hidden&&s?.vida&&!s.fora&&!modal.open)recado126()},6000)
// ---- Decisões ----
const tira126=i=>{const f=fila126(),k=f.findIndex(x=>x.i===i);return k<0?null:f.splice(k,1)[0]}
let solta126=0
function chama126(i){
 const x=tira126(i);passe126()[i]=s.m;if(i>=0)(vida().chegou??=[]).push(i);if(!x)return
 const jogo=s,q=Math.max(0,solta126-Date.now())+3500;solta126=Date.now()+q+4000
 setTimeout(()=>{if(s===jogo&&!muted49(i))puxarAssunto(i,x.falas,x.proposta,'urgente')},q)
}
function espera126(i,meses){const x=fila126().find(x=>x.i===i);if(!x)return;x.ate=s.m+Math.max(1,meses||2);x.volta=1;x.nova=1;delete passe126()[i]}
function resolve126(i){
 const x=tira126(i);if(!x)return;if(i>=0)s.countries[i][1]=clamp(s.countries[i][1]+(Math.random()<.7?1:-1));else mexeC127(i,Math.random()<.7?1:-1)
 ;(vida().memoria[i]??=[]).unshift('Em '+date(s.m)+' eu quis falar com ele, e a Maya resolveu no lugar dele: '+resumo126(x.falas));fato('A Maya resolveu no teu lugar: '+nome126(i))
}
function larga126(i){const x=tira126(i);if(!x)return;if(i>=0)s.countries[i][1]=clamp(s.countries[i][1]-1);else mexeC127(i,-1)}
function decide124(a,meses){
 const p=porta124()[a]
 if(meses===0){p.st='aberta';p.em=s.m;delete p.ate;delete p.semPrazo;for(const x of [...fila126()])if(area124(x.i)===a)chama126(x.i)}
 else if(meses==='pede'){p.st='pede';delete p.ate;delete p.semPrazo}
 else{p.st='espera';p.ate=s.m+(meses||6);p.semPrazo=meses==null?1:0}
 vida().portaUlt=a;fato('A Maya '+(meses===0?'liberou':meses==='pede'?'vai perguntar antes de passar':'vai segurar até '+date(p.ate))+' o contato: '+AREAS124[a].n.toLowerCase());persist()
}
const NUM124={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12}
function prazo124(n){
 if(/meio ano|semestre/.test(n))return 6
 if(/ano que vem/.test(n))return Math.max(1,12-s.m%12)
 if(/(mes que vem|proximo mes)/.test(n))return 1
 const dd=n.match(/\b(\d{2,3}|trinta|sessenta|noventa) dias\b/);if(dd)return Math.max(1,Math.round(({trinta:30,sessenta:60,noventa:90}[dd[1]]||+dd[1])/30))
 const m=n.match(/\b(\d{1,2}|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)\s*(?:a\s*\d+\s*)?(mes|meses|ano|anos)\b/);if(!m)return null
 return Math.min(48,(NUM124[m[1]]||+m[1])*(/^ano/.test(m[2])?12:1))||null
}
const CAT126=[['politica',/governador|deputad|politic|congresso/],['midia',/podcast|influenc|entrevist|youtub|programa/],['empresas',/empres|investid|lobist|bastidor/],['paises',/\bpais(es)?\b|\bpresidentes\b|la de fora|estrangeir|gringo/],['governo',/ministr|assessor|equipe|vice\b/]]
// Ordem para um grupo inteiro: “segura os podcasts por 6 meses”, “libera os países”.
function ordem124(texto){
 const n=normalize(texto).trim(),P=porta124(),ult=vida().portaUlt,pend=P[ult]?.semPrazo?ult:null
 if(/\?\s*$/.test(texto))return null
 const so=pend&&n.match(/^(?:uns |umas |por )?(\d{1,2}|[a-z]+)\.?$/),t=prazo124(n)??(so&&(+so[1]||NUM124[so[1]])||null)
 if(pend&&t&&n.length<45){decide124(pend,t);return {l:[pend],meses:t}}
 const fecha=/\b(segura|segurar|barra|barrar|bloqueia|nao quero (falar|papo|conversa))\b/.test(n),abre=/\b(libera|liberar|pode(m)? (falar |chamar |passar )?direto|autoriz\w*)\b/.test(n),pergunta=/\b(pergunta|passa por voce|filtra)\b/.test(n);if(!fecha&&!abre&&!pergunta)return null
 let l=CAT126.filter(([,r])=>r.test(n)).map(x=>x[0]);if(!l.length&&/\b(todos|todo mundo|geral|ninguem)\b/.test(n)&&!fila126().length)l=areas124()
 // Se o grupo citado tem alguém com cargo ou nome específico, é ordem para a pessoa.
 l=l.filter(a=>new RegExp({politica:'governadores|deputados|politicos',midia:'podcasts|influenciadores|entrevistas|programas',empresas:'empresas|empresarios|investidores|lobistas',paises:'paises|presidentes|gringos|estrangeiros|la de fora',governo:'ministros|assessores|equipe'}[a]).test(n)||l.length===5);if(!l.length)return null
 const meses=t??(fecha?null:abre?0:'pede');for(const a of l)decide124(a,meses);return {l,meses}
}
// ---- Respostas por pessoa: “falo com a Argentina, os outros daqui 2 meses” ----
function acao126(n){
 const t=prazo124(n),d=data127(n)
 if(/\bfal[ae] com .*\b(voce|tu)$|\bvoce (fala|atende)\b/.test(n)||/\b(resolve|resolva|cuida|se vira|responde (voce|tu|por mim)|ve isso)\b/.test(n))return ['resolver']
 if(/\b(marca|marcar|agenda|agendar|marque)\b/.test(n))return ['marcar',d]
 if(/\b(ignora|dispensa|nao quero|nem pensar|esquece|corta)\b/.test(n)&&!t)return ['largar']
 if(t)return ['esperar',t]
 if(/\b(nao|depois|mais tarde|segura|espera|aguarda|adia|deixa pra la)\b/.test(n))return ['esperar',2]
 if(/\b(falo|falar|fala|falarei|atendo|pode|podem|passa|passar|chama|chamar|libera|sim|ok|manda|quero|bora|beleza|blz|claro|demoro|isso)\b/.test(n))return ['chamar']
 return null
}
function quem126(n,L){
 const out=new Set(),ORD={primeir:1,segund:2,terceir:3,quart:4}
 if(!/\b(mes|meses|semana|ano|anos)\b/.test(n)||/\b(a|o|com) \d\b/.test(n))for(const m of n.replace(/\d+\s*(mes|meses|anos?|semanas?)|semana \d/g,'').matchAll(/\b([1-9])\b/g))if(L[m[1]-1])out.add(L[m[1]-1])
 for(const [k,v] of Object.entries(ORD))if(new RegExp('\\b'+k+'[oa]\\b(?! semana)').test(n)&&L[v-1])out.add(L[v-1]);if(/\bultim[oa]\b(?! semana)/.test(n)&&L.length)out.add(L.at(-1))
 for(const x of L){
  const p=normalize(nome126(x.i)).split(/[^a-z]+/).filter(w=>w.length>3&&!['dona','gen'].includes(w)),c=normalize(cargo126(x.i)).split(/[^a-z]+/).filter(w=>w.length>3&&!['governo','ministerio','presidente','casa'].includes(w))
  if(p.some(w=>new RegExp('\\b'+w+'\\b').test(n))||c.some(w=>new RegExp('\\b'+w+'\\b').test(n)))out.add(x)
 }
 if(!out.size)for(const [a,r] of CAT126)if(r.test(n))for(const x of L)if(area124(x.i)===a)out.add(x)
 return [...out]
}
let fatos126=[]
function ordem126(texto){
 const L=(vida().lista126||[]).map(i=>prontos126().find(x=>x.i===i)).filter(Boolean),todos=[...L,...prontos126().filter(x=>!L.includes(x))];if(!todos.length||/\?\s*$/.test(texto))return false
 const n=normalize(texto).replace(/\bdaqui (a )?/g,'daqui ').trim(),q=(expansion().threads[-5]||[]).slice();while(q.at(-1)?.mine)q.pop()
 const resposta=bloco106(q).some(m=>(vida().recadoQ||[]).includes(m.t)),partes=n.split(/[\n.,;]+|\bmas\b|\be (?=(?:o |a |os |as )?(?:outr|rest|demais|segund|terceir|quart|ultim|\d\b|com |marca|resolve))|\b(?=(?:os outros|as outras|o resto|os demais|as demais)\b)/).map(t=>t.trim()).filter(Boolean)
 const plano=new Map();let soltos=[],resto=null,ult=null,temAlvo=false
 for(const p of partes){
  const R=/\b(outros|outras|outro|outra|resto|restante|demais)\b/.test(p),T=/\b(todos|todas|todo mundo|ninguem|geral|qualquer um)\b/.test(p),a=/\bninguem\b/.test(p)?['esperar',prazo124(p)||2]:acao126(p);let l=T?todos:R?[]:quem126(p,todos)
  if(!l.length&&!R&&/\b(ess[ae]|est[ae]|el[ae]|aquel[ae])\b/.test(p)&&a)l=[todos[0]]
  if(l.length||R)temAlvo=true
  if(R&&!a&&p.split(' ').length>4)return false
  if(R){if(a)resto=a;else resto='junto';if(a)ult=a;continue}
  // “ninguém agora, daqui uns 4 meses”: o prazo completa a ordem anterior.
  if(!l.length&&!soltos.length&&a?.[0]==='esperar'&&ult?.[0]==='esperar'&&prazo124(p)){ult[1]=a[1];continue}
  if(!a&&l.length&&/\b(so|apenas|somente)\b/.test(p)){for(const x of l)plano.set(x,['chamar']);continue}
  if(a){for(const x of [...soltos,...l])plano.set(x,a);if(!l.length&&!soltos.length)plano.set('geral',a);soltos=[];ult=a}else if(l.length){if(ult)for(const x of l)plano.set(x,ult);else soltos.push(...l)}
 }
 const g=plano.get('geral');plano.delete('geral')
 if(soltos.length&&g)for(const x of soltos)plano.set(x,g)
 if(!temAlvo){if(!g||!resposta||n.length>48||!/^(todos|sim|pode|podem|passa|libera|manda|ok|beleza|blz|claro|bora|isso|agora nao|nao|depois|mais tarde|daqui|espera|segura|deixa|aguarda|resolve|cuida|marca)\b/.test(n))return false;for(const x of L.length?L:todos)plano.set(x,g)}
 if(soltos.length&&resto&&!g)for(const x of soltos)if(!plano.has(x))plano.set(x,['chamar'])
 if(resto){const r=resto==='junto'?ult:resto;if(r)for(const x of L.length?L:todos)if(!plano.has(x))plano.set(x,r)}
 if(!plano.size||!temAlvo&&!g)return false
 // Nome citado de passagem, sem ser resposta ao recado, precisa de um verbo claro.
 aplica126([...plano]);return true
}
function aplica126(plano){
 const G={};for(const [x,[a,k]] of plano){
  const i=x.i,n=nome126(i);let c=a
  if(a==='chamar')chama126(i)
  else if(a==='esperar'){espera126(i,k);c='esperar até '+date(s.m+Math.max(1,k||2))}
  else if(a==='resolver')resolve126(i)
  else if(a==='largar')larga126(i)
  else if(a==='marcar'){let d=k;if(!d){const t=abs127()+1;d={m:Math.floor(t/4),w:t%4+1}}tira126(i);const e=marca127({tipo:'reuniao',i,m:d.m,w:d.w,sobre:resumo126(x.falas),falas:x.falas,...(x.proposta?{proposta:x.proposta}:{})});c='marcado para '+quando127(e.m,e.w)}
  (G[c]??=[]).push(n)
 }
 vida().lista126=(vida().lista126||[]).filter(i=>prontos126().some(x=>x.i===i));persist()
 const T={chamar:'PODEM CHAMAR AGORA, você já passou o contato',resolver:'você RESOLVE no lugar dele',largar:'DISPENSADOS'}
 for(const [c,l] of Object.entries(G))fatos126.push((T[c]||c.toUpperCase())+': '+l.join(', '))
}
// Quando a frase é livre demais para as regras, a IA diz o que ele decidiu.
async function entende126(texto){
 const L=prontos126();if(!L.length||fatos126.length||!IA.viva()||texto.length>300||/\?\s*$/.test(texto)||!/\b(falo|fala|falar|pode|podem|passa|marca|agenda|depois|resolve|outr[oa]s?|rest|demais|ess[ae]s?|nao|espera|daqui|segura|deixa|chama|atendo|ignora|dispensa)\b/.test(normalize(texto)))return
 const l=[...(vida().lista126||[]).map(i=>L.find(x=>x.i===i)).filter(Boolean),...L.filter(x=>!(vida().lista126||[]).includes(x.i))].slice(0,8)
 try{
  const r=await IA.json(`Jogo de presidente. A assessora listou quem quer falar com ele, e ele respondeu. Diga o que ele decidiu para cada pessoa, só se a resposta trata disso.
LISTA: ${JSON.stringify(l.map((x,k)=>({n:k+1,pessoa:nome126(x.i),cargo:cargo126(x.i),assunto:resumo126(x.falas)})))}
AGORA: ${quando127(s.m,sem127())}. RESPOSTA DELE: ${JSON.stringify(texto)}
Responda só com JSON: {"decisoes":[{"n":1,"acao":"chamar|esperar|marcar|resolver|dispensar","meses":0,"mes":"nome do mês, só se marcar","semana":0}]}. Lista vazia se ele falou de outra coisa. "essa" ou "esse" é quem ele citou por último ou o assunto que combina. "os outros" são todos os que ele não citou.`,14000,null,500,true,'conversa')
  const P=[];for(const d of Array.isArray(r.decisoes)?r.decisoes:[]){const x=l[+d?.n-1],a={chamar:'chamar',esperar:'esperar',marcar:'marcar',resolver:'resolver',dispensar:'largar'}[d?.acao];if(!x||!a||P.some(p=>p[0]===x))continue;P.push([x,[a,a==='esperar'?entre(d.meses,1,24)||2:a==='marcar'?data127(normalize(String(d.mes||''))+(d.semana?' semana '+entre(d.semana,1,4):'')):undefined]])}
  if(P.length)aplica126(P)
 }catch{}
}
// Tudo o que ele escreve para a Maya passa por aqui antes de ela responder.
async function ouvir124(texto){
 if(s.fora)return
 let livre=texto
 // Primeiro o que é ordem para ela agir: chamar, avisar, combinar.
 if(!(prontos126().length&&/\b(outr[oa]s?|resto|restante|demais)\b/.test(normalize(texto)))){const sobra=[];for(const t of texto.split(/\n+|(?<=[.!?;])\s+/).filter(t=>t.trim()))if(!await agente129(t))sobra.push(t);livre=sobra.join('\n')}
 for(const t of livre?[livre]:[]){
  const r=ordem124(t);if(r)fatos126.push('Grupo '+r.l.map(a=>AREAS124[a].n).join(' e ')+': '+(r.meses===0?'LIBERADOS para falar direto':r.meses==='pede'?'você pergunta antes de passar':r.meses?'SEGURAR por '+r.meses+(r.meses>1?' meses':' mês'):'SEGURAR, mas ele não disse por quanto tempo. Pergunte'))
  const n=normalize(t),viaja=/\b(marca|marcar|marque|agenda|agendar)\b/.test(n)&&citado94(t)>=0&&/viag|viaj|visita|\b(na|no|nas|nos)\b (?!semana|mes|proxim|final|inicio|dia|comeco)/.test(n)
  if(!r&&(viaja||!ordem126(t))){const c=ordem127(t);if(c)fatos126.push(c);else await entende126(t)}
 }
}
function nota124(i){
 if(i!==-5||s.fora)return ''
 const f=fatos126,L=prontos126(),A=areas124().filter(a=>porta124()[a].st!=='pede'),c=abertos127().slice(0,4);fatos126=[];feito126=f;ditoMaya132=f
 return '\nVOCÊ FILTRA TODO MUNDO QUE QUER CHAMAR O PRESIDENTE E CUIDA DO CALENDÁRIO DELE. Hoje é '+quando127(s.m,sem127())+'.'+(L.length?' ESPERANDO A DECISÃO DELE: '+L.slice(0,6).map(x=>nome126(x.i)+' ('+cargo126(x.i)+'): '+resumo126(x.falas)).join(' | ')+'.':' Ninguém na fila agora.')+(A.length?' GRUPOS: '+A.map(a=>AREAS124[a].n+' '+(porta124()[a].st==='aberta'?'falam direto':'segurados até '+date(porta124()[a].ate))).join('; ')+'.':'')+(c.length?' CALENDÁRIO: '+c.map(c=>nomeC127(c)+' na '+quando127(c.m,c.w)).join('; ')+'.':'')+(f.length?' ELE ACABOU DE DECIDIR, E JÁ ESTÁ FEITO: '+f.join('. ')+'. Confirme do teu jeito, citando os nomes, em 1 a 3 mensagens curtas.':' Nunca diga que passou contato ou marcou algo: nada foi decidido nesta mensagem. Também não diga que avisou ou chamou alguém: se ele quer isso e o nome não ficou claro, pergunte quem. Só fale da fila se ele tocar no assunto.')
}
let feito126=[]
function reservaMaya124(i){
 if(i!==-5||!fatos126.length)return null
 const f=fatos126;fatos126=[]
 return [pick(['Fechado.','Combinado.','Deixa comigo.']),...f.map(t=>{const [a,b='']=t.split(/: (.*)/s);return /^AVISOU/.test(a)?pick(['Já falei com ','Liguei agora para ','Avisei '])+b.replace(/ v(ai|ão) chamar ele AGORA.*/,'')+(/ vão chamar/.test(b)?'. Vão':'. Vai')+' te chamar já já.':/^RECADO DADO/.test(a)?'Recado dado para '+b.replace(/ já receb.*/,'')+'.':/^COMBINADO/.test(a)?b.split('. Você já')[0].replace(', data que VOCÊ escolheu por estar livre, diga isso','. Escolhi essa semana porque está livre')+'. Já avisei, vão te chamar para confirmar.':/^NÃO DEU/.test(a)?/quem\. Pergunte/.test(b)?'Chamo, sim. Quem?':b+'.':/^PODEM/.test(a)?'Já passei teu contato: '+b+'.':/^você RESOLVE/.test(a)?'Eu resolvo com '+b+'.':/^DISPENSADOS/.test(a)?'Dispensei '+b+'.':/^ESPERAR/.test(a)?b+' só em '+a.toLowerCase().replace('esperar até ','')+'. Aí eu te lembro.':/^MARCADO PARA/.test(a)?b+' ficou '+a.toLowerCase().replace('marcado para ','para a ')+'.':/^MARCADO/.test(a)?'Marquei: '+b.replace(/ \(a semana.*$/,'').split('. ATEN')[0]+'. Eu te lembro uma semana antes.':/^REMARCADO/.test(a)?'Remarquei: '+b+'.':/^CANCELADO/.test(a)?'Cancelei: '+b+'.':/^LEMBRETE/.test(a)?'Anotado. Eu te cobro na hora 😉':/^Grupo/.test(t)?t.includes('não disse')?'Seguro, sim. Por quanto tempo? Uns 3 meses, 6, um ano?':t.includes('LIBERADOS')?'Liberei: '+a.replace('Grupo ','').toLowerCase()+' falam direto contigo.':'Seguro '+a.replace('Grupo ','').toLowerCase()+' '+(b.match(/por .*/)?.[0]||'')+'.':/não disse/.test(t)?'Marco, sim. Para qual mês e semana?':t})].slice(0,5)
}
// ---- Botões e tela ----
function toque126(i,a,k){
 const x=fila126().find(x=>x.i===i);if(!x)return
 if(a==='marcar'){return telaDataPedido126(i)}
 aplica126([[x,[a,k]]]);const t=fatos126.at(-1);fatos126=[];if(modal.querySelector('.fila126'))telaFila126();else pintarChat(-5);toast({chamar:nome126(i)+' vai te chamar',esperar:'Fica para '+date(s.m+(k||2)),resolver:'A Maya resolve',largar:'Dispensado'}[a]||t)
}
function telaDataPedido126(i){const x=fila126().find(x=>x.i===i);if(!x)return;const n=abs127();show('Marcar com '+escapeText(nome126(i)),'<p>'+escapeText(resumo126(x.falas))+'</p><div class="saidas92">'+[1,2,3,4,6,8].map(k=>{const m=Math.floor((n+k)/4),w=(n+k)%4+1;return btn('<strong>'+quando127(m,w)[0].toUpperCase()+quando127(m,w).slice(1)+'</strong>'+(abertos127().some(c=>c.m===m&&c.w===w&&c.tipo!=='nota')?'<small>Já tem compromisso</small>':''),'data126('+i+','+m+','+w+')')}).join('')+'</div>'+btn('Voltar','telaFila126()','link wide'))}
function data126(i,m,w){const x=fila126().find(x=>x.i===i);if(!x)return;aplica126([[x,['marcar',{m,w}]]]);fatos126=[];prontos126().length?telaFila126():telaCal127(m)}
function lote126(a,k){const l=prontos126();aplica126(l.map(x=>[x,[a,k]]));fatos126=[];modal.querySelector('.fila126')?telaFila126():pintarChat(-5);toast(a==='chamar'?'A Maya passou o teu contato':'Todos esperam até '+date(s.m+k))}
function telaFila126(){
 if(s.fora)return toast('Fora do governo, ninguém filtra as tuas mensagens.')
 const l=prontos126(),d=fila126().filter(x=>x.ate>s.m)
 show('Quem quer falar contigo','<div class="fila126">'+(l.length?(l.length>1?'<div class="par61">'+btn('Todos podem',"lote126('chamar')")+btn('Todos em 2 meses',"lote126('esperar',2)")+'</div>':'')+l.map(x=>'<article><div class="chama96">'+avatar38(x.i)+'<p><b>'+escapeText(nome126(x.i))+'</b><small>'+escapeText(cargo126(x.i))+'</small>“'+escapeText(resumo126(x.falas))+'”</p></div><div class="bots126">'+btn('✅ Pode chamar',"toque126("+x.i+",'chamar')",'gold')+btn('📅 Marcar',"toque126("+x.i+",'marcar')")+btn('⏳ 2 meses',"toque126("+x.i+",'esperar',2)")+btn('🙋 Resolve você',"toque126("+x.i+",'resolver')")+btn('Dispensar',"toque126("+x.i+",'largar')",'link')+'</div></article>').join(''):'<p>Ninguém esperando. Aproveita o silêncio.</p>')+(d.length?'<details><summary>'+d.length+' para mais tarde</summary>'+d.map(x=>'<p>'+escapeText(nome126(x.i))+' · até '+date(x.ate)+' '+btn('Chamar já',"toque126("+x.i+",'chamar')",'link')+'</p>').join('')+'</details>':'')+'</div>'+btn('🚪 Regras por grupo','telaPorta124()','wide')+btn('Falar com a Maya','modal.close();chat37(-5)','link wide'))
}
const cartoes124=()=>{const l=prontos126();return s.fora||!l.length?'':'<div class="acordo60"><small>Querem falar contigo</small><b>📋 '+l.length+(l.length>1?' pedidos':' pedido')+': '+escapeText(l.slice(0,3).map(x=>nome126(x.i).split(' ')[0]).join(', '))+(l.length>3?'…':'')+'</b><div>'+btn('Ver e decidir','telaFila126()')+btn('Todos podem',"lote126('chamar')")+'</div></div>'}
function telaPorta124(){
 if(s.fora)return toast('Fora do governo, ninguém filtra as tuas mensagens.')
 show('Regras por grupo','<p>O normal é a Maya perguntar por pessoa. Aqui você muda isso para um grupo inteiro. Família, guerra, ultimato e emergência passam sempre.</p>'+Object.entries(AREAS124).map(([a,A])=>{const p=porta124()[a];return '<article><h3>'+A.ic+' '+A.n+'</h3><p>'+(p.st==='aberta'?'✅ Falam direto contigo.':p.st==='espera'?'🚪 Segurando até '+date(p.ate)+'.':meses123()<A.de?'⏳ Ainda quietos: o começo é para arrumar a casa.':'📋 Pedem para a Maya.')+'</p><div class="porta126">'+[['pede','Pedir antes'],[0,'Direto'],[3,'Segurar 3 meses'],[6,'Segurar 6 meses']].map(([k,t])=>btn(t,"muda124('"+a+"',"+JSON.stringify(k).replaceAll('"',"'")+")",(k==='pede'&&p.st==='pede'||k===0&&p.st==='aberta')?'on126':'')).join('')+'</div></article>'}).join('')+btn('Fechar','modal.close()','wide'))
}
function muda124(a,m){decide124(a,m);telaPorta124();toast(m===0?'Liberado':m==='pede'?'A Maya pergunta antes':'A Maya segura até '+date(porta124()[a].ate))}
// ---- Virada do mês ----
function mesPorta124(){
 if(s.fora)return
 const v=vida(),P=porta124();for(const a of areas124())if(P[a].st==='espera'&&s.m>=P[a].ate){P[a]={st:'pede'};for(const x of fila126())if(area124(x.i)===a)x.nova=1}
 v.fila126=fila126().filter(x=>s.m-x.m<=4||x.ate>=s.m)
 for(const [i,m] of Object.entries(passe126()))if(s.m-m>3)delete passe126()[i]
 if(passa124('paises')&&!v.boas)boasVindas70()
 if(meses123()===4&&v.avisoMundo!==posse70()&&porta124().paises.st==='pede'){v.avisoMundo=posse70();puxarAssunto(-5,['Casa arrumada, né? Então respira.','Os presidentes lá de fora começaram a me procurar.','Vou te passando um por um, sem tumulto.'],null,'urgente')}
}
