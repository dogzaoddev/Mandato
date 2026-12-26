// A Maya é a porteira: quem é de fora fala com ela primeiro, e o presidente decide quando cada área pode chamar.
const AREAS124={
 politica:{ic:'🏛',n:'Governadores e deputados',de:1,pede:q=>['Tem governador e deputado me pedindo teu número.',q?q+' já ligou três vezes 🙄':'Uns querem obra, outros só querem aparecer.','Posso passar, ou segura um tempo?'],sim:'Passei. Vão chegar pedindo coisa, já te aviso.'},
 midia:{ic:'🎙',n:'Podcasts e influenciadores',de:2,pede:q=>['Ó, tem gente querendo marcar podcast contigo.',q?q+' foi quem mais insistiu.':'Tem uns bons e uns que só querem corte.','Posso passar teu contato?'],sim:'Fechou, vou liberar. Cuidado com o que fala que tudo vira corte 😂'},
 empresas:{ic:'💼',n:'Empresas e bastidores',de:3,pede:q=>['Os empresários estão rondando.',q?q+' quer conversar sobre investimento.':'Querem falar de fábrica, incentivo, essas coisas.','Libero ou deixo esperando?'],sim:'Liberado. Lê tudo antes de assinar, pelo amor.'},
 paises:{ic:'🌍',n:'Presidentes de outros países',de:4,pede:q=>['Os presidentes lá de fora querem te conhecer.',q?q+' já perguntou de você duas vezes.':'Segurei a fila porque você estava arrumando a casa 😅','Posso passar teu contato? Libero uns dois por mês, sem tumulto.'],sim:'Então o mundo vai te chamar. Um de cada vez, prometi pra você.'}}
