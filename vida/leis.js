// A IA lê a ideia, escreve a lei e calcula o impacto. Sem IA, valem as regras por palavra-chave.
const CHAVES_V=['tesouro_bi','trabalhadores','empresarios','estudantes','forcas_seguranca','congresso','exterior','instituicoes','pib']
function vetorIA(e={}){
 return CHAVES_V.map((k,i)=>i===8?Math.max(-.8,Math.min(.8,Math.round((+e[k]||0)*10)/10)):i===0?entre(e[k],-25,20):entre(e[k],i===7?-20:-15,12))
}
function pedidoLei(base){
 return `Você é a equipe jurídica, econômica e política de um governo em um jogo. ${REGRAS}
${base}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
Escreva a lei fiel ao que o presidente pediu, sem suavizar nem inventar objetivo novo, e estime o impacto com realismo: toda medida relevante agrada a uns e desagrada a outros. Leis simbólicas mexem pouco. Leis radicais mexem muito. Leve em conta o tipo de mandato, o caixa e o momento.
Responda só com JSON:
{"titulo":"2 a 5 palavras","ementa":"1 frase começando com verbo na 3ª pessoa","artigos":["2 a 5 artigos, sem numeração e sem a cláusula de vigência"],"duracao_meses":0,"tema":"${themes.map(t=>t[0]).join('|')}",
"efeitos":{"tesouro_bi":-5,"trabalhadores":0,"empresarios":0,"estudantes":0,"forcas_seguranca":0,"congresso":0,"exterior":0,"instituicoes":0,"pib":0.0},
"ganham":["até 3 grupos, com o motivo"],"perdem":["até 3 grupos, com o motivo"],
"paises":[{"pais":"código de 3 letras","apoio":0,"motivo":"1 frase"}],
"stf_contesta":false,"parecer":"o que a Maya diria ao presidente, em 1 ou 2 frases francas",
"camara":[{"nome":"deputado inventado","partido":"${parties.join('|')}","voto":"sim|não","fala":"1 frase"}]}
Grupos de -15 a 12, tesouro de -25 a 20, pib de -0.8 a 0.8, apoio de países de -8 a 8 e só para até 4 países com motivo real. duracao_meses é 0 se for permanente. "camara" com 3 deputados.`
}
function lerLei(r){
 const artigos=(Array.isArray(r.artigos)?r.artigos:[]).map(a=>limpo(a,900).replace(/^Art\.?\s*\d+[ºo.]*\s*[-–:]?\s*/i,'')).filter(Boolean).slice(0,6)
 if(!artigos.length||!r.efeitos)throw {code:'formato'}
 const frases=(x,n)=>(Array.isArray(x)?x:[]).map(t=>limpo(t,150)).filter(Boolean).slice(0,n)
 return {titulo:limpo(r.titulo,60)||'Medida do governo',ementa:limpo(r.ementa,300)||artigos[0],artigos,duracao:entre(r.duracao_meses,0,240),tema:Math.max(0,themes.findIndex(t=>normalize(t[0])===normalize(String(r.tema||'')))),v:vetorIA(r.efeitos),ganham:frases(r.ganham,3),perdem:frases(r.perdem,3),stf:r.stf_contesta===true,parecer:limpo(r.parecer,300),
  paises:(Array.isArray(r.paises)?r.paises:[]).map(p=>({i:paisDe(p?.pais),n:entre(p?.apoio,-8,8),motivo:limpo(p?.motivo,140)})).filter(p=>p.i>=0&&p.n).slice(0,4),
  camara:(Array.isArray(r.camara)?r.camara:[]).map(d=>({nome:limpo(d?.nome,32),partido:limpo(d?.partido,24),sim:/^s/i.test(d?.voto||''),fala:limpo(d?.fala,180)})).filter(d=>d.nome&&d.fala).slice(0,3)}
}
async function escreverLei(texto){
 if(!IA.viva())return openReview(draft(texto))
 const jogo=s
 show('Criar lei','<div class="espera61"><i></i><p>A equipe está lendo tua ideia, escrevendo a lei e calculando quem ganha e quem perde…</p></div><p>“'+escapeText(texto)+'”</p>'+btn('Usar o modo rápido, sem IA','openReview(draft(this.dataset.t))','link wide'))
 const b=modal.querySelector('.espera61');modal.querySelector('.link.wide').dataset.t=texto
 try{
  const ia=lerLei(await IA.json(pedidoLei('PEDIDO DO PRESIDENTE: '+JSON.stringify(texto)),60000))
  if(s===jogo&&b.isConnected&&modal.open)openReview({id:ia.tema,reverse:false,duration:ia.duracao,body:'Art. 1º '+ia.artigos[0],ideaTitle:ia.titulo,ia})
 }catch{if(s===jogo&&b.isConnected&&modal.open){openReview(draft(texto));toast('A IA não respondeu. Usei o modo rápido.')}}
}
const textoMudou=()=>refresh39().provisions!==proposal.original39
function estimarIA(){
 const ia=proposal.ia,l=(t,c,x)=>x.length?'<div class="'+c+'"><b>'+t+'</b>'+x.map(y=>'<span>'+escapeText(y)+'</span>').join('')+'</div>':''
 Object.assign(proposal,{v:ia.v,reverse:false,required:charter().house===2?65:50+Math.max(0,-ia.v[5])})
 $('#impact').textContent=(summary(ia.v)||'Sem efeito direto nos indicadores')+(charter().house===1?'':' • Apoio na Câmara '+s.a[4]+'% de '+proposal.required+'% necessários'+(s.reg>=2&&!charter().house?' (votação controlada)':''))
 $('#parecer61').innerHTML='<div class="parecer61">'+(ia.parecer?'<p><b>Maya</b> '+escapeText(ia.parecer)+'</p>':'')+l('Quem ganha','ganha61',ia.ganham)+l('Quem perde','perde61',ia.perdem)+l('Lá fora','fora61',ia.paises.map(p=>cn(p.i)+' '+signed(p.n)+(p.motivo?': '+p.motivo:'')))+(ia.camara.length?'<div><b>Na Câmara</b>'+ia.camara.map(d=>'<span><u>'+(d.sim?'A favor':'Contra')+'</u> '+escapeText(d.nome)+' ('+escapeText(d.partido)+'): '+escapeText(d.fala)+'</span>').join('')+'</div>':'')+'</div>'
}
async function recalcularLei(){
 const info=refresh39(),p=proposal,jogo=s,botoes=[...modal.querySelectorAll('.actions button')]
 if(!IA.viva()){
  // Sem IA não há como medir o texto novo: volta para as regras do jogo.
  const d=draft(info.provisions);delete p.ia;p.original39=info.provisions
  modal.querySelector('.some61')?.classList.remove('some61');$('#theme').value=d.id;$('#parecer61').innerHTML='';estimate()
  return toast('Texto alterado sem IA. Confira a área de impacto e envie de novo.')
 }
 botoes.forEach(b=>b.disabled=true);$('#impact').textContent='O texto mudou. Recalculando o impacto…'
 try{
  const ia=lerLei(await IA.json(pedidoLei('TEXTO DA LEI, editado pelo presidente. Avalie exatamente este texto e repita os artigos: '+JSON.stringify(info.ementa+' '+info.provisions)),60000))
  if(s!==jogo||proposal!==p||!$('#impact'))return
  p.ia=ia;p.id=ia.tema;p.original39=info.provisions;estimarIA();toast('Impacto atualizado. Confira e confirme.')
 }catch{if(proposal===p&&$('#impact')){estimarIA();toast('Não consegui recalcular agora. Tente de novo.')}}
 finally{botoes.forEach(b=>b.disabled=false)}
}
function efeitoExterior(l,sinal){
 for(const p of l.ia.paises){
  s.countries[p.i][1]=clamp(s.countries[p.i][1]+p.n*sinal);s.safety.tension[p.i]=clamp(tension(p.i)-Math.round(p.n*sinal/2))
  if(sinal>0)remember37(p.i,Math.sign(p.n),l.title+(p.motivo?': '+p.motivo:''))
 }
}
