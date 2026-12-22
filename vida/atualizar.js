// Procura a versão publicada no site e troca os arquivos sem tocar nas partidas.
const VERSAO=+(document.querySelector('script[src*="?v="]')?.src.split('?v=')[1]||0)
const REPO61='https://raw.githubusercontent.com/dogzaoddev/Mandato/main/versao.json'
let nova61=null
async function lerVersao(url){
 const r=await fetch(url+'?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error('rede')
 const d=await r.json()
 if(!Number.isInteger(d.v))throw Error('formato')
 return {v:d.v,notas:(Array.isArray(d.notas)?d.notas:[]).map(t=>limpo(t,160)).slice(0,8)}
}
async function atualizarJogo(){
 show('Atualizar jogo','<div class="espera61"><i></i><p id="at61" role="status">Procurando atualização…</p></div>')
 const caixa=modal.querySelector('.espera61'),dizer=(t,mais='')=>{if(caixa.isConnected)caixa.outerHTML='<p role="status">'+t+'</p>'+mais}
 if(!navigator.onLine)return dizer('Você está sem internet.',btn('Tentar de novo','atualizarJogo()','gold wide'))
 let site
 try{site=await lerVersao('./versao.json')}catch{return dizer('Não consegui falar com o site agora. Suas partidas não foram alteradas.',btn('Tentar de novo','atualizarJogo()','gold wide'))}
 if(site.v>VERSAO){nova61=site;return dizer('Versão '+site.v+' disponível. Você está na '+VERSAO+'.',(site.notas.length?'<ul>'+site.notas.map(t=>'<li>'+escapeText(t)+'</li>').join('')+'</ul>':'')+'<p>A partida é salva antes. Leva alguns segundos.</p>'+btn('Atualizar agora','aplicarAtualizacao()','gold wide'))}
 // O GitHub recebe os arquivos antes de o site terminar de publicar.
 let git=null
 try{git=await lerVersao(REPO61)}catch{}
 if(git&&git.v>VERSAO)return dizer('A versão '+git.v+' já está no GitHub, mas o site ainda está publicando. Costuma levar poucos minutos.',btn('Procurar de novo','atualizarJogo()','gold wide'))
 dizer('Tudo certo. Você já está na versão mais nova, a '+VERSAO+'.',btn('Continuar','modal.close()','gold wide'))
}
// Ler o corpo até o fim libera a conexão. Sem isso, o recarregamento fica esperando na fila.
async function baixar(url){
 const r=await fetch(url,{cache:'reload',signal:AbortSignal.timeout(60000)})
 await r.arrayBuffer();return r.ok
}
async function aplicarAtualizacao(){
 const jogando=!document.body.classList.contains('opening')
 if(jogando)persist()
 show('Atualizar jogo','<div class="espera61"><i></i><p role="status">Baixando a versão '+nova61.v+'…</p></div>')
 try{
  const r=await fetch('./index.html',{cache:'reload'})
  if(!r.ok)throw 0
  const html=await r.text(),v=+(html.match(/\?v=(\d+)/)?.[1]||0)
  if(v<=VERSAO)throw 0
  // Baixa tudo antes de trocar, para nunca misturar duas versões.
  const arquivos=[...html.matchAll(/(?:src|href)="((?:jogo|vida|estilo)\/[\w.-]+\?v=\d+)"/g)].map(m=>m[1])
  const ok=await Promise.all(arquivos.map(a=>baixar('./'+a)))
  if(ok.includes(false))throw 0
  await baixar('./')
  const sw=await navigator.serviceWorker?.getRegistration()
  if(sw)await Promise.race([sw.update().catch(()=>{}),new Promise(ok=>setTimeout(ok,4000))])
  if(jogando)sessionStorage.setItem('mandato.voltar',slot)
  location.reload()
 }catch{show('Atualizar jogo','<p>O site ainda está terminando de publicar a versão nova. Nada foi trocado e suas partidas estão salvas. Tente em alguns minutos.</p>'+btn('Tentar de novo','atualizarJogo()','gold wide'))}
}
// Ao abrir, só avisa. Quem decide atualizar é o jogador.
async function avisarVersao(){
 if(IA.noClaude||!navigator.onLine)return
 try{const x=await lerVersao('./versao.json');if(x.v>VERSAO){nova61=x;const b=$('#botaoAt61');if(b){b.textContent='↻ Nova versão disponível · Atualizar';b.classList.add('gold')}}}catch{}
}
