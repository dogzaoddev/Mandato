// Último arquivo: abre a tela inicial quando tudo já existe.
home()
document.addEventListener('ia',()=>{if(document.body.classList.contains('opening')&&!modal.open&&$('.slot, #president')&&!$('#president')?.value)home()})
// Hospedado fora do Claude, o jogo também abre sem internet e pode ser instalado.
if(!IA.noClaude&&isSecureContext&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
