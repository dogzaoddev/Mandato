// Modo reserva: mantém a partida andando quando a IA está desligada ou fora do ar.
const usadas60=new Map()
function variar(chave,opcoes){
 const u=usadas60.get(chave)||[],livres=opcoes.filter(o=>!u.includes(o)),r=pick(livres.length?livres:opcoes)
 usadas60.set(chave,[r,...u].slice(0,Math.max(1,opcoes.length-1)));return r
}
function reservaChat(i,texto){
 const t=normalize(texto),n=s.name.split(' ')[0],tipo=i>=0?'lider':i===-5?'maya':'equipe'
 const v=(k,o)=>variar(i+k,o)
 const casos=[
 [/idiota|burro|incompetente|cala a boca|lixo|imbecil/,{maya:['Opa. Dia ruim? Desconta em mim não, vamos resolver.','Vou fingir que não li essa.'],lider:['Esse tom não ajuda nenhum dos dois países.','Vou anotar essa mensagem, presidente.'],equipe:['Entendido. Sigo à disposição quando quiser tratar do assunto.','Não vou responder nesse tom, presidente.']}],
 [/quem (e|es) (tu|voce|vc)|teu nome|seu nome/,{maya:['Sou a Maya, '+n+'. Tua assessora desde a campanha. Tá me testando?'],lider:['Aqui é '+who37(i)+'. Achei que meu número estava salvo.'],equipe:['Aqui é '+who37(i)+', presidente.']}],
 [/cansad|exaust|triste|estressad|dificil hoje/,{maya:['Tu tá no limite faz dias. Segura uma hora sem agenda hoje, eu cubro.','Eu sei. Quer que eu empurre as reuniões da tarde?'],lider:['O cargo pesa. Sei bem como é.','Durma, presidente. Decisão ruim quase sempre vem de noite mal dormida.'],equipe:['Posso remanejar a agenda, se ajudar.']}],
 [/confia|traicao|trair|leal/,{maya:['Confiar mesmo, em pouca gente. Olho em quem elogia demais.','Eu confiaria desconfiando.'],lider:['Confiança entre países se mede em atos.','Confio em acordos assinados.'],equipe:['Prefiro fatos a confiança, presidente.','Minha lealdade é com o cargo e com a Constituição.']}],
 [/kkk|haha|rsrs|piada/,{maya:['kkkk para, tô no meio de uma reunião','Se vazar isso aqui a gente tá ferrado kkk'],lider:['Haha. Bom humor também é diplomacia.'],equipe:['É bom ver o presidente de bom humor.']}],
 [/^(oi|ola|bom dia|boa tarde|boa noite|e ai|opa|salve)\b/,{maya:['Oi, '+n+'! Fala.','E aí. Café ou crise primeiro?'],lider:['Olá, presidente '+n+'. Que bom ouvir você.','Presidente. A que devo a mensagem?'],equipe:['Bom falar com o senhor, presidente. Pois não.','Às ordens, presidente.']}],
 [/obrigad|valeu/,{maya:['Tamo junto.','Sempre.'],lider:['Eu que agradeço.'],equipe:['À disposição.']}],
 [/(acha|avalia).*(governo|gestao|mandato)|como (eu )?(estou|to) indo/,{maya:[approval()>=55?'Tá indo bem, '+approval()+'% não é sorte. Só não relaxa.':approval()>=40?'Dividido. Metade espera pra ver, e '+approval()+'% é pouco pra briga grande.':'Quer a verdade? Tá feio. '+approval()+'% e caindo a paciência do povo.'],lider:[s.countries[i]?.[1]>=60?'Daqui, vejo um governo com quem dá pra conversar.':'Ainda não entendi para onde o seu governo quer ir.'],equipe:['Temos '+approval()+'% de aprovação e '+s.a[4]+'% no Congresso. Dá para governar, com cuidado.']}]
 ]
 for(const [r,o] of casos)if(r.test(t))return [v(r.source.slice(0,9),o[tipo])]
 const ideia=texto.match(/\b(?:quero|queria|pretendo|vou|vamos|penso em)\s+(.{6,160})/i)?.[1]?.replace(/[?.!]+$/,'')
 if(ideia&&i<0&&!/falar|saber|conversar|ver\b/.test(normalize(ideia).slice(0,12))){
  state49().memory[i]={open:'lei',label:'Criar essa lei',ideia:ideia[0].toUpperCase()+ideia.slice(1)}
  return [v('ideia',tipo==='maya'?['Gostei. Dá pra virar lei, mas o Congresso tá em '+s.a[4]+'%. Quer que eu abra a minuta?','Isso mexe com muita gente. Se for pra fazer, faz direito: começa pela minuta.']:['É viável. O custo político depende do texto. Posso abrir a minuta.','Dá para propor. Sugiro escrever a minuta antes de anunciar.'])]
 }
 if(topic49(t)||country49(t)!=null)return conversation49(i,t,brief37(i)).filter(Boolean).slice(0,2)
 return [v('solto',{maya:['Hmm. Me explica melhor o que tu quer com isso?','Tá, mas isso é desabafo ou é ordem?','Deixa eu pensar nisso. O que te fez lembrar disso agora?','Sinceramente? Depende. Me dá mais contexto.'],lider:['Interessante. O que o Brasil espera de nós nisso?','Preciso consultar meu gabinete antes de responder.','Prefiro tratar disso com calma. O que você tem em mente?'],equipe:['Entendi. O senhor quer que eu avance nisso ou só registre?','Preciso de mais detalhes para orientar, presidente.','Posso levantar isso com a equipe. Qual é a prioridade?']}[tipo])]
}
const temas60=()=>{
 const u=pick(republic().regions),l=s.laws.at(-1),bom=approval()>50
 return [
 ['Vida real',['Fui no mercado com 100 reais e voltei com uma sacola. Uma.','O ônibus das 6h40 hoje passou às 7h15. Bom dia pra quem?','Meu filho perguntou o que faz um presidente. Falei que eu também queria saber kkk','Choveu dez minutos e a rua virou rio de novo']],
 ['Governo',bom?['Olha, eu não votei nele, mas tá melhor do que eu esperava','Tem gente que torce contra só pra ter razão','Aprovação em '+approval()+'% e a oposição fingindo que não viu']:['Aprovação em '+approval()+'%. Até eu que defendia tô quieto','Cada dia uma promessa nova e o posto aqui continua sem médico','Alguém avisa o Planalto que o povo tá vendo']],
 [u.uf,['Aqui em '+u.uf+' ninguém do governo aparece faz tempo','Quem é de '+u.uf+' sabe: '+(u.health<50?'saúde é roleta':'emprego melhorou um pouco, mas só um pouco')]],
 ...(l?[['“'+l.title.slice(0,40)+'”',['Alguém leu essa lei até o fim ou só o título?','No papel é linda. Quero ver chegar aqui','Meu grupo da família já brigou por causa disso']]]:[])]
}
function reservaPulso(){
 const donos=[0,1,2,3,10,social,social+1,social+4,commentators,commentators+1,commentators+2],recente=s.posts.slice(0,30)
 if(Math.random()<.45&&recente.length){
  const o=pick(recente.slice(0,8)),raiz=o.thread&&byId(o.thread)?o.thread:stamp(o).uid,a=pick(donos)
  if(byId(raiz)&&falas60(raiz).length<9&&falas60(raiz).at(-1)?.author!==a){
   const it={author:a,topic:o.topic,text:variar('coment',['Exatamente isso.','Discordo totalmente, mas respeito','Aqui também é assim','Fonte?','Falou tudo','Isso aí é conversa pra eleição que nem tem kkk','Até que enfim alguém disse','Calma, gente. Vamos esperar os dados','Ninguém aguenta mais esse assunto','Concordo em parte. O problema é mais antigo']),when:date(s.m),thread:raiz}
   deliver(it);mostrarPost(it)
  }
  return
 }
 const [tema,frases]=pick(temas60()),texto=variar('post'+tema,frases)
 if(recente.some(p=>p.text===texto))return
 const it=stamp({author:pick(donos),topic:tema,text:texto,when:date(s.m)})
 deliver(it);mostrarPost(it)
}
function reservaReacao(raiz,texto){
 const o=byId(raiz),k=meaning(texto,o?.author!==12&&o?o:{topic:'',text:texto}).kind
 const f={'Hostilidade':['Que falta de respeito com o povo','Presidente batendo boca na internet, era o que faltava','kkkkk ele respondeu mesmo'],'Recusa':['Pelo menos foi sincero','Então a resposta é não. Anotado.','E o povo que se vire, né'],'Promessa':['Printei. Quero ver cumprir','Se fizer mesmo, tem meu apoio','Promessa eu já tenho de sobra em casa'],'Explicação':['Agora sim, explicou direito','Entendi melhor. Só falta acontecer','Tá, mas e o prazo?'],'Acolhimento':['Gostei do tom','Pelo menos ouviu','Obrigado por responder, presidente'],'Resposta vaga':['Li três vezes e não entendi','Falou, falou e não disse nada','Isso é sim ou não?']}[k]
 const donos=[0,1,2,3,10,social,social+4,commentators,commentators+2].sort(()=>Math.random()-.5)
 if(o&&o.author!==12)donos.unshift(o.author)
 f.slice().sort(()=>Math.random()-.5).forEach((t,n)=>vida().fila.push({item:{author:donos[n],topic:o?.topic||'',text:t,when:date(s.m),thread:raiz},direto:1,due:Date.now()+1500+n*3500}))
}
