// Palco: cenas ao vivo em turnos. A viagem de Estado e a coletiva usam o mesmo motor.
// O jogo cuida de clima, etapas e efeitos. A IA conduz a cena e reage a cada resposta.
let palco72=null
const CENAS72={
 aeroporto:'<path d="M0 118H320V150H0Z" fill="#3d5a5c"/><path d="M0 118H320" stroke="#f4d58d" stroke-dasharray="14 10" stroke-width="2"/><g class="voa72"><path d="M40 92q8 -10 26 -10h92q18 0 24 10l-6 6H50Z" fill="#eef3f1"/><path d="M52 84L36 58h14l22 24ZM96 96l-24 20h14l36 -20Z" fill="#c9d6d3"/><path d="M76 86h70" stroke="#2d6f58" stroke-width="3"/><g fill="#2a4a5c"><circle cx="84" cy="90" r="2"/><circle cx="94" cy="90" r="2"/><circle cx="104" cy="90" r="2"/><circle cx="114" cy="90" r="2"/><circle cx="124" cy="90" r="2"/></g></g><path d="M196 118l40 -20h74v20Z" fill="var(--pais)" opacity=".75"/><g fill="#1a2d33"><circle cx="246" cy="86" r="5"/><path d="M240 92h12v24h-12Z"/><circle cx="266" cy="86" r="5"/><path d="M260 92h12v24h-12Z"/></g>',
 jantar:'<path d="M0 0H320V150H0Z" fill="#3a1f2b"/><g class="brilha72" fill="#ffdf94"><circle cx="160" cy="26" r="4"/><circle cx="142" cy="32" r="3"/><circle cx="178" cy="32" r="3"/></g><path d="M160 0V22M132 36Q160 50 188 36" stroke="#d9b565" stroke-width="2" fill="none"/><path d="M34 104H286L300 150H20Z" fill="#f3ead9"/><path d="M34 104H286" stroke="var(--pais)" stroke-width="5"/><g fill="#1c1418"><circle cx="92" cy="66" r="13"/><path d="M70 104q2 -26 22 -26t22 26Z"/><circle cx="228" cy="66" r="13"/><path d="M206 104q2 -26 22 -26t22 26Z"/></g><g fill="#fff" stroke="#c9b48a"><ellipse cx="96" cy="118" rx="20" ry="6"/><ellipse cx="224" cy="118" rx="20" ry="6"/></g><path d="M160 116V98M154 96h12l-2 8h-8Z" stroke="#b9863b" stroke-width="2" fill="#a8324a"/>',
 rua:'<path d="M0 0H320V150H0Z" fill="#274a5e"/><g fill="#173440"><path d="M0 60h36v66H0ZM42 38h40v88H42ZM90 54h34v72H90ZM200 44h38v82h-38ZM246 62h30v64h-30ZM282 34h38v92h-38Z"/></g><g fill="#ffd98a" class="brilha72"><path d="M50 48h6v6h-6ZM66 64h6v6h-6ZM208 56h6v6h-6ZM224 74h6v6h-6ZM292 46h6v6h-6ZM98 66h6v6h-6Z"/></g><path d="M0 126H320V150H0Z" fill="#4c5f5f"/><g class="gente72" fill="#0f2229"><circle cx="60" cy="112" r="6"/><path d="M52 120h16v24H52Z"/><circle cx="96" cy="116" r="6"/><path d="M88 124h16v22H88Z"/><circle cx="222" cy="112" r="6"/><path d="M214 120h16v24h-16Z"/><circle cx="256" cy="116" r="6"/><path d="M248 124h16v22h-16Z"/></g><path d="M130 92h60v18h-60Z" fill="var(--pais)"/><path d="M160 110v26" stroke="#e8dfc4" stroke-width="3"/>',
 sala:'<path d="M0 0H320V150H0Z" fill="#1f3a40"/><path d="M118 14h84v54h-84Z" fill="#86b6c4"/><path d="M160 14v54M118 42h84" stroke="#dfeaea" stroke-width="3"/><path d="M36 84h54v52H36ZM230 84h54v52h-54Z" fill="var(--pais)" opacity=".85"/><g fill="#0d1c20"><circle cx="64" cy="72" r="12"/><path d="M44 112q2 -28 20 -28t20 28Z"/><circle cx="256" cy="72" r="12"/><path d="M236 112q2 -28 20 -28t20 28Z"/></g><path d="M130 112h60v6h-60ZM138 118h4v22h-4ZM178 118h4v22h-4Z" fill="#a9824a"/>',
 assinatura:'<path d="M0 0H320V150H0Z" fill="#17323d"/><path d="M56 20h64v64H56Z" fill="#1d8a4e"/><path d="M88 28l26 24 -26 24 -26 -24Z" fill="#f1cf55"/><circle cx="88" cy="52" r="10" fill="#27558f"/><path d="M200 20h64v64h-64Z" fill="var(--pais)"/><path d="M40 104h240v10H40ZM52 114h8v36h-8ZM260 114h8v36h-8Z" fill="#9b7440"/><path d="M118 90h36v14h-36ZM166 90h36v14h-36Z" fill="#f7f3e6"/><path class="caneta72" d="M182 98l30 -26 4 5 -30 25Z" fill="#e6c067"/>',
 podcast:'<path d="M0 0H320V150H0Z" fill="#17121f"/><path d="M0 0H320V104H0Z" fill="var(--pais)" opacity=".55"/><g fill="#0003"><path d="M14 14h28v28H14ZM46 14h28v28H46ZM14 46h28v28H14ZM246 14h28v28h-28ZM278 14h28v28h-28ZM278 46h28v28h-28Z"/></g><path class="brilha72" d="M112 24h96v24h-96Z" fill="none" stroke="#ff8fb0" stroke-width="3"/><circle class="brilha72" cx="126" cy="36" r="4" fill="#ff3b5f"/><path d="M137 32h58v3h-58ZM137 38h38v3h-38Z" fill="#ffd3df"/><path d="M20 118H300L320 150H0Z" fill="#5d3b28"/><path d="M20 118H300V124H20Z" fill="#8a5b3c"/><g stroke="#0c0a10" stroke-width="4" fill="none"><path d="M118 122V92l14-10M202 122V92l-14-10"/></g><g fill="#0c0a10"><rect x="128" y="70" width="13" height="20" rx="6"/><rect x="179" y="70" width="13" height="20" rx="6"/></g><path d="M152 110h16v12h-16Z" fill="#efe6d8"/>',
 coletiva:'<path d="M0 0H320V150H0Z" fill="#15303f"/><path d="M0 0h320v92H0Z" fill="#1d4152"/><g opacity=".5" fill="#e8c987"><path d="M132 16h56v4h-56ZM140 26h40v3h-40Z"/></g><path d="M124 74h72l-8 60h-56Z" fill="#8a6436"/><path d="M120 68h80v9h-80Z" fill="#a97d48"/><g stroke="#0d1a20" stroke-width="4"><path d="M146 68l-6 -16M160 68V48M174 68l6 -16"/></g><g fill="#0d1a20"><circle cx="140" cy="50" r="5"/><circle cx="160" cy="46" r="5"/><circle cx="180" cy="50" r="5"/></g><g class="gente72" fill="#0a171d"><circle cx="30" cy="124" r="12"/><path d="M12 150q2 -18 18 -18t18 18Z"/><circle cx="76" cy="130" r="12"/><path d="M58 150q2 -14 18 -14t18 14Z"/><circle cx="244" cy="130" r="12"/><path d="M226 150q2 -14 18 -14t18 14Z"/><circle cx="292" cy="124" r="12"/><path d="M274 150q2 -18 18 -18t18 18Z"/></g><g class="flash72" fill="#fff"><circle cx="50" cy="104" r="9"/><circle cx="270" cy="106" r="7"/><circle cx="104" cy="112" r="6"/></g>'}
