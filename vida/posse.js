// Começo de governo: ninguém nasce julgando. Os países procuram, convidam, tentam entender e só tomam lado pelo que o governo faz.
const LUA70=8
const posse70=()=>vida().posse??0
const abertura70=()=>s.m-posse70()<LUA70
const leis70=()=>s.laws.filter(l=>['Em vigor','Sob contestação','Revogada'].includes(l.status)&&(l.start??l.issued??0)>=posse70())
function decisoes70(){
 const w=defense().war
 return [...leis70().slice(-8).map(l=>limpo(l.ementa||l.title,200)),...(w&&!w.defesa?['Declarou guerra a '+cn(w.i)]:[]),...Object.entries(impos67()).filter(([,x])=>x.m>=posse70()).slice(-4).map(([i,x])=>'Impôs a '+cn(+i)+': '+limpo(x.texto,120)),...vida().acertos?.slice(-5)||[]]
}
// Um país só endurece se este governo lhe deu motivo.
const motivo70=i=>enemy(i)||(abertura70()?tension(i)>=60||bond37(i)<=-3:s.countries[i][1]<40||tension(i)>=45||bond37(i)<=-2)
const DURO70=/\b(?:conden\w+|rep[úu]di\w+|san[çc](?:[ãa]o|[õo]es)|embarg\w+|retali\w+|ultimato|n[ãa]o reconhec\w+|ileg[íi]tim\w+|ditador\w*|tirani\w*|regime autorit\w+|(?:retir|cham|convoc)\w+ (?:o |seu |nosso )?embaixador|romp\w+ rela[çc]|hostil\w*|amea[çc]a\w*)\b/i
// No começo, rótulo sobre o tipo de governo nunca passa. Dureza só passa se já houve decisão de verdade.
const ROTULO70=/\bditad\w*|\btiran\w*|regime (?:autorit|ileg|opress|de exce)\w*|ileg[íi]tim\w*|n[ãa]o reconhec\w+/i
const semMotivo70=(i,t)=>abertura70()&&!motivo70(i)&&(ROTULO70.test(String(t||''))||!leis70().length&&!defense().war&&!Object.keys(impos67()).length&&DURO70.test(String(t||'')))
function tratoPosse(){
 if(s.fora?.tipo)return ''
 const n=s.m-posse70(),d=decisoes70()
 return (n<6?'\nO governo acabou de começar: não crie enchente nem outro desastre natural no Brasil agora.':'')+(l=>l.length?'\nA Maya está segurando os contatos destas áreas, então "mensagens" NÃO vem delas: '+l.join(', ')+'.':'')(areas124().filter(a=>!passa124(a)).map(a=>AREAS124[a].n))+(abertura70()?'\nCOMO OUTROS PAÍSES VEEM O GOVERNO, ACIMA DE QUALQUER OUTRA INSTRUÇÃO: este é um governo NOVO, com '+(n?n+(n>1?' meses':' mês'):'dias')+' de vida. Nenhum país tem opinião formada, seja qual for o tipo de governo. Líderes estrangeiros estão CONHECENDO o presidente: dão parabéns, se apresentam, convidam para visita, jantar ou cúpula, contam como andam as coisas no país deles, perguntam o que ele pretende e sondam interesses. O tom é curioso, cordial e às vezes cauteloso. Governo forte ou de exceção gera mais perguntas, nunca condenação, acusação, sanção ou ameaça. '+(d.length?'DECISÕES JÁ TOMADAS, as únicas sobre as quais podem opinar, na medida em que afetam cada um: '+JSON.stringify(d)+'. Quem ganha se aproxima e quem perde pergunta ou reclama daquele ponto, ainda aberto a conversar.':'O governo AINDA NÃO TOMOU NENHUMA DECISÃO, então não há nada para criticar.'):
 '\nCOMO OUTROS PAÍSES VEEM O GOVERNO, ACIMA DE QUALQUER OUTRA INSTRUÇÃO: a opinião de cada país vem do que este governo FEZ, e muda com cada decisão. Quem foi beneficiado ou bem tratado fica ao lado, defende em público e ajuda. Quem foi prejudicado se afasta e cobra, citando a decisão concreta. Quem não foi afetado segue neutro e aberto. Ninguém critica só pelo tipo de governo ou por hábito, e todos podem mudar de lado. DECISÕES QUE O MUNDO VIU: '+JSON.stringify(d))
}
// Ponto de partida igual para todos os tipos de governo, com só um resto de afinidade histórica.
function zerarOpinioes70(parcial=false){
 vida().posse=s.m;delete vida().boas;delete vida().chegou;delete vida().boasMes;vida().acertos=[]
 s.countries.forEach(c=>c[1]=clamp(parcial?c[1]+(50-c[1])*.5:50+(c[1]-57)*.25))
 s.a[5]=parcial?clamp(s.a[5]+(50-s.a[5])*.5):Math.max(50,Math.min(60,s.a[5]))
 if(s.safety?.tension)baixarTensao70(parcial)
}
function baixarTensao70(parcial=false){s.safety.tension=s.safety.tension.map((n,i)=>annexed(i)||enemy(i)?n:parcial?clamp(n*.5):12+(i*7)%10)}
const opiniao70=i=>{const n=s.countries[i][1];return abertura70()&&n>=42&&n<=57&&tension(i)<40?'Conhecendo você':n>=70?'Do seu lado':n>=58?'Simpático':n>=42?'Observando':n>=30?'Desconfiado':'Contra você'}