const porta124=()=>{const v=vida();return v.porta??=Object.fromEntries(Object.keys(AREAS124).map(k=>[k,meses123()>=5?{st:'aberta',em:s.m}:{st:'fechada'}]))}
const area124=i=>i>=0?'paises':creator53(i)?'midia':business48(i)||private48(i)&&i!==-34?'empresas':gov87(i)||dep110(i)?'politica':null
const aberta124=a=>!!s.fora||porta124()[a].st==='aberta'
function livre124(i){
 const a=area124(i);if(!a||s.fora||i>=0&&(enemy(i)||exige64()[i]||motivo70(i)))return true
 const q=expansion().threads[i]||[],p=porta124()[a],meu=q.findLast(m=>m.mine)
 // Com quem ele puxou conversa, o papo segue, mesmo com a área fechada.
 if(meu&&(p.st!=='espera'||[date(s.m),date(s.m-1)].includes(meu.date)))return true
 if(p.st!=='aberta'){const n=who37(i).split(' · ')[0];if(p.st!=='espera')p.quer=n;return false}
 return a!=='paises'||q.length>0||(vida().chegou||[]).includes(i)||!!vida().boas&&!vida().boas.length||s.m-(p.em??0)>=4
}
const chega123=livre124
function decide124(a,meses){
 const p=porta124()[a];delete p.lemb
 if(meses===0){p.st='aberta';p.em=s.m;delete p.ate;delete p.semPrazo}
 else{p.st='espera';p.ate=s.m+(meses||6);p.semPrazo=meses==null?1:0}
 vida().portaUlt=a;fato('A Maya '+(meses===0?'liberou':'vai segurar até '+date(p.ate))+' o contato: '+AREAS124[a].n.toLowerCase());persist()
 if(a==='paises'&&meses===0)setTimeout(boasVindas70,3000)
}
const NUM124={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12}
function prazo124(n){
 if(/meio ano|semestre/.test(n))return 6
 if(/ano que vem/.test(n))return Math.max(1,12-s.m%12)
 if(/(mes que vem|proximo mes)/.test(n))return 1
 const m=n.match(/\b(\d{1,2}|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)\s*(?:a\s*\d+\s*)?(mes|meses|ano|anos)\b/);if(!m)return null
 return Math.min(48,(NUM124[m[1]]||+m[1])*(/^ano/.test(m[2])?12:1))||null
}
// Entende a ordem escrita do jeito dele: “pode passar”, “agora não, daqui uns 6 meses”, “segura os podcasts”.
function ordem124(texto){
 const n=normalize(texto).trim(),P=porta124(),pend=Object.keys(P).filter(a=>P[a].st==='perguntou').at(-1)||(P[vida().portaUlt]?.semPrazo?vida().portaUlt:null)
 let l=[['politica',/governador|deputad|politic|congresso/],['midia',/podcast|influenc|entrevist|youtub|programa/],['empresas',/empres|investid|lobist|bastidor/],['paises',/\bpais(es)?\b|presidentes|la de fora|estrangeir|gringo/]].filter(([,r])=>r.test(n)).map(x=>x[0])
 const cita=l.length>0,contato=/\b(passa|passar|chama|chamar|contato|numero|libera|liberar|segura|segurar|barra|autoriz)/.test(n);if(!cita&&/\b(todos|todo mundo|geral|ninguem)\b/.test(n)&&contato)l=Object.keys(AREAS124)
 const so=pend&&n.match(/^(?:uns |umas |por )?(\d{1,2}|[a-z]+)\.?$/),t=prazo124(n)??(so&&(+so[1]||NUM124[so[1]])||null),nao=/\b(nao|segura|segurar|espera|esperar|aguarda|aguardar|depois|mais tarde|adia|barra|fecha|ninguem|ainda nao)\b/.test(n),sim=/\b(sim|pode|podem|libera|liberar|passa|manda|deixa|claro|bora|ok|beleza|blz|autoriz\w*|abre|isso|aham|uhum|vai la|demoro|fechado)\b/.test(n)
 if(!l.length){
  // Um “ok” solto só vale se for resposta à pergunta dela, e não a outro assunto.
  const q=(expansion().threads[-5]||[]).slice(),pq=P[pend||'']?.q;if(q.at(-1)?.mine)q.pop()
  if(!pend||/\?\s*$/.test(texto)||n.length>70&&!contato&&t==null||pq&&!P[pend].semPrazo&&!contato&&t==null&&!bloco106(q).some(m=>pq.includes(m.t)))return null
  l=[pend]}
 else if(!contato&&!l.includes(pend)||/\?\s*$/.test(texto))return null
 if(t==null&&!nao&&!sim)return null
 const meses=t??(nao?null:0);for(const a of l)decide124(a,meses)
 return {l,meses}
}
let disse124=null
const resumo124=()=>Object.entries(porta124()).map(([a,p])=>AREAS124[a].n+': '+({aberta:'liberados',fechada:'segurando, ainda não perguntou',perguntou:'você PERGUNTOU se pode liberar e espera a resposta dele',espera:'segurando até '+date(p.ate)+', quando volta a perguntar'})[p.st]).join('; ')
let lidas124=[]
const ordemLida124=t=>String(t).split('\n').some(x=>lidas124.includes(x))
function ouvir124(i,texto){if(i!==-5||s.fora)return;const r=ordem124(texto);if(r){disse124=r;lidas124=[texto,...lidas124].slice(0,8);pintarChat(-5)}}
// O que a Maya precisa saber na hora de responder.
function nota124(i){
 if(i!==-5||s.fora)return ''
 const d=disse124;disse124=null
 return '\nVOCÊ FILTRA QUEM DE FORA PODE CHAMAR O PRESIDENTE. SITUAÇÃO: '+resumo124()+'.'+(d?' ELE ACABOU DE DECIDIR: '+d.l.map(a=>AREAS124[a].n).join(' e ')+' '+(d.meses===0?'LIBERADOS. Confirme do teu jeito.':d.meses?'só daqui a '+d.meses+(d.meses>1?' meses':' mês')+'. Confirme que vai segurar.':'AGORA NÃO, sem dizer prazo. Diga que segura e pergunte por quanto tempo.'):' Só fale disso se ele tocar no assunto, e nunca diga que liberou alguém sem ele mandar.')
}
function reservaMaya124(i){
 if(i!==-5||!disse124)return null
 const {l,meses}=disse124;disse124=null
 return meses===0?['Beleza.',l.length>1?'Liberei todo mundo. Boa sorte 😅':AREAS124[l[0]].sim]:meses?[pick(['Combinado.','Tá, deixa comigo.']),'Seguro até '+date(porta124()[l[0]].ate)+'. Aí eu te pergunto de novo.']:['Tá bom, eu seguro.','Por quanto tempo? Uns 3 meses, 6, um ano?']
}
function toque124(a,meses){
 const t=(meses===0?'Pode passar meu contato: ':'Agora não. Me pergunta de novo daqui a '+(meses===12?'1 ano':meses+' meses')+': ')+AREAS124[a].n.toLowerCase()+'.',i=-5
 decide124(a,meses);disse124={l:[a],meses};if(!modal.open||$('#history38')?.dataset.contact!=='-5'){modal.open&&modal.close();chat37(i)}
 Som.tocar('enviar');note37(i,t,true);persist();responder60(i,t)
}
const cartoes124=()=>s.fora?'':Object.entries(porta124()).filter(([,p])=>p.st==='perguntou'||p.semPrazo).map(([a,p])=>'<div class="acordo60"><small>A Maya pergunta</small><b>'+AREAS124[a].ic+' '+AREAS124[a].n+'</b><span>'+(p.semPrazo?'Por quanto tempo eu seguro?':'Posso passar o teu contato?')+'</span><div class="porta124">'+btn('Pode passar',"toque124('"+a+"',0)")+btn('3 meses',"toque124('"+a+"',3)")+btn('6 meses',"toque124('"+a+"',6)")+btn('1 ano',"toque124('"+a+"',12)")+'</div></div>').join('')
function telaPorta124(){
 if(s.fora)return toast('Fora do governo, ninguém filtra as tuas mensagens.')
 show('Quem pode me chamar','<p>A Maya segura quem é de fora. Família, ministros e emergências passam sempre. Se você chamar alguém, essa pessoa responde.</p>'+Object.entries(porta124()).map(([a,p])=>'<article><h3>'+AREAS124[a].ic+' '+AREAS124[a].n+'</h3><p>'+({aberta:'✅ Podem te chamar.',fechada:'⏳ A Maya ainda vai te perguntar.',perguntou:'❔ Esperando a tua resposta.',espera:'🚪 Segurando até '+date(p.ate)+'.'})[p.st]+'</p><div class="porta124">'+(p.st==='aberta'?'':btn('Liberar',"muda124('"+a+"',0)"))+btn('3 meses',"muda124('"+a+"',3)")+btn('6 meses',"muda124('"+a+"',6)")+btn('1 ano',"muda124('"+a+"',12)")+'</div></article>').join('')+btn('Falar com a Maya','modal.close();chat37(-5)','wide')+btn('Fechar','modal.close()','link wide'))
}
function muda124(a,m){decide124(a,m);telaPorta124();toast(m?'A Maya segura até '+date(porta124()[a].ate):'Liberado')}
// ---- Virada do mês: uma pergunta por vez ----
function mesPorta124(){
 if(s.fora)return
 const v=vida(),P=porta124(),n=meses123()
 if(aberta124('paises')&&!v.boas&&s.m-(P.paises.em??0)<4)boasVindas70()
 for(const a of Object.keys(P))if(P[a].st==='espera'&&s.m>=P[a].ate)Object.assign(P[a],{st:'fechada',volta:1,semPrazo:0})
 const aberto=Object.keys(P).find(a=>P[a].st==='perguntou')
 if(aberto){const p=P[aberto];if(s.m-p.m>=2&&!p.lemb&&puxaMaya124(['Ó, você não me falou nada sobre '+AREAS124[aberto].n.toLowerCase()+'.','Enquanto isso, continuo segurando, tá?']))p.lemb=1;if(s.m-p.m<2)return}
 const a=Object.keys(AREAS124).find(a=>P[a].st==='fechada'&&n>=AREAS124[a].de);if(!a)return
 const p=P[a],q=p.quer||candidato124(a),l=p.volta?[pick(['Lembra que você pediu para eu segurar?','Passou o prazo que você me deu.']),AREAS124[a].n+' continuam querendo falar contigo'+(q?', '+q+' na frente.':'.'),'Libero agora ou espero mais?']:AREAS124[a].pede(q)
 if(puxaMaya124(l)){p.st='perguntou';p.m=s.m;p.q=l;delete p.volta;persist()}
}
const puxaMaya124=l=>{if(muted49(-5))return false;puxarAssunto(-5,l,null,'urgente');return true}
function candidato124(a){
 if(a==='paises'){const i=pick(['ARG','URY','PRY','CHL','FRA'].map(paisDe).filter(i=>i>=0&&!annexed(i)));return i==null?'':who37(i)}
 if(a==='midia'){const k=Math.floor(Math.random()*voices53.length);return voiceName53(k)+', do '+shows53[k]+','}
 if(a==='politica'){const u=pick(republic().regions);return u.gov+', de '+u.uf+','}
 return pick(firms44)[0]
}
