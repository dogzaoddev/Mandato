// Ligação falada: a IA responde, o aparelho lê em voz alta e o jogador fala ou digita.
let chamada61=null
const Ouvir61=!IA.noClaude&&(window.SpeechRecognition||window.webkitSpeechRecognition)
function call49(i,ring=false){
 if(muted49(i))return toast('Contato bloqueado.')
 const g=state49()
 if(ring){
  g.ringing=i;persist()
  return phoneFrame('<div class="call49"><small>WHATSAPP · LIGAÇÃO</small>'+avatar38(i)+'<h2>'+escapeText(who37(i))+'</h2><p>Ligação recebida…</p>'+actions(btn('Atender','call49('+i+')','gold'),btn('Recusar','decline49('+i+')'))+'</div>','wall38')
 }
 const recebida=g.ringing===i
 delete g.ringing
 chamada61={i,falas:[],inicio:Date.now(),recebida,jogo:s,vez:0,som:chamada61?.som??true}
 phoneFrame('<div class="call49 fala61"><small>WHATSAPP · LIGAÇÃO</small>'+avatar38(i)+'<h2>'+escapeText(who37(i))+'</h2><p id="tempo61">Conectando…</p><div id="legenda61" aria-live="polite"></div><form id="falar61">'+(Ouvir61?'<button type="button" id="mic61" aria-label="Falar">🎤</button>':'')+'<input id="texto61" maxlength="1500" placeholder="'+(Ouvir61?'Fale ou digite':'Digite o que você diz')+'" autocomplete="off" enterkeyhint="send"><button aria-label="Dizer">➤</button></form><div class="rodape61">'+btn(chamada61.som?'Voz ligada':'Voz desligada','alternarVoz()')+btn('Encerrar','desligar61()','danger')+'</div></div>','wall38')
 modal.querySelector('.exit38').onclick=()=>{desligar61()}
 $('#falar61').onsubmit=e=>{e.preventDefault();const t=$('#texto61').value.trim();if(t){$('#texto61').value='';dizer61(t)}}
 if(Ouvir61)$('#mic61').onclick=ouvir61
 dizer61(null)
}
function alternarVoz(){
 chamada61.som=!chamada61.som
 if(!chamada61.som)window.speechSynthesis?.cancel()
 modal.querySelector('.rodape61 button').textContent=chamada61.som?'Voz ligada':'Voz desligada'
}
function legenda61(quem,t){
 const el=$('#legenda61')
 if(el){el.insertAdjacentHTML('beforeend','<p class="'+(quem?'eu61':'')+'">'+escapeText(t)+'</p>');el.scrollTop=el.scrollHeight}
}
function voz61(t){
 const v=window.speechSynthesis
 if(!v||!chamada61?.som)return
 v.cancel()
 const u=new SpeechSynthesisUtterance(tratar(t)),lista=v.getVoices().filter(x=>/^pt/i.test(x.lang)),br=lista.filter(x=>/br/i.test(x.lang))
 u.lang='pt-BR';if((br[0]||lista[0]))u.voice=br[Math.abs(chamada61.i)%(br.length||1)]||lista[0]
 u.pitch=[.85,1,1.12,.94][Math.abs(chamada61.i)%4];v.speak(u)
}
function ouvir61(){
 const r=new Ouvir61(),b=$('#mic61')
 window.speechSynthesis?.cancel();r.lang='pt-BR';r.interimResults=false
 b.classList.add('ouvindo61')
 r.onresult=e=>dizer61(e.results[0][0].transcript)
 r.onerror=e=>toast(e.error==='not-allowed'?'Libere o microfone para este site nas configurações do navegador.':'Não ouvi direito. Tente de novo ou digite.')
 r.onend=()=>b.classList.remove('ouvindo61')
 try{r.start()}catch{b.classList.remove('ouvindo61')}
}
async function dizer61(t){
 const c=chamada61,n=++c.vez
 if(t){c.falas.push(['Presidente',limpo(t,1500)]);legenda61(true,t)}
 $('#tempo61').textContent=t?'Ouvindo…':'Conectando…'
 let fala=''
 if(IA.viva())try{
  const r=await IA.json(pedidoChat(c.i)+`
ATENÇÃO: isto é uma LIGAÇÃO por voz, não uma troca de mensagens. ${c.recebida?'Foi você quem ligou, então tem um motivo claro.':'O presidente ligou para você.'}
FALAS DA LIGAÇÃO ATÉ AGORA: ${JSON.stringify(c.falas.slice(-12))}
Devolva uma única mensagem com o que você diz agora, em 1 a 3 frases faladas, sem emoji.${t?'':' É a sua primeira fala.'}`,30000,null,undefined,false,'conversa')
  if(chamada61!==c||c.vez!==n||s!==c.jogo)return
  fala=aplicarChat(c.i,r,t||'').map(f=>f.t).join(' ')
 }catch{}
 if(chamada61!==c||c.vez!==n)return
 fala=fala||(t?(reservaVice116(c.i,t)||reservaDep110(c.i,t)||reservaEx104(c.i,t)||reservaGov87(c.i,t)||reservaFam95(c.i,t)||reservaChat(c.i,t)).join(' '):c.i>=0?'Presidente, aqui é '+who37(c.i)+'. '+(tension(c.i)>50?'A tensão entre nós está em '+tension(c.i)+' por cento. Precisamos conversar.':'Podemos conversar um minuto?'):brief37(c.i))
 c.falas.push(['Você',fala]);legenda61(false,fala);$('#tempo61').textContent='Em ligação';voz61(fala)
}
function desligar61(){
 const c=chamada61
 window.speechSynthesis?.cancel();chamada61=null
 if(!c||s!==c.jogo)return modal.close()
 const seg=Math.round((Date.now()-c.inicio)/1000),g=state49()
 note37(c.i,'📞 Ligação encerrada · '+Math.floor(seg/60)+' min '+seg%60+' s'+(c.falas.length>1?'. Última fala: “'+c.falas.at(-1)[1].slice(0,140)+'”':''))
 g.calls.unshift({i:c.i,m:s.m,msg:c.falas[0]?.[1]||''});g.calls.length=Math.min(15,g.calls.length)
 if(c.falas.length>2)vida().memoria[c.i]=['Ligação em '+date(s.m)+': '+c.falas.slice(-3).map(f=>f.join(': ')).join(' / ').slice(0,260),...(vida().memoria[c.i]||[])].slice(0,30)
 persist();chat37(c.i)
}
modal.addEventListener('close',()=>{if(chamada61){window.speechSynthesis?.cancel();chamada61=null}})
