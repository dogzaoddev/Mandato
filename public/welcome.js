const welcome=$('#welcome'), prefix='mandato.slot.',legacy=prefix+'original'
let slot,workerError='',installed=matchMedia('(display-mode: standalone)').matches
if(localStorage.getItem(key)&&!localStorage.getItem(legacy)){
 const old=JSON.parse(localStorage.getItem(key))
 old.name='Partida anterior'
 localStorage.setItem(legacy,JSON.stringify(old))
}
function persist(){
 s.saved=Date.now()
 localStorage.setItem(slot,JSON.stringify(s));queue40(slot)
}
function opening(content){
 exit52(false)
 $("#alert44")?.remove()
 stopClock()
 clearTimeout(pulseTimer)
 $('output').textContent=''
 modal.close()
 document.body.className='opening';motion50()
 welcome.innerHTML='<div class="cover"><div class="crest"><img src="192.png" width="48" height="48" alt="">MANDATO <small style="margin-left:auto;letter-spacing:0">v57</small></div>'+content+'</div>'
 window.scrollTo(0,0)
}
function home(){
 const saves=Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>[k,JSON.parse(localStorage.getItem(k))]).sort((a,b)=>(b[1].saved||0)-(a[1].saved||0))
 opening('<div class="eyebrow">República Federativa do Brasil</div><h2>Bem-vindo, presidente.</h2><p>O Palácio do Planalto espera por você. A cada mês, decida quais propostas aprovar e acompanhe a reação do país.</p>'+
 (saves.length?'<h3>Minhas partidas</h3>'+saves.map(([,a],i)=>'<div class="saveRow">'+btn('<strong>'+escapeText(a.name)+'</strong>'+origin46(a)+'<small>'+date(a.m)+' · '+(a.brief?'Posse':escapeText(a.scenario||regimes[a.reg]))+'</small><b>Continuar →</b>','resume('+i+')','card slot')+btn('Excluir','askDelete('+i+')','danger removeSlot')+'</div>').join('')+btn('＋ Nova partida','newGame()','gold wide'):nameForm())+
 updateButton42()+btn('☁ Conta e partidas sincronizadas','cloud40()','wide')+btn('Instalar aplicativo','installApp()','link wide'))
 window.resume=i=>resume40(saves[i][0])
 window.askDelete=i=>{
  const [id,a]=saves[i]
  show('Excluir partida?', '<p>O mandato de <strong>'+escapeText(a.name)+'</strong> ('+date(a.m)+') e todo o histórico desta partida serão apagados deste navegador. Esta ação não pode ser desfeita.</p>'+actions(btn('Cancelar','modal.close()'),'<button class="danger" id="erase">Excluir partida</button>'))
  $('#erase').onclick=()=>{
   if(id===legacy)localStorage.removeItem(key)
   localStorage.removeItem(id)
   home()
   toast('Partida excluída')
  }
 }
}
function nameForm(){
 return '<form onsubmit="begin(event)"><label for="president">Como devemos chamar você, presidente?</label><input id="president" maxlength="36" placeholder="Seu nome" required pattern=".*[^ ].*" autocomplete="given-name"><button class="gold wide">Receber relatório de posse　→</button></form>'
}
function newGame(){
 opening('<div class="eyebrow">Nova partida</div><h2>Um novo mandato</h2><p>Suas outras partidas continuam salvas neste navegador.</p>'+nameForm()+btn('Voltar','home()','link wide'))
}
const scenarios=[
 ['Recessão','O PIB encolheu. Empresas pedem crédito para manter empregos e o Congresso está dividido.',-1.6,64,[41,33,50,52,43,56,65],[6,8,2]],
 ['Crescimento','O país cresce e há dinheiro em caixa. Deputados disputam recursos para energia limpa e educação.',4.2,245,[72,78,60,66,62,70,82],[0,3,9]],
 ['Crise no Sul','Enchentes atingiram famílias no Sul. Governadores pedem socorro e a população cobra respostas.',.6,105,[38,55,49,43,51,62,70],[4,7,0]],
 ['Tensão comercial','A indústria perdeu mercados. A Argentina e a União Europeia querem renegociar tarifas.',1.3,146,[57,40,61,58,54,38,78],[2,5,6]]
]
function begin(e){
 e.preventDefault()
 const name=$('#president').value.trim()
 if(!name)return
 const [scenario,report,gdp,cash,a,ids]=scenarios[Math.floor(Math.random()*scenarios.length)]
 slot=prefix+(crypto.randomUUID?.()||Date.now())
 s={...initial(),name,scenario,report,gdp,cash,a:[...a],brief:true,inbox:ids.map(i=>structuredClone(catalog[i]).slice(0,4).concat([catalog[i][4]??null,null,true]))}
 if(ids[0]===4)s.security=34
 if(ids[0]===2)s.countries[0][1]=36
 log('Posse de '+name,report)
 persist();briefing()
}
function loadSlot(k){
 slot=k;s=JSON.parse(localStorage.getItem(k))
 if(s.brief)return briefing()
 enter(0)
}
function enter(t,i){
 if(releaseCourtCases())persist()
 const inauguration=s.brief
 if(s.brief){s.brief=false;persist()}
 welcome.innerHTML=''
 resetView();layer=0
 migrateAmericas()
 const old=!s.dev
 setupDev()
 if(old){newInvite();persist()}
 world()
 council44();state49()
 const g=strategy46()
 commands[0]='Gen. '+roster46()[g.command??15].name
 seats[9]=expansion().works[3]?.done?[475,347]:[516,413]
 initPeace()
 if(!republic().news.length){recordNews('Central da República','Acompanhe notícias, crises e obras estaduais.',9);persist()}
 restoreAgenda()
 persist()
 defense()
 syncExecutives()
 startClock()
 go(t)
 if(inauguration)scene40(0,s.name)
 flushPulse()
 offerAddress(()=>{if(i!=null)eventView(i)})
}
function briefing(){
 opening('<div class="eyebrow">Relatório de posse　•　Janeiro de 2027</div><h2>Presidente '+escapeText(s.name)+'</h2><h3>'+s.scenario+'</h3><p>'+s.report+'</p><div class="outlook">'+[['Aprovação',approval()+'%'],['PIB',signed(s.gdp)+'%'],['Tesouro','R$ '+s.cash+' bi']].map(([t,v])=>'<div><small>'+t+'</small><strong>'+v+'</strong></div>').join('')+'</div><h3>Três prioridades para janeiro</h3><p>Escolha uma pauta para comparar as consequências antes de decidir.</p>'+s.inbox.map(([src,title],i)=>btn('<span class="eyebrow">0'+(i+1)+'　'+src+'</span><strong>'+title+'　›</strong>','enter(2,'+i+')','card priority')).join('')+btn('Assumir o cargo e abrir o Gabinete','enter(2)','gold wide')+btn('Minhas partidas','home()','link wide'))
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e})
window.addEventListener('appinstalled',()=>{installed=true;install=null;modal.close();toast('Aplicativo instalado')})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})});return r.update()}).catch(e=>workerError=e.message)
async function installApp(){
 if(installed)return show('Mandato instalado','<p>Abra o jogo pelo ícone na tela inicial.</p>')
 if(install){
  const request=install;install=null
  try{await request.prompt();return}catch{workerError='O navegador recusou a solicitação.'}
 }
 const secure=isSecureContext&&location.protocol!=='file:'
 let manifest=false
 if(secure)try{
  const response=await fetch('./manifest.webmanifest',{credentials:'include'})
  manifest=(await response.json()).display==='standalone'
 }catch{}
 const active=!!navigator.serviceWorker?.controller
 show('Instalação no Android','<p>'+(secure?'Abra o link diretamente no Chrome, em uma aba comum. Use o menu ⋮ → Adicionar à tela inicial → Instalar.':'Abra o endereço HTTPS do jogo. Arquivos extraídos do ZIP não permitem a instalação.')+'</p><article>Conexão segura · '+(secure?'Sim':'Não')+'<br>Manifesto · '+(manifest?'Carregado':'Indisponível')+'<br>Modo offline · '+(active?'Ativo':'Indisponível')+'</article><p>'+escapeText(workerError)+'</p><p>Se aparecer apenas “Criar atalho”, o navegador ainda não liberou a instalação. Verifique se o jogo já está instalado ou se está em uma aba anônima ou dentro de outro aplicativo.</p>'+btn('Verificar novamente','installApp()','gold'))
}
home()
afterUpdate42()

function origin46(a){
 const first=a.republic?.press?.at(-1)?.name
 return first&&first!==a.name?'<small>Partida de '+escapeText(first)+'</small>':''
}
