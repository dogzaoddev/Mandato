// Ordem direta no WhatsApp: “cria um batalhão para cada estado”, “constrói escola no Nordeste”, e o ministro faz.
// O dinheiro alto pede um “pode fazer”. O que passa da pasta dele, ele repassa ao colega certo.
const OBRAS131=[[/hospita|upa\b|posto de saude|clinica/,'local',0,'m4'],[/creche/,'local',6,'m2'],[/universidade|faculdade|campus/,'bairro',5,'m2'],[/escola|colegio/,'local',1,'m2'],[/turma|curso|capacita|formacao profissional|qualifica/,'turma',null,'m2'],[/delegacia|batalhao (da|de) policia|posto policial/,'local',2,'m1'],
 [/polo de emprego|polos de emprego|polo industrial/,'local',3,'a0'],[/saneamento|esgoto|agua tratada/,'local',5,'m4'],[/restaurante popular|restaurantes populares/,'local',7,'m4'],[/praca|moradia|casas? popular/,'local',4,'a0'],[/centro esportivo|centros esportivos|centro cultural|quadra/,'local',9,'m2'],
 [/ferrovia|rodovia/,'bairro',1,'a0'],[/estrada|ponte/,'local',8,'a0'],[/centro tecnologico|centros tecnologicos|polo tecnologico|laboratorio/,'bairro',0,'m3'],[/parque solar|parques solares|energia solar|usina solar|usinas solares/,'bairro',2,'m7'],[/hangar|base aerea|bases aereas/,'bairro',3,'m0'],[/terminal|porto\b|portos\b/,'bairro',4,'a0'],[/\bbases?\b|quarte(l|is)\b/,'base',null,'m0']]