const cena72=(n,cor)=>'<svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="--pais:'+cor+'">'+CENAS72[n]+'</svg>'
const corPais72=i=>['#c0563f','#3f7fae','#b98a2e','#6d5aa8','#3d8a76','#a8486c','#4c6fb3'][i%7]
const climaNome72=n=>n>=80?'Excelente':n>=62?'Bom':n>=42?'Morno':n>=22?'Tenso':'Péssimo'
// p: {tipo,titulo,etapas,cena(p),cor,clima,rotulo,pedido(p,t),ler(r,p),reserva(p,t),acabar(p),tempo,livre}
function abrirPalco72(p){
 if(s.vida?.pessoal?.energia<25){p.clima=clamp(p.clima-12);setTimeout(()=>{if(palco72===p||$('#palco72'))falaPalco72('narra72','Você chegou exausto, e dá para ver.')},300)}
 $('#palco72')?.remove();modal.open&&modal.close();$('#alert44')?.remove()
 palco72=Object.assign(p,{jogo:s,turno:0,falas:[],opcoes:[],vez:0,voz:!!lerJSON('mandato.voz',false)})
 const d=document.createElement('dialog');d.id='palco72'
 d.innerHTML='<div class="cena72"></div><div class="cabeca72"><div><strong>'+escapeText(p.titulo)+'</strong><small id="etapa72"></small></div><button aria-label="Ligar ou desligar a voz" onclick="vozPalco72()" id="voz72">'+(palco72.voz?'🔊':'🔇')+'</button><button aria-label="Encerrar" onclick="sairPalco72()">✕</button></div><div class="clima72"><span></span><i><b></b></i></div><div class="falas72" aria-live="polite"></div><div class="tempo72" hidden><i></i></div><div class="acoes72"></div>'
 d.addEventListener('cancel',e=>{e.preventDefault();sairPalco72()})
 document.body.append(d);d.showModal();pintarPalco72();return palco72
}
const noPalco72=p=>palco72===p&&s===p.jogo&&!!$('#palco72')
function pintarPalco72(){
 const p=palco72,d=$('#palco72')
 if(!p||!d)return
 const c=p.cena(p);if(d.dataset.cena!==c){d.dataset.cena=c;d.querySelector('.cena72').innerHTML=cena72(c,p.cor)}
 // O outro lado mostra na cara como a conversa vai.
 const q=p.i!=null&&p.i>=0||p.quem&&!/mesa|mestre|imprensa/i.test(p.quem),h=p.clima<32?'bravo':p.clima>=72?'feliz':'',R=q?p.i>=0?lider89(p.i,h):retrato89(p.quem,h?{h}:{}):'',C=d.querySelector('.cena72');let r=C.querySelector('.rosto103');if(R){if(!r)C.insertAdjacentHTML('beforeend','<span class="rosto103"></span>'),r=C.querySelector('.rosto103');if(r.innerHTML!==R)r.innerHTML=R}
 $('#etapa72').textContent=p.etapas[Math.min(p.turno,p.etapas.length-1)]+' · '+Math.min(p.turno+1,p.etapas.length)+' de '+p.etapas.length
 const k=d.querySelector('.clima72');k.querySelector('span').textContent=p.rotulo+': '+climaNome72(p.clima);k.querySelector('b').style.width=p.clima+'%';k.dataset.n=p.clima>=62?'bom':p.clima>=42?'meio':'mau'
}
function falaPalco72(tipo,texto,quem=''){
 const el=$('#palco72 .falas72');if(!el||!texto)return null
 const x=document.createElement('div');x.className='fala72 '+tipo
 x.innerHTML=(quem?'<b>'+escapeText(quem)+'</b>':'')+'<p>'+escapeText(texto)+'</p>'
 el.append(x);el.scrollTop=el.scrollHeight;return x
}
// Um turno: o jogador age, a IA reage e abre o próximo momento.
async function turnoPalco72(texto,tom=''){
 const p=palco72;if(!p||p.pensando)return
 pararTempo72()
 const n=++p.vez;p.pensando=true
 if(texto){p.falas.push(['jogador',texto]);falaPalco72('eu72',texto)}
 $('#palco72 .acoes72').innerHTML='<p class="pensa72"><i></i><i></i><i></i></p>'
 let vivo=null,narra=null,r=null
 if(IA.viva())try{
  r=p.ler(await IA.json(p.pedido(p,texto,tom),50000,t=>{
   if(!noPalco72(p)||p.vez!==n)return
   const a=campoAoVivo(t,'narracao'),b=campoAoVivo(t,'fala'),el=$('#palco72 .falas72')
   if(a){narra??=falaPalco72('narra72',a);narra.querySelector('p').textContent=a}
   if(b){vivo??=falaPalco72('outro72',b,campoAoVivo(t,'nome')||p.quem||'');vivo.querySelector('p').textContent=b}
   el.scrollTop=el.scrollHeight
  }),p)
 }catch{}
 if(!noPalco72(p)||p.vez!==n)return
 narra?.remove();vivo?.remove()
 r??=p.reserva(p,texto,tom)
 p.pensando=false
 if(texto){const antes=p.clima;p.clima=clamp(p.clima+entre(r.clima,-16,16));if(p.clima!==antes)Som.tocar(p.clima>antes?'msg':'alerta')}
 if(r.narracao){p.falas.push(['cena',r.narracao]);falaPalco72('narra72',r.narracao)}
 if(r.fala){p.falas.push([r.quem||p.quem||'Outro',r.fala]);falaPalco72('outro72',r.fala,(r.quem||p.quem||'')+(r.de?' · '+r.de:''));falarPalco72(r.fala)}
 if(texto)p.turno++
 p.ultimo=r;pintarPalco72()
 if(p.turno>=p.etapas.length)return p.acabar(p,r)
 opcoesPalco72(r.opcoes)
}
function opcoesPalco72(l){
 const p=palco72,el=$('#palco72 .acoes72');p.opcoes=l
 el.innerHTML='<div class="escolhas72">'+l.map((o,k)=>'<button onclick="escolher72('+k+')"><span>'+escapeText(o.texto)+'</span>'+(o.tom?'<small>'+escapeText(o.tom)+'</small>':'')+'</button>').join('')+'</div><form onsubmit="event.preventDefault();dizer72()">'+(Ouvir61?'<button type="button" id="mic72" aria-label="Falar" onclick="ouvir72()">🎤</button>':'')+'<textarea id="livre72" rows="1" maxlength="'+MAXFALA93+'" oninput="escreveu93()" onkeydown="teclou93(event)" placeholder="'+(p.livre||'Ou diga do seu jeito')+'" aria-label="Sua resposta"></textarea><button aria-label="Enviar">➤</button></form><p id="conta93" role="status" hidden></p>'
 $('#palco72 .falas72').scrollTop=1e6
 if(p.tempo)contarTempo72(p.tempo)
}
function escolher72(k){const o=palco72?.opcoes[k];if(o)turnoPalco72(o.texto,o.tom||'')}
// Resposta longa cabe inteira: o campo cresce, as opções saem da frente e nada é cortado.
const MAXFALA93=3000
function escreveu93(){
 const c=$('#livre72');if(!c)return
 const n=c.value.length,el=$('#conta93')
 $('#palco72 .acoes72').classList.toggle('longa93',n>50)
 c.style.height='auto';c.style.height=Math.min(innerHeight*.34,Math.max(46,c.scrollHeight+2))+'px'
 el.hidden=n<200;el.textContent=n>=MAXFALA93?'Chegou ao limite de 3.000 caracteres.':n.toLocaleString('pt-BR')+' de 3.000 caracteres'
}
// No computador, Enter envia. No celular, Enter pula linha para não mandar pela metade.
function teclou93(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&!matchMedia('(pointer:coarse)').matches){e.preventDefault();dizer72()}}
function dizer72(){pararMic93();const c=$('#livre72'),t=limpo(c.value,MAXFALA93);if(t){c.value='';$('#palco72 .acoes72').classList.remove('longa93');turnoPalco72(t,'livre')}}
let relogio72=null
let mic93=null
function pararMic93(){const r=mic93;mic93=null;$('#mic72')?.classList.remove('ouvindo61');try{r?.stop()}catch{}}
function pararTempo72(){clearInterval(relogio72);relogio72=null;const t=$('#palco72 .tempo72');if(t)t.hidden=true}
function contarTempo72(seg){
 pararTempo72()
 const p=palco72,t=$('#palco72 .tempo72');let resta=seg
 t.hidden=false
 relogio72=setInterval(()=>{
  if(!noPalco72(p))return pararTempo72()
  // Quem está escrevendo ou falando não perde a vez.
  if(document.hidden||$('#livre72')?.value||$('#mic72')?.classList.contains('ouvindo61'))return
  resta-=.25;t.firstChild.style.width=100*resta/seg+'%';t.classList.toggle('fim72',resta<8)
  if(resta<=0){pararTempo72();turnoPalco72(p.silencio||'(ficou em silêncio)','silêncio')}
 },250)
}
function vozPalco72(){const p=palco72;p.voz=!p.voz;porJSON('mandato.voz',p.voz);$('#voz72').textContent=p.voz?'🔊':'🔇';if(!p.voz)window.speechSynthesis?.cancel();else falarPalco72(p.ultimo?.fala)}
function falarPalco72(t){
 const v=window.speechSynthesis;if(!t||!v||!palco72?.voz)return
 v.cancel();const u=new SpeechSynthesisUtterance(tratar(t)),l=v.getVoices().filter(x=>/^pt/i.test(x.lang));u.lang='pt-BR';if(l.length)u.voice=l[palco72.turno%l.length];v.speak(u)
}
// O microfone escuta até você tocar de novo. O que foi falado fica no campo para conferir antes de enviar.
function ouvir72(){
 if(mic93)return pararMic93()
 const r=new Ouvir61(),b=$('#mic72');window.speechSynthesis?.cancel();r.lang='pt-BR';mic93=r;b.classList.add('ouvindo61')
 r.onresult=e=>{
  const c=$('#livre72'),t=[...e.results].slice(e.resultIndex).filter(x=>x.isFinal!==false).map(x=>x[0].transcript).join(' ').trim()
  if(c&&t){c.value=(c.value.trim()+' '+t).trim().slice(0,MAXFALA93);escreveu93();c.scrollTop=c.scrollHeight}
 }
 r.onerror=e=>{if(e.error==='no-speech'||e.error==='aborted')return;if(mic93===r)pararMic93();toast(e.error==='not-allowed'?'Libere o microfone para este site.':'Não ouvi direito. Tente de novo ou digite.')}
 // O navegador encerra sozinho a cada pausa. Enquanto o botão estiver aceso, volta a ouvir.
 r.onend=()=>{if(mic93===r&&$('#livre72'))setTimeout(()=>{if(mic93===r)try{r.start()}catch{pararMic93()}},150);else $('#mic72')?.classList.remove('ouvindo61')}
 try{r.start()}catch{pararMic93()}
}
function finalPalco72(html){pararTempo72();const el=$('#palco72 .acoes72');el.innerHTML='<div class="final72">'+html+'</div>';$('#palco72 .falas72').scrollTop=1e6}
function fecharPalco72(){pararMic93();pararTempo72();window.speechSynthesis?.cancel();$('#palco72')?.remove();palco72=null;persist();if(!modal.open)render()}
function sairPalco72(){
 const p=palco72;if(!p)return fecharPalco72()
 if(p.pronto||!p.turno&&!p.falas.some(f=>f[0]==='jogador')&&!$('#livre72')?.value.trim()){p.cancelar?.(p);return fecharPalco72()}
 if(p.saindo)return
 p.saindo=true;pararTempo72()
 const el=$('#palco72 .acoes72'),antes=el.innerHTML,escrito=$('#livre72')?.value;pararMic93()
 el.innerHTML='<div class="final72"><p>'+(p.aviso||'Encerrar agora?')+'</p>'+actions('<button id="fica72">Continuar</button>','<button id="sai72" class="danger">Encerrar</button>')+'</div>'
 $('#fica72').onclick=()=>{p.saindo=false;el.innerHTML=antes;if(escrito){$('#livre72').value=escrito;escreveu93()};if(p.tempo&&!p.pensando)contarTempo72(p.tempo)}
 $('#sai72').onclick=()=>{p.vez++;p.pensando=false;p.cedo=true;p.acabar(p,p.ultimo||{})}
}

