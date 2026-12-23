// Último arquivo: abre a tela inicial quando tudo já existe.
home()
// Depois de atualizar, volta para a partida que estava aberta.
try{const k=sessionStorage.getItem('mandato.voltar');if(k){sessionStorage.removeItem('mandato.voltar');if(localStorage.getItem(k)){loadSlot(k);toast('Jogo atualizado para a versão '+VERSAO)}}}catch{}
document.addEventListener('ia',()=>{if(document.body.classList.contains('opening')&&!modal.open&&$('.slot, #president')&&!$('#president')?.value)home()})
// Hospedado fora do Claude, o jogo também abre sem internet e pode ser instalado.
if(!IA.noClaude&&isSecureContext&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
// A chave da IA volta da conta a cada abertura, mesmo que o navegador tenha apagado a cópia daqui.
if(Conta.usuario){
 const buscarChave=()=>Conta.sincronizarChave(false).catch(()=>{})
 buscarChave();addEventListener('online',buscarChave)
}
