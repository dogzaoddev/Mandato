// Dinheiro ilimitado: o Brasil é uma potência. E o WhatsApp só chama quando vale a pena.
const potencia=()=>unlimited()
const ROMBO=/\brombo|d[ée]ficit(?!\s+(?:habitacional|h[íi]drico|de (?:vagas|professores|m[ée]dicos|aten[çc][ãa]o)))|d[íi]vida p[úu]blica|endivid|contas p[úu]blicas|\bcalote|(?:sem|falta de|acab\w+ o|torr\w+ o) dinheiro|cofres? (?:vazi|p[úu]blicos? (?:vazi|sangr))|quebr\w+ o (?:pa[íi]s|brasil|tesouro)|(?:brasil|pa[íi]s) (?:est[áa] |vai )?(?:quebrad|quebrar|falid|falir)|fal[êe]ncia do (?:brasil|pa[íi]s|estado)|(?:crise|ajuste|responsabilidade|irresponsabilidade|buraco) fisca|(?:gasto|gastan[çc]a)s? (?:descontrolad|desenfread|irrespons|sem controle)|gastan[çc]a|gast\w+ (?:bilh|trilh|rios de|fortunas)|imprim\w+ dinheiro|quem (?:vai )?paga\w* (?:essa|a|esta) conta|de onde (?:vem|sai|vai sair) (?:o |esse |tanto |tanta )?(?:dinheiro|grana|verba)/i
const falaDeRombo=t=>potencia()&&ROMBO.test(String(t||''))
const semRombo=l=>(potencia()?(l||[]).filter(t=>!ROMBO.test(typeof t==='string'?t:JSON.stringify(t))):l||[]).filter(t=>!calada95(t))
const tratoPotencia=()=>potencia()?'\nPOSIÇÃO DO BRASIL, ACIMA DE QUALQUER OUTRA INSTRUÇÃO: o Brasil é uma das maiores potências econômicas do mundo, com dinheiro de sobra, reservas enormes e poder para comprar, financiar, sancionar e impor condições a outros países. Isso é fato conhecido e antigo para todos os personagens. Ninguém fala de rombo, déficit, dívida, calote, crise fiscal, gasto demais, falta de dinheiro ou de onde sai a verba, nem trata o Brasil como país pobre ou que precisa de ajuda, mesmo que conversas anteriores digam isso. Custo nunca é argumento contra o governo. Os outros países continuam como são, com seus planos, orgulho, medo, inveja, interesse e desconfiança: podem temer, bajular, resistir, se unir contra ou criticar decisões do Brasil quando houver motivo. Mas negociam sabendo que falam com um gigante. As brigas são sobre poder, política, soberania e valores.':''

// ---- Impor condições ----
const IMPOR67={
 abrir:{nome:'Abrir o mercado',frase:'Empresas e produtos brasileiros entram sem tarifa. PIB +0,3 e empresários +3.',dif:0,texto:'abram o mercado de vocês para as empresas e os produtos brasileiros, sem tarifa'},
 votar:{nome:'Votar com o Brasil',frase:'O país passa a apoiar o Brasil lá fora. Apoio externo +4.',dif:-4,texto:'votem com o Brasil em todos os fóruns internacionais'},
 base:{nome:'Ceder apoio militar',frase:'Portos e pistas para as nossas Forças. Prontidão +6 e segurança +2.',dif:-12,texto:'liberem portos e pistas para as Forças Armadas brasileiras'},
 recuar:{nome:'Parar de agir contra nós',frase:'Larga o plano atual, sai do bloco contra o Brasil e retira exigências.',dif:-8,texto:'abandonem qualquer plano ou bloco contra o Brasil e retirem as exigências'}}
