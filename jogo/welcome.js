const welcome=$('#welcome'), prefix='mandato.slot.',legacy=prefix+'original'
let slot
if(localStorage.getItem(key)&&!localStorage.getItem(legacy)){
 const old=JSON.parse(localStorage.getItem(key))
 old.name='Partida anterior'
 localStorage.setItem(legacy,JSON.stringify(old))
}
function persist(){
 s.saved=Date.now()
 guardar(slot,s)
}
function opening(content){
 exit52(false)
 $("#alert44")?.remove()
 stopClock()
 clearTimeout(pulseTimer)
 $('output').textContent=''
 modal.close()
 document.body.className='opening';motion50()
 welcome.innerHTML='<div class="cover"><div class="crest"><img src="img/192.png" width="48" height="48" alt="">MANDATO <small style="margin-left:auto;letter-spacing:0">Mundo Vivo</small></div>'+content+'</div>'
 window.scrollTo(0,0)
}
function loadSlot(k){
 slot=k;s=JSON.parse(localStorage.getItem(k))
 prepararVida()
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
 if(old&&inauguration){montarEquipe();publicSafety();baixarTensao70()}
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
 Diretor.comecar()
 offerAddress(()=>{if(i!=null)eventView(i)})
}
function briefing(){
 opening('<div class="eyebrow">Relatório de posse　•　Janeiro de 2027</div><h2>Presidente '+escapeText(s.name)+'</h2><h3>'+s.scenario+'</h3><p>'+s.report+'</p>'+resumoObjetivo()+'<div class="outlook">'+[['Aprovação',approval()+'%'],['PIB',signed(s.gdp)+'%'],['Tesouro','R$ '+s.cash+' bi']].map(([t,v])=>'<div><small>'+t+'</small><strong>'+v+'</strong></div>').join('')+'</div><h3>Três prioridades para janeiro</h3><p>Escolha uma pauta para comparar as consequências antes de decidir.</p>'+s.inbox.map(([src,title],i)=>btn('<span class="eyebrow">0'+(i+1)+'　'+src+'</span><strong>'+title+'　›</strong>','enter(2,'+i+')','card priority')).join('')+btn('Assumir o cargo e abrir o Gabinete','enter(2)','gold wide')+btn('Minhas partidas','home()','link wide'))
}
function origin46(a){
 const first=a.republic?.press?.at(-1)?.name
 return first&&first!==a.name?'<small>Partida de '+escapeText(first)+'</small>':''
}