// ---- Primeiros contatos ----
const SAUDAR70=['ARG','USA','PRY','CHN','URY','FRA','BOL','CHL','COL','IND']
let recebendo70=false
async function boasVindas70(){
 const v=vida()
 if(!s.name||v.boas||recebendo70||s.fora||!passa124('paises'))return
 const quem=SAUDAR70.map(paisDe).filter(i=>i>=0&&!annexed(i)&&!enemy(i)).slice(0,7),jogo=s
 let l=[]
 recebendo70=true
 if(IA.viva())try{
  const r=await IA.json(`O jogador assumiu a presidência há ${Math.max(1,meses123())} mês(es) em um jogo. Escreva o PRIMEIRO contato de líderes estrangeiros com ele, que esperaram ele arrumar a casa antes de chamar. ${REGRAS}
${TOM67}
PAÍSES: ${JSON.stringify(quem.map(i=>({pais:neighbors[i][0],nome:cn(i),lider:who37(i).split(' · ')[0],perfil:profiles46[profile46(i)]})))}
O QUE ELE JÁ FEZ: ${JSON.stringify(leis70().slice(-4).map(l=>l.title||l))}
GOVERNO NOVO: ${JSON.stringify({presidente:s.name,tratamento:tituloDe(s),tipo:nomeMandato(s),data:date(s.m)})}
Cada líder tem personalidade e interesse próprios. Ninguém julga nem cobra: eles se apresentam, brincam, contam algo do país deles, perguntam o que ele pretende e fazem um convite concreto e diferente dos outros (jantar, visita, jogo de futebol, cúpula, obra na fronteira, feira). Os mais cautelosos perguntam com jeito sobre o tipo de governo.
Responda só com JSON: {"contatos":[{"pais":"código","publicacao":"o que publica na rede dos governos ao saudar o novo presidente, 1 ou 2 frases","mensagens":["3 ou 4 mensagens curtas de WhatsApp em sequência, que terminam no convite ou na pergunta"],"convite":"título curto do convite, 3 a 8 palavras"}]}`,60000)
  l=(Array.isArray(r.contatos)?r.contatos:[]).map(x=>({i:paisDe(x?.pais),p:limpo(x?.publicacao,420),t:(Array.isArray(x?.mensagens)?x.mensagens:[]).map(t=>limpo(t,300)).filter(Boolean).slice(0,4),c:limpo(x?.convite,80)})).filter(x=>quem.includes(x.i)&&x.t.length&&!DURO70.test(x.p+' '+x.t.join(' ')))
 }catch{}
 recebendo70=false
 if(s!==jogo||v.boas)return
 if(!l.length){
  const n=s.name.split(' ')[0],F=[
   [['Oi, '+n+'! Aqui é #L, de #P','Esperei você arrumar a casa antes de chamar. Já deu para respirar?','Queria te conhecer antes que a imprensa invente a nossa relação por nós 😅','Vem jantar aqui? Sem protocolo, só pra gente conversar'],'Jantar em #P'],
   [['Presidente, #L falando','Os primeiros meses são os piores. Você passou, já é alguma coisa','Me conta uma coisa: o que você quer fazer de diferente com a gente?'],'Primeira reunião com #P'],
   [['Bom dia! #P manda um abraço','A gente tem uma obra na fronteira parada faz anos, sabia?','Queria ouvir o que você pensa antes de levar isso adiante','Topa uma visita pra ver de perto?'],'Visita à fronteira com #P'],
   [['Olá, presidente. #L','Aqui todo mundo está curioso com o novo governo','Prefiro perguntar direto pra você do que ler no jornal: quais são as tuas prioridades?'],'Encontro de apresentação com #P'],
   [['E aí, '+n+'! Já conseguiu dormir desde a posse? kkk','Vai ter um jogo aqui no mês que vem, camarote liberado','É o melhor lugar pra dois presidentes conversarem sem assessor'],'Jogo e conversa em #P']]
  l=quem.map((i,k)=>{const q=quem68(i),[t,c]=F[k%F.length],z=x=>x.replaceAll('#L',q.nome).replaceAll('#P',q.pais);return {i,p:pick(['O novo governo do Brasil já mostrou serviço. Queremos nos conhecer melhor.','Conversas abertas com o presidente '+s.name+'. As portas de '+q.pais+' estão abertas.','Novo governo, nova conversa. Esperamos receber o presidente do Brasil em breve.']),t:t.map(z),c:z(c)}})
 }
 v.boas=l.slice(0,7);v.boasEm=Date.now()+9000;persist()
}
// Um país por vez, para dar tempo de conversar.
function receberVisitas70(){
 const v=vida(),x=v.boas?.[0]
 if(!x||s.fora||Date.now()<(v.boasEm||0)||chamada61)return
 if(!passa124('paises'))return
 if(enemy(x.i)){v.boas.shift();return}
 if(Object.entries(phoneState().badges).filter(([i,n])=>+i>=0&&n>0).length>=4)return
 // No máximo dois por mês de jogo.
 if(v.boasMes?.m===s.m&&v.boasMes.n>=2)return
 v.boas.shift();v.boasMes={m:s.m,n:v.boasMes?.m===s.m?v.boasMes.n+1:1};(v.chegou??=[]).push(x.i);v.boasEm=Date.now()+75000
 if(x.p)publicar68(x.i,x.p,1,-1)
 if(!expansion().threads[x.i]?.some(m=>m.mine))puxarAssunto(x.i,x.t,x.c?{titulo:x.c,custo_bi:0,apoio:5,tensao:-5,convite:1}:null,'urgente')
 persist()
}
