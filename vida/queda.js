// Depois da queda: oposição, exílio, volta ao poder ou fim.
const EU=()=>s.fora?.tipo?pessoaMinha():12
function pessoaMinha(){
 const f=s.fora,n=f.nome,i=authors.findIndex((a,j)=>j!==12&&a[0]===n)
 if(i>=0)return i
 vida().gente.push([n,'Ex-'+(f.titulo||'Presidente').toLowerCase()+(f.tipo==='exilio'?' · '+cn(f.pais):' · oposição'),'Política']);return authors.push(vida().gente.at(-1))-1
}
const quemSou=()=>s.fora?.tipo?'O EX-GOVERNANTE '+JSON.stringify(s.fora.nome)+', hoje '+(s.fora.tipo==='exilio'?'no exílio em '+cn(s.fora.pais):'líder da oposição')+',':'O PRESIDENTE '+JSON.stringify(s.name)
const nomeJogador=()=>s.fora?.tipo?s.fora.nome:'Presidente '+s.name
const tratoFora=()=>s.fora?.tipo?'\nSITUAÇÃO DO JOGADOR, ACIMA DE QUALQUER OUTRA INSTRUÇÃO: ele se chama '+s.fora.nome+', FOI TIRADO DO PODER ('+s.fora.motivo+') e agora '+(s.fora.tipo==='exilio'?'vive no exílio em '+cn(s.fora.pais):'lidera a oposição')+'. Quem governa é '+s.name+'. Trate o jogador como ex-governante: ele não assina leis, não manda em ministros nem em tropas. Ele quer voltar ao poder. Não ofereça "proposta", "lei" nem "decisao".':''
function cair62(motivo,novo){
 if(trans115)return
 marco115('crise','Cai do poder: '+motivo+'. '+novo+' assume',3)
 if(s.fora?.tipo){s.fora.forca=clamp(s.fora.forca+10);s.fora.relato='O governo caiu: '+limpo(motivo,60)+'. '+novo+' assumiu no lugar.';fato(s.fora.relato);return}
 s.fora={nome:s.name,titulo:tituloDe(s),motivo:limpo(motivo,60),desde:s.m,forca:Math.round(20+approval()*.35),risco:15,feitas:0,mes:s.m,reg:s.reg,mandato:s.mandato,tipo:null}
 delete s.mandato
 s.fora.form=charter().form;if(monarquia())charter().form=0
 fato(s.fora.nome+' caiu: '+motivo+'. Assumiu '+novo)
 Som.tocar('queda');setTimeout(abrirQueda62,700)
}
function abrirQueda62(){
 if(!s.fora||s.fora.tipo||document.body.classList.contains('opening'))return
 if(modal.open&&!modal.querySelector('.queda62')){modal.close()}
 exit52(false);telaQueda()
}
function telaQueda(){
 const f=s.fora,amigos=neighbors.map((_,i)=>i).filter(i=>!enemy(i)&&!annexed(i)).sort((a,b)=>s.countries[b][1]-s.countries[a][1]).slice(0,3);f.amigos=amigos
 show('Você caiu','<div class="queda62"><p><b>'+escapeText(f.motivo)+'.</b> '+escapeText(s.name)+' assumiu o governo. A história de '+escapeText(f.nome)+' ainda pode continuar.</p><div class="tipos61"><button onclick="seguir62(\'oposicao\')"><strong>Liderar a oposição</strong><span>Fique no país, junte força e tente voltar pelo voto ou pela rua.</span></button>'+amigos.map(i=>'<button onclick="seguir62(\'exilio\','+i+')"><strong>Exílio em '+escapeText(cn(i))+'</strong><span>'+escapeText(who37(i).split(' · ')[0])+' te recebe. Mais seguro, mais longe.</span></button>').join('')+'<button onclick="assumir62()"><strong>Virar a página</strong><span>Continue jogando como '+escapeText(s.name)+', o novo governo.</span></button></div>'+btn('Encerrar e ver o meu legado','encerrar62()','link wide')+'</div>')
}
function seguir62(tipo,pais){
 const f=s.fora;f.tipo=tipo;if(pais!=null){f.pais=pais;f.risco=5;f.forca=Math.max(12,f.forca-8)}
 s.inbox=[];world().challenge=null;montarEquipe()
 fato(f.nome+(tipo==='exilio'?' partiu para o exílio em '+cn(pais):' virou líder da oposição'));Diretor.notar(f.nome+', que acabou de perder o poder, '+(tipo==='exilio'?'fugiu para '+cn(pais):'decidiu ficar e liderar a oposição a '+s.name)+'.',true)
 persist();modal.close();go(2)
}
function assumir62(){const n=s.name;delete s.fora;zerarOpinioes70(true);montarEquipe();setTimeout(boasVindas70,2500);if(s.obj&&s.obj.id!=='livre')s.obj={id:'livre',nome:'Jogo livre',metas:[],inicio:s.m};persist();modal.close();render();toast('Agora você governa como '+n+'.')}
function encerrar62(){if(objetivo()&&objetivo().id!=='livre')objetivo().acabou??='derrota';telaLegado('derrota',s.fora?.motivo||'')}
const ACOES62={
 oposicao:[['comicio','Fazer um comício','Encher uma praça e medir a força.',7,4],['alianca','Costurar alianças','Convencer partidos a trocar de lado.',6,2],['dossie','Soltar um dossiê','Expor um podre do governo. Pode virar contra você.',10,12],['quartel','Conversar com quartéis','Sondar generais descontentes.',8,14],['base','Ouvir o povo','Viajar pelos estados, sem palanque.',4,-6]],
 exilio:[['live','Falar ao país por vídeo','Uma transmissão que fura a censura.',6,3],['anfitriao','Pedir ajuda ao anfitrião','Dinheiro, passaporte e microfone.',7,5],['rede','Montar uma rede secreta','Gente de confiança dentro do Brasil.',9,13],['mundo','Rodar o mundo','Contar a sua versão a outros governos.',6,1],['calma','Sumir por um tempo','Baixar a poeira e cuidar da segurança.',1,-14]]}
