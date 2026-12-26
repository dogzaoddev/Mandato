// Cúpula: a rede social dos governos. Só presidentes e países publicam.
let filtro68=0,aberto68=null,pais68=null
const pensando68=new Set()
function cupula(){
 const v=vida()
 if(!v.cupula){
  v.cupula=[];v.serie68=0
  // Partidas antigas começam com o que os países já fizeram.
  for(const n of republic().news.filter(n=>n.kind==='Mundo Vivo'&&/^country\d+$/.test(n.place||'')&&n.text).slice(0,15).reverse())v.cupula.unshift({id:++v.serie68,i:+n.place.slice(7),t:'',q:n.text,tipo:tipo68(n.text),m:n.when,a:0,n:0,r:[],ap:[],cr:[],lida:true})
  for(const b of (v.baloes||[]).slice().reverse())v.cupula.unshift({id:++v.serie68,i:b.i,t:b.t,m:date(s.m),a:b.a||0,n:b.n||0,r:[],ap:[],cr:[]})
 }
 return v.cupula
}
const posts68=()=>cupula().filter(p=>!falaDeRombo(p.t+' '+(p.q||'')))
const novas68=()=>s?.vida?posts68().filter(p=>!p.lida&&!p.mundo).length:0
// Quem apoia e quem critica sai das alianças do próprio jogo.
function torcida68(p){
 if(p.i<0)return
 const e=eixoDe64(p.i),hostil=p.a-p.n<0,livres=neighbors.map((_,k)=>k).filter(k=>k!==p.i&&!annexed(k))
 p.ap=[...new Set([...(e?e.m.filter(k=>k!==p.i):[]),...livres.filter(k=>hostil?s.countries[k][1]<38:s.countries[k][1]>66).sort(()=>Math.random()-.5).slice(0,3)])].slice(0,5)
 p.cr=livres.filter(k=>!p.ap.includes(k)&&(hostil?allied(k)||s.countries[k][1]>74:e?.contra&&allied(k))).sort(()=>Math.random()-.5).slice(0,4)
}
function publicar68(i,t,a=0,n=0,acao=''){
 const v=vida(),l=cupula(),igual=(x,y)=>normalize(x||'')===normalize(y||''),p={id:v.serie68=(v.serie68||0)+1,i,t,m:date(s.m),h:Date.now(),a,n,r:[],ap:[],cr:[]}
 if(acao){
  p.q=acao;p.tipo=tipo68(acao);if(igual(acao,t))p.t=''
  // A ação já tinha entrado sozinha: agora ela ganha a fala do líder.
  const k=l.slice(0,8).findIndex(x=>x.i===i&&!x.t&&igual(x.q,acao));if(k>=0)l.splice(k,1)
 }
 if(i<0)p.lida=true
 torcida68(p);l.unshift(p);l.length=Math.min(90,l.length)
 pintarCupula()
 return p
}
const eu68=()=>s.fora?.tipo?{nome:s.fora.nome,pais:'Ex-'+(s.fora.titulo||'presidente').toLowerCase(),cod:'EX'}:{nome:tituloDe(s)+' '+s.name,pais:country37(),cod:'BRA'}
const quem68=i=>i<0?eu68():{nome:who37(i).split(' · ')[0],pais:cn(i),cod:neighbors[i][0]}
// No tamanho pequeno vai a bandeira. No grande, o rosto do líder com a bandeira no canto.
const selo68=(i,c='')=>'<span class="selo68 '+c+'">'+(c.includes('mini68')?bandeira89(i):(i<0?eu89():lider89(i))+bandeira89(i,'canto89'))+'</span>'
const nome68=i=>{const q=quem68(i);return '<div><strong>'+escapeText(q.nome)+' <i aria-label="Conta oficial">✓</i></strong><small>'+escapeText(q.pais)+'</small></div>'}
function cartao68(p){
 const meu=p.i<0,f=[p.a?'<span class="'+(p.a>0?'bom68':'mau68')+'">Apoio ao Brasil '+signed(p.a)+'</span>':'',p.n?'<span class="'+(p.n>0?'mau68':'bom68')+'">Tensão '+signed(p.n)+'</span>':''].join('')
 const grupo=(l,t,c)=>l.length?'<p class="lado68 '+c+'"><b>'+t+'</b> '+l.map(k=>escapeText(k<0?quem68(-1).pais:cn(k))).join(', ')+'</p>':''
 const aberto=aberto68===p.id
 return '<article class="post68 '+(p.nova?'nova68':'')+'" data-id="'+p.id+'"><header'+(meu?'':' role="button" tabindex="0" onclick="verPais68('+p.i+')"')+'>'+selo68(p.i)+nome68(p.i)+'<time>'+escapeText(p.m)+(p.nova?' · nova':'')+'</time></header>'+(p.q?'<p class="fez68"><b>'+escapeText(p.tipo||'O que fez')+'</b> '+escapeText(p.q)+'</p>':'')+(p.t?'<p class="fala68">'+(p.q?'“':'')+escapeText(p.t)+(p.q?'”':'')+'</p>':'')+(f?'<div class="efeito68">'+f+'</div>':'')+grupo(p.ap,'Apoiam:','')+grupo(p.cr,'Criticam:','critica68')+
 (p.r.length?'<div class="respostas68">'+p.r.map(r=>'<div>'+selo68(r.i,'mini68')+'<p><b>'+escapeText(quem68(r.i).pais)+'</b> '+escapeText(r.t)+'</p></div>').join('')+'</div>':'')+
 (pensando68.has(p.id)?'<p class="escreve68">Os líderes estão escrevendo…</p>':'')+
 '<footer>'+(meu||s.fora?'':btn((p.meu===1?'✓ ':'')+'Apoiar','votar68('+p.id+',1)',p.meu===1?'on68':'')+btn((p.meu===-1?'✓ ':'')+'Criticar','votar68('+p.id+',-1)',p.meu===-1?'on68':''))+btn('Responder','abrir68('+p.id+')')+(meu?'':btn('WhatsApp','falar68('+p.id+')')+btn('Mapa','mapa68('+p.i+')'))+'</footer>'+
 (aberto?'<form onsubmit="event.preventDefault();responder68('+p.id+')"><textarea id="resposta68" rows="2" maxlength="400" placeholder="Responder em público" aria-label="Sua resposta pública"></textarea><button aria-label="Enviar resposta">➤</button></form>':'')+'</article>'
}
function telaCupula(id=null){
 for(const p of cupula()){p.nova=!p.lida;p.lida=true}
 filtro68=0;aberto68=null;pais68=null;persist()
 $('#alert44')?.remove()
 phoneFrame('<div class="topo68">'+btn('‹','phoneHome()')+'<div><strong>Cúpula</strong><small>A rede dos governos</small></div>'+(s.fora?'':btn('🏛 Conferência','telaConf119()','conf119'))+'</div><div class="filtros68"></div><div id="lista68"></div>'+btn('＋ Publicar','escrever68()','novo68'),'cupula68')
 pintarCupula(true)
 if(id!=null)modal.querySelector('[data-id="'+id+'"]')?.scrollIntoView({block:'start'})
 if(tab===0&&visible50())setTimeout(()=>{if($('#lista68'))map()},0)
}
function pintarCupula(forcar=false){
 const el=$('#lista68')
 if(!el||!modal.open)return
 if(!forcar&&$('#resposta68')?.value.trim())return
 const f=pais68!=null?p=>p.i===pais68||p.r.some(r=>r.i===pais68):[()=>true,()=>false,p=>!!p.q,p=>!!p.t,p=>p.i>=0&&p.a-p.n<0,p=>p.i>=0&&p.a-p.n>0,p=>p.i<0||p.r.some(r=>r.i<0)][filtro68]
 modal.querySelector('.filtros68').innerHTML=(pais68!=null?btn('‹ Todos','sairPais68()','on68'):'')+['Tudo','Países','Ações','Falas','Contra o Brasil','A favor','Minhas'].map((n,k)=>btn(n,'filtrar68('+k+')',pais68==null&&k===filtro68?'on68':'')).join('')
 const y=el.scrollTop,l=posts68().filter(f)
 if(!forcar)for(const p of l)if(!p.lida){p.nova=true;p.lida=true}
 if(pais68==null&&filtro68===1){el.innerHTML=listaPaises68();el.scrollTop=y;return}
 el.innerHTML=(pais68!=null?ficha68(pais68):'')+l.map(cartao68).join('')||'<p class="vazio68">'+(filtro68===6?'Você ainda não falou na Cúpula. Toque em Publicar.':'Nenhum governo se manifestou ainda. Tome uma decisão e veja quem reage.')+'</p>'
 el.scrollTop=y
}
const achar68=id=>cupula().find(p=>p.id===id)
function votar68(id,n){
 const p=achar68(id)
 if(!p||p.i<0||p.meu||s.fora)return
 p.meu=n;(n>0?p.ap:p.cr).unshift(-1)
 s.countries[p.i][1]=clamp(s.countries[p.i][1]+n);s.safety.tension[p.i]=clamp(tension(p.i)-n)
 for(const k of p.r.length?[]:p.ap.filter(k=>k>=0).slice(0,2))s.countries[k][1]=clamp(s.countries[k][1]+n)
 Diretor.notar('Na Cúpula, o Brasil '+(n>0?'apoiou':'criticou')+' publicamente '+(p.t?'a fala':'a ação')+' de '+cn(p.i)+': “'+(p.t||p.q).slice(0,160)+'”');Som.tocar('enviar')
 persist();pintarCupula(true)
}
function abrir68(id){aberto68=aberto68===id?null:id;pintarCupula(true);$('#resposta68')?.focus({preventScroll:true});$('#resposta68')?.scrollIntoView({block:'nearest'})}
function falar68(id){
 const p=achar68(id),q=expansion().threads[p.i]??=[]
 if(p.t&&!q.slice(-6).some(m=>m.t===p.t)){deIA=true;note37(p.i,p.t);deIA=false}
 vida().baloes=(vida().baloes||[]).filter(b=>b.i!==p.i);persist();chat37(p.i)
}
function mapa68(i){modal.close();exit52(false);go(0);verReacao61(i)}
function escrever68(){
 aberto68=null
 const q=eu68(),el=$('#lista68')
 el.innerHTML='<form class="post68 escrever68" onsubmit="event.preventDefault();enviar68()"><header>'+selo68(-1)+nome68(-1)+'</header><textarea id="texto68" rows="6" maxlength="600" placeholder="Fale aos outros governos. Presidentes e países vão responder." aria-label="Texto da publicação"></textarea><footer>'+btn('Cancelar','pintarCupula(true)')+'<button class="forte68">Publicar</button></footer></form>'
 // O botão de cancelar não pode enviar o formulário.
 el.querySelector('footer button').type='button'
 el.scrollTop=0;$('#texto68').focus()
}
function enviar68(){
 const t=$('#texto68').value.replace(/[<>`]/g,'').trim()
 if(!t)return $('#texto68').focus()
 const p=publicar68(-1,t);pintarCupula(true);Som.tocar('enviar')
 Diretor.notar('Na Cúpula, a rede dos governos, '+nomeJogador()+' publicou: “'+t+'”');persist()
 lideres68(p,t)
}
function responder68(id){
 const p=achar68(id),t=$('#resposta68').value.replace(/[<>`]/g,'').trim()
 if(!t)return
 p.r.push({i:-1,t});aberto68=null;Som.tocar('enviar');persist();pintarCupula(true)
 Diretor.notar('Na Cúpula, '+nomeJogador()+' respondeu a '+quem68(p.i).pais+': “'+t+'”')
 lideres68(p,t)
}
async function lideres68(p,texto){
 const jogo=s
 pensando68.add(p.id);pintarCupula()
 let l=[]
 if(IA.viva())try{
  const r=await IA.json(`Você escreve a Cúpula, uma rede social em que SÓ presidentes e governos de países publicam. É pública: os líderes medem força, elogiam, alfinetam, ironizam, defendem interesses e respondem uns aos outros. ${REGRAS}
PUBLICAÇÃO DE ${quem68(p.i).nome} (${quem68(p.i).pais}): ${JSON.stringify(p.t||'(sem declaração)')}${p.q?'\nO QUE ESSE GOVERNO FEZ: '+JSON.stringify(p.q):''}
RESPOSTAS ATÉ AQUI: ${JSON.stringify(p.r.slice(-8).map(r=>[quem68(r.i).pais,r.t]))}
${quemSou()} ACABOU DE ESCREVER: ${JSON.stringify(texto)}
GOVERNOS E PLANOS (não revele os planos): ${JSON.stringify(planosIA64())}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
${p.i>=0?'Quem responde primeiro é '+cn(p.i)+' ('+neighbors[p.i][0]+'), ao ponto exato do que foi dito. Depois, até 2 outros países com motivo real.':'De 3 a 5 países com motivo real respondem, uns a favor, outros contra, e podem discordar entre si.'}
Responda só com JSON: {"respostas":[{"pais":"código de 3 letras","texto":"até 280 caracteres, voz própria do líder","apoio":0,"tensao":0}]} com apoio e tensao de -3 a 3.`,45000)
  l=(Array.isArray(r.respostas)?r.respostas:[]).map(x=>({i:paisDe(x?.pais),t:limpo(x?.texto,420),a:entre(x?.apoio,-3,3),n:entre(x?.tensao,-3,3)})).filter(x=>x.i>=0&&!annexed(x.i)&&x.t&&!falaDeRombo(x.t)).slice(0,5)
 }catch{}
 if(s!==jogo)return
 if(!l.length){
  const outros=neighbors.map((_,k)=>k).filter(k=>k!==p.i&&!annexed(k)&&!enemy(k)).sort((a,b)=>tension(b)-tension(a)),fala=k=>s.countries[k][1]>=60?pick(['O Brasil fala com clareza. Estamos juntos nisso.','Concordamos. Vamos conversar sobre os próximos passos.']):s.countries[k][1]<=35?pick(['Palavras bonitas. Esperamos ver atos.','Não reconhecemos ao Brasil o direito de nos dar lição.']):pick(['Tomamos nota. Nossa chancelaria vai se manifestar.','Depende de como isso será feito.'])
  l=(p.i>=0?[p.i]:[outros[0],outros[Math.floor(outros.length/2)],outros.at(-1)]).map(i=>({i,t:fala(i),a:0,n:0}))
 }
 pensando68.delete(p.id)
 for(const x of l){p.r.push({i:x.i,t:x.t});s.countries[x.i][1]=clamp(s.countries[x.i][1]+x.a);s.safety.tension[x.i]=clamp(tension(x.i)+x.n)}
 p.r=p.r.slice(-14)
 if(l.length)fato('Na Cúpula, '+l.map(x=>cn(x.i)).join(', ')+' '+(l.length>1?'responderam':'respondeu')+' ao Brasil: “'+l[0].t.slice(0,90)+'”')
 if(!$('#lista68')){p.lida=false;if(!modal.open)toast('Cúpula · '+cn(l[0].i)+' respondeu')}
 persist();pintarCupula()
}
// Tocou, leu: o balão sai do mapa na hora e a fala continua guardada na Cúpula.
function lerBalao68(i){vida().baloes=(vida().baloes||[]).filter(b=>b.i!==i);persist();map();telaCupula(posts68().find(p=>p.i===i)?.id)}
// ---- O que cada país faz ----
const TIPOS68=[[/golpe|elei[çc]|posse|assume o governo|renunci/i,'Mudança de governo'],[/guerra|ataque|combate|bombarde|invad/i,'Guerra'],[/ex[ée]rcito|militar|tropa|manobra|m[íi]ssil|frota|fronteira|base|nuclear/i,'Militar'],[/ultimato|exig|condicion|chantag/i,'Exigência'],[/san[çc][õãa]|embargo|tarifa|sobretax|boicot|suspend.*(?:compra|import|export|com[ée]rcio)/i,'Sanção'],[/espion|agente|vazou|hacker/i,'Espionagem'],[/pacto|alian[çc]a|bloco|acordo|tratado|parceria|coopera/i,'Acordo'],[/embaixad|chancel|itamaraty|c[úu]pula|onu|diplom|nota/i,'Diplomacia'],[/com[ée]rcio|mercado|invest|export|import|recess|pib|econom|compr/i,'Economia']]
const tipo68=t=>TIPOS68.find(([r])=>r.test(t))?.[1]||'Decisão'
// Toda notícia em que um país age entra na Cúpula, mesmo sem declaração.
function acao68(titulo,texto,lugar,especie){
 if(!s?.vida||!texto)return
 const c=world().wars.find(c=>titulo.includes(crisisName(c)))
 if(c){const p=publicar68(c.a,'',0,0,(texto.includes(cn(c.b))?'':'Com '+cn(c.b)+'. ')+texto);p.tipo=limpo(titulo.split(/ [•·] /)[0],30);p.mundo=true;return}
 const i=/^country\d+$/.test(lugar||'')?+lugar.slice(7):-1
 if(i<0||annexed(i))return
 const prefixo=titulo.split(/ [•·] /)[0]
 // Atos do próprio Brasil não são ações do outro país.
 if(especie!=='Mundo Vivo'&&!/^(golpe de estado|elei[çc][ãa]o|recess[ãa]o|pacto regional|programa nuclear|debate nuclear|apoio militar|brasil sob ataque|novo aliado|ultimato)/i.test(prefixo))return
 const p=publicar68(i,'',0,0,limpo(texto,300))
 if(especie!=='Mundo Vivo'){p.tipo=limpo(prefixo,30);p.mundo=!/ataque|ultimato|apoio militar|aliado/i.test(prefixo)}
}
const ultima68=i=>posts68().find(p=>p.i===i)
const relacao68=i=>enemy(i)?'Em guerra com o Brasil':blocked(i)?'Sob embargo':allied(i)?'Aliado do Brasil':tension(i)>=60?'Relação em crise':opiniao70(i)
function listaPaises68(){
 const ordem=neighbors.map((_,i)=>i).filter(i=>!annexed(i)).map(i=>[i,ultima68(i)]).sort((a,b)=>(b[1]?.id||0)-(a[1]?.id||0)||tension(b[0])-tension(a[0]))
 return ordem.map(([i,p])=>'<button class="pais68" onclick="verPais68('+i+')">'+selo68(i)+'<span><strong>'+escapeText(cn(i))+'</strong><em>'+escapeText(p?(p.q||p.t):'Sem movimento recente.')+'</em><small>'+relacao68(i)+' · apoio '+s.countries[i][1]+'% · tensão '+tension(i)+'%</small></span></button>').join('')
}
function ficha68(i){
 const e=eixoDe64(i),x=planos64()[i],h=expansion().mem[i]?.events||[],ex=exige64()[i],l=(t,v)=>'<p class="fez68"><b>'+t+'</b> '+v+'</p>'
 const barra=(n,v,c)=>'<label class="barra68">'+n+'<b>'+v+'%</b><i style="--v:'+v+'%;--c:'+c+'"></i></label>'
 return '<article class="post68 ficha68"><header>'+selo68(i)+nome68(i)+'<time>'+relacao68(i)+'</time></header>'+barra('Apoio ao Brasil',s.countries[i][1],'#5fd0a0')+barra('Tensão',tension(i),'#ff8a75')+
 l('Governo',escapeText(profiles46[profile46(i)])+' · PIB '+signed(s.countries[i][0])+'%')+(e?l('Bloco',escapeText(e.nome)+(e.contra?' (contra o Brasil)':'')+': '+e.m.map(k=>escapeText(cn(k))).join(', ')):'')+
 (x?l('Plano',x.sabe?escapeText(x.obj)+(x.sabe>1?' Agora: '+escapeText(x.passos[Math.min(x.passo,x.passos.length-1)])+'.':''):'Desconhecido. A ABIN pode investigar.'):'')+(ex?l('Exige do Brasil',escapeText(ex.texto)+' Prazo: '+date(ex.ate)+'.'):'')+
 (h.length?'<details><summary>Histórico com o Brasil</summary>'+h.map(t=>'<p>'+escapeText(t)+'</p>').join('')+'</details>':'')+
 '<footer>'+btn('WhatsApp','chat37('+i+')')+btn('Mapa','mapa68('+i+')')+(s.fora?'':btn('Negociar','partner('+i+')')+(podeIr73(i)?btn('✈ Viajar','telaViagem('+i+')'):'')+(podeImpor(i)?btn('Impor','telaImpor('+i+')','forte68'):'')+(x&&x.sabe<2?btn('Investigar','telaPlanos()'):''))+'</footer></article>'
}
function filtrar68(k){filtro68=k;pais68=null;aberto68=null;pintarCupula(true);$('#lista68').scrollTop=0}
function verPais68(i){pais68=i;aberto68=null;pintarCupula(true);$('#lista68').scrollTop=0;modal.querySelector('.filtros68').scrollLeft=0}
function sairPais68(){pais68=null;pintarCupula(true);$('#lista68').scrollTop=0}