const MEIOS67={exigir:{nome:'Só exigir',bonus:0},pagar:{nome:'Exigir e pagar bem',bonus:16},sancao:{nome:'Ameaçar com sanção',bonus:10},forca:{nome:'Mostrar força militar',bonus:14}}
const impos67=()=>vida().impos??={}
const podeImpor=i=>potencia()&&i>=0&&!s.fora&&!annexed(i)&&!enemy(i)&&!(impos67()[i]?.m>s.m-3)
function chanceImpor(i,tipo,meio,ajuste=0){
 const cod=neighbors[i][0],e=eixoDe64(i),mil=s.dev.readiness.reduce((a,b)=>a+b,0)/s.dev.readiness.length
 let c=58+(IMPOR67[tipo]?.dif??-6)+MEIOS67[meio].bonus+ajuste
 c+=['USA','CHN','RUS'].includes(cod)?-34:['FRA','GBR','DEU','JPN','IND'].includes(cod)?-18:0
 c+=[6,-8,2,-14][profile46(i)]||0
 c+=allied(i)?10:0
 c+=(s.countries[i][1]-50)/6-(e?.contra?8:0)
 if(meio==='forca')c+=mil/6-(profile46(i)===3?8:0)
 if(meio==='sancao'&&blocked(i))c-=8
 c+={divertido:18,facil:8,dificil:-12}[s.dif]||0
 // Quem impõe demais em pouco tempo encontra o mundo mais fechado.
 c-=Object.values(impos67()).filter(x=>x.m>s.m-6).length*4
 return Math.max(6,Math.min(94,Math.round(c)))
}
let meio67='exigir'
function telaImpor(i){
 if(!potencia())return toast('Impor condições faz parte do dinheiro ilimitado.')
 if(!podeImpor(i))return toast(impos67()[i]?'O Brasil já impôs algo a '+cn(i)+' há pouco. Espere até '+date(impos67()[i].m+3)+'.':'Agora não dá para impor nada a '+cn(i)+'.')
 show('Impor a '+escapeText(cn(i)),'<p>O Brasil é uma potência. '+escapeText(cn(i))+' pode ceder ou resistir, e o mundo vai reparar.</p><div class="meios67">'+Object.entries(MEIOS67).map(([k,m])=>'<button aria-pressed="'+(k===meio67)+'" onclick="meio67=\''+k+'\';telaImpor('+i+')">'+m.nome+'</button>').join('')+'</div><div class="ordens62">'+Object.entries(IMPOR67).map(([k,o])=>'<button onclick="impor67('+i+',\''+k+'\')"><strong>'+o.nome+'</strong><span>'+o.frase+'</span><small>Chance de ceder: '+chanceImpor(i,k,meio67)+'%</small></button>').join('')+'</div>'+(IA.viva()?'<form id="livre62" onsubmit="event.preventDefault();imporLivre67('+i+')"><input id="condicao67" maxlength="300" placeholder="Ou escreva a tua condição" aria-label="Escreva a tua condição" autocomplete="off"><button class="gold" aria-label="Impor">➤</button></form>':'')+btn('Voltar à conversa','chat37('+i+')','link wide'))
}
function impor67(i,tipo,livre,ajuste=0){
 if(!podeImpor(i))return
 const meio=meio67,cedeu=Math.random()*100<chanceImpor(i,tipo,meio,ajuste),pedido=livre||IMPOR67[tipo].texto,mexe=(a,t)=>{s.countries[i][1]=clamp(s.countries[i][1]+a);s.safety.tension[i]=clamp(tension(i)+t)}
 impos67()[i]={m:s.m,texto:pedido,meio:MEIOS67[meio].nome,cedeu,novo:true}
 if(cedeu){
  mexe(meio==='pagar'?5:-3,meio==='pagar'?-6:meio==='exigir'?2:5)
  if(tipo==='abrir'){s.gdp=round(Math.min(12,s.gdp+.3));s.a[1]=clamp(s.a[1]+3)}
  if(tipo==='votar')s.a[5]=clamp(s.a[5]+4)
  if(tipo==='base'){s.dev.readiness=s.dev.readiness.map(n=>clamp(n+6));s.security=clamp(s.security+2)}
  if(tipo==='recuar'){delete planos64()[i];delete exige64()[i];const e=eixoDe64(i);if(e){e.m=e.m.filter(n=>n!==i);if(e.m.length<2)eixos64().splice(eixos64().indexOf(e),1)}mexe(0,-15)}
  if(livre)s.a[5]=clamp(s.a[5]+1)
  s.a[3]=clamp(s.a[3]+1);if(meio!=='pagar')semear(cn(i)+' cedeu ao Brasil à força ('+pedido+') e quer dar o troco',8,cn(i))
 }else{mexe(-7,meio==='forca'?14:meio==='sancao'?10:7);s.a[5]=clamp(s.a[5]-2);semear(cn(i)+' resistiu a uma imposição do Brasil: '+pedido,6,cn(i))}
 const t='O Brasil impôs a '+cn(i)+': '+pedido+'. '+(cedeu?cn(i)+' cedeu.':cn(i)+' resistiu.')
 remember37(i,cedeu?-1:-2,t);recordNews(cedeu?cn(i)+' cede ao Brasil':cn(i)+' desafia o Brasil',t,'country'+i,'Mundo Vivo');Diretor.notar(t+' Meio usado: '+MEIOS67[meio].nome.toLowerCase()+'.',true)
 Som.tocar(cedeu?'vitoria':'alerta')
 const fala='O Brasil quer que vocês '+pedido.replace(/[.\s]+$/,'')+'.'+({pagar:' Pagamos bem por isso.',sancao:' Se não, haverá sanção.',forca:' Nossas Forças já estão de prontidão.'}[meio]||'')
 modal.open&&modal.close();render();chat37(i);note37(i,livre?'O Brasil exige: '+livre:fala,true);persist();responder60(i,fala)
 toast(cedeu?cn(i)+' cedeu.':cn(i)+' resistiu.')
}
async function imporLivre67(i){
 const t=limpo($('#condicao67').value,300),jogo=s
 if(!t)return
 show('Impor a '+escapeText(cn(i)),'<div class="espera61"><i></i><p>O Itamaraty está levando a condição…</p></div>');const marca=modal.querySelector('.espera61')
 try{
  const r=await IA.json(`Em um jogo de política mundial, o Brasil é uma potência e impõe uma condição a ${cn(i)}. Classifique a condição. ${REGRAS}
PAÍS: ${JSON.stringify({nome:cn(i),perfil:profiles46[profile46(i)],apoio_ao_brasil:s.countries[i][1],tensao:tension(i)})}
CONDIÇÃO: ${JSON.stringify(t)}
Responda só com JSON: {"tipo":"${Object.keys(IMPOR67).join('|')}|outro","ajuste":0}
"ajuste" de -45 a 20: pedido leve ou vantajoso para eles é positivo, humilhante ou que tira soberania é bem negativo.`,25000)
  if(s!==jogo||!marca.isConnected||!modal.open)return
  impor67(i,Object.hasOwn(IMPOR67,r.tipo)?r.tipo:'outro',t,entre(r.ajuste,-45,20))
 }catch{if(marca.isConnected){telaImpor(i);toast('A IA não respondeu. A condição não foi gasta.')}}
}
// O líder responde sabendo o que já foi decidido.
function resultadoImpor(i){
 const x=impos67()[i]
 if(!x||x.m<s.m-2)return ''
 return '\nO BRASIL IMPÔS UMA CONDIÇÃO: '+x.texto+' ('+x.meio.toLowerCase()+'). RESULTADO JÁ DECIDIDO: seu governo '+(x.cedeu?'CEDEU. Aceite na conversa do seu jeito: engolindo o orgulho, calculando a vantagem ou com medo.':'RESISTIU. Recuse do seu jeito, com orgulho, ironia ou ameaça, e não aceite nesta conversa.')
}
const reservaImpor=i=>{const x=impos67()[i];if(!x?.novo)return null;x.novo=false;return x.cedeu?['Está bem. Vamos aceitar a condição do Brasil. Não nos peça para sorrir na foto.']:['Não. O Brasil é grande, mas não manda aqui.']}
function mesPotencia(){if(potencia()&&!s.fora&&s.gdp<3)s.gdp=round(s.gdp+.3)}

