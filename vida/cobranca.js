// Quem ficou sem resposta cobra, uma ou duas vezes, sempre sobre o que pediu. E a família voltou a ser família.
const PEDE106=/\?|\b(preciso|precisamos|espero|esperando|aguardo|aguardamos|resposta|responde|pode|podemos|consegue|autoriz|decid|proposta|negociar|quero|queremos|solicit|peco|pedimos|urgente|reuniao|liberar|resolver)/
const GAP106=[240,150,90]
const podeCobrar106=i=>chega123(i)&&!group46(i)&&!special49(i)&&!muted49(i)&&!(familia95(i)&&(ehEx95(parente95(i))||parente95(i).fora||parente95(i).id<6))&&!(ministro62(i)&&!pessoa62(i))&&!(i>=0&&(annexed(i)||enemy(i)))
function bloco106(q){const b=[];for(let k=q.length-1;k>=0&&!q[k].mine;k--)b.unshift(q[k]);return b}
// Só vale o que ainda espera resposta: pedido, pergunta ou proposta. Despedida não é cobrada.
function espera106(i,q){
 const b=bloco106(q);if(!b.length)return false
 return b.some(m=>PEDE106.test(normalize(m.t)+(m.t.includes('?')?'?':'')))||!!vida().propostas[i]
}
function vigiar106(){
 if(!s?.vida||s.fora?.tipo||document.hidden||document.body.classList.contains('opening'))return
 const v=vida(),th=expansion().threads,novo=!v.cobra,c=v.cobra??={},agora=Date.now()
 for(const [k,q] of Object.entries(th)){
  const u=q?.at(-1);if(!u)continue
  if(u.mine){delete c[k];continue}
  // Mensagens de antes desta versão não viram uma fila de cobrança.
  if(!c[k])c[k]={s:u.seq,n:novo?9:0,m:s.m,t:agora}
  else if(c[k].s!==u.seq)c[k]={s:u.seq,n:0,m:s.m,t:agora}
 }
 if(novo)return persist()
 if(agora-(v.cobraEm||0)<GAP106[IA.cfg.zap??0]*1000||chamada61||$('#palco72')||modal.dataset.surp)return
 const l=Object.entries(c).map(([k,x])=>[+k,x]).filter(([i,x])=>{
  const fam=familia95(i),lim=fam?1:2,mes=s.m-x.m,min=(agora-x.t)/60000
  if(x.n>=lim||!th[i]?.length||digitando60.has(chave60(i))||!podeCobrar106(i))return false
  if(modal.open&&$('#history38')?.dataset.contact===String(i))return false
  return (x.n||fam?mes>=2&&min>=2||min>=30:mes>=1&&min>=1.5||min>=10)&&espera106(i,th[i])
 }).sort((a,b)=>a[1].t-b[1].t)[0]
 if(l)cobrar106(l[0],l[1])
}
const trecho106=q=>{const m=bloco106(q).find(m=>PEDE106.test(normalize(m.t)+(m.t.includes('?')?'?':'')))||bloco106(q)[0],t=m.t.replace(/\s+/g,' ').trim().replace(/^(presidente|chefe|majestade)[,.!]\s*/i,'');return t.length>70?t.slice(0,67).replace(/\s\S*$/,'').replace(/[.,;:]+$/,'')+'…':t}
function reserva106(i,q,n){
 const t='“'+trecho106(q)+'”',nome=s.name.split(' ')[0]
 if(familia95(i))return parente95(i).id<14?['Oi! Quando der, me responde? 💛']:[pick(['Sei que tua vida é corrida. Quando der, me responde, tá? 💛','Sem pressa, '+nome+'. Só não esquece de mim aí no meio dos papéis kkk'])]
 if(i>=0)return n?['Presidente, meu gabinete segue sem retorno sobre '+t+'.','Vou entender o silêncio como um não, por enquanto.']:['Presidente, conseguiu ver a minha mensagem?','Falo disto: '+t]
 if(i===-5)return [pick(['Ó, tu viu o que eu te mandei?','Tô te esperando ainda, viu.']),'Era sobre '+t]
 return n?['Voltei naquele assunto: '+t,'Preciso de um sim ou de um não. Do jeito que está, vou resolver sem você.']:[pick(['Conseguiu ver o que te mandei?','Oi, só para não se perder aqui.','Presidente, teve tempo de olhar aquilo?']),pick(['Conseguiu resolver a situação? ','Ainda está em aberto: '])+t]
}
let cobrando106=false
async function cobrar106(i,x){
 if(cobrando106)return
 cobrando106=true;const jogo=s,v=vida(),q=expansion().threads[i],n=x.n,seq=x.s,meses=s.m-x.m;v.cobraEm=Date.now();let l=null
 if(IA.viva())try{
  const tu=turnos99(q),fam=familia95(i)
  const ordem='(Passou '+(meses?meses+(meses>1?' meses':' mês'):'um bom tempo')+' e ele não respondeu a tua última mensagem. '+(fam?'Você sabe que a vida dele é corrida: mande UMA mensagem leve e carinhosa lembrando, sem cobrar nem fazer drama.':n?'É a segunda e última vez que você cobra: retome o assunto, diga o que acontece se ele não responder, e encerre.':'Chame a atenção dele do teu jeito: pergunte se conseguiu ver e se resolveu a situação, citando o assunto concreto.')+' Se os fatos mostram que ele já resolveu, reconheça isso. 1 ou 2 mensagens curtas, sem repetir as frases de antes.)'
  if(tu.at(-1)?.eu)tu[tu.length-1]={eu:true,t:ordem};else tu.push({eu:true,t:ordem})
  const t=await IA.conversa({sistema:sistema99(i),turnos:tu,limite:40000});l=linhas99(t,nome99(i),false,q.filter(m=>!m.mine).slice(-10).map(m=>m.t)).map(m=>m.t).slice(0,2)
 }catch{}
 cobrando106=false
 if(s!==jogo||expansion().threads[i]?.at(-1)?.seq!==seq)return
 if(!l?.length||l.some(falaDeRombo))l=reserva106(i,q,n)
 if(!receber(i,l[0],true,'cobranca'))return
 for(const t of l.slice(1))receber(i,t,false,'resposta')
 v.cobra[i]={s:expansion().threads[i].at(-1).seq,n:n+1,m:s.m,t:Date.now()}
 // Ser ignorado duas vezes esfria a relação, sem castigo pesado.
 if(n&&!familia95(i)){v.humor[i]=entre((v.humor[i]||0)-2,-10,10);v.memoria[i]=['Ele me deixou sem resposta duas vezes.',...(v.memoria[i]||[])].slice(0,30)}
 persist()
}
setInterval(vigiar106,5000)
// ---- Família: orgulho e carinho primeiro, cobrança só de vez em quando ----
const TRATO106=' VOCÊS SE AMAM E SE TRATAM BEM. Todos sabem que a vida de presidente é corrida e não levam para o lado pessoal. O normal é apoio, orgulho, brincadeira, cuidado, novidade de casa. Reclamar da ausência é raro, no máximo uma vez a cada muitas conversas, e sempre com carinho e bom humor. Você NUNCA expõe, ataca ou desabafa sobre ele em público ou para a imprensa.'
const HATER106=/nunca (esta|aparece|liga|vem|tem tempo)|sumid|abandon|ausent|vergonha|decepc|cansei|cansad[oa] de|esquec(eu|e) (da|de|a) (familia|gente|mim|casa)|mentir|hipocrit|so pensa em|troc(a|ou) a familia|nao tem tempo|prioridade|expor|verdade sobre ele|saudade de quem/
// A família aparece nas redes e no noticiário em janelas curtas, a cada quatro meses.
function famLivre106(){
 const v=vida(),x=v.famVez??={m:s.m+3,ate:0}
 if(x.ate>Date.now())return true
 if(x.ate){x.ate=0;x.m=s.m+4;return false}
 if(s.m<x.m)return false
 x.ate=Date.now()+150000;return true
}
const daFamilia106=n=>{const i=idPorNomeFam95(n);return i!=null&&!ehEx95(parente95(i))}
const famFora106=(nome,texto)=>daFamilia106(nome)&&(!famLivre106()||HATER106.test(normalize(texto)))
function acalmar106(){
 const v=vida();if(v.famCalma||!v.pessoal)return
 v.famCalma=1
 for(const [f,i] of vivos95()){
  if(ehEx95(f))continue
  f.af=Math.max(f.af,62);v.humor[i]=Math.max(0,v.humor[i]||0);delete v.relacao?.[i];delete v.fichas?.[i]
  f.j=f.j.replace('magoada com a ausência','sente saudade e tem orgulho dele').replace('odeia quando a política invade a casa','segura a casa e torce por ele').replace('tem vergonha do pai famoso','finge que não liga, mas tem orgulho').replace('cobra um neto','reza por ele')
  if(v.memoria[i])v.memoria[i]=v.memoria[i].filter(t=>!HATER106.test(normalize(t)))
 }
}
