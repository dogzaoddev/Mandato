// Subir leis em massa: cola a lista inteira, o jogo separa por número e título, mede o impacto e envia tudo junto.
const RASC125='mandato.pacote',MAX125=200
let aba125=0,lote125=null,todas125=0
// ---- Separar o texto ----
const limpaLinha125=l=>l.replace(/[<>`]/g,'').replace(/[\u200b\ufeff]/g,'').replace(/\*\*|__/g,'').replace(/^\s*#{1,6}\s*/,'').replace(/\t/g,' ')
const FORTE125=/^\s*(?:(?:lei|projeto|medida|decreto|item)\s*(?:n[º°o.]*|n[úu]mero)?|n[úu]mero|n[º°.]+|n[o.]\s)\s*(\d{1,3})\b\s*[ºª°]?\s*(?:[.):–—-]+\s*|\s+|$)(.*)$/i,FRACO125=/^\s{0,3}(\d{1,3})\s*(?:[ºª°]?\s*[.):–—-]+(?!\d)\s*|\uFE0F?\u20E3\s*|\s*$)(.*)$/
function separar125(texto){
 const L=String(texto).replace(/\r\n?/g,'\n').split('\n').map(limpaLinha125)
 const forte=L.map((l,i)=>{const m=l.match(FORTE125);return m&&[i,+m[1],m[2]]}).filter(Boolean),emOrdem=forte.filter((x,k)=>!k||x[1]===forte[k-1][1]+1)
 let C=[]
 if(emOrdem.length>1&&emOrdem.length>=forte.length*.6)C=emOrdem
 else{
  // Uma lista numerada dentro da lei recomeça do 1. Ela não pode virar outra lei.
  let esp=null,sub=0,subSolto=false
  L.forEach((l,i)=>{
   const m=l.match(FRACO125);if(!m)return
   const n=+m[1],solto=!i||!L[i-1].trim(),t=m[2].trim()
   if(esp==null){C.push([i,n,t]);esp=n+1;return}
   const cara=t.length<=110&&!/[.;]$/.test(t)
   if(sub&&n===sub+1&&!(n===esp&&(solto&&!subSolto||cara&&solto)))return void(sub=n,subSolto=solto)
   if(n===esp){C.push([i,n,t]);esp=n+1;sub=0;return}
   if(n===1){sub=1;subSolto=solto}
  })
 }
 return C.map(([i,n,t],k)=>{
  const corpo=L.slice(i+1,C[k+1]?.[0]??L.length);let titulo=t.trim()
  if(!titulo){const j=corpo.findIndex(x=>x.trim());if(j>=0)titulo=corpo.splice(0,j+1).at(-1).trim()}
  titulo=titulo.replace(/^(?:t[íi]tulo|nome(?: da lei)?|lei)\s*[:–—-]\s*/i,'')
  let b=corpo.join('\n').trim()
  // Tudo na mesma linha: “1. Título: o que a lei faz”.
  const m=titulo.match(/^(.{3,90}?)(?::|\s[–—-]|[.!?](?=\s))\s+(.{12,})$/)
  if(m&&(!b||titulo.length>110)){titulo=m[1];b=m[2]+(b?'\n'+b:'')}
  if(!b)b=titulo
  if(titulo.length>110)titulo=titulo.slice(0,107).replace(/\s\S*$/,'')+'…'
  titulo=titulo.replace(/^["“'](.*)["”']$/,'$1').replace(/[.:;,\s]+$/,'')
  b=b.replace(/^(?:descri[çc][ãa]o|o que (?:[ée]|faz)|texto(?: da lei)?|conte[úu]do)\s*:\s*/i,'')
  return {n,t:limpo(titulo,120)||'Lei '+n,b:b.replace(/\n{3,}/g,'\n\n').slice(0,LIMITE_LEI),on:true}
 }).slice(0,MAX125)
}
// ---- Aba ----
const lerPacote125=()=>lerJSON(RASC125,'')||''
const abas125=()=>'<div class="abas125">'+['Minhas leis','Subir em massa'].map((n,k)=>'<button aria-pressed="'+(aba125===k)+'" onclick="aba125='+k+';render()">'+n+'</button>').join('')+'</div>'
function paginaPacote125(){
 const n=(s.laws||[]).length
 return '<h2>Legislação</h2>'+abas125()+'<p>Cole todas as leis de uma vez. O jogo separa por <b>número e título</b>, e o que vem embaixo é a lei.</p><textarea id="massa125" rows="12" oninput="mexe125()" aria-label="Leis para subir" placeholder="1. Escola em tempo integral&#10;Toda escola pública terá ensino integral até 2030.&#10;&#10;2. Água no sertão&#10;O governo vai construir 100 mil cisternas no Nordeste.">'+escapeText(lerPacote125())+'</textarea><p id="conta125" role="status">'+conta125(lerPacote125())+'</p>'+btn('Conferir as leis','confere125()','gold wide')+'<label class="arq125">📄 Abrir um arquivo de texto (.txt)<input type="file" accept=".txt,.md,text/plain" onchange="arquivo125(this)"></label>'+btn('📂 Trazer de outra partida','outras125()','wide')+(n?btn('📋 Copiar as '+n+' leis desta partida','copiar125()','link wide'):'')+(lerPacote125()?btn('Limpar o texto',"porJSON(RASC125,null);render()",'link wide'):'')
}
function conta125(t){if(!t.trim())return 'Pode colar quantas quiser, até '+MAX125+' por vez.';const l=separar125(t);return l.length?'✅ '+l.length+(l.length>1?' leis encontradas':' lei encontrada')+(l.length>1?', da '+l[0].n+' à '+l.at(-1).n:''):'Não achei nenhum número. Comece cada lei com “1.”, “2.”, “3.”…'}
let temp125=0
function mexe125(){clearTimeout(temp125);temp125=setTimeout(()=>{const t=$('#massa125')?.value;if(t==null)return;guarda125(t);$('#conta125').textContent=conta125(t)},350)}
function guarda125(t){try{porJSON(RASC125,t||null)}catch{}}
async function arquivo125(el){const f=el.files?.[0];if(!f)return;if(f.size>3e6)return toast('Arquivo grande demais.');const b=await f.arrayBuffer();let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{t=new TextDecoder('windows-1252').decode(b)}guarda125(t);render();confere125()}
const textoDe125=l=>l.map((x,i)=>(i+1)+'. '+String(x.ideaTitle||x.title||'Lei').replace(/\s+nº\s*\d+$/,'')+'\n'+String(x.provisions||x.body||'').trim()).join('\n\n')
const unicas125=l=>{const v=new Set();return (l||[]).filter(x=>x.body&&(k=>!v.has(k)&&v.add(k))(normalize(x.provisions||x.body)))}
function outras125(){
 const l=listaPartidas().filter(([k,a])=>k!==slot&&unicas125(a.laws).length)
 show('Trazer de outra partida',l.length?'<p>Escolha de qual partida quer copiar as leis. Ela não muda em nada.</p>'+l.map(([k,a],i)=>btn('<strong>'+escapeText(a.rotulo||a.name)+'</strong><br><small>'+escapeText(nomeMandato(a))+' · '+date(a.m)+' · '+unicas125(a.laws).length+' leis</small>','traz125('+i+')','card')).join('')+btn('Fechar','modal.close()','link wide'):'<p>Nenhuma outra partida neste aparelho tem leis. Se você tem o texto delas, é só colar.</p>'+btn('Entendi','modal.close()','gold wide'))
}
function traz125(i){const l=listaPartidas().filter(([k,a])=>k!==slot&&unicas125(a.laws).length)[i];if(!l)return;modal.close();guarda125(textoDe125(unicas125(l[1].laws)));render();confere125()}
async function copiar125(){const t=textoDe125(unicas125(s.laws));try{await navigator.clipboard.writeText(t);toast('Leis copiadas. É só colar onde quiser.')}catch{show('Leis desta partida','<textarea rows="14" readonly onfocus="this.select()">'+escapeText(t)+'</textarea>'+btn('Fechar','modal.close()','wide'))}}
// ---- Conferir ----
function confere125(){
 const t=$('#massa125')?.value??lerPacote125();guarda125(t);const l=separar125(t)
 if(!l.length)return toast(t.trim()?'Não achei números no começo das linhas.':'Cole as leis primeiro.')
 const vistas=new Set()
 for(const x of l){const k=lawTextKey(corpoDaLei(leiDe125(x).partes));x.dup=vistas.has(k)||s.laws.some(o=>liveLaw(o)&&lawTextKey(o.comparison||o.provisions||o.body)===k);vistas.add(k);if(x.dup)x.on=false}
 lote125={l,m:s.m,jogo:s};telaConfere125()
}
function telaConfere125(){
 const l=lote125?.l;if(!l)return;const n=l.filter(x=>x.on).length,y=modal.open?modal.scrollTop:0,d=l.filter(x=>x.dup).length
 show('Conferir as leis','<p><b>'+l.length+'</b> encontradas, <b>'+n+'</b> marcadas para subir.'+(d?' '+d+(d>1?' já existem e ficaram':' já existe e ficou')+' de fora.':'')+'</p>'+(l.length===d?'':btn(n&&n===l.length-d?'Desmarcar todas':'Selecionar todas','todos125()','link'))+'<div class="lista125">'+l.map((x,i)=>'<article><label><input type="checkbox" '+(x.on?'checked':'')+' onchange="lote125.l['+i+'].on=this.checked;telaConfere125()"><span><small>Nº '+x.n+(x.dup?' · repetida':'')+'</small><strong>'+escapeText(x.t)+'</strong></span></label><details><summary>Ler o texto</summary><p class="pre">'+escapeText(x.b)+'</p>'+btn('✏️ Mudar o título','titulo125('+i+')','link')+(i?btn('⤴ Juntar com a de cima','junta125('+i+')','link'):'')+'</details></article>').join('')+'</div><div class="pe125">'+(n?btn('Continuar com '+n+(n===1?' lei':' leis'),'mede125()','gold wide'):'')+btn('Voltar e corrigir o texto','modal.close()','link wide')+'</div>')
 modal.scrollTop=y
}
function todos125(){const l=lote125.l,falta=l.some(x=>!x.on&&!x.dup);l.forEach(x=>x.on=falta&&!x.dup);telaConfere125()}
function junta125(i){const l=lote125.l,x=l[i],a=l[i-1];a.b=(a.b+'\n'+x.n+'. '+x.t+(x.b!==x.t?'\n'+x.b:'')).slice(0,LIMITE_LEI);l.splice(i,1);telaConfere125()}
function titulo125(i){const x=lote125.l[i];show('Título da lei','<input id="tit125" maxlength="120" value="'+escapeText(x.t).replaceAll('"','&quot;')+'">'+btn('Salvar',"lote125.l["+i+"].t=limpo($('#tit125').value,120)||lote125.l["+i+"].t;telaConfere125()",'gold wide')+btn('Voltar','telaConfere125()','link wide'))}
// ---- Medir ----
const leiDe125=x=>{const l=partesDaLei(x.b),p=l.partes.some(p=>p.kind==='art')?l.partes:[{kind:'art',text:x.b}];return {partes:p,duracao:l.duracao,ementa:l.ementa}}
async function mede125(){
 const L=lote125,l=L.l.filter(x=>x.on);if(!l.length)return toast('Marque pelo menos uma lei.')
 for(const x of l){const d=draft(x.t+'. '+x.b.slice(0,1500));x.id=d.id;x.rev=d.reverse;x.v=themes[d.id][2].map(n=>d.reverse?-n:n);delete x.ia}
 const vez=L.vez=(L.vez||0)+1
 if(IA.viva()){
  show('Calculando o impacto','<div class="espera61"><i></i><p id="anda125">A equipe está lendo as leis…</p></div><progress id="prog125" max="'+l.length+'" value="0"></progress>'+btn('Não esperar','lote125.vez++;resumo125()','link wide'))
  const blocos=[];let b=[],c=0;for(const x of l){const n=Math.min(1600,x.b.length);if(b.length>=10||c+n>9000){blocos.push(b);b=[];c=0}b.push(x);c+=n}if(b.length)blocos.push(b)
  let feitas=0,falhou=0
  for(const q of blocos){
   if(L!==lote125||L.vez!==vez||s!==L.jogo)return
   if(falhou<2)try{
    const r=await IA.json(`Você é a equipe econômica e política de um governo em um jogo. Avalie CADA lei abaixo, separada das outras. Não reescreva nada. ${REGRAS}
GOVERNO: ${JSON.stringify({tipo:nomeMandato(s),aprovacao:approval(),congresso:s.a[4],...(potencia()?{tesouro:'ilimitado'}:{tesouro_bi:treasury()})})}
LEIS: ${JSON.stringify(q.map((x,k)=>({id:k+1,titulo:x.t,texto:x.b.slice(0,1600)})))}
Toda medida relevante agrada a uns e desagrada a outros. Lei simbólica mexe pouco.
Responda só com JSON, uma entrada para cada id: {"leis":[{"id":1,"tema":"${themes.map(t=>t[0]).join('|')}","efeitos":{"tesouro_bi":0,"trabalhadores":0,"empresarios":0,"estudantes":0,"forcas_seguranca":0,"congresso":0,"exterior":0,"instituicoes":0,"pib":0.0},"stf_contesta":false,"paises":[{"pais":"código de 3 letras","apoio":0,"motivo":"curto"}]}]}
Grupos de -12 a 10, tesouro de -20 a 15, pib de -0.5 a 0.5. Omita efeito zero. "paises" só quando a lei trata deles, no máximo 2. stf_contesta só se fere a Constituição.`,60000,null,8192,false,'lei')
    if(L!==lote125||L.vez!==vez||s!==L.jogo)return
    let ok=0
    for(const e of Array.isArray(r.leis)?r.leis:[]){const x=q[+e?.id-1];if(!x||!e.efeitos)continue;ok++;const t=themes.findIndex(t=>normalize(t[0])===normalize(String(e.tema||'')));if(t>=0)x.id=t;x.rev=false;x.v=vetorIA(e.efeitos);x.ia={titulo:x.t,v:x.v,ganham:[],perdem:[],parecer:'',camara:[],stf:e.stf_contesta===true,paises:(Array.isArray(e.paises)?e.paises:[]).map(p=>({i:paisDe(p?.pais),n:entre(p?.apoio,-6,6),motivo:limpo(p?.motivo,160)})).filter(p=>p.i>=0&&p.n).slice(0,2)}}
    falhou=ok?0:falhou+1
   }catch{falhou++}
   if(L!==lote125||L.vez!==vez)return
   feitas+=q.length;if($('#prog125')){$('#prog125').value=feitas;$('#anda125').textContent='Lidas '+feitas+' de '+l.length+' leis…'}
  }
 }
 if(L===lote125&&L.vez===vez)resumo125()
}
// Muitas leis juntas não somam sem fim: o país absorve o pacote como um todo.
function equilibra125(vs){
 const lim=[unlimited()?1e9:Math.max(30,Math.round(Math.max(0,s.cash)*.35)),16,16,16,16,12,14,14,1.2],r=vs.map(v=>[...v])
 for(let j=0;j<9;j++){
  const S=vs.reduce((a,v)=>a+v[j],0);if(Math.abs(S)<=lim[j])continue
  const f=lim[j]/Math.abs(S),q=j===8?10:1;let resto=0
  vs.forEach((v,k)=>{const x=v[j]*f+resto,y=Math.round(x*q)/q;resto=x-y;r[k][j]=y||0})
 }
 return r
}
function resumo125(){
 const L=lote125;if(!L||L.jogo!==s)return;const l=L.l.filter(x=>x.on),vs=equilibra125(l.map(x=>x.v)),so=charter().house===1,tot=vs.reduce((a,v)=>a.map((n,j)=>Math.round((n+v[j])*10)/10),Array(9).fill(0)),semIa=l.filter(x=>!x.ia).length
 L.vs=vs;const livres=s.reg>=2||so
 show('Subir '+l.length+(l.length>1?' leis':' lei'),'<h3>Se todas valerem</h3><p>'+(summary(tot)||'Pouca mudança nos indicadores.')+'</p>'+(l.length>5?'<p><small>Num pacote grande, o efeito de cada lei é menor. O país absorve tudo como um conjunto.</small></p>':'')+(semIa?'<p><small>'+(semIa===l.length?'Impacto calculado pelas regras do jogo, sem a IA.':semIa+' foram calculadas pelas regras do jogo, sem a IA.')+'</small></p>':'')+(livres?'':'<p>A Câmara vota lei por lei no mês que vem. Algumas podem cair, e o que você negociar vale para o pacote inteiro.</p>')+
 (so?'':btn('🏛 Enviar todas à Câmara','sobe125(false)',livres?'wide':'gold wide'))+btn(advisory()?'⚡ Impor todas agora':'⚡ Decretar todas agora','sobe125(true)',livres?'gold wide':'wide')+(livres?'':'<p><small>Por decreto valem na hora, mas o STF vai questionar o pacote.</small></p>')+btn('Voltar','telaConfere125()','link wide'))
}
function corpo125(p){const r=labels39(p);return p.map((x,i)=>x.kind==='cap'?x.text:r[i]+' '+x.text.replace(/[.;:]+$/,'')+(p[i+1]?.kind==='item'?x.kind==='item'?';':':':'.')).join('\n\n')}
function sobe125(decreto){
 const L=lote125;if(!L||L.jogo!==s||!L.vs)return;lote125=null
 const l=L.l.filter(x=>x.on),v=vida(),id=v.serieLote=(v.serieLote||0)+1,novas=[];if(charter().house===1)decreto=true
 l.forEach((x,k)=>{
  const {partes,duracao,ementa}=leiDe125(x),prov=corpo125(partes),n=s.laws.length+1,e=L.vs[k]
  const lei={id:x.id,reverse:x.rev,ideaTitle:x.t,literal:true,...(x.ia?{ia:{...x.ia,v:e}}:{}),v:e,required:charter().house===2?65:50+Math.max(0,-e[5]),provisions:prov,body:prov+'\n\nArt. '+ordinal39(partes.filter(p=>p.kind==='art').length+1)+' '+(decreto?'Este Decreto':'Esta Lei')+' entra em vigor na data de sua publicação'+(duracao?' e vigorará por '+duracao+(duracao===1?' mês':' meses'):'')+'.',ementa:end39(ementa||'Dispõe sobre: '+x.t),number:n,year:2027+Math.floor(s.m/12),author:s.name,nation:country37(),form:charter().form,seat:expansion().works[3]?.done?'Nova capital':'Brasília',issued:s.m,decree:decreto,duration:duracao||0,title:x.t+' nº '+n,status:'Na Câmara',lote:id}
  s.laws.push(lei);novas.push(lei)
 })
 ;(v.lotes??=[]).push({id,m:s.m,n:novas.length,dec:decreto?1:0});v.lotes=v.lotes.slice(-12);porJSON(RASC125,null);cleanAgenda()
 const temas=[...new Set(novas.map(l=>themes[l.id][0]))].slice(0,5).join(', '),nomes=novas.slice(0,12).map(l=>l.ideaTitle).join('; ')+(novas.length>12?' e mais '+(novas.length-12):'')
 if(decreto){for(const x of novas)valeLote125(x);fecha125(id,'O governo '+(advisory()?'impôs':'decretou')+' de uma vez '+novas.length+' leis: '+nomes+'.',novas)}
 else log('Pacote de '+novas.length+' leis','Enviado para votação. Áreas: '+temas+'.',null,{law:null,text:'O governo enviou à Câmara um pacote de '+novas.length+' leis: '+nomes+'.'})
 aba125=0;save(decreto?(advisory()?novas.length+' leis em vigor':'Pacote publicado. O STF pediu uma resposta.'):novas.length+' leis enviadas. Votação no próximo mês.',decreto&&!advisory()?2:1)
}
// Cada lei do pacote entra em vigor sem encher a tela de avisos.
function valeLote125(l){
 l.status='Em vigor';l.start=s.m;l.signer=s.name;if(patrolText(l.body)&&s.dev)s.dev.override=null
 apply(l.v,'Pacote de leis');leiProtesto105(l);if(l.ia)efeitoExterior(l,1);else if(l.id===0)s.countries.forEach(c=>c[1]=clamp(c[1]+l.v[6]))
 if(advisory()||!(l.decree||(l.ia?l.ia.stf:[0,6].includes(l.id))))return
 l.status='Sob contestação';const i=s.laws.indexOf(l),e=s.inbox.find(e=>e[0]==='STF'&&e[6]?.[0]===l.lote);if(e)e[6][1].push(i),e[1]='Pacote com '+e[6][1].length+' leis';else s.inbox.unshift(['STF',l.title,'O Supremo questiona o pacote de leis. Decida antes de avançar o mês.',null,null,i,[l.lote,[i]]])
}
const grupoSTF125=e=>(e?.[6]?.[1]||[e?.[5]]).map(i=>s.laws[i]).filter(Boolean)
function fecha125(id,texto,novas){
 Som.tocar('lei');marco115('lei',novas.length+' leis entram em vigor de uma vez',2);recordNews('Pacote de '+novas.length+' leis entra em vigor',novas.slice(0,3).map(l=>l.ideaTitle).join(', ')+(novas.length>3?' e outras '+(novas.length-3):'')+'.',null,'Política')
 log('Pacote de leis • Em vigor',novas.length+' leis publicadas.',[0,0,0,0,0,0,0,0,0],{text:texto})
}
// ---- Resultado da votação do pacote ----
function mesLote125(){
 const v=vida();for(const b of v.lotes||[]){
  if(b.dec||b.fim)continue
  const l=s.laws.filter(x=>x.lote===b.id);if(l.some(x=>x.status==='Na Câmara'))continue
  b.fim=s.m;const ok=l.filter(x=>x.votos?x.votos.s>=falta110(x):x.start!=null),nao=l.filter(x=>x.status==='Rejeitada');b.ok=ok.length;b.nao=nao.length
  if(ok.length)fecha125(b.id,'A Câmara votou o pacote do governo: '+ok.length+' leis aprovadas ('+ok.slice(0,10).map(x=>x.ideaTitle).join('; ')+') e '+nao.length+' rejeitadas'+(nao.length?' ('+nao.slice(0,8).map(x=>x.ideaTitle).join('; ')+')':'')+'.',ok);else log('Pacote de leis rejeitado','A Câmara derrubou as '+nao.length+' leis.')
  puxarAssunto(-1,['Saiu a votação do pacote.',ok.length+(ok.length===1?' passou':' passaram')+' e '+nao.length+(nao.length===1?' caiu.':' caíram.'),nao.length?'Dá para reapresentar as que caíram. Está em Leis.':'Limpou a pauta, presidente.'],null,'urgente')
 }
}
const faixaLote125=()=>{const b=(vida().lotes||[]).filter(b=>b.fim!=null&&b.nao&&s.m-b.fim<=6&&!b.volta).at(-1),p=pendentes110().filter(l=>l.lote).length;return (p?'<article><b>📦 Pacote na Câmara</b><p>'+p+' leis esperam votação. O que você negociar vale para todas.</p></article>':'')+(b?'<article><b>📦 Pacote votado</b><p>'+b.ok+' aprovadas, '+b.nao+' rejeitadas.</p>'+btn('🔁 Reapresentar as '+b.nao+' que caíram','volta125('+b.id+')','wide')+'</article>':'')}
function volta125(id){const b=vida().lotes.find(b=>b.id===id);if(!b||b.volta)return;b.volta=1;const n=vida().serieLote=(vida().serieLote||0)+1,l=s.laws.filter(x=>x.lote===id&&x.status==='Rejeitada');for(const x of l){x.status='Na Câmara';x.volta=1;x.lote=n}vida().lotes.push({id:n,m:s.m,n:l.length,dec:0,volta:1});log('Pacote reapresentado',l.length+' leis voltam à pauta.');save(l.length+' leis voltam à votação no próximo mês',1)}
// Conversar com um deputado sobre uma lei do pacote conta para o pacote inteiro.
const trab125=l=>l.lote&&s.vida?((s.vida.trabLote??={})[l.lote]??={}):(l.trab??={})
