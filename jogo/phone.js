// Telefone da partida. As mensagens ficam no save local.
const phoneContacts=()=>[-1,-5,-2,-3,-4,...contatosFam95(),...contatosMinistros(),...contatosEx104(),...contatosDep110(),-6,-7,-8,-40,-41,-42,...people48.map((_,j)=>contact48(j)),...firms44.map((_,i)=>firmID44(i)),...voices53.map((_,k)=>contact53(k)),...contatosGov87(),...neighbors.map((_,i)=>i)]
let phoneGroup=0,phoneQuery=''
function phoneState(){
 const e=expansion()
 if(!e.badges){
  e.badges={}
  if(e.unread){
   const ids=Object.keys(e.threads).filter(i=>!e.threads[i].at(-1)?.mine)
   for(let n=0;n<e.unread;n++){
    const i=ids[n%ids.length]??-1
    e.badges[i]=(e.badges[i]||0)+1
   }
  }
 }
 // Aviso só existe para quem mandou mensagem.
 for(const i of Object.keys(e.badges))if(!e.threads[i]?.length){e.unread=Math.max(0,e.unread-e.badges[i]);delete e.badges[i]}
 return e
}
function incoming38(i,t){
 if(!deIA&&!muted49(i)&&!chega123(i))return void pede126(i,[t])
 if(muted49(i)||guardarAviso(i,t)||!deIA&&!filtrarAviso(i,t))return
 const e=phoneState()
 note37(i,t);e.badges[i]=(e.badges[i]||0)+1;e.unread++
}
const phoneTime=()=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})
const waLogo='<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true"><path d="M8 33a18 18 0 1 1 7 7L5 43Z" stroke="white" stroke-width="3.5" fill="none"/><path fill="white" d="M16 13q-6 5 1 14t15 8q5-2 4-6l-7-3-3 3q-5-2-8-8l3-3-3-6Z"/></svg>'
function phoneFrame(content,mode){
 modal.classList.remove('folha61')
 delete modal.dataset.conversation
 modal.innerHTML='<div class="handset '+mode+'"><div class="status38">'+phoneTime()+'<i></i><span>▴ 5G ▰</span></div>'+content+'<div class="dock38"><button aria-label="Tela inicial do celular" onclick="phoneHome()"><i></i></button></div></div><button class="exit38" aria-label="Fechar celular" onclick="modal.close();exit52()">×</button>'
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function phoneHome(){
 if(device52)exit52()
 phoneGroup=0;phoneQuery='';aba89='conversas'
 phoneFrame(launcher51(),'wall38');modal.querySelector('.exit38').focus({preventScroll:true})
}
