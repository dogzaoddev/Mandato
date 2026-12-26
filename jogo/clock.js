// Contamos apenas segundos de jogo ativo. Não há compensação de tempo offline.
let clockHandle
const monthSeconds=()=>s.monthSeconds??600
function stopClock(){
 clearInterval(clockHandle)
 clockHandle=undefined
}
function startClock(){
 stopClock()
 if(!s.clockV2){
  if((s.monthSeconds??120)===120){s.monthSeconds=600;s.remaining=600}
  s.clockV2=true
  persist()
 }
 s.remaining??=monthSeconds()
 clockHandle=setInterval(tick,1000)
}
function clockStatus(){
 if(!monthSeconds())return 'Manual'
 if(!s.fora?.tipo&&s.inbox.some(e=>e[0]==='STF'))return 'Pausa · STF'
 if(tab===6&&Array.from(document.querySelectorAll('aside input[type=range]')).some((el,i)=>+el.value!==s.budget[i]))return 'Em edição'
 return ''
}
function clockLabel(){
 const n=s.remaining??monthSeconds()
 const w=monthSeconds()?Math.max(0,n-monthSeconds()*(4-sem127())/4):0
 return 'sem '+sem127()+' · '+(clockStatus()||Math.floor(w/60)+':'+String(Math.floor(w%60)).padStart(2,'0'))
}
function tick(){
 if(document.hidden||document.body.classList.contains('opening'))return
 Globo61.passo()
 if($('#palco72'))return
 if(device52||modal.open)return tempoNoCelular()
 const label=$('#countdown')
 if(!label)return
 ring49()
 check48()
 outreach44()
 if(!clockStatus()){
  worldTick()
  updateLight43()
  s.remaining--
  relogio127()
  if(s.remaining<=0)return advance(true)
 }
 label.textContent=clockLabel()
}
function clockSettings(){
 show('Tempo do jogo','<p>Quanto tempo dura cada semana. Quatro semanas fecham o mês, e você sempre pode avançar com um toque.</p>'+
 RITMOS127.map(([n,t,x])=>btn('<strong>'+(n===monthSeconds()?'✓ ':'')+t+'</strong><br><small>'+x+'</small>','setSpeed('+n+')','card'+(n===monthSeconds()?' gold':''))).join('')+
 '<small>O tempo para em janelas de decisão, com pendências do STF, quando um compromisso espera por você e quando você sai da tela do jogo.</small>')
}
function setSpeed(n){
 if(n!==monthSeconds()){s.monthSeconds=n;s.remaining=Math.round(n*(5-sem127())/4);persist()}
 modal.close()
 $('#countdown').textContent=clockLabel()
}

// Cinco minutos fictícios por segundo de jogo ativo. Não altera o prazo do mês.
const modes43=['Automático','Dia fixo','Noite fixa']
function light43(){
 const e=expansion()
 return e.light??={base:world().seconds,minutes:480,mode:e.night===false?1:0}
}
function lightMinutes43(){
 const l=light43()
 return (l.minutes+(world().seconds-l.base)*5)%1440
}
const timeText43=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':')
function lighting43(){
 const q=quality40(),lights=seats.map(([x,y],i)=>Array.from({length:1+q*4},(_,j)=>'<circle cx="'+(x+Math.sin(j*31+i)*j*2)+'" cy="'+(y+Math.cos(j*59)*j*2)+'" r="'+(j?1.6:3)+'"/>').join('')).join('')
 return '<g pointer-events="none"><rect class="shade43" x="-50000" y="-50000" width="100000" height="100000" fill="#061739"/><rect class="dusk43" x="-50000" y="-50000" width="100000" height="100000" fill="#ff993d"/><g class="lights43" fill="#ffda80">'+lights+'</g></g>'
}
function updateLight43(){
 const atlas=$('#atlas'),btn=atlas.querySelector('.time43')
 const m=lightMinutes43(),mode=light43().mode,h=m/60
 const night=mode?mode===2:h<6||h>=18
 const shade=mode?Number(night):Math.max(0,Math.min(1,(Math.abs(h-12)-5)/2))
 document.body.style.setProperty('--night49',shade)
 atlas.style.setProperty('--shade',shade)
 atlas.style.setProperty('--dusk',4*shade*(1-shade))
 atlas.classList.toggle('afterDark43',night)
 if(btn)btn.textContent=(night?'☾ ':'☀ ')+timeText43(m)+(mode?' • fixo':'')
}
function clockMap43(){
 const l=light43()
 show('Horário do mapa','<p>Horário fictício de Brasília. O dia começa às 06:00 e a noite às 18:00 em todas as camadas.</p><label for="mode43">Iluminação</label><select id="mode43">'+options37(modes43,l.mode)+'</select><label for="hour43">Ajustar horário</label><input type="time" id="hour43" required value="'+timeText43(lightMinutes43())+'"><p>1 segundo de jogo vale 5 minutos no mapa. Fixar a iluminação mantém o relógio em movimento. O calendário do mandato segue no ritmo escolhido.</p>'+btn('Aplicar','applyTime43()','gold wide'))
}
function applyTime43(){
 if(!$('#hour43').reportValidity())return
 const [hour,min]=$('#hour43').value.split(':').map(Number)
 expansion().light={mode:+$('#mode43').value,minutes:hour*60+min,base:world().seconds}
 persist();modal.close();render()
}