const ARMAS131=[/tanque|blindado/,/caca|aviao|avioes/,/submarino/,/drone/,/porta-? ?avi/,/fragata|navio/,/helicoptero/],NAVAL131=[2,4,5]
const COSTA131='AL AP BA CE ES MA PA PB PE PI PR RJ RN RS SC SE SP'.split(' ')
const FAZ131=/\b(constr\w+|cri(a|e|ar|em)|faz|faca|fazer|facam|abr(a|e|ir)|mont(a|e|ar)|coloc\w+|bot(a|e|ar)|p(oe|onha|or)|ergu\w+|levant(a|e|ar)|inaugur\w+|ampli(a|e|ar)|implant\w+|instal\w+|divid\w+|distribu\w+|espalh\w+|reparti\w*|reparte|mand(a|e|ar)|envi(a|e|ar)|transfer\w+|produz\w*|fabri(ca|que|car)|compr(a|e|ar)|equip(a|e|ar)|aument(a|e|ar)|sob(e|a)|subir|reforc(a|e|ar)|dobr(a|e|ar)|baix(a|e|ar)|cort(a|e|ar)|reduz\w*|diminu\w+|lev(a|e|ar)|quero|preciso|tem que|vamos|investe|investir|invista)\b/
const pega131=i=>ministro62(i)&&!!pessoa62(i)||i===-1||i===-2
const chaveMin131=i=>ministro62(i)?cargo62(i):i===-2?'m0':'a0'
const quemDe131=k=>k==='a0'?-1:s.dev?.staff?.[k]?idMinistro(k):k==='m0'?-2:-1
const sg131=i=>provinces[i]
const lista131=l=>l.length===27?'todos os estados':l.length>7?l.slice(0,6).map(sg131).join(', ')+' e mais '+(l.length-6):l.length>1?l.slice(0,-1).map(sg131).join(', ')+' e '+sg131(l.at(-1)):sg131(l[0])
// ---- Onde ----
function onde131(texto){
 const n=normalize(texto).replace(/[^a-z0-9\s-]+/g,' ').replace(/\s+/g,' '),ids=new Set()
 const num=(n.match(/\b(?:em|n[oa]s|para|pra|pros|de) (\d{1,2}|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|quinze|vinte) (?:estados|lugares)\b/)||[])[1]
 const q=num?+num||({...NUM124,quinze:15,vinte:20})[num]:null
 if(q)return {q}
 const fora=[...n.matchAll(/\b(?:menos|exceto|fora|tirando) (?:o |a |os |as |em |no |na )?(.{2,40})/g)].flatMap(m=>estados131(m[1],m[1]))
 const Z=ZONAS84.filter(([z])=>new RegExp('\\b'+(z==='Centro-Oeste'?'centro.?oeste':normalize(z))+'\\b(?! de)').test(n.replace(/mato grosso do sul|rio grande do (sul|norte)/g,'')))
 if(Z.length)for(const [,u] of Z)for(const x of u)ids.add(provinces.indexOf(x))
 for(const i of estados131(n.replace(/\b(menos|exceto|fora|tirando)\b.*/,''),texto))ids.add(i)
 if(!ids.size&&/\b(cada (um dos |uma das )?(estados?|uf|capita\w+)|todo(s)? (o |os |as )?(os )?(\d+ )?(estados?|pais|brasil|capitais|lugar(es)?|canto)|todas as (capitais|bases|ufs)|(pelo|no) (pais|brasil)( todo| inteiro)?|27|estados todos|por estado|(nos|pros|para os|pelos|entre os|com os) estados|em tudo|geral)\b/.test(n))provinces.forEach((_,i)=>ids.add(i))
 for(const i of fora)ids.delete(i)
 return ids.size?{ids:[...ids]}:{}
}
function estados131(n,texto){
 const out=[];n=' '+normalize(n).replace(/\bminas\b(?! gerais)/g,'minas gerais').replace(/\brio\b(?! (grande|branco|de janeiro))/g,'rio de janeiro')+' '
 provinces.map((u,i)=>[u,i,normalize(nomeEst87(i)),normalize(CAPITAIS61[u])]).sort((a,b)=>b[2].length-a[2].length).forEach(([u,i,e,c])=>{
  if(e==='para'){if(/Pará|pará/.test(texto)||/ (no|do|o) para /.test(n)||n.includes(' belem '))out.push(i);return}
  const nome=new RegExp('\\b('+e+'|'+c+')\\b');if(nome.test(n)){out.push(i);n=n.replace(new RegExp('\\b('+e+'|'+c+')\\b','g'),' ')}else if(new RegExp('\\b'+u+'\\b').test(texto))out.push(i)})
 return out
}
// ---- O quê ----
function ler131(texto){
 const n=normalize(texto).replace(/[^a-z0-9\s-]+/g,' ').replace(/\s+/g,' ').trim(),acts=[]
 if(/\?\s*$/.test(texto)&&!/^(pode|consegue|da para|tem como|voce pode)\b/.test(n)||/\b(nao|nunca) (faz|faca|cria|constr|mexe|quero|precisa|manda)/.test(n)||!FAZ131.test(n))return acts
 let anda=null
 // Cada pedaço da frase é uma ordem. O lugar dito em um pedaço vale para os outros.
 const partes=texto.split(/[\n.;!?]+|,|\be (?=(?:tamb[ée]m |depois |a[ií] |j[áa] )?(?:um |uma |uns |umas |os |as |o |a )?(?:cri|constr|coloc|divid|distribu|faz|fa[çc]|mand|produz|aument|abr|bot|equip|compr|mais|\d|hospita|escola|creche|delegacia|saneamento|universidade|base|estrada|turma|batalh))/i).map(t=>t.trim()).filter(Boolean),L=partes.map(onde131),geral=L.find(x=>x.ids||x.q)||{}
 partes.forEach((t,k)=>{
  const p=normalize(t).replace(/[^a-z0-9\s-]+/g,' ').replace(/\s+/g,' ').trim(),o=L[k].ids||L[k].q?L[k]:geral,num=+(p.match(/\b(\d{1,4})\b(?! (?:estados|lugares|bi|bilh))/)||[])[1]||({...NUM124,um:0,uma:0})[(p.match(/\b(dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez)\b(?! (?:estados|lugares))/)||[])[1]]||0
  if(FAZ131.test(p))anda=p
  if(!anda)return
  const tropa=/\b(batalh\w+|divis(ao|oes)|tropas?|pelotao|pelotoes|soldados|regimento\w*|exercito|militares|guarnic\w+|efetivo)\b/.test(p)&&!/policia/.test(p),armas=ARMAS131.findIndex(r=>r.test(p)),arsenalzao=/\b(arsenal|armamento|armas|equipamento\w*|armamentos)\b/.test(p),divide=/\b(divid\w+|distribu\w+|espalh\w+|repart\w+|separ\w+)\b/.test(p)||!/\b(cri|constr|produz|fabri|compr)/.test(p)&&/\b(divid\w+|distribu\w+|espalh\w+|repart\w+)\b/.test(anda)
  if((arsenalzao||armas>=0)&&/\b(produz\w*|fabri\w+|compr(a|e|ar)|faz|faca|mais)\b/.test(FAZ131.test(p)?p:anda)&&!divide){acts.push({a:'produzir',j:armas>=0?armas:null,n:Math.max(1,Math.min(500,num||10))});return}
  if(arsenalzao||armas>=0&&(divide||/\bequip/.test(p))){acts.push({a:'arsenal',...o});if(!tropa)return}
  if(tropa){acts.push({a:'tropa',nova:/\b(cri\w+|nov[oa]s?|mont\w+|form(a|e|ar))\b/.test(p)||!divide&&!/\b(mand|envi|transfer|lev|desloc)/.test(p),...o});return}
  if(/\b(verba|orcamento|dinheiro|recursos?)\b/.test(p)&&/\b(aument|sob|subir|reforc|dobr|baix|cort|reduz|diminu|coloc|bot|mais|menos|investe)/.test(p)){const v=+(p.match(/\bpara (\d{1,2})\b|\bpra (\d{1,2})\b/)||[]).slice(1).find(Boolean)||null,menos=/\b(baix|cort|reduz|diminu|menos)/.test(p),d=num&&!v?num:2;acts.push({a:'verba',v,d:/\bdobr/.test(p)?'x2':menos?-d:d,p});return}
  if(/\bseca\b/.test(p))return
  const achou=OBRAS131.filter(([r])=>r.test(p));let feito=new Set()
  for(const [,tipo,j] of achou){const c=tipo+j;if(feito.has(c)||tipo==='base'&&feito.has('bairro3')||c==='local1'&&feito.has('local6')&&!/escola|colegio/.test(p)||c==='local2'&&false)continue;feito.add(c);const um=/\b(uma?|o|a) [a-z]+/.test(p)&&!num;acts.push({a:'obra',tipo,j,...(o.ids||o.q?o:num?{q:num}:{q:um?1:5,duvida:!um})})}
 })
 // Batalhão novo já leva a base junto quando falta.
 if(acts.some(a=>a.a==='tropa'))for(let k=acts.length;k--;)if(acts[k].tipo==='base')acts.splice(k,1)
 const vistos=new Set();return acts.filter(a=>{const k=a.a+(a.tipo||'')+(a.j??'');if(vistos.has(k))return false;vistos.add(k);return true}).slice(0,6)
}
// ---- Quanto custa e o que falta ----
const temTropa131=i=>defense().units.some(u=>u.destino===i||u.destino==null&&u.location==null&&(u.base??9)===i)
const temBase131=i=>i===9||republic().bases.includes(i),fazBase131=i=>service().works.some(b=>b.i===i)
function plano131(acts,min){
 const P=[];for(const x of acts){
  if(x.a==='tropa'){
   const ids=(x.ids||(x.q?provinces.map((_,i)=>i).sort((a,b)=>uf84(b).crime-uf84(a).crime).slice(0,x.q):[9])).filter(i=>!temTropa131(i)||!x.nova&&x.ids?.length<5)
   if(!ids.length){P.push({...x,ids,c:0,t:'todos esses estados já têm tropa',vazio:1});continue}
   // Primeiro usa quem está sobrando na mesma base. Só cria o que falta.
   const porBase={};for(const u of defense().units)if(u.location==null&&!u.duty&&u.destino==null)(porBase[u.base??9]??=[]).push(u.id)
   const livres=Object.entries(porBase).flatMap(([b,l])=>ids.includes(+b)?l.slice(1):x.nova?l.slice(1):l),usa=livres.slice(0,ids.length),novas=x.nova||!usa.length?ids.length-usa.length:0,alvo=ids.slice(0,usa.length+novas),bases=alvo.filter(i=>!temBase131(i)&&!fazBase131(i))
   P.push({...x,ids:alvo,usa,novas,bases,c:novas*4+bases.length*5,u:9,t:(alvo.length>1?alvo.length+' batalhões':'batalhão')+' em '+lista131(alvo)+(usa.length?', '+usa.length+' de tropa que já temos':'')+(bases.length?' e '+bases.length+(bases.length>1?' bases novas':' base nova'):'')})
  }else if(x.a==='arsenal'){const q=republic().equipment.reduce((a,b)=>a+b,0);P.push({...x,ids:x.ids||provinces.map((_,i)=>i),c:0,vazio:q?0:1,t:q?'arsenal dividido entre '+lista131(x.ids||provinces.map((_,i)=>i))+' ('+men(q)+' unidades)':'o estoque de armas está zerado, precisa produzir antes'})}
  else if(x.a==='produzir'){const {count,cost}=productionOrder(x.j,x.n);P.push({...x,c:cost,t:'produzir '+men(count)+' '+(x.j==null?'unidades de todos os tipos':arsenal[x.j].toLowerCase())})}
  else if(x.a==='verba'){const k=[0,1,2,3,4,5,6].find(k=>new RegExp('\\b'+[ 'defesa|exercito','seguranca|policia','educacao','tecnologia|ciencia','saude','espac\\w+','inteligencia|abin'][k]+'\\b').test(x.p))??(/^m[0-6]$/.test(min)?+min[1]:null);if(k==null){P.push({...x,c:0,vazio:1,t:'verba de qual área? Essa pasta não tem orçamento próprio'});continue}const de=s.budget[k],v=Math.max(0,Math.min(15,x.v??(x.d==='x2'?de*2:de+x.d)));P.push({...x,k,v,c:0,vazio:v===de?1:0,t:v===de?'a verba de '+sectors[k]+' já está em R$ '+de+' bi':'verba de '+sectors[k]+' de R$ '+de+' para R$ '+v+' bi por mês'})}
  else{const o=obra84(x.tipo,x.j),todos=livres84(o);let l=x.ids?todos.filter(i=>x.ids.includes(i)):todos.slice(0,x.q||1);if(!l.length&&x.ids&&x.ids.length<4&&o.repete)l=x.ids.filter(o.livre)
   P.push({...x,ids:l,c:custo84(o,l),vazio:l.length?0:1,t:l.length?o.t+' em '+lista131(l):o.t+': já tem ou está em obra nesses estados'})}
 }
 return P
}
const total131=P=>P.reduce((a,x)=>a+x.c,0)
// Se o dinheiro não dá para tudo, corta o que sobra, começando por quem menos precisa.
function cabe131(P){
 let g=unlimited()?1e9:Math.max(0,s.cash);return P.map(x=>{
  if(x.c<=g){g-=x.c;return x}
  if(x.a==='tropa'){const ids=[];let c=0,u=x.usa.slice();const usa=[],bases=[];let novas=0;for(const i of [...x.ids].sort((a,b)=>x.bases.includes(a)-x.bases.includes(b))){const k=(u.length?0:4)+(x.bases.includes(i)?5:0);if(c+k>g)continue;c+=k;ids.push(i);if(u.length)usa.push(u.shift());else novas++;if(x.bases.includes(i))bases.push(i)}g-=c;return {...x,ids,usa,novas,bases,c,vazio:ids.length?0:1,t:ids.length?(ids.length>1?ids.length+' batalhões':'batalhão')+' em '+lista131(ids):x.t}}
  if(x.a==='obra'){const o=obra84(x.tipo,x.j),l=[];let c=0;for(const i of x.ids){const k=o.preco?.(i)??o.c;if(c+k<=g){c+=k;l.push(i)}}g-=c;return {...x,ids:l,c,vazio:l.length?0:1,t:l.length?o.t+' em '+lista131(l):x.t}}
  return {...x,c:0,vazio:1}})
}
// ---- Fazer ----
function executa131(P,i){
 const feitos=[],D=defense();
 for(const x of P){
  if(x.vazio)continue
  if(x.a==='tropa'){
   if(!canPay(x.c))continue
   transfer(-x.c);const usa=x.usa.slice()
   for(const e of x.ids){let u=usa.length?findUnit(usa.shift()):null;if(!u||u.location!=null||u.duty){u={id:++D.serial,size:5000,location:null,gear:null};D.units.push(u)}
    u.alias='Batalhão '+sg131(e);if(temBase131(e)){u.base=e;delete u.destino}else{u.destino=e;u.base??=9;if(!fazBase131(e))service().works.push({i:e,end:s.m+2})}}
   reportArmy('Ordem do presidente · '+x.t);const falta=x.ids.filter(e=>!temBase131(e));feitos.push(x.t+(!falta.length?', já na base':falta.length===x.ids.length?', '+(falta.length>1?'todos chegam':'chega')+' quando a base ficar pronta, em '+date(s.m+2):', '+(x.ids.length-falta.length)+' já no lugar e '+falta.length+' esperando a base ficar pronta em '+date(s.m+2)))
  }else if(x.a==='arsenal'){
   D.partilha={ids:x.ids,m:s.m};const r=republic();let q=0
   for(const u of D.units){const e=u.destino??u.base??9;if(u.gear!=null||u.location!=null||u.duty||!x.ids.includes(e))continue;const j=(COSTA131.includes(sg131(e))?[0,6,1,5,3,2,4]:[0,6,1,3]).filter(j=>r.equipment[j]>0).sort((a,b)=>r.equipment[b]-r.equipment[a])[0];if(j==null)break;r.equipment[j]--;u.gear=j;q++}
   if(!(D.prontoM>s.m-6)){D.prontoM=s.m;s.dev.readiness[0]=clamp(s.dev.readiness[0]+5)}
   reportArmy('Arsenal dividido entre '+x.ids.length+' estados');feitos.push(x.t+(q?'. '+q+(q>1?' batalhões saíram equipados':' batalhão saiu equipado'):''))
  }else if(x.a==='produzir'){if(!canPay(x.c))continue;transfer(-x.c);for(const j of productionOrder(x.j,x.n).types)republic().equipment[j]+=x.n;feitos.push(x.t+', já no estoque')}
  else if(x.a==='verba'){const de=s.budget[x.k];s.budget[x.k]=x.v;log(sectors[x.k]+' • Orçamento atualizado','Verba mensal de R$ '+de+' bi para R$ '+x.v+' bi.');feitos.push(x.t)}
  else{const o=obra84(x.tipo,x.j),l=x.ids.filter(o.livre),c=custo84(o,l);if(!l.length||!canPay(c))continue;transfer(-c);l.forEach(o.fazer);feitos.push(o.t+' em '+lista131(l)+', '+'entrega em '+o.prazo)
   recordNews('Obras · '+o.t,o.t+' em '+plural84(o,l.length)+': '+lista131(l)+'. Investimento de R$ '+c+' bi.',null,x.tipo==='base'?'Defesa':'Obras')}
 }
 if(!feitos.length)return []
 const c=total131(P.filter(x=>!x.vazio)),n=nome126(i);log('Ordem do presidente a '+n,feitos.join('; ')+(c?'. Custo de R$ '+c+' bi.':'.'));Diretor.notar('Por ordem do presidente, '+n+' cuidou de: '+feitos.join('; ')+'.',c>=20);fato('Ordem cumprida por '+n+': '+feitos.join('; '))
 ;(vida().memoria[i]??=[]).unshift('Em '+date(s.m)+' cumpri a ordem dele: '+feitos.join('; ').slice(0,220))
 if(ministro62(i)&&pessoa62(i))pessoa62(i).loyalty=clamp(pessoa62(i).loyalty+1)
 Som.tocar('vitoria');persist();atualizarTopo();return feitos
}
// ---- A conversa ----
const notas131=new Map(),pend131=()=>{const v=vida();return v.ordens131??={}}
const calar131=(i,t)=>notas131.set(i,[...(notas131.get(i)||[]),t])
async function manda131(i,texto){
 if(!pega131(i)||s.fora||!texto)return false
 const n=normalize(texto).trim(),o=pend131()[i]
 if(o){
  if(o.m!==s.m)delete pend131()[i]
  else if(n.length<60&&/^(pode( fazer| ir| mandar| tocar)?|sim|autorizo|autorizado|autorizada|manda( ver| bala)?|faz|faca|ok|blz|beleza|bora|isso|vai|claro|libera(do)?|toca|confirmo|confirmado|fechado|aprovado)\b(?!.*\bnao\b)/.test(n)){autoriza131(i,false,true);return true}
  else if(n.length<60&&/^(nao|cancela|deixa|espera|esquece|para\b|melhor nao|agora nao)/.test(n)){delete pend131()[i];calar131(i,'CANCELADO: ele desistiu da ordem, nada foi feito nem gasto');persist();return true}
 }
 let acts=ler131(texto)
 if(!acts.length)acts=await ia131(i,texto)
 if(!acts.length)return false
 const P=plano131(acts,chaveMin131(i)),bons=P.filter(x=>!x.vazio);for(const x of P.filter(x=>x.vazio))calar131(i,'NÃO PRECISOU OU NÃO DEU: '+x.t)
 if(!bons.length)return true
 repassa131(i,bons)
 const c=total131(bons)
 if(!c||unlimited()||canPay(c)&&c<=Math.max(12,Math.min(60,s.cash*.3))&&!bons.some(x=>x.duvida)){conta131(i,executa131(bons,i),c);return true}
 pend131()[i]={P:bons,m:s.m,c};persist()
 calar131(i,'FALTA O OK DELE, ainda não foi feito: '+bons.map(x=>x.t).join('; ')+'. Custa R$ '+c+' bi, o Tesouro tem R$ '+s.cash+' bi'+(canPay(c)?'. Diga o custo e peça o ok':'. NÃO DÁ PARA TUDO: diga isso e ofereça fazer o que cabe')+'. Ele pode responder “pode fazer” ou tocar no botão');return true
}
const conta131=(i,f,c)=>calar131(i,f.length?'FEITO AGORA: '+f.join('; ')+(c?'. Custou R$ '+c+' bi':''):'NÃO DEU: o dinheiro não alcançou')
// Ordem de outra pasta: ele aciona o colega, e diz isso.
function repassa131(i,P){
 const meu=chaveMin131(i),dono=x=>x.a==='obra'?OBRAS131.find(o=>o[1]===x.tipo&&o[2]===x.j)?.[3]||'a0':x.a==='verba'?'m'+x.k:'m0'
 if(meu==='a0')return
 const l=[...new Set(P.map(dono).filter(k=>k!==meu).map(quemDe131))].filter(j=>j!==i);if(l.length)calar131(i,'NÃO É TODA DA TUA PASTA: você já acionou '+l.map(j=>nome126(j)+' ('+cargo126(j)+')').join(' e ')+' para tocar junto. Conte isso')
}
function autoriza131(i,parte=false,papo=false){
 const o=pend131()[i];if(!o)return;delete pend131()[i]
 const P=parte||!canPay(o.c)?cabe131(plano131(o.P,chaveMin131(i))):plano131(o.P,chaveMin131(i)),c=total131(P.filter(x=>!x.vazio)),f=executa131(P,i)
 conta131(i,f,c);persist();if(papo)return
 toast(f.length?'Ordem cumprida · '+c+' bi':'Não deu para fazer');const t=parte?'Faz o que cabe no orçamento.':'Pode fazer.';note37(i,t,true);pintarChat(i);responder60(i,'')
}
function cancela131(i){delete pend131()[i];persist();pintarChat(i);toast('Ordem cancelada')}
async function ia131(i,texto){
 const n=normalize(texto);if(!IA.viva()||n.length<14||/\?\s*$/.test(texto)||!FAZ131.test(n)||!/\b(estado|estados|norte|nordeste|sul|sudeste|pais|brasil|obra\w*|constr\w*|base\w*|tropa\w*|quarte\w*|arma\w*|militar\w*|verba|orcamento|hospita\w*|escola\w*|policia\w*|predio\w*|posto\w*|centro\w*|medic\w*|professor\w*|estrutura|unidade\w*|capita\w*)\b/.test(n))return []
 try{
  const r=await IA.json(`Jogo de presidente. Ele mandou uma ordem a ${who37(i)}. Traduza para ações do jogo, só se for mesmo uma ordem para fazer algo agora.
AÇÕES: ${JSON.stringify({tropa:'criar ou levar batalhões aos estados',arsenal:'dividir as armas entre os estados',produzir:'fabricar armas, com quantos',verba:'mudar o orçamento da pasta, com valor em bi por mês',...Object.fromEntries(OBRAS131.map(([,t,j])=>[t+(j??''),obra84(t,j).t]))})}
ORDEM: ${JSON.stringify(texto.slice(0,500))}
Responda só com JSON: {"acoes":[{"acao":"local0","estados":["SP"],"todos":false,"quantos":0,"valor":0}]}. "estados" com siglas; "todos" se for o país inteiro; "quantos" se ele disse só a quantidade de estados ou de armas. Lista vazia se for conversa, pergunta ou algo fora da lista.`,14000,null,500,true,'conversa')
  return (Array.isArray(r.acoes)?r.acoes:[]).slice(0,5).map(x=>{
   const ids=x.todos?provinces.map((_,i)=>i):(Array.isArray(x.estados)?x.estados:[]).map(u=>provinces.indexOf(u)).filter(k=>k>=0),q=entre(x.quantos,0,500)||0,o=ids.length?{ids}:q?{q:Math.min(27,q)}:{q:1}
   if(x.acao==='tropa')return {a:'tropa',nova:true,...o};if(x.acao==='arsenal')return {a:'arsenal',...(ids.length?{ids}:{})};if(x.acao==='produzir')return {a:'produzir',j:null,n:Math.max(1,q||5),duvida:1};if(x.acao==='verba')return entre(x.valor,0,15)?{a:'verba',v:entre(x.valor,0,15),p:''}:null
   const b=OBRAS131.find(([,t,j])=>t+(j??'')===x.acao);return b?{a:'obra',tipo:b[1],j:b[2],...o}:null}).filter(Boolean)
 }catch{return []}
}
function nota131(i){
 const f=notas131.get(i);if(!pega131(i))return ''
 notas131.delete(i);if(f?.length)dito132.set(i,f);else dito132.delete(i)
 return f?.length?'\nELE TE DEU UMA ORDEM, E O JOGO JÁ RESOLVEU ASSIM (é a verdade, use os números e estados daqui): '+f.join('. ')+'. Responda como quem executou: conte o que foi feito e o prazo em 2 ou 3 mensagens curtas, do teu jeito, com um detalhe da tua área. Não prometa nada além disso.':'\nVocê pode cumprir ordens diretas dele, como construir na tua área, mandar tropa ou mudar verba. Nesta mensagem nenhuma ordem foi executada: não diga que fez, criou ou enviou nada. Se ele quis mandar e não ficou claro, pergunte o quê e em quais estados.'
}
function reserva131(i){
 const f=notas131.get(i);if(!f?.length)return null
 notas131.delete(i);return f.flatMap(t=>{const [a,...b]=t.split(/: /),x=b.join(': '),M=x&&x[0].toUpperCase()+x.slice(1);return /^FEITO/.test(a)?[pick(['Feito, chefe.','Ordem cumprida.','Já está andando.']),...M.split('; ').slice(0,3).map(t=>t[0].toUpperCase()+t.slice(1)+(/\.$/.test(t)?'':'.'))]:/^FALTA/.test(a)?[M.split('. Diga o')[0].split('. NÃO DÁ')[0]+'.',/NÃO DÁ/.test(t)?'Não dá para tudo. Faço o que cabe?':'Posso tocar?']:/^CANCELADO/.test(a)?['Certo, não mexi em nada.']:/^NÃO É/.test(a)?['Parte disso é de outra pasta. '+M.split('. Conte')[0].replace('você já acionou','Já acionei').replace('Você já acionou','Já acionei')+'.']:[M+'.']}).slice(0,5)
}
const cartao131=i=>{const o=pend131()[i];if(!o||o.m!==s.m||s.fora)return '';const da=canPay(o.c),P=da?null:cabe131(plano131(o.P,chaveMin131(i))),c=P?total131(P.filter(x=>!x.vazio)):0;return '<div class="acordo60"><small>Ordem esperando o teu ok</small><b>'+escapeText(o.P.map(x=>x.t[0].toUpperCase()+x.t.slice(1)).join(' + '))+'</b><span>Custa R$ '+o.c+' bi · Tesouro R$ '+treasury()+' bi</span><div>'+(da?btn('Pode fazer · '+o.c+' bi','autoriza131('+i+')'):c?btn('Fazer o que cabe · '+c+' bi','autoriza131('+i+',true)'):'')+btn('Cancelar','cancela131('+i+')')+'</div></div>'}
// ---- Ideias de ordem ----
const IDEIAS131={m0:['Cria um batalhão para cada estado e coloca nas bases','Divide o nosso arsenal entre todos os estados','Constrói base militar em todos os estados','Produz 20 tanques','Manda tropa para o Norte'],m1:['Constrói delegacia em todos os estados','Constrói delegacia nos 5 estados que mais precisam','Aumenta a verba da segurança'],m2:['Constrói escola em todos os estados','Constrói creche no Nordeste','Faz universidade no Norte','Abre turma de formação em todos os estados'],m3:['Constrói centro tecnológico em todos os estados','Aumenta a verba da tecnologia'],m4:['Constrói hospital em todos os estados','Leva saneamento para o Norte e o Nordeste','Abre restaurante popular nos 5 estados que mais precisam'],m5:['Aumenta a verba do espaço'],m6:['Aumenta a verba da inteligência'],m7:['Constrói parque solar no Nordeste','Constrói parque solar em todos os estados'],a0:['Constrói estrada em todos os estados','Faz polo de empregos no Nordeste','Constrói moradia no Sudeste']}
function telaOrdem131(i){
 const l=IDEIAS131[chaveMin131(i)]||IDEIAS131.a0
 show('Dar uma ordem','<p>Escreva do teu jeito na conversa. '+escapeText(nome126(i))+' entende o quê e onde, e faz. Se for caro, pede o teu ok antes.</p>'+l.map((t,k)=>btn(t,'dizer131('+i+','+k+')','card')).join('')+btn('Voltar','chat37('+i+')','link wide'))
}
function dizer131(i,k){chat37(i);$('#msg38').value=(IDEIAS131[chaveMin131(i)]||IDEIAS131.a0)[k];$('#msg38').focus()}
// ---- Arsenal por estado e chegada nas bases ----
function parte131(e){
 const p=defense().partilha;if(!p?.ids.includes(e))return []
 return republic().equipment.map((q,j)=>{const l=NAVAL131.includes(j)?p.ids.filter(k=>COSTA131.includes(sg131(k))):p.ids,k=l.indexOf(e);return k<0||!l.length?0:Math.floor(q/l.length)+(k<q%l.length?1:0)}).map((n,j)=>[n,j]).filter(([n])=>n)
}
const UM131=['Tanque','Caça','Submarino','Drone','Porta-aviões','Fragata','Helicóptero']
const guarda131=e=>{const l=parte131(e);return l.length?'<article><b>Arsenal neste estado</b><p>'+l.map(([n,j])=>men(n)+' '+(n>1?arsenal[j]:UM131[j]).toLowerCase()).join(' · ')+'</p></article>':''}
function mesOrdens131(){
 for(const [i,o] of Object.entries(pend131()))if(o.m<s.m)delete pend131()[i]
 const l=[];for(const u of defense().units)if(u.destino!=null&&temBase131(u.destino)&&u.location==null){u.base=u.destino;delete u.destino;l.push(u.base)}
 if(!l.length||s.fora)return
 reportArmy('Batalhões instalados · '+lista131(l));persist();puxarAssunto(quemDe131('m0'),['Presidente, as bases ficaram prontas.',(l.length>1?'Os batalhões de ':'O batalhão de ')+lista131(l)+(l.length>1?' já estão no lugar.':' já está no lugar.'),defense().units.some(u=>u.destino!=null)?'Faltam alguns, aviso quando chegarem.':'Pode conferir no Mapa de tropas.'],null,'urgente')
}
