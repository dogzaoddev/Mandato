// Primeiro mês com a Maya: seis passos curtos, sem travar nada. Só aparece em mandato novo.
const PASSOS113=[
 ['Mande um oi para a Maya','Ela é teu braço direito. Pergunta qualquer coisa.','chat37(-5)','WhatsApp',()=>expansion().threads[-5]?.some(m=>m.mine)],
 ['Conheça teus ministros','Veja quem está com você, a lealdade e quem é bom no que faz.','vida().guia.eq=1;modal.close();go(11)','Equipe',()=>vida().guia?.eq||tab===11],
 ['Mande construir uma obra','Hospital, escola, estrada: escolha o estado e pronto.',"abrirObras88()",'Obras',()=>vivas85().length>0||vida().prontas?.length>0],
 ['Escreva tua primeira lei','Escreva do teu jeito. A equipe transforma em lei.','createLaw()','Criar lei',()=>s.laws.length>0],
 ['Veja quem vota com você','No Congresso dá para conversar e ganhar voto, um por um.','telaCongresso110()','Congresso',()=>vida().guia?.cam],
 ['Avance o tempo','O país reage ao que você fez. Aí começa de verdade.','modal.close();go(0)','Mapa',()=>s.m>0]]
const feitos113=()=>PASSOS113.map(p=>!!p[4]())
function telaGuia113(){
 const f=feitos113(),k=f.indexOf(false)
 show('Primeiro mês com a Maya','<div class="chama96">'+avatar38(-5)+'<p><b>Maya</b>'+escapeText(k<0?'Olha só, já anda sozinho. Qualquer coisa, me chama.':['Bem-vindo ao caos. Fica calmo que eu te mostro o caminho.','Boa. Agora vem ver quem trabalha contigo.','Povo gosta de ver tijolo. Bora construir.','Hora de mandar no papel.','Lei não passa sozinha. Vem ver os votos.','Tá pronto. Aperta o botão e segura.'][k])+'</p></div><ol class="guia113">'+PASSOS113.map(([t,d,fn,b],j)=>'<li class="'+(f[j]?'ok113':'')+'"><span><strong>'+(f[j]?'✅ ':'')+t+'</strong>'+(f[j]?'':'<small>'+d+'</small>')+'</span>'+(f[j]?'':btn(b,fn,j===k?'gold':''))+'</li>').join('')+'</ol>'+btn(k<0?'Fechar o guia':'Já sei jogar','fimGuia113()','link wide'))
}
function fimGuia113(){delete vida().guia;$('#guia113')?.remove();modal.close();persist()}
setInterval(()=>{
 const g=s?.vida?.guia;let el=$('#guia113')
 if(!g||!livre96()||modal.open||tab!==0||device52||$('#surp96')||$('#aviso110')){el?.remove();return}
 if(tab===11)g.eq=1
 const n=feitos113().filter(Boolean).length
 if(n===6&&!g.fim){g.fim=1;mexer92({trabalhadores:1,estudantes:1});persist()}
 if(s.m>2)return fimGuia113()
 const t='🧭 Primeiros passos · '+n+' de 6';if(el){if(el.textContent!==t)el.textContent=t;return}
 el=document.createElement('button');el.id='guia113';el.textContent=t;el.onclick=telaGuia113;document.body.append(el)
},1000)
setInterval(()=>{const g=s?.vida?.guia;if(g&&!g.eq&&tab===11)g.eq=1},700)
