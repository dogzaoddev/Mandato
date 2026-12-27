// IAs de outras empresas que assumem quando o Gemini cansa. A chave fica com o jogador, como a do Gemini.
const FORA132={
 groq:{nome:'Groq',url:'https://api.groq.com/openai/v1',chave:/^gsk_\S{20,}$/,site:'https://console.groq.com/keys',
  escolher:l=>{const o=[/gpt-oss-120b/,/qwen/,/gpt-oss-20b/,/./],n=m=>o.findIndex(r=>r.test(m));return l.filter(m=>m.active!==false&&!/whisper|tts|orpheus|guard|compound|embed/i.test(m.id)).map(m=>m.id).sort((a,b)=>n(a)-n(b)).slice(0,4)}},
 openrouter:{nome:'OpenRouter',url:'https://openrouter.ai/api/v1',chave:/^sk-or-\S{20,}$/,site:'https://openrouter.ai/settings/keys',
  escolher:l=>{const o=[/gemma/,/nemotron.*super/,/gpt-oss-120b/,/qwen/,/llama/,/nemotron/,/./],n=m=>o.findIndex(r=>r.test(m)),g=l.filter(m=>m.id!=='openrouter/free'&&/:free$/.test(m.id)&&!m.id.startsWith('~')&&+m.pricing?.prompt===0&&+m.pricing?.completion===0&&(m.context_length||0)>=32000&&(m.architecture?.output_modalities||['text']).join()==='text'&&!/tool|guard|safety|code|embed/i.test(m.id)).map(m=>m.id).sort((a,b)=>n(a)-n(b)).slice(0,3);return [...g,'openrouter/free']}}}
const hora132=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})
let ditoMaya132=[]
const dito132=new Map()
// Ordem já cumprida nunca fica sem resposta: se a IA falhou, vale o relato simples do que foi feito.
function semIA132(i){
 let l=null
 if(i===-5&&(ditoMaya132.length||fatos126.length)){if(!fatos126.length)fatos126=ditoMaya132;ditoMaya132=[];l=reservaMaya124(i)}
 else if(pega131(i)){if(!notas131.has(i)&&dito132.has(i))notas131.set(i,dito132.get(i));dito132.delete(i);l=reserva131(i)}
 return l?.length?Object.assign(l.map(t=>({t})),{sem:1}):null
}
// Sem nenhuma IA livre: a pessoa avisa que está ocupada, uma vez, e responde de verdade depois.
function segura132(i){
 const e=vida().semSinal?.[i];if(!e||e.avisou||group46(i)||special49(i)||e.n<2&&!IA.equipe().find(e=>e.papel==='conversa')?.parado)return
 e.avisou=1;const f=familia95(i)&&parente95(i)
 const l=f?f.id<14?['Tô fazendo a lição, já te respondo!','Peraí, tô no banho!']:['Tô dirigindo, já te respondo.','Tô no mercado, me dá uns minutinhos.','Chegou gente aqui, já te chamo.']:i>=0?['Estou entrando em uma reunião. Respondo em seguida.','Um momento, presidente. Já volto a falar.']:i===-5?['Peraí que tô com três telefones tocando. Já te respondo.','Um minuto, tô resolvendo um pepino aqui.']:['Estou em uma reunião, já respondo.','Só um minuto, presidente. Já retorno.','Estou na estrada, sinal ruim. Já te respondo.']
 receber(i,pick(l),false,'resposta')
}
function cartaoSemIA132(i){
 if(!vida().semSinal?.[i]||IA.noClaude)return ''
 const p=IA.equipe().find(e=>e.papel==='conversa'),R=Object.keys(IA.reservas()).length
 return '<div class="acordo60"><small>IA descansando</small><b>'+(p?.parado&&p.volta>Date.now()?'A cota grátis volta às '+hora132(p.volta)+'. A resposta vem sozinha.':'Tentando de novo. A resposta vem sozinha.')+'</b><div>'+btn(R?'Ver a IA':'Ligar uma IA reserva grátis','telaIA()')+'</div></div>'
}
// ---- Tela ----
function cartaoReserva132(){
 const R=IA.reservas(),t=Object.keys(R)
 return '<section class="reserva132"><h3>IA reserva</h3><p>Uma segunda IA, de outra empresa, que assume sozinha quando a cota do Gemini acaba. É grátis e a cota é separada.</p>'+
 t.map(p=>'<div class="tem132"><span><b>✓ '+FORA132[p].nome+'</b><br><small>'+R[p].modelos.length+' modelos na fila</small></span>'+btn('Remover',"tirarReserva132('"+p+"')",'link')+'</div>').join('')+
 (t.length<2?'<details '+(t.length?'':'open')+'><summary>'+(t.length?'Ligar mais uma':'Como ligar')+'</summary><ol>'+(R.groq?'':'<li><a href="'+FORA132.groq.site+'" target="_blank" rel="noopener">Groq</a>: a mais rápida. Entre com o Google, toque em Create API Key e copie. Começa com gsk_.</li>')+(R.openrouter?'':'<li><a href="'+FORA132.openrouter.site+'" target="_blank" rel="noopener">OpenRouter</a>: vários modelos grátis em uma chave só. Começa com sk-or-.</li>')+'</ol><form id="res132"><label for="chave132">Chave da reserva</label><input id="chave132" type="password" autocomplete="off" spellcheck="false" autocapitalize="none" placeholder="Cole a chave aqui"><button class="gold wide">Testar e ligar</button><p role="status" id="diz132"></p></form></details>':'')+'<p><small>O que você escreve no jogo passa por essa empresa quando ela assume.</small></p></section>'
}
function ligarReserva132(){
 const f=$('#res132');if(!f)return
 f.onsubmit=async ev=>{
  ev.preventDefault();const c=$('#chave132').value.trim(),b=f.querySelector('button');if(!c)return $('#chave132').focus()
  b.disabled=true;b.textContent='Testando…'
  try{const n=await IA.conectarReserva(c),conta=await Conta.guardarChave().catch(()=>false);if(f.isConnected)telaIA(n+' ligada como reserva'+(conta?' e guardada na tua conta.':'.'))}
  catch(e){if(!f.isConnected)return;b.disabled=false;b.textContent='Testar e ligar';$('#diz132').textContent=({desconhecida:'Não reconheci essa chave. A do Groq começa com gsk_ e a do OpenRouter com sk-or-.',not_granted:'A empresa recusou a chave. Confira se copiou inteira.',modelo:'Não achei modelo grátis nessa chave agora.'})[e.code]||'Não consegui falar com a empresa. Tente de novo.'}
 }
}
async function tirarReserva132(p){IA.largarReserva(p);await Conta.guardarChave().catch(()=>false);telaIA(FORA132[p].nome+' removida.')}
