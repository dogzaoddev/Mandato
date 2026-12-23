// O que está sendo escrito em uma tela não se perde quando ela é redesenhada, e avisos aparecem na frente das janelas.
const guardados91={}
document.addEventListener('input',e=>{if(['live49','speech49'].includes(e.target.id))guardados91[slot+e.target.id]=e.target.value})
const esquecer91=id=>{delete guardados91[slot+id]}
function escrevendo91(){const a=document.activeElement;return ['live49','speech49'].includes(a?.id)?{id:a.id,de:a.selectionStart,ate:a.selectionEnd}:null}
function devolver91(foco){
 for(const id of ['live49','speech49']){
  const el=document.getElementById(id),t=guardados91[slot+id];if(!el||!t)continue
  el.value=t;if(id==='live49')contarLive91()
  if(foco?.id===id){el.focus({preventScroll:true});el.setSelectionRange(foco.de,foco.ate)}
 }
}
let tempo91=null
function avisoNaFrente91(t){
 let el=document.getElementById('aviso91')
 if(!el){el=document.createElement('div');el.id='aviso91';el.setAttribute('role','status');if('popover' in el)el.popover='manual';document.body.append(el)}
 if(!el.showPopover)[...document.querySelectorAll('dialog[open]')].at(-1)?.append(el)
 else{if(el.matches(':popover-open'))el.hidePopover();el.showPopover()}
 el.textContent=t;clearTimeout(tempo91);tempo91=setTimeout(()=>el.showPopover?el.matches(':popover-open')&&el.hidePopover():el.remove(),3500)
}