function paginaFora(){
 const f=s.fora
 if(f.mes!==s.m){f.mes=s.m;f.feitas=0}
 const resta=2-f.feitas
 return '<h2>'+(f.tipo==='exilio'?'Exílio em '+escapeText(cn(f.pais)):'Oposição')+'</h2><p>'+escapeText(f.nome)+' fora do poder há '+(s.m-f.desde)+' meses. Governa '+escapeText(s.name)+', com '+approval()+'% de aprovação.</p>'+meter('Sua força',f.forca)+meter('Risco de prisão',f.risco)+
 (f.relato?'<article class="relato62"><p>'+escapeText(f.relato)+'</p></article>':'')+
 (f.forca>=60?btn('Tentar voltar ao poder','voltar62()','gold wide'):'<p>Com 60 de força, dá para tentar voltar.</p>')+
 '<h3>Seus movimentos · '+resta+' neste mês</h3>'+(resta>0?'<div class="ordens62">'+ACOES62[f.tipo].map(([k,n,t])=>'<button onclick="agir62(\''+k+'\')"><strong>'+n+'</strong><span>'+t+'</span></button>').join('')+'</div>'+(IA.viva()?'<form id="livrefora62" onsubmit="event.preventDefault();agirLivre62(this)"><input name="t" id="fora62" maxlength="300" placeholder="Ou faça do seu jeito" aria-label="Fazer do seu jeito" autocomplete="off"><button class="gold" aria-label="Fazer">➤</button></form>':''):'<p>Avance o mês para agir de novo.</p>')+
 btn('Encerrar e ver o meu legado','encerrar62()','link wide')+recent()
}
function aplicarFora(forca,risco,relato,oque){
 const f=s.fora;f.feitas++;f.forca=clamp(f.forca+forca);f.risco=clamp(f.risco+risco);f.relato=relato
 fato(f.nome+': '+relato);Diretor.notar(f.nome+' ('+(f.tipo==='exilio'?'no exílio':'oposição')+') fez isto: '+oque+'. Resultado: '+relato,true)
 if(f.risco>=100)return prender62()
 persist();if(modal.open)modal.close();render()
}
function agir62(k){
 const f=s.fora,a=ACOES62[f.tipo].find(x=>x[0]===k)
 if(!a||f.mes===s.m&&f.feitas>=2)return
 const bem=Math.random()<(imune()?.9:.7)-f.risco/400,g=bem?a[3]+Math.floor(Math.random()*5)+(approval()<40?3:0):-Math.ceil(a[3]/2)
 aplicarFora(g,bem?a[4]:Math.max(6,a[4]+8),bem?{comicio:'A praça lotou e o governo sentiu.',alianca:'Um partido inteiro mudou de lado.',dossie:'O dossiê virou manchete e derrubou um ministro.',quartel:'Um general deixou a porta aberta.',base:'O povo contou o que não sai no jornal.',live:'O vídeo correu o país antes de ser derrubado.',anfitriao:'O anfitrião abriu o cofre e o microfone.',rede:'A rede já tem gente dentro do palácio.',mundo:'Dois governos passaram a duvidar da versão oficial.',calma:'A poeira baixou. Ninguém bateu à porta.'}[k]:{comicio:'Veio menos gente do que o esperado, e as fotos mostraram.',alianca:'O aliado gravou a conversa.',dossie:'O dossiê tinha um erro e o governo usou isso.',quartel:'O general contou tudo ao governo.',base:'Hostilizaram a comitiva em duas cidades.',live:'A transmissão caiu no meio.',anfitriao:'O anfitrião pediu discrição e distância.',rede:'Um dos seus foi descoberto.',mundo:'As portas ficaram fechadas.',calma:'O silêncio pareceu desistência.'}[k],a[1])
}
async function agirLivre62(form){
 const t=form.t.value.trim(),f=s.fora,jogo=s
 if(!t||f.feitas>=2)return
 show('Seu movimento','<div class="espera61"><i></i><p>Vendo no que isso vai dar…</p></div>');const marca=modal.querySelector('.espera61')
 try{
  const x=await IA.json(`Jogo de política. O jogador perdeu o poder e tenta voltar. Avalie o movimento dele com realismo e um pouco de imprevisto. ${REGRAS}
SITUAÇÃO: ${JSON.stringify({situacao:f.tipo,pais:f.pais!=null?cn(f.pais):'Brasil',forca:f.forca,risco_de_prisao:f.risco,motivo_da_queda:f.motivo})}
ESTADO DO PAÍS: ${JSON.stringify(retrato())}
MOVIMENTO: ${JSON.stringify(t)}
Não detalhe como cometer crimes ou violência. Responda só com JSON: {"forca":0,"risco":0,"relato":"o que aconteceu, 1 ou 2 frases"} com forca de -10 a 14 e risco de -14 a 18.`,30000)
  if(s!==jogo||!marca.isConnected)return
  aplicarFora(entre(x.forca,-10,14),entre(x.risco,-14,18),limpo(x.relato,320)||'O movimento passou quase sem ninguém notar.',t)
 }catch{if(marca.isConnected){modal.close();toast('A IA não respondeu. O movimento não foi gasto.')}}
}
function voltar62(){
 const f=s.fora,c=Math.max(15,Math.min(92,Math.round(f.forca-approval()*.35+22+(imune()?25:0)))),l=Math.max(15,Math.min(90,Math.round(f.forca*.8-s.a[3]*.3+20+(imune()?25:0))))
 show('Voltar ao poder','<p>Você tem '+f.forca+' de força. Se falhar, perde boa parte dela e o risco de prisão sobe.</p><div class="ordens62"><button onclick="tentar62(\'voto\','+c+')"><strong>Pelas urnas</strong><span>Forçar uma eleição antecipada e governar em democracia.</span><small>Chance '+c+'%</small></button><button onclick="tentar62(\'levante\','+l+')"><strong>Pelas ruas e quartéis</strong><span>Tomar o palácio com apoio popular e militar. O mundo não vai gostar.</span><small>Chance '+l+'%</small></button></div>'+btn('Ainda não','modal.close()','link wide'))
}
function tentar62(como,chance){
 const f=s.fora
 if(Math.random()*100>=chance){f.forca=clamp(f.forca-32);f.risco=clamp(f.risco+(como==='voto'?14:34));f.feitas=2;f.relato=como==='voto'?'A eleição veio, mas os votos não.':'O levante foi contido antes do amanhecer.';fato(f.nome+' tentou voltar ao poder e falhou. '+f.relato);Diretor.notar(f.nome+' tentou voltar ao poder '+(como==='voto'?'pelo voto':'por um levante')+' e falhou.',true);Som.tocar('queda');if(f.risco>=100)return prender62();persist();modal.close();render();return toast(f.relato)}
 const nome=f.nome,caiu=s.name,meses=s.m-f.desde
 s.name=nome;s.reg=como==='voto'?0:Math.max(2,f.reg);if(como==='voto'){delete s.mandato}else s.mandato=f.reg>=2?f.mandato:undefined
 s.a=s.a.map((n,i)=>clamp(Math.max(n,[56,46,52,como==='voto'?50:64,como==='voto'?56:42,como==='voto'?58:34,como==='voto'?66:38][i])))
 if(como!=='voto'&&f.form)charter().form=f.form
 delete s.fora;zerarOpinioes70(true);world().challenge=null;republic().generals=republic().generals.map(g=>Math.max(g,55));montarEquipe()
 fato(nome+' voltou ao poder '+(como==='voto'?'pelas urnas':'por um levante')+' depois de '+meses+' meses e derrubou '+caiu);semear(caiu+' perdeu o poder para você e quer vingança',7,caiu)
 Diretor.notar('REVIRAVOLTA: '+nome+' voltou ao poder '+(como==='voto'?'eleito pelo povo':'por um levante')+' depois de '+meses+' meses fora.',true)
 Som.tocar('vitoria');persist();render()
 show('Você voltou','<p class="relato62">'+escapeText(nome)+' subiu a rampa de novo, '+meses+' meses depois. '+(como==='voto'?'Desta vez, com a faixa entregue pelo voto.':'Desta vez, sem pedir licença.')+'</p>'+btn('Assumir o gabinete','modal.close();go(2)','gold wide'))
}
function prender62(){
 const f=s.fora;f.risco=100;fato(f.nome+' foi preso');persist();Som.tocar('queda')
 show('Preso','<p>'+escapeText(f.nome)+' foi preso por ordem do governo de '+escapeText(s.name)+'. A foto correu o mundo.</p>'+btn('Negociar anistia · perde metade da força','anistia62()','gold wide')+btn('Encerrar e ver o meu legado','encerrar62()','wide'))
}
function anistia62(){const f=s.fora;f.risco=45;f.forca=Math.round(f.forca/2);f.feitas=2;f.relato='A anistia veio, com condições. Você está livre e vigiado.';fato(f.nome+' foi anistiado');persist();modal.close();render()}
function foraMes(){
 const f=s.fora
 if(!f?.tipo)return
 s.inbox=[];world().challenge=null
 f.risco=clamp(f.risco+(f.tipo==='exilio'?-3:-1));f.forca=clamp(f.forca-2+(approval()<35?3:0)+(s.gdp<0?1:0))
 // O novo governo oscila em torno de um apoio mediano, com altos e baixos.
 s.a=s.a.map((n,i)=>i<5?clamp(n+Math.round((38-n)/7)+Math.floor(Math.random()*7)-3):n)
 if(f.risco>=100)setTimeout(prender62,300)
}
// Fora do poder, os botões de governo não obedecem.
const LIVRES62=/^(\w*92|\w*95|\w*97|\w*98|sala98|post98|telaClique|foto95ab|clique95|\w*68|telaEstado87|\w*88|abrir85|\w*86|ir80|focarSat80|verFoto80|mexer82|fecharPalco72|sairPalco72|lerTudo67|go|phone\w*|chat37|launch51|hub37|desk|panel46|hub49|modal|exit52|back52|render|discussion|engage|reviewRepost|undoRepost|public\w*|following29|directory29|follow29|showPromises|citar60|respondendo60|tela\w*|map|trocar\w*|centralizar61|Globo61|abrirGrupo61|falar61pais|verReacao61|flyTo|tradeDirectory|partner|regional|frontDetail|focus\w*|nextFront|leaveFocus|keyDetails44|clock\w*|setSpeed|toggleMotion|applyTime43|graphics40|preferences44|change44|mostrar\w*|\w*[pP]artida\w*|newGame|home|atualizarJogo|aplicarAtualizacao|restaurarArquivo|advance|\w*62|call49|desligar61|alternarVoz|decline49|block49|options49|erase49|filter|tab|choose52|s\.\w+|IA|Conta|Som|openGovernment|play53|locate\w*|newsDetail|pinInfo44|garrisonInfo|forceDetail|inspect49|persist|usarPerfil|sairConta|levarSoltas|confirmar\w*|resolverConflito|duplicarConflito|tipoMandato|escolherObjetivo|if|event|this|mudarModo|setQuality\w*|quality\w*|zoom\w*|x=|layer|counterpart|largarObjetivo|baixarPartida)/
document.addEventListener('click',e=>{
 if(!s?.fora?.tipo||document.body.classList.contains('opening'))return
 const b=e.target.closest?.('button[onclick]')
 if(!b)return
 const acao=b.getAttribute('onclick').replace(/^(modal\.close\(\);?)+/,'').trim()
 if(!acao||LIVRES62.test(acao))return
 e.preventDefault();e.stopImmediatePropagation();toast('Você está fora do poder. Quem decide isso agora é '+s.name+'.')
},true)
// A escolha não se perde se a janela fechar ou o jogo reabrir.
setInterval(()=>{if(s?.fora&&!s.fora.tipo&&!modal.open&&!document.hidden)abrirQueda62()},2000)
