// Conversa com tempo de gente: você manda quantas mensagens quiser, a pessoa lê quando dá e responde tudo junto.
const ESPERA122=[['Na hora','Responde a cada mensagem, sem esperar.'],['Natural','Espera você terminar. Às vezes demora um pouco.'],['Vida real','Tem gente que só vê bem mais tarde.']]
const modo122=()=>IA.cfg.espera??1
const fila122=()=>vida().espera??={}
const nota122=new Map()
let tecla122=0
document.addEventListener('input',e=>{if(['msg38','txt97'].includes(e.target?.id))tecla122=Date.now()})
// Quanto silêncio indica que ele terminou de falar.
function pausa122(t){const n=normalize(t).trim();return /^(o+i+e*|ola|opa|e ai|eai|bom dia|boa tarde|boa noite|tudo (bem|bom)|blz|beleza|fala|salve|amor|mae|pai)\b.{0,14}$/.test(n)?7500:/\?\s*$/.test(t)&&n.length>18||n.length>90?4000:5500}
const AFAZER122=['numa reunião','dirigindo','no banho','almoçando','em outra ligação','com o celular carregando longe','dormindo um pouco','no meio de uma fila','com gente em volta'],AFAZER122G=['em reunião de gabinete','em um voo','em um evento oficial','em outra ligação']
// Assessora, grupos, urgência e papo que já está correndo não deixam esperando.
function demora122(i,q){
 if(modo122()<1||i===-5||group46(i)||special49(i)||i>=0&&(enemy(i)||exige64()[i])||vida().propostas[i])return 0
 const ult=q.findLast(m=>!m.mine);if(ult?.em&&Date.now()-ult.em<240000)return 0
 const real=modo122()===2,p=(real?.5:.2)*(i>=0?1.2:familia95(i)&&amor97(i)?.7:1)
 return Math.random()<p?(real?90+Math.random()*420:35+Math.random()*110)*1000:0
}
const PRESSA122=/urgent|responde|cade voce|ta ai|\bei\b|alo+\b|me liga|socorro|importante|agora/
function esperar122(i,texto){
 const f=fila122(),k=chave60(i),agora=Date.now(),q=expansion().threads[i]||[]
 // Se a pessoa ainda ia começar a escrever, ela para e lê o que chegou de novo.
 let antes=f[i]?.t||[];if(digitando60.has(k)&&!aoVivo64.get(k)?.length&&q.at(-2)?.mine&&volta122.has(i)){antes=[...volta122.get(i),...antes];digitando60.delete(k)}
 const x=f[i]??={t:[],d:0,m:s.m};x.t=[...antes,texto].slice(-12)
 if(x.d){if(PRESSA122.test(normalize(texto))||/\?\?/.test(texto))x.ate=Math.min(x.ate,agora+9000)}
 else x.ate=agora+pausa122(texto)
 persist();pintarChat(i)
}
const volta122=new Map()
function soltar122(i){
 const x=fila122()[i],q=expansion().threads[i]||[];delete fila122()[i]
 if(!q.length||muted49(i))return
 const n=x.t.length;nota122.set(i,(n>1?'Ele mandou '+n+' mensagens seguidas agora: leia como uma fala só e responda ao conjunto, sem ir item por item, mas sem deixar pergunta importante para trás. ':'')+(x.d?'Você só viu agora, porque estava '+x.d+'. Pode comentar isso de leve, ou não. Não peça desculpa demais.':''))
 volta122.set(i,x.t);responder60(i,x.t.join('\n')).finally(()=>{nota122.delete(i);if(!digitando60.has(chave60(i)))volta122.delete(i)})
}
const ocupado122=i=>vida().espera?.[i]?.d?vida().espera[i]:null
const digita122=id=>document.activeElement?.id===id&&$('#'+id)?.value.trim()&&Date.now()-tecla122<15000
function relogio122(){
 if(!s?.vida||document.hidden||document.body.classList.contains('opening'))return
 const agora=Date.now()
 for(const [k,x] of Object.entries(s.vida.espera||{})){
  const i=+k;if(x.m!==s.m&&x.d)x.ate=0
  if(agora<x.ate||digitando60.has(chave60(i)))continue
  const aberto=modal.open&&$('#history38')?.dataset.contact===k
  if(!x.d&&aberto&&digita122('msg38'))continue
  if(!x.d&&!x.viu){x.viu=1;const d=demora122(i,expansion().threads[i]||[]);if(d){x.d=pick(i>=0?AFAZER122G:AFAZER122);x.h=phoneTime();x.ate=agora+d;persist();if(aberto)pintarChat(i);continue}}
  soltar122(i)
 }
 // O direct do Clique segue o mesmo jeito.
 for(const d of [...(s.vida.clique?.dm||[]),...(s.vida.clique?.povo||[])]){
  const x=d.fila;if(!x||agora<x.ate||d.esp||aberta97===d.id&&$('#fala97')&&digita122('txt97'))continue
  delete d.fila;responder97(d,x.t.join('\n'),true)
 }
}
setInterval(relogio122,600)
function esperaDm122(d,t){
 d.m.push({t,eu:1});d.cob=0;if(d.povo)delete d.cob;if(d.m.length>40)d.m.splice(0,d.m.length-40)
 const x=d.fila??={t:[]};x.t.push(t);x.ate=Date.now()+pausa122(t);d.at=Date.now();Som.tocar('enviar');persist();falas97()
}
// ---- A casa primeiro: os outros países começam a chamar a partir do 5º mês, poucos de cada vez ----
const CALMA123=4
const meses123=()=>s.m-posse70()
function chega123(i){
 if(i<0||s.fora||meses123()>=9||enemy(i)||exige64()[i]||motivo70(i))return true
 const q=expansion().threads[i]||[];if(q.some(m=>m.mine))return true
 return meses123()>=CALMA123&&(q.length>0||(vida().chegou||[]).includes(i))
}
function mesChegada123(){
 if(s.fora)return
 const v=vida(),n=meses123()
 if(n<CALMA123||n>8)return
 if(n===CALMA123&&v.avisoMundo!==posse70()){v.avisoMundo=posse70();puxarAssunto(-5,['Casa mais ou menos arrumada, né?','Então respira, que agora o mundo quer te conhecer.','Os presidentes vão começar a chamar. Um de cada vez, eu segurei a fila 😅'],null,'urgente')}
 if(!v.boas)boasVindas70()
}
// Um parágrafo só vira mensagens soltas, do jeito que se manda no celular.
function picar122(l){
 if(l.length>2)return l
 return l.flatMap(f=>{
  if(f.t.length<65||f.voz)return [f]
  const p=[];for(const x of f.t.split(/(?<=[.!?…])\s+(?=[\p{Lu}“"¿])/u)){if(p.length&&(p.at(-1).length<22||x.length<14))p[p.length-1]+=' '+x;else p.push(x)}
  while(p.length>4)p.splice(p.length-2,2,p.slice(-2).join(' '))
  return p.map(t=>({...f,t:p.length>1?t.replace(/(?<!\.)\.$/,''):t}))
 })
}
// No direct, uma mensagem por vez, com tempo de digitar.
async function soltaDm122(d,l,jogo){
 for(const [k,x] of l.entries()){
  const m=typeof x==='string'?{t:x}:x
  if(k&&modo122()){await new Promise(ok=>setTimeout(ok,Math.min(3800,800+String(m.t||'').length*26)));if(s!==jogo)return false}
  d.m.push(m);d.at=Date.now();if(aberta97===d.id&&$('#fala97')){falas97();if(k<l.length-1)Som.tocar('msg')}persist()
 }
 return true
}
