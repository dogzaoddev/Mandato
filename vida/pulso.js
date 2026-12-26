// Pulso: publicações, comentários e curtidas. O texto vem da IA ou das regras do jogo.
let cards50=new Map()
const icone60={fala:'M4 5H20V16H11L6 20V16H4Z',rt:'M7 7H17V13M14 10L17 13L20 10M17 17H7V11M4 14L7 11L10 14',gosto:'M12 20C5 15 3 12 3 8.5A4.5 4.5 0 0 1 12 6.5A4.5 4.5 0 0 1 21 8.5C21 12 19 15 12 20Z'}
const svg60=(n,cheio)=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="'+(cheio?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icone60[n]+'"/></svg>'
const arroba60=n=>'@'+normalize(n).replace(/^(dep|sen|gen)\. /,'').replace(/[^a-z0-9]+/g,'')
const conta60=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' mi':n>=1000?(n/1000).toFixed(1).replace('.',',')+' mil':String(n)
const faz60=t=>{const m=Math.floor((Date.now()-t)/60000);return m<1?'agora':m<60?m+' min':m<1440?Math.floor(m/60)+' h':Math.floor(m/1440)+' d'}
const quando60=p=>p.at&&Date.now()-p.at<864e5?faz60(p.at):p.when
const texto60=t=>escapeText(t).replace(/(^|\s)([#@][\p{L}\d_]{2,30})/gu,'$1<span class="tag60">$2</span>')
const cor60=i=>['#e8b04b','#5fc9a4','#7eb2f0','#e78a7c','#b99bea','#e59ac3','#8fd07a'][i%7]
function rosto60(i){
 const [n]=authors[i]
 const [,bio,g]=authors[i],lider=liderDoAutor94(i),pais=/^Delegação • /.test(n)?neighbors.findIndex(p=>'Delegação • '+p[1]===n):-1
 const dentro=i===12?bandeira89(-1):i===courtAuthor?glifo89('lei','#5b4a7a'):lider>=0?lider89(lider)+bandeira89(lider,'canto89'):pais>=0?bandeira89(pais):g==='Imprensa'||g==='Exterior'?glifo89('jornal',cor60(i)):n===nomeJogador()||i===s.vida?.autorEu?eu89():voices53.includes(i)?rosto89(contact53(voices53.indexOf(i))):retrato89(n,g==='Povo'?{roupa:'casual'}:{})
 return '<span class="avatar">'+dentro+'</span>'
}
function nome60(i){
 const [n,,g]=authors[i]
 return '<button class="nome60" onclick="'+(i===12?'openGovernment()':'publicProfile('+i+')')+'">'+escapeText(n)+(i===12||g==='Imprensa'||g==='Exterior'||g==='Política'?'<i title="Conta verificada">✓</i>':'')+'</button>'
}
const falas60=uid=>pulseHistory().filter(p=>p.thread===uid&&p.uid!==uid&&!isRepost(p)).reverse()
function barra60(p,n){
 return '<div class="barra60"><button aria-label="Comentar" onclick="discussion('+p.uid+')">'+svg60('fala')+'<span>'+(n||'')+'</span></button>'+
 (p.author===12&&!isRepost(p)?'<span></span>':'<button aria-label="Repostar" class="'+(p.shared||isRepost(p)?'fez60':'')+'" onclick="reviewRepost('+p.uid+','+!!(p.shared||isRepost(p))+')">'+svg60('rt')+'<span>'+conta60(p.shares)+'</span></button>')+
 '<button aria-label="Curtir" aria-pressed="'+!!p.liked+'" data-gosto="'+p.uid+'" class="'+(p.liked?'amei60':'')+'" onclick="engage('+p.uid+',0)">'+svg60('gosto',p.liked)+'<span>'+conta60(p.likes)+'</span></button></div>'
}
function pintarReacoes(p){
 document.querySelectorAll('[data-gosto="'+p.uid+'"]').forEach(b=>{b.className=p.liked?'amei60':'';b.setAttribute('aria-pressed',!!p.liked);b.innerHTML=svg60('gosto',p.liked)+'<span>'+conta60(p.likes)+'</span>'})
}
// As curtidas sobem sozinhas nas publicações recentes, mais rápido nas mais comentadas.
function curtidas(){
 const alvo=s.posts.slice(0,14)
 if(!alvo.length)return
 const p=stamp(pick(alvo)),n=1+Math.floor(Math.random()*(p.author===12?180:24)*(1+falas60(p.thread||p.uid).length/4))
 p.likes+=n;if(Math.random()<.25)p.shares+=1+Math.floor(n/9)
 pintarReacoes(p)
}
function cartao60(p){
 const {author,topic,text,issue}=stamp(p),falas=falas60(p.uid),idx=issue?s.inbox.findIndex(e=>e[7]===issue):-1
 const solto=p.thread&&p.thread!==p.uid&&!isRepost(p)?byId(p.thread):null
 return '<article class="pub60 '+(author===12?'gov60':'')+'" data-post="'+Number(p.uid)+'">'+rosto60(author)+'<div class="corpo60"><div class="linha60">'+nome60(author)+'<small>'+escapeText(arroba60(authors[author][0]))+' · <time>'+escapeText(quando60(p))+'</time></small></div><small class="bio60">'+escapeText(bio53(author))+'</small>'+
 (solto?'<button class="link em60" onclick="discussion('+solto.uid+')">Em resposta a '+escapeText(authors[solto.author][0])+'</button>':'')+card53(p)+card92(p)+'<p>'+texto60(text)+'</p><small class="assunto60">'+(p.viral?'🔥 ':'')+escapeText(topic)+'</small>'+barra60(p,falas.length)+
 (falas.length?'<div class="previa60">'+falas.slice(-2).map(c=>'<div><b>'+escapeText(authors[c.author][0])+'</b> '+texto60(c.text)+'</div>').join('')+(falas.length>2?'<button class="link" onclick="discussion('+p.uid+')">Ver os '+falas.length+' comentários</button>':'')+'</div>':'')+
 (idx>=0?btn('Analisar pedido →','eventView('+idx+')','link'):'')+'</div></article>'
}
function assuntos60(){
 const conta={}
 for(const p of s.posts.slice(0,40)){
  const tags=[...p.text.matchAll(/#([\p{L}\d_]{3,28})/gu)].map(m=>m[1]),t=subject(p.topic+' '+p.text)[1]
  for(const x of tags.length?tags:t==='Governo'?[]:[t.replaceAll(' ','')])conta[x]=(conta[x]||0)+1+(p.shares||0)/40
 }
 const alta=Object.keys(conta).sort((a,b)=>conta[b]-conta[a]).slice(0,4)
 return alta.length?'<div class="alta60"><small>Em alta</small>'+alta.map(t=>'<span>#'+escapeText(t)+'</span>').join('')+'</div>':''
}
// Quem está lendo não vê o feed andar: as novas esperam em um botão no topo.
const retidos60=new Set()
function botaoNovas(){
 let b=$('#novas60')
 if(!retidos60.size){b?.remove();return}
 if(!b){b=document.createElement('button');b.id='novas60';b.onclick=()=>{render();$('aside').scrollTop=0};$('#feed50')?.before(b)}
 b.textContent=retidos60.size===1?'1 nova publicação':retidos60.size+' novas publicações'
}
function pulse(count,refresh=false){
 if(!refresh)retidos60.clear()
 const abas=['Tudo','Povo','Política','Imprensa','Exterior','Repostados','Governo','Influenciadores'],aba=abas[filter]
 const oficial=filter===6,meus=filter===5,infl=filter===7
 const base=meus?reposts():oficial?pulseHistory().filter(p=>p.author===12&&!isRepost(p)):s.posts
 // Comentário aparece dentro da publicação de origem. Só vira cartão se a origem já saiu do histórico.
 const lista=base.filter(p=>!retidos60.has(p.uid)&&(meus||oficial||((!p.thread||p.thread===p.uid||isRepost(p)||!byId(p.thread))&&(infl?voices53.includes(p.author):!filter||authors[p.author]?.[2]===aba)))).slice(0,60)
 const topo='<div class="row"><h2>Pulso</h2>'+seloIA()+'</div><button class="escrever60" onclick="publicar60()">'+rosto60(12)+'<span>O que está acontecendo, presidente?</span></button>'+(filter?'':assunto96()+assuntos60())+
 (republic().rumor!=null?btn('Checar e desmentir boato','refute()','gold wide'):'')+
 '<div class="tabs pulseTabs">'+abas.map((n,i)=>btn(n,n==='Governo'?'openGovernment()':'filter='+i+';render()',filter===i?'active':'')).join('')+'</div>'+(vida().vazou?.aberto?btn('<small>💣 VAZAMENTO EM ABERTO</small><strong>Responder sobre o print com '+escapeText(vida().vazou.com)+'</strong>','telaVazou92()','faixaVaz92'):'')+(infl?panel53():'')+
 '<div class="atalhos60">'+btn('Coletiva','pressRoom()','link')+btn('Promessas ('+socialState().promises.filter(p=>!p.result).length+')','showPromises()','link')+btn('Seguindo','following29()','link')+btn('Perfis','directory29()','link')+btn('Estúdio','hub49(5)','link')+btn('Ritmo','preferences44()','link')+'</div>'
 const cards=new Map(lista.map(p=>[String(stamp(p).uid),cartao60(p)]))
 if(!cards.size)cards.set('vazio','<p data-post="vazio">'+(meus?'Você ainda não repostou nada nesta partida.':IA.viva()?'A rede está acordando. As primeiras publicações chegam em instantes.':'Ainda não há publicações aqui.')+'</p>')
 const antes=cards50,feed=$('#feed50')
 cards50=cards
 if(!refresh||!feed){
  const html='<div id="pulseHead50">'+topo+'</div><div id="feed50">'+[...cards.values()].join('')+'</div>'
  if(refresh)$('aside').innerHTML=html
  return html
 }
 const cabeca=$('#pulseHead50'),rolagem=cabeca.querySelector('.pulseTabs').scrollLeft
 cabeca.innerHTML=topo;cabeca.querySelector('.pulseTabs').scrollLeft=rolagem
 for(const el of [...feed.children])if(!cards.has(el.dataset.post)||cards.get(el.dataset.post)!==antes.get(el.dataset.post))el.remove()
 let cursor=feed.firstElementChild
 for(const [k,html] of cards){
  if(cursor?.dataset.post===k){cursor=cursor.nextElementSibling;continue}
  cursor?cursor.insertAdjacentHTML('beforebegin',html):feed.insertAdjacentHTML('beforeend',html)
  if(!antes.has(k))(cursor?cursor.previousElementSibling:feed.lastElementChild).classList.add('novo60')
 }
}
// Leva para a tela uma publicação que acabou de entrar no histórico.
function mostrarPost(p){
 stamp(p);vozNoMapa61(p);Som.tocar('post')
 if(tab===8){
  s.unread=0
  if(!ehEu95(p.author)&&!(p.thread&&byId(p.thread))){retidos60.add(p.uid);botaoNovas()}
  else{
   const a=$('aside'),y=a.scrollTop
   pulse(1,true);botaoNovas();a.scrollTop=y
  }
 }else if(!modal.open&&!s.quiet44&&!device52&&!$('#alert44')&&(!p.thread||[12,EU()].includes(byId(p.thread)?.author))){
  // Post comum só soma no contador. Na tela aparece o que fala do presidente.
  if(nivel115()[1]&&fundo115.on&&(!/president|planalto|governo/i.test(p.text)||Date.now()-fundo115.ult<nivel115()[1]))return void($('.pulseButton')&&($('.pulseButton').outerHTML=pulseButton()))
  fundo115.ult=Date.now()
  $('output').innerHTML=btn('◉ '+escapeText(authors[p.author][0])+' · '+escapeText(p.text.slice(0,82))+(p.text.length>82?'…':''),'go(8)','flash')
 }
 const b=$('.pulseButton');if(b)b.outerHTML=pulseButton()
 const raiz=+modal.dataset.conversation
 if(modal.open&&raiz&&(p.thread===raiz||p.uid===raiz))pintarConversa(raiz)
}
function pintarConversa(raiz){
 const el=$('#falas60')
 if(!el)return
 const fim=el.scrollHeight-el.scrollTop-el.clientHeight<90
 el.innerHTML=falas60(raiz).map(c=>{
  stamp(c)
  return '<div class="fala60 '+(ehEu95(c.author)?'eu60':'')+'">'+rosto60(c.author)+'<div><div class="linha60">'+nome60(c.author)+'<small>'+escapeText(quando60(c))+'</small></div><p>'+texto60(c.text)+'</p><div class="mini60"><button data-gosto="'+c.uid+'" class="'+(c.liked?'amei60':'')+'" aria-label="Curtir" onclick="engage('+c.uid+',0)">'+svg60('gosto',c.liked)+'<span>'+conta60(c.likes)+'</span></button>'+(c.author!==12?'<button onclick="citar60('+c.uid+')">Responder</button>':'')+'</div></div></div>'
 }).join('')||'<p class="vazio60">Ninguém comentou ainda.</p>'
 if(reagindo60.has(raiz))el.insertAdjacentHTML('beforeend','<p class="vazio60 digita60">Pessoas estão respondendo<i></i><i></i><i></i></p>')
 if(fim)el.scrollTop=el.scrollHeight
}
let respondendo60=null
function discussion(uid){
 const p=byId(uid)||s.repostArchive?.find(x=>x.uid===uid)
 if(!p)return
 const raiz=isRepost(p)?p.uid:p.thread&&byId(p.thread)?p.thread:p.uid,o=byId(raiz)||p
 respondendo60=null
 show('Publicação','<div class="conversa60"><div id="falasTopo60">'+rosto60(o.author)+'<div><div class="linha60">'+nome60(o.author)+'<small>'+escapeText(quando60(o))+'</small></div><p>'+texto60(o.text)+'</p></div></div><div id="falas60"></div><div id="promessa60" hidden><small id="interpret"></small><label>O que está sendo prometido?</label><select id="pledge"></select></div>'+contas95()+'<form id="resp60"><div id="citando60"></div><textarea id="reply" rows="1" maxlength="360" placeholder="Comentar" aria-label="Comentar"></textarea><button class="gold" aria-label="Publicar">➤</button></form></div>')
 modal.dataset.conversation=raiz
 pintarConversa(raiz);$('#falas60').scrollTop=1e6
 const campo=$('#reply')
 campo.oninput=()=>{
  campo.style.height='auto';campo.style.height=Math.min(120,campo.scrollHeight)+'px'
  const alvo=alvo60(raiz),promete=alvo&&meaning(campo.value,alvo).kind==='Promessa',cx=$('#promessa60')
  if(promete&&cx.hidden){target=alvo;$('#pledge').innerHTML=pledgeOptions(alvo).map(([k,v])=>'<option value="'+k+'">'+escapeText(v)+'</option>').join('')}
  if(promete)$('#interpret').textContent='Isso soa como promessa. Com uma meta escolhida, o povo cobra em dois meses.'
  cx.hidden=!promete
 }
 $('#resp60').onsubmit=e=>{e.preventDefault();comentar60(raiz)}
}
const alvo60=raiz=>{const p=respondendo60?byId(respondendo60):byId(raiz);return p&&p.author!==12?p:null}
function citar60(uid){
 respondendo60=uid
 $('#citando60').innerHTML='<small>Respondendo a '+escapeText(authors[byId(uid).author][0])+'</small><button type="button" class="link" onclick="respondendo60=null;this.parentNode.innerHTML=\'\'">Cancelar</button>'
 $('#reply').focus()
}
function comentar60(raiz){
 const campo=$('#reply'),texto=campo.value.trim(),alvo=alvo60(raiz)
 if(!texto)return
 const chave=$('#promessa60').hidden?'none':$('#pledge').value,rotulo=$('#pledge').selectedOptions[0]?.text
 if(alvo&&!alvo.answered){
  // O peso político continua nas regras do jogo. As palavras das respostas vêm da IA.
  const {kind,sector,precise,relevant}=meaning(texto,alvo),st=socialState(),[n,,g]=authors[alvo.author]
  let d={'Hostilidade':-4,'Recusa':-1,'Promessa':chave==='none'?0:1,'Explicação':relevant&&precise?3:relevant?2:0,'Acolhimento':1,'Resposta vaga':0}[kind]
  if((st.trust[alvo.author]||0)<0&&d>0)d=0
  const i=alvo.author===1?1:alvo.author===2?2:alvo.author===3?3:g==='Exterior'?5:g==='Política'?4:0
  s.a[i]=clamp(s.a[i]+d);st.trust[alvo.author]=Math.max(-8,Math.min(8,(st.trust[alvo.author]||0)+d));alvo.answered=true
  if(alvo.press){st.press=s.m;st.pressSeq=(st.pressSeq||0)+1}
  if(voices53.includes(alvo.author))shift53(voices53.indexOf(alvo.author),d*6)
  if(chave!=='none')st.promises.unshift({pressSeq:(st.pressSeq||0)+1,key:chave,label:rotulo,author:alvo.author,idx:i,root:raiz,topic:alvo.topic,issue:alvo.issue,tag:subject(alvo.topic+' '+alvo.text)[1],sector,base:s.budget[sector],lawCount:s.laws.length,due:s.m+2})
  s.log.unshift([date(s.m),'Resposta a '+n,kind+' · '+groups[i]+' '+signed(d)+' p.p.'])
 }
 publicMemory(texto)
 const item=stamp({author:quemPublica95(),topic:'Em resposta a '+authors[(alvo||byId(raiz)).author][0],text:(respondendo60?arroba60(authors[alvo.author][0])+' ':'')+texto+(chave==='none'?'':' • Meta até '+date(s.m+2)+': '+rotulo),when:date(s.m),thread:raiz})
 deliver(item);campo.value='';campo.style.height='auto';$('#promessa60').hidden=true;$('#citando60').innerHTML='';respondendo60=null
 persist();mostrarPost(item);$('#falas60').scrollTop=1e6
 Diretor.notar('O presidente comentou em público'+(conta95?', pelo perfil pessoal':'')+', em resposta a “'+(alvo||byId(raiz)).text.slice(0,140)+'”: “'+texto+'”')
 pessoasReagem(raiz,texto)
}
function publicar60(){
 show('Nova publicação',contas95()+'<form id="nova60"><textarea id="post60" rows="5" maxlength="1000" placeholder="Fale com o país. O mundo inteiro lê." aria-label="Texto da publicação"></textarea><p>Escolha a conta acima. Na oficial fala o governo. Na pessoal fala você, e o povo reage à pessoa.</p><button class="gold wide">Publicar</button></form>'+btn('Pronunciamento em rede nacional','speech()','link wide'))
 $('#nova60').onsubmit=e=>{
  e.preventDefault()
  const t=$('#post60').value.trim()
  if(!t)return $('#post60').focus()
  const p=stamp({author:quemPublica95(),topic:vida().opinou||(conta95?'Perfil pessoal':nomeJogador()),text:t,when:date(s.m)})
  deliver(p);publicMemory(t);persist();modal.close();if(tab!==8)go(8);else pulse(1,true)
  $('aside').scrollTop=0
  delete vida().opinou;Diretor.notar('O presidente publicou no Pulso'+(conta95?', pelo perfil pessoal':'')+': “'+t+'”',true)
  pessoasReagem(p.uid,t)
 }
}
const reagindo60=new Set()
// Resposta rápida de quem leu. O diretor cuida das consequências maiores logo depois.
async function pessoasReagem(raiz,texto){
 const jogo=s,o=byId(raiz)
 if(!o)return
 if(!IA.viva())return reservaReacao(raiz,texto)
 reagindo60.add(raiz);pintarConversa(raiz)
 try{
  const r=await IA.json(`Você escreve os comentários de uma rede social dentro de um jogo sobre a presidência. ${REGRAS}
PUBLICAÇÃO ORIGINAL de ${authors[o.author][0]}: ${JSON.stringify(o.text)}
CONVERSA ATÉ AQUI: ${JSON.stringify(falas60(raiz).slice(-10).map(c=>[authors[c.author][0],c.text]))}
${quemFala95()} ACABOU DE ESCREVER: ${JSON.stringify(texto)}
CONTEXTO: ${JSON.stringify({aprovacao:approval(),...(potencia()?{}:{tesouro_bi:treasury()}),data:date(s.m),fatos:semRombo(vida().fatos.slice(0,12)).slice(0,8)})}
Se ele respondeu a alguém, essa pessoa responde primeiro, ao ponto exato do que ele disse. Depois entram outras, concordando, duvidando, zoando ou discutindo entre si.
Responda só com JSON: {"comentarios":[{"nome":"","bio":"ocupação · cidade","grupo":"Povo|Política|Imprensa|Exterior","texto":"até 200 caracteres"}],"trabalhadores":0,"empresarios":0,"estudantes":0} com 4 a 6 comentários e efeitos de -1 a 1.`,30000,null,undefined,false,'conversa')
  if(s!==jogo)return
  let t=0
  for(const c of (Array.isArray(r.comentarios)?r.comentarios:[]).slice(0,7)){
   if(!limpo(c?.texto)||falaDeRombo(c.texto))continue
   const item={author:pessoa(c.nome,c.bio,c.grupo),topic:o.topic,text:limpo(c.texto,260),when:date(s.m),thread:raiz,ia:1}
   vida().fila.push({item,direto:1,due:Date.now()+(t+=900+Math.random()*2600)})
  }
  ;['trabalhadores','empresarios','estudantes'].forEach((k,i)=>s.a[i]=clamp(s.a[i]+entre(r[k],-1,1)))
  persist();atualizarTopo()
 }catch{if(s===jogo)reservaReacao(raiz,texto)}
 finally{reagindo60.delete(raiz);if(+modal.dataset.conversation===raiz)pintarConversa(raiz)}
}
