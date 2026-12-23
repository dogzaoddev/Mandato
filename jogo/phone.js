// Telefone da partida. As mensagens ficam no save local.
const phoneContacts=()=>[-1,-5,-2,-3,-4,...contatosMinistros(),-6,-7,-8,-40,-41,-42,...people48.map((_,j)=>contact48(j)),...firms44.map((_,i)=>firmID44(i)),...voices53.map((_,k)=>contact53(k)),...contatosGov87(),...neighbors.map((_,i)=>i)]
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
 return e
}
function incoming38(i,t){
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
 phoneGroup=0;phoneQuery=''
 phoneFrame(launcher51(),'wall38');modal.querySelector('.exit38').focus({preventScroll:true})
}
function avatar38(i){
 const letters=who37(i).split(' · ')[0].replace(/^(Gen|Dep|Sen)\. /,'').split(' ').slice(0,2).map(n=>n[0]).join('').toUpperCase()
 return '<span class="face38" style="background:'+['#246e64','#50649a','#964858','#95602e','#6e537e'][Math.abs(i)%5]+'">'+letters+'</span>'
}
function phoneList(){
 if((phoneGroup===0||phoneGroup===6)&&intro48())persist()
 phoneFrame('<div class="waBar">'+btn('‹','phoneHome()')+'WhatsApp'+(phoneState().unread>0?btn('Ler tudo','lerTudo67()','lerTudo67'):'')+'</div>'+seloIA()+'<input id="find38" placeholder="Pesquisar conversas" aria-label="Pesquisar conversas" oninput="phoneQuery=this.value;phoneRows()"><div class="filters38"></div><div id="rows38"></div>','waList')
 $('#find38').value=phoneQuery;phoneRows()
}
function phoneRows(){
 const e=phoneState()
 $('.filters38').innerHTML=['Todas','Não lidas','Governo','Exterior','Empresas','Grupos','Bastidores','Influenciadores','Governadores'].map((n,j)=>btn(n,'phoneGroup='+j+';phoneRows()',j===phoneGroup?'sel38':'')).join('')
 const last=i=>e.threads[i]?.at(-1)
 const order=i=>(e.badges[i]?1e9:0)+(last(i)?.seq||0)
 $('#rows38').innerHTML=phoneContacts().filter(i=>[true,e.badges[i],i<0&&i>=-5||ministro62(i),i>=0,business48(i),group46(i)||i===-41||i===-42,private48(i)||i===-40,creator53(i),gov87(i)][phoneGroup]&&normalize(who37(i)).includes(normalize(phoneQuery))).sort((a,b)=>order(b)-order(a)).map(i=>{
 const m=last(i)
 return btn(avatar38(i)+'<div><strong>'+who37(i)+'</strong><span>'+escapeText(m?.t||('Toque para conversar'))+'</span></div><small>'+(m?.time||'')+(e.badges[i]?'<b>'+e.badges[i]+'</b>':'')+'</small>','chat37('+i+')','contact38')
 }).join('')||'<div class="empty38">Nenhuma conversa encontrada.</div>'
}
