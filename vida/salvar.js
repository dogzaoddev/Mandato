// Partidas: navegador primeiro, cópia privada na nuvem quando o link do Claude permite, e arquivo.
const Nuvem={db:null,id:null,marca:(()=>{try{return JSON.parse(localStorage.getItem('mandato.nuvem'))||{}}catch{return {}}})(),fila:null,ultimo:0,ocupada:false,estado:'',lista:[]}
let avisoEspaco=false
function guardar(k,obj){
 try{localStorage.setItem(k,JSON.stringify(obj));avisoEspaco=false}
 catch{if(!avisoEspaco){avisoEspaco=true;toast('Sem espaço para salvar. Baixe uma cópia em Configurações.')}}
 if(!Nuvem.db||Nuvem.fila)return
 Nuvem.fila=setTimeout(()=>{Nuvem.fila=null;enviarNuvem(k)},Math.max(4000,45000-(Date.now()-Nuvem.ultimo)))
}
const lembrarNuvem=()=>{try{localStorage.setItem('mandato.nuvem',JSON.stringify(Nuvem.marca))}catch{}}
const base64=async blob=>new Promise((ok,nao)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=nao;r.readAsDataURL(blob)})
const compactar=async t=>base64(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).blob())
const abrirPacote=async b=>new Response(new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
const docNuvem=k=>Nuvem.db.doc('data/users/'+Nuvem.id+'/'+k.replace(/[^\w-]/g,'_'))
async function enviarNuvem(k){
 const texto=localStorage.getItem(k)
 if(!Nuvem.db||Nuvem.ocupada||!texto)return
 Nuvem.ocupada=true;Nuvem.ultimo=Date.now()
 try{
  const local=JSON.parse(texto),snap=await docNuvem(k).get(),la=snap.exists?snap.data():null
  // Outro aparelho avançou esta partida: não apagar o progresso dele.
  if(la&&la.salvo!==Nuvem.marca[k]&&la.salvo>local.saved)Nuvem.estado='Há uma versão mais nova de outro aparelho'
  else{
   await docNuvem(k).set({chave:k,nome:local.name,m:local.m,salvo:local.saved,pacote:await compactar(texto)})
   Nuvem.marca[k]=local.saved;Nuvem.estado='Salva na nuvem às '+phoneTime();lembrarNuvem()
  }
 }catch{Nuvem.estado='A cópia na nuvem falhou. A partida segue salva neste navegador'}
 Nuvem.ocupada=false
}
async function apagarNuvem(k){
 delete Nuvem.marca[k];lembrarNuvem()
 if(Nuvem.db)try{await docNuvem(k).delete()}catch{}
 Nuvem.lista=Nuvem.lista.filter(d=>d.chave!==k)
}
async function mostrarNuvem(){
 if(!Nuvem.db)return
 try{
  const r=await Nuvem.db.collection('data/users/'+Nuvem.id).get()
  Nuvem.lista=r.docs.map(d=>d.data()).filter(d=>typeof d.chave==='string'&&d.chave.startsWith(prefix)&&d.pacote)
 }catch{return}
 const el=$('#nuvem60')
 if(!el)return
 const novas=Nuvem.lista.filter(d=>{const l=localStorage.getItem(d.chave);return !l||d.salvo>(JSON.parse(l).saved||0)+1000})
 el.innerHTML=novas.length?'<h3>Na tua nuvem</h3>'+novas.map(d=>btn('<strong>'+escapeText(d.nome)+'</strong><small>'+date(+d.m)+' · salva em outro aparelho</small><b>Continuar →</b>','trazerNuvem('+Nuvem.lista.indexOf(d)+')','card slot')).join(''):''
}
async function trazerNuvem(n){
 const d=Nuvem.lista[n]
 try{
  const obj=partidaValida(JSON.parse(await abrirPacote(d.pacote))),antes=localStorage.getItem(d.chave)
  if(antes){const c=JSON.parse(antes);c.name+=' (este aparelho)';localStorage.setItem(prefix+Date.now(),JSON.stringify(c))}
  localStorage.setItem(d.chave,JSON.stringify(obj));Nuvem.marca[d.chave]=d.salvo;lembrarNuvem();loadSlot(d.chave)
 }catch{toast('Não consegui abrir essa cópia.')}
}
// Um arquivo pode vir de qualquer lugar: confere o formato e tira marcação dos textos.
function partidaValida(o){
 if(!o||typeof o.name!=='string'||!Number.isInteger(o.m)||!Array.isArray(o.laws)||!Array.isArray(o.a)||o.a.length!==7||!Array.isArray(o.budget)||!Array.isArray(o.countries))throw Error('formato')
 const lavar=v=>typeof v==='string'?v.replace(/[<>]/g,''):Array.isArray(v)?v.map(lavar):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>k!=='__proto__').map(([k,x])=>[k.replace(/[<>"']/g,''),lavar(x)])):v
 return lavar(o)
}
function telaSalvar(){
 if(!document.body.classList.contains('opening'))persist()
 show('Cópia de segurança','<p>A partida é salva neste navegador a cada decisão.'+(Nuvem.db?' Também há uma cópia privada na nuvem da tua conta, que aparece na tela inicial do outro aparelho.':'')+'</p>'+(Nuvem.estado?'<p><b>'+escapeText(Nuvem.estado)+'</b></p>':'')+btn('Baixar esta partida','baixarPartida()','gold wide')+btn('Restaurar de um arquivo','restaurarArquivo()','wide')+(Nuvem.db?btn('Enviar para a nuvem agora','enviarNuvem(slot).then(telaSalvar)','wide'):''))
}
async function baixarPartida(){
 const nome='mandato-'+normalize(s.name).replace(/[^a-z0-9]+/g,'-')+'-'+s.m+'.json',data=new Blob([JSON.stringify(s)],{type:'application/json'})
 try{
  if(IA.noClaude){
   const d=await window.claude.use('downloads')
   if(!d)return toast('Este link não permite baixar arquivos aqui.')
   await d.save({filename:nome,data})
  }else{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
  toast('Cópia pronta.')
 }catch{toast('O arquivo não foi salvo.')}
}
function restaurarArquivo(){
 const i=document.createElement('input');i.type='file';i.accept='.json,application/json'
 i.onchange=async()=>{
  try{
   const o=partidaValida(JSON.parse(await i.files[0].text())),k=prefix+Date.now()
   localStorage.setItem(k,JSON.stringify(o));loadSlot(k);toast('Partida restaurada.')
  }catch{toast('Esse arquivo não é uma partida do Mandato.')}
 }
 i.click()
}
if(IA.noClaude)Promise.all([window.claude.use('db'),window.claude.use('user')]).then(async([db,user])=>{
 if(!db||!user)return
 const id=await user.id()
 if(!id)return
 Nuvem.db=db;Nuvem.id=id
 if(document.body.classList.contains('opening'))mostrarNuvem()
}).catch(()=>{})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&slot&&Nuvem.db&&!document.body.classList.contains('opening'))enviarNuvem(slot)})
