// Sons criados na hora pelo navegador. Nada é baixado.
const Som=(()=>{
 const cfg={efeitos:true,musica:true,vibrar:true,...lerJSON('mandato.som',{})}
 let c=null,geral,banda,canal,relogio,passo=0,ultimo={}
 const pronto=()=>c&&c.state==='running'&&!document.hidden
 function ligar(){
  if(!c){
   const A=window.AudioContext||window.webkitAudioContext
   if(!A)return
   c=new A();geral=c.createGain();geral.gain.value=.5;geral.connect(c.destination)
   canal=c.createGain();canal.gain.value=0;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=900;canal.connect(f);f.connect(geral)
   const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;banda=b
  }
  c.resume?.();if(!relogio)relogio=setInterval(musica,4000)
 }
 addEventListener('pointerdown',ligar);addEventListener('keydown',ligar)
 document.addEventListener('visibilitychange',()=>{if(c)document.hidden?c.suspend():c.resume()})
 function nota(f,t=0,dur=.18,v=.2,tipo='sine',saida=geral,ataque=.008){
  const o=c.createOscillator(),g=c.createGain(),i=c.currentTime+t
  o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,i);g.gain.linearRampToValueAtTime(v,i+ataque);g.gain.exponentialRampToValueAtTime(.0001,i+dur)
  o.connect(g);g.connect(saida);o.start(i);o.stop(i+dur+.05)
 }
 function ruido(t,dur,v,freq,q=1,sobe=.02){
  const o=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),i=c.currentTime+t
  o.buffer=banda;o.loop=true;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;g.gain.setValueAtTime(0,i);g.gain.linearRampToValueAtTime(v,i+sobe);g.gain.exponentialRampToValueAtTime(.0001,i+dur)
  o.connect(f);f.connect(g);g.connect(geral);o.start(i);o.stop(i+dur+.05)
 }
 const sons={
  msg(){nota(880,0,.14,.16);nota(1318,.09,.2,.14)},
  enviar(){nota(520,0,.08,.08);nota(780,.05,.1,.07)},
  post(){nota(660,0,.1,.05,'triangle')},
  lei(){ruido(0,.13,.5,220,.8,.004);nota(98,0,.22,.35,'triangle');nota(392,.2,.5,.08);nota(494,.24,.5,.07);nota(587,.28,.7,.07)},
  mes(){nota(587,0,.3,.08,'triangle');nota(440,.12,.4,.06,'triangle')},
  alerta(){for(let i=0;i<3;i++){nota(740,i*.22,.12,.13,'square');nota(554,i*.22+.11,.1,.1,'square')}},
  guerra(){for(let i=0;i<5;i++){nota(62,i*.26,.32,.6);ruido(i*.26,.16,.3,140,.7,.004)}nota(147,.1,1.6,.09,'sawtooth',geral,.4);nota(155,.1,1.6,.08,'sawtooth',geral,.4)},
  batalha(){for(let i=0;i<6;i++)ruido(Math.random()*.9,.25+Math.random()*.3,.45,90+Math.random()*160,.6,.004)},
  vitoria(){[392,494,587,784].forEach((f,i)=>{nota(f,i*.14,.5,.13,'triangle');nota(f/2,i*.14,.5,.08)})},
  queda(){[392,370,330,262].forEach((f,i)=>nota(f,i*.28,.7,.12,'triangle'));nota(65,.9,1.8,.3)},
  multidao(){for(let i=0;i<7;i++)ruido(i*.33+Math.random()*.1,.7,.09+Math.random()*.06,500+Math.random()*900,1.3,.2);for(let i=0;i<4;i++)ruido(i*.6,.1,.25,1800,.8,.004)}
 }
 const vibra={msg:[25],alerta:[60,50,60],guerra:[120,60,120,60,220],queda:[250],vitoria:[40,40,90],lei:[45]}
 function tocar(n){
  const t=Date.now()
  if(t-(ultimo[n]||0)<(n==='post'?2500:350))return
  ultimo[n]=t
  if(cfg.vibrar&&vibra[n]&&!document.hidden&&c)try{navigator.vibrate?.(vibra[n])}catch{}
  if(cfg.efeitos&&pronto())try{sons[n]()}catch{}
 }
 // Trilha: acordes lentos que mudam com o clima do país.
 const climas={calmo:[[196,247,294,370],[165,208,247,330],[220,262,330,392],[147,185,220,294]],tenso:[[147,175,220],[139,165,208],[147,175,233],[131,156,196]],guerra:[[73,110,147],[73,104,139],[78,117,156],[73,110,131]],exilio:[[165,196,247],[147,175,220],[131,165,196],[123,147,185]]}
 function clima(){
  if(document.body.classList.contains('opening')||!s?.vida)return 'calmo'
  if(s.fora)return 'exilio'
  if(defense().war)return 'guerra'
  return world().challenge||approval()<35||expansion().alert&&approval()<50?'tenso':'calmo'
 }
 function musica(){
  if(!c)return
  canal.gain.setTargetAtTime(cfg.musica&&!chamadaAberta()?.16:0,c.currentTime,1.2)
  if(!cfg.musica||!pronto())return
  const k=clima(),a=climas[k][passo++%4]
  a.forEach((f,i)=>{nota(f,i*.12,5.4,.2/a.length,'triangle',canal,1.8);nota(f*2.003,.3+i*.12,4.6,.05/a.length,'sine',canal,2)})
  if(k==='calmo'&&passo%2)nota(a[2]*2,1.6,1.4,.05,'sine',canal,.05)
  if(k==='guerra')[0,1,1.5,2,3].forEach(t=>nota(55,t,.4,.5,'sine',canal,.01))
  if(k==='tenso')[0,2].forEach(t=>nota(62,t,.7,.3,'sine',canal,.02))
 }
 const chamadaAberta=()=>typeof chamada61!=='undefined'&&chamada61
 return {tocar,cfg,mudar(k){cfg[k]=!cfg[k];porJSON('mandato.som',cfg);ligar();musica();if(cfg[k]&&k!=='musica')tocar('msg')}}
})()
function telaSom(){
 const l=(k,n)=>btn('<span>'+n+'</span><b>'+(Som.cfg[k]?'Ligado':'Desligado')+'</b>',"Som.mudar('"+k+"');telaSom()",'card linha63')
 show('Sons','<p>A música muda com o clima do país: calma, tensão, guerra ou exílio.</p>'+l('efeitos','Efeitos')+l('musica','Música')+l('vibrar','Vibração'))
}