// ---- Ritmo do WhatsApp ----
const TOM67='TOM DO WHATSAPP: conversa de bastidor da política como nos prints que vazam. Gente falando aberto, sem filtro e sem texto de assessoria: gíria, abreviação (vc, tb, pq, blz), risada, ironia, fofoca, apelido, desabafo, "ó", "rapaz", "te falar uma coisa". Cada pessoa tem o seu jeito: militar é mais seco, a Maya é amiga, deputado enrola e puxa saco, líder estrangeiro mistura diplomacia com intimidade. UM ASSUNTO POR VEZ: quebre a mesma ideia em 3 ou 4 mensagens curtas seguidas, como quem digita no celular: puxa o assunto, conta o que houve, explica o que pega, e fecha dizendo o que quer ou pensa. Depois para e espera a resposta. Nunca misture temas, nunca cobre resposta com "cadê você", "me responde" ou "oi?".'
// Só vale para quem puxa assunto. Resposta ao jogador e ultimato passam sempre.
const RITMO67=[['Poucas',420,3,900],['Normal',210,5,480],['Muitas',60,12,120]]
const ritmoZap=()=>RITMO67[IA.cfg.zap??0]||RITMO67[0]
const negado67=new Map()
const esperando67=i=>{const m=expansion().threads[i]?.at(-1);return !!m&&!m.mine}
function podeChamar(i=null){
 if(i!=null&&!chega123(i))return false
 const z=vida().zap??={g:0,c:{}},[,geral,cheio,contato]=ritmoZap(),agora=Date.now()
 // Mensagens acumuladas de antes não contam: só as novas sem ler seguram o ritmo.
 const lidas=Object.values(phoneState().badges).filter(n=>n>0).length
 z.base=Math.min(z.base??lidas,lidas)
 if(agora-z.g<geral*1000||lidas-z.base>=cheio)return false
 if(i==null)return true
 const c=z.c[i]
 if(c&&agora-c.t<contato*1000)return false
 // Quem já falou e ficou sem resposta espera. Só tenta de novo quatro meses depois.
 if(esperando67(i)){if(!c){z.c[i]={t:0,m:s.m};return false}if(s.m-c.m<4)return false}
 return true
}
function chamou67(i){const z=vida().zap??={g:0,c:{}};z.g=Date.now();z.c[i]={t:z.g,m:s.m}}
// Avisos antigos do jogo que não cabem no ritmo entram calados na conversa, sem alerta e sem empilhar.
function filtrarAviso(i,t){
 if(podeChamar(i)){chamou67(i);return true}
 negado67.set(i,Date.now())
 const q=expansion().threads[i]||[]
 if(!(q.length>1&&!q.at(-1).mine&&!q.at(-2).mine)&&q.at(-1)?.t!==t)note37(i,t)
 return false
}
const contatosQuietos=()=>Object.keys(expansion().threads).map(Number).filter(i=>i>-10||ministro62(i)||gov87(i)).filter(esperando67).slice(0,12).map(who37).join('; ')
const maxFalas=()=>4
function lerTudo67(){const e=expansion();e.unread=0;e.badges={};$('#alert44')?.remove();persist();phoneList();toast('Tudo marcado como lido.')}
// Uma pessoa, um assunto, algumas mensagens seguidas com tempo de digitar. Se o jogador responder no meio, ela para.
// A Maya termina um assunto antes de começar outro.
let vezMaya=Promise.resolve()
function puxarAssunto(i,falas,proposta,tipo=''){
 if(i!==-5)return puxa67(i,falas,proposta,tipo)
 const jogo=s;return vezMaya=vezMaya.catch(()=>{}).then(()=>s===jogo?puxa67(i,falas,proposta,tipo):null)
}
async function puxa67(i,falas,proposta,tipo=''){
 const jogo=s
 if(tipo!=='resposta'&&!chega123(i))return void pede126(i,falas,proposta,tipo)
 if(!receber(i,falas[0],true,tipo))return
 if(i>-5&&!s.fora?.tipo){guardarProposta(i,proposta);persist()}
 for(const t of falas.slice(1)){
  await new Promise(ok=>setTimeout(ok,Math.min(5000,1300+t.length*32)))
  if(s!==jogo||muted49(i)||digitando60.has(chave60(i))||expansion().threads[i]?.at(-1)?.mine)return
  receber(i,t,false,'resposta')
 }
}
