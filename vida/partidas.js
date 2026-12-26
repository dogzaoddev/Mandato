// Tela inicial, tipos de mandato e partidas salvas.
const MANDATOS=[
 {id:'democracia',nome:'Democracia',reg:0,form:0,frase:'Governe com voto, Congresso e Supremo.',regra:'Leis precisam de votos. O STF pode contestar. O mundo te conhece aos poucos.',a:[0,0,0,0,4,4,6]},
 {id:'forte',nome:'Presidencialismo forte',reg:1,form:0,frase:'O Planalto manda mais do que os outros poderes.',regra:'O Congresso ainda vota. As instituições perdem 1 ponto por mês.',a:[0,0,-2,4,-3,-4,-10]},
 {id:'ditadura',nome:'Ditadura',reg:2,form:0,frase:'O poder vem dos quartéis.',regra:'A votação é controlada e você pode desafiar o STF. Protestos crescem e o apoio militar decide se você fica.',a:[-4,0,-9,12,-8,-14,-24]},
 {id:'ferro',nome:'Ditadura de mão de ferro',reg:3,form:0,frase:'A sua palavra é lei, no mesmo dia.',regra:'Leis impostas na hora. O STF só dá parecer. O mundo observa e julga pelo que você fizer. As instituições perdem 3 pontos por mês.',a:[-8,2,-14,17,-10,-22,-36]},
 {id:'monarquia',nome:'Monarquia absoluta',reg:3,form:2,frase:'O Brasil volta a ter coroa.',regra:'Mesmos poderes da mão de ferro, com um trono no lugar da farda.',a:[2,0,-10,10,-8,-15,-30]},
 {id:'parlamento',nome:'Parlamentarismo',reg:0,form:3,house:2,frase:'Sem maioria, nada anda.',regra:'Cada lei exige 308 dos 513 votos. É o modo mais difícil.',a:[0,0,2,0,2,5,8]}
]
const nomeMandato=a=>a.mandato||regimes[a.reg]||'Democracia'
const listaPartidas=()=>Object.keys(localStorage).filter(k=>k.startsWith(prefix)&&Conta.visivel(k)).map(k=>{try{return [k,JSON.parse(localStorage.getItem(k))]}catch{return null}}).filter(Boolean).sort((a,b)=>(b[1].saved||0)-(a[1].saved||0))
const salvoHa=t=>!t?'':Date.now()-t<864e5?'salva há '+faz60(t).replace('agora','instantes'):'salva em '+new Date(t).toLocaleDateString('pt-BR')
let mostradas61=[]
function cartaoPartida(k,a,n,atual){
 const ap=clamp(a.a.slice(0,4).reduce((x,y)=>x+y)/4)
 return '<div class="save61 '+(atual?'atual61':'')+'"><button onclick="abrirPartida('+n+')"><small>'+escapeText(nomeMandato(a))+(atual?' · em jogo':'')+'</small><strong>'+escapeText(a.rotulo||a.name)+'</strong>'+(a.obj&&a.obj.id!=='livre'?'<span>'+escapeText(a.obj.nome)+(a.obj.acabou?' · encerrado':'')+'</span>':'')+(a.rotulo?'<span>'+tituloDe(a)+' '+escapeText(a.name)+'</span>':'')+'<span>'+date(a.m)+' · aprovação '+ap+'% · '+salvoHa(a.saved)+'</span></button><button aria-label="Opções desta partida" onclick="opcoesPartida('+n+')">⋮</button></div>'
}
function cartoes(){
 mostradas61=listaPartidas()
 // Partidas que estão só na conta, ou mais novas lá, também aparecem.
 for(const [k,r] of Conta.remotas()){
  const n=mostradas61.findIndex(x=>x[0]===k)
  if(n<0)mostradas61.push([k,{...r.resumo,saved:r.salvo},true])
  else if(r.rev>(Conta.dono(k)?.rev||0)&&!Conta.dono(k)?.sujo)mostradas61[n]=[k,{...r.resumo,saved:r.salvo},true]
 }
 mostradas61=mostradas61.filter(([,a])=>Array.isArray(a.a)&&typeof a.name==='string').sort((a,b)=>(b[1].saved||0)-(a[1].saved||0))
 return mostradas61.map(([k,a],n)=>cartaoPartida(k,a,n,k===slot&&!document.body.classList.contains('opening'))).join('')
}
async function abrirPartida(n){
 const [k]=mostradas61[n]
 if(k===slot&&!document.body.classList.contains('opening'))return modal.close()
 if(!document.body.classList.contains('opening'))persist()
 if(Conta.remotas().has(k)){
  let r
  toast('Conferindo a versão da conta…')
  try{r=await Conta.conferir(k)}catch{r=localStorage.getItem(k)?'ok':'falhou'}
  if(r==='conflito')return show('Qual versão?',conflitoHTML(k))
  if(r==='falhou')return toast('Sem conexão. Essa partida está só na conta.')
 }
 modal.open&&modal.close();exit52(false);loadSlot(k)
}
function atualizarPartidas(){document.body.classList.contains('opening')?home():telaPartidas()}
function opcoesPartida(n){
 const [k,a,naConta]=mostradas61[n]
 if(naConta)return show(escapeText(a.rotulo||a.name),'<p>Esta partida está na conta. Abra para baixar neste aparelho.</p>'+btn('Abrir','abrirPartida('+n+')','gold wide')+btn('Excluir','excluirPartida('+n+')','danger wide'))
 show(escapeText(a.rotulo||a.name),'<form id="nome61"><label for="rotulo61">Nome desta partida</label><input id="rotulo61" maxlength="32" value="'+escapeText(a.rotulo||a.name).replaceAll('"','')+'"><button class="gold wide">Salvar nome</button></form>'+btn('Fazer uma cópia','copiarPartida('+n+')','wide')+btn('Excluir','excluirPartida('+n+')','danger wide'))
 $('#nome61').onsubmit=e=>{
  e.preventDefault()
  const nome=$('#rotulo61').value.replace(/[<>]/g,'').trim()
  if(!nome)return
  if(k===slot&&s.name){s.rotulo=nome}
  const o=JSON.parse(localStorage.getItem(k));o.rotulo=nome;o.saved=Date.now();guardar(k,o);modal.close();atualizarPartidas()
 }
}
function gravarCopia(obj,rotulo){
 if(listaPartidas().length>=12){toast('Limite de 12 partidas. Exclua uma antes.');return false}
 const c=structuredClone(obj);c.rotulo=rotulo.slice(0,32);c.saved=Date.now()
 try{const k=prefix+Date.now()+Math.floor(Math.random()*1e4);localStorage.setItem(k,JSON.stringify(c));Conta.adotar(k);Conta.marcar(k);return true}catch{toast('Sem espaço neste navegador. Exclua uma partida ou baixe uma cópia.');return false}
}
function copiarPartida(n){
 const [,a]=mostradas61[n]
 modal.close()
 if(gravarCopia(a,(a.rotulo||a.name)+' · '+date(a.m)))toast('Cópia criada.')
 atualizarPartidas()
}
function excluirPartida(n){
 const [k,a]=mostradas61[n]
 if(k===slot&&!document.body.classList.contains('opening'))return toast('Esta partida está aberta. Volte à tela inicial para excluir.')
 show('Excluir partida?','<p>O mandato de <strong>'+escapeText(a.rotulo||a.name)+'</strong> ('+date(a.m)+') será apagado deste aparelho e da conta. Não dá para desfazer.</p>'+actions(btn('Cancelar','modal.close()'),'<button class="danger" id="erase">Excluir partida</button>'))
 $('#erase').onclick=()=>{if(k===legacy)localStorage.removeItem(key);localStorage.removeItem(k);apagarNuvem(k);modal.close();atualizarPartidas();toast('Partida excluída')}
}
function telaPartidas(){
 persist()
 show('Partidas salvas','<p>O jogo salva sozinho na partida aberta. Guarde um ponto antes de uma decisão arriscada para poder voltar a ele.</p><form id="ponto61"><label for="nomePonto61">Guardar este momento como</label><input id="nomePonto61" maxlength="32" placeholder="Ex.: Antes da guerra"><button class="gold wide">Guardar ponto</button></form><h3>'+listaPartidas().length+' de 12 espaços</h3>'+cartoes()+actions(btn('Nova partida','modal.close();exit52(false);newGame()'),btn('Tela inicial','modal.close();exit52(false);home()')))
 $('#ponto61').onsubmit=e=>{
  e.preventDefault()
  if(gravarCopia(s,$('#nomePonto61').value.replace(/[<>]/g,'').trim()||'Ponto de '+date(s.m)))telaPartidas()
 }
}
function home(){
 exit52(false);document.body.classList.add('opening')
 const tem=listaPartidas().length
 opening('<div class="eyebrow">República Federativa do Brasil</div><h2>Bem-vindo, presidente.</h2><p>O Palácio do Planalto espera por você. Povo, imprensa e outros países vão reagir a cada decisão.</p>'+
 barraConta()+btn('Começar novo mandato','newGame()','gold wide')+(tem||Conta.perfil?'<h3>Partidas salvas</h3><div id="lista62">'+cartoes()+'</div>':'')+
 btn('✦ Inteligência artificial · '+escapeText(IA.rotulo()),'telaIA()','wide')+(IA.noClaude?'':'<button id="botaoAt61" class="wide" onclick="atualizarJogo()">↻ Atualizar jogo · versão '+VERSAO+'</button>')+(lerJSON('mandato.governos',[])?.length?btn('🏛 Meus governos','telaHall115()','link wide'):'')+btn('Restaurar partida de um arquivo','restaurarArquivo()','link wide'))
 mostrarNuvem();avisarVersao()
}
const scenarios=[
 ['Recessão','O PIB encolheu. Empresas pedem crédito para manter empregos e o Congresso está dividido.',-1.6,64,[41,33,50,52,43,56,65],[6,8,2]],
 ['Crescimento','O país cresce e há dinheiro em caixa. Deputados disputam recursos para energia limpa e educação.',4.2,245,[72,78,60,66,62,70,82],[0,3,9]],
 ['Serviços no limite','Hospitais lotados e escolas sem professor. Governadores cobram verba, e a população quer resposta rápida.',.6,105,[38,55,49,43,51,62,70],[3,7,0]],
 ['Tensão comercial','A indústria perdeu mercados. A Argentina e a União Europeia querem renegociar tarifas.',1.3,146,[57,40,61,58,54,38,78],[2,5,6]]
]
let escolha61={}
function newGame(){
 if(listaPartidas().length>=12)return show('Espaços cheios','<p>Você já tem 12 partidas. Exclua uma para começar outra.</p>'+btn('Entendi','modal.close()','gold'))
 escolha61={}
 opening('<div class="eyebrow">Novo mandato · 1 de 3</div><h2>Que tipo de governo será o seu?</h2><p>Isso define as regras da partida e o que você pode fazer. O mundo começa sem opinião sobre você.</p><div class="tipos61">'+MANDATOS.map((m,n)=>'<button onclick="tipoMandato('+n+')"><strong>'+m.nome+'</strong><em>'+m.frase+'</em><span>'+m.regra+'</span></button>').join('')+'</div>'+btn('Voltar','home()','link wide'))
}
function tipoMandato(n){
 const m=MANDATOS[n];escolha61={n}
 opening('<div class="eyebrow">Novo mandato · 2 de 3</div><h2>O que você quer viver?</h2><p>'+m.nome+'. Dá para trocar para o jogo livre a qualquer momento.</p><div class="tipos61">'+OBJETIVOS.map((o,k)=>o.para&&!o.para(m.reg)?'':'<button class="'+(k<2?'destaque61':'')+'" onclick="escolherObjetivo('+k+')"><strong>'+o.nome+'</strong><em>'+o.frase+'</em>'+(o.metas.length?'<span>'+o.metas.map(metaTexto).join(' · ')+(o.seguidos?' por '+o.seguidos+' meses seguidos':'')+' · '+o.prazo+' meses</span>':'')+'</button>').join('')+'</div>'+btn('Trocar o tipo de governo','newGame()','link wide'))
}
function escolherObjetivo(k){
 const m=MANDATOS[escolha61.n],o=OBJETIVOS[k];escolha61.k=k
 const campo=o.id==='historia'?'<label for="enredo61">Qual é a história?</label><textarea id="enredo61" rows="5" maxlength="700" minlength="15" required placeholder="Ex.: Dei um golpe com ajuda do meu irmão general. Quero mandar no continente, mas ele também quer a minha cadeira."></textarea>'+(IA.viva()?'':'<p>A IA está desligada agora. A partida começa com o teu enredo, e os capítulos são criados quando ela voltar.</p>'):''
 opening('<div class="eyebrow">Novo mandato · 3 de 3</div><h2>'+o.nome+'</h2><p>'+m.nome+'. '+o.frase+'</p><form onsubmit="begin(event)">'+campo+'<label for="president">'+(m.form===2?'Nome de quem vai reinar':'Seu nome')+'</label>'+(m.form===2?'<select id="titulo62" aria-label="Título" onchange="document.querySelector(\'[name=sexo95][value=&quot;\'+(this.value===\'Rainha\'?1:0)+\'&quot;]\').checked=true"><option>Rei</option><option>Rainha</option></select>':'')+'<input id="president" maxlength="36" placeholder="Como o país vai te chamar" required pattern=".*[^ ].*" autocomplete="given-name"><label for="eco61">Modelo econômico</label><select id="eco61">'+economies.map((e,i)=>'<option value="'+i+'">'+e+'</option>').join('')+'</select><label for="cen61">Como está o país</label><select id="cen61"><option value="-1">Surpresa</option>'+scenarios.map((c,i)=>'<option value="'+i+'">'+c[0]+'</option>').join('')+'</select>'+camposVice116(m)+camposPessoal95()+camposModo()+'<button class="gold wide">'+(o.id==='historia'?'Criar minha história':'Receber relatório de posse')+'　→</button></form>'+btn('Trocar o objetivo','tipoMandato('+escolha61.n+')','link wide'))
}
async function begin(e){
 e.preventDefault()
 const name=$('#president').value.replace(/[<>]/g,'').trim(),m=MANDATOS[escolha61.n??0],o=OBJETIVOS[escolha61.k??0],enredo=limpo($('#enredo61')?.value,700),titulo=$('#titulo62')?.value,dif=document.querySelector('[name=dif62]:checked')?.value||'normal',livre=!!$('#dinheiro65')?.checked,pes=lerPessoal95(),vp=lerVice116(),ritmo=+($('#ritmo127')?.value??480)
 if(!name)return
 const c=+$('#cen61').value,eco=+$('#eco61').value,[scenario,report,gdp,cash,a,ids]=scenarios[c<0?Math.floor(Math.random()*scenarios.length):c]
 slot=prefix+(crypto.randomUUID?.()||Date.now());Conta.adotar(slot)
 // Mesmo peso social que o jogo usa quando o modelo econômico muda no meio da partida.
 const j=[0,-1,1,2][eco],ajuste=[4*j,-4*j,2*j,0,0,0,0]
 s={...initial(),clockV2:true,monthSeconds:ritmo,remaining:ritmo,sem:1,name,scenario,report,gdp,cash,mandato:m.nome,dif,mods:{...initial().mods,money:livre},reg:m.reg,eco,changed:0,a:a.map((x,i)=>clamp(Math.max(12,x+m.a[i]+ajuste[i]))),brief:true,inbox:ids.map(i=>structuredClone(catalog[i]).slice(0,4).concat([catalog[i][4]??null,null,true]))}
 
 
 Object.assign(charter(),{form:m.form,house:m.house||0})
 if(m.form===2)s.titulo=titulo
 s.obj={id:o.id,nome:o.nome,frase:o.frase,abertura:o.abertura,metas:o.metas,prazo:o.prazo,seguidos:o.seguidos,fim:o.fim,inicio:0,...(enredo?{enredo,abertura:enredo}:{})}
 for(const [i,n] of Object.entries(o.inicio?.a||{}))s.a[i]=clamp(Math.max(12,s.a[i]+n))
 zerarOpinioes70()
 prepararVida();aplicarPerfil95(pes);aplicarVice116(vp);vida().guia={};vida().mand={ini:0,n:1};marco115('posse','Toma posse: '+m.nome.toLowerCase()+', cenário de '+scenario.toLowerCase(),3)
 log('Posse de '+name,report+' Tipo de mandato: '+m.nome+'. Economia '+economies[eco].toLowerCase()+'. '+m.regra)
 fato('Posse de '+name+' em um governo do tipo '+m.nome+', economia '+economies[eco].toLowerCase()+'. Cenário: '+scenario)
 persist()
 if(o.id==='historia'&&IA.viva()){
  const jogo=s
  opening('<div class="eyebrow">Minha história</div><h2>Escrevendo o primeiro capítulo</h2><div class="espera61"><i></i><p>A IA está montando o começo, os capítulos e as metas a partir do que você escreveu…</p></div>')
  await criarEnredo()
  if(s!==jogo)return
 }
 await abertura128()
}
