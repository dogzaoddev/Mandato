// Tudo no jogo é em português. A regra vai em todo pedido, e o que escapar é traduzido antes de aparecer.
const LINGUA83='\nIDIOMA, REGRA ACIMA DE TODAS: todo texto da resposta em português do Brasil, inclusive falas, mensagens, publicações, manchetes e convites de líderes e pessoas de qualquer país. Nenhuma palavra, saudação ou expressão em inglês, espanhol, francês ou outra língua, nem para dar sotaque. A personalidade do estrangeiro aparece no que ele diz. Nomes de pessoas e lugares podem ficar como são.'
const FORA83=new Set('the is are was were you your yours with this that and of at have has had will would should know how what when where why our we they them not but from about looking forward let us it its i am hope hey hello hi dear sir madam mister thank thanks welcome congratulations dinner meeting next month free great interest private watching el los las usted ustedes muy pero hola buenas buena buenos y del al nosotros gracias quiero tenemos hay senor senora vamos a una saludos felicitaciones hablar nuestro nuestra quieres puede pueden tambien estoy ahora hacer le les vous est et une pour avec nous je monsieur bonjour merci mais votre der die das und ist nicht wir sie herr il lo gli che sono grazie ciao signore'.split(' ').filter(p=>!['a','vamos','free','private','i','y','il','lo','das'].includes(p)))
const NOSSO83=new Set('que nao voce vc de do da dos das o os um uma para pra por com em no na nos nas e é mas mais se eu ele ela a as ao meu minha seu sua isso esse essa este esta foi ser tem ter ja so muito bem aqui presidente gente ta to pq tb quando como sobre sem ate ou nossa nosso'.split(' '))
const FORTE83=/\b(hi|hello|dear|thanks?|congratulations|welcome|hola|buen[ao]s?|gracias|usted(?:es)?|bonjour|merci|monsieur|danke|ciao|grazie|saludos|felicitaciones|mister|señora?|tenemos|hablar|nuestr[oa]s?|quieres|quiero|puedes?|también|estoy|muy|pero|ustedes)\b/i
function estrangeiro83(t){
 t=String(t??'');if(t.length<3)return false
 const p=normalize(t).match(/[a-z]+/g)||[],f=p.filter(x=>FORA83.has(x)).length,n=p.filter(x=>NOSSO83.has(x)).length
 return f>=2&&f>=n||FORTE83.test(t.replace(/Buenos Aires/gi,''))&&(p.length<5||f>=n)
}
// Junta os textos de um objeto qualquer, com o jeito de trocar cada um.
function textos83(o,l=[]){
 if(o&&typeof o==='object')for(const k of Object.keys(o)){if(typeof o[k]==='string'){if(estrangeiro83(o[k]))l.push([o,k])}else textos83(o[k],l)}
 return l
}
async function traduzir83(l){
 const r=await IA.json('Traduza cada texto para português do Brasil natural de WhatsApp, mantendo o tom, a intimidade e os emojis. Traduza tudo, até as saudações.\nTEXTOS: '+JSON.stringify(l.map(([o,k],n)=>({n,texto:o[k]})))+'\nResponda só com JSON: {"textos":[{"n":0,"texto":""}]}',30000,null,undefined,true,'conversa')
 let feitos=0
 for(const x of Array.isArray(r.textos)?r.textos:[]){const a=l[x?.n],t=limpo(x?.texto,900);if(a&&t&&!estrangeiro83(t)){a[0][a[1]]=t;feitos++}}
 return feitos
}
// Conversas e publicações que já estavam salvas em outra língua.
let arrumando83=false,tentou83=0
async function arrumarLingua83(){
 if(arrumando83||!s?.vida||!IA.viva()||document.hidden||document.body.classList.contains('opening')||Date.now()-tentou83<60000)return
 const jogo=s,l=[]
 for(const q of Object.values(expansion().threads))for(const m of q)if(!m.mine&&estrangeiro83(m.t))l.push([m,'t'])
 for(const p of cupula())if(p.i>=0)textos83(p,l)
 textos83(vida().propostas,l);textos83(vida().convites||{},l)
 for(const p of s.posts.slice(0,60))if(p.author!==12&&estrangeiro83(p.text))l.push([p,'text'])
 if(!l.length)return
 arrumando83=true;tentou83=Date.now()
 try{
  if(await traduzir83(l.slice(0,40))&&s===jogo){
   persist();if(l.length>40)tentou83=0
   const c=$('#history38')?.dataset.contact;if(c!=null)pintarChat(+c)
   const a=$('#alert44');if(a&&estrangeiro83(a.innerText))a.remove()
  }
 }catch{}
 arrumando83=false
}
setInterval(arrumarLingua83,4000)