// ---- Escolher vários países de uma vez ----
let escolha72=null
function escolherPaises72(o){
 escolha72={min:1,max:20,zona:-1,busca:'',marcados:new Set(o.marcados||[]),...o,marcados:new Set(o.marcados||[])}
 const zonas=o.zonas||areas.map((n,z)=>[n,z]).filter(([,z])=>z!==4&&z!==9&&o.lista.some(i=>regionOf(i)===z))
 show(o.titulo,'<p>'+o.texto+'</p><input id="busca72" type="search" placeholder="Buscar '+(o.oque||'país')+'" aria-label="Buscar '+(o.oque||'país')+'" oninput="escolha72.busca=this.value;listar72()"><div class="zonas72"><button data-z="-1" onclick="zona72(-1)">Todos</button>'+zonas.map(([n,z])=>'<button data-z="'+z+'" onclick="zona72('+z+')">'+n+'</button>').join('')+'</div><div class="par61">'+(o.chance?btn('Marcar prováveis','provaveis72()'):btn('Marcar todos daqui','todos72()'))+btn('Limpar','escolha72.marcados.clear();listar72()')+'</div><div id="lista72"></div><div class="rodape72"><button class="gold wide" id="segue72"></button></div>')
 $('#segue72').onclick=()=>{const l=[...escolha72.marcados];if(l.length>=escolha72.min)escolha72.ok(l)}
 listar72()
}
const visiveis72=()=>escolha72.lista.filter(i=>(escolha72.zona<0||(escolha72.zonaDe||regionOf)(i)===escolha72.zona)&&normalize((escolha72.nome||cn)(i)).includes(normalize(escolha72.busca)))
function listar72(){
 const o=escolha72,el=$('#lista72');if(!el)return
 el.innerHTML=visiveis72().map(i=>{const m=o.marcados.has(i),c=o.chance?.(i),tr=o.trava?.(i),tem=tr||o.tem?.(i);return '<button class="pais72'+(tem?' tem72':'')+'" role="checkbox" aria-checked="'+m+'" '+(tr?'disabled':'')+' onclick="marcar72('+i+')"><span class="caixa72">'+(m?'✓':tr?'·':'')+'</span>'+(o.selo?o.selo(i):selo68(i,'mini68'))+'<span><strong>'+escapeText((o.nome||cn)(i))+'</strong><small>'+escapeText(o.detalhe?o.detalhe(i):opiniao70(i)+' · apoio '+s.countries[i][1]+'%')+'</small></span>'+(tem?'<em class="selo72">'+tem+'</em>':'')+(c==null?'':'<em class="'+(c>=60?'bom68':c>=35?'':'mau68')+'">'+c+'%</em>')+'</button>'}).join('')||'<p>Nada encontrado aqui.</p>'
 modal.querySelectorAll('.zonas72 button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.z===o.zona))
 const n=o.marcados.size;$('#segue72').textContent=n?o.botao(n):'Escolha '+(o.min>1?'pelo menos '+o.min+' países':o.oque==='cidade'?'as cidades':o.oque==='estado'?'os estados':'os países');$('#segue72').disabled=n<o.min
}
function marcar72(i){const m=escolha72.marcados;if(m.has(i))m.delete(i);else if(m.size>=escolha72.max)return toast(escolha72.cheio||'No máximo '+escolha72.max+' países por vez.');else m.add(i);listar72()}
function zona72(z){escolha72.zona=z;listar72()}
function todos72(){const o=escolha72;for(const i of visiveis72())if(!o.trava?.(i)&&!o.tem?.(i)&&escolha72.marcados.size<escolha72.max)escolha72.marcados.add(i);if(escolha72.cheio&&escolha72.marcados.size>=escolha72.max&&visiveis72().some(i=>!o.trava?.(i)&&!o.tem?.(i)&&!escolha72.marcados.has(i)))toast(escolha72.cheio);listar72()}
function provaveis72(){for(const i of visiveis72())if(escolha72.chance(i)>=60&&escolha72.marcados.size<escolha72.max)escolha72.marcados.add(i);if(!escolha72.marcados.size)toast('Nenhum país com 60% de chance aqui.');listar72()}
