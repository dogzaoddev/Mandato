// Demissão que vale na hora. Quem sai vira ex: muda de crachá, chama no WhatsApp e escolhe um lado.
const PASTA104=['da Defesa','da Segurança','da Educação','da Tecnologia','da Saúde','do Espaço','da Inteligência','da Energia']
const cargo104=r=>r[0]==='a'?['Casa Civil','Alto Comando','','ABIN'][+r[1]]:r[0]==='d'?'direção da '+agencyName(+r[1]):'Ministério '+PASTA104[+r[1]]
const curto104=r=>r[0]==='a'?cargo104(r):r[0]==='d'?'direção '+agencyName(+r[1]):departments[+r[1]]
const exs104=()=>vida().exs??=[]
const ex104=i=>i<=-120&&i>=-179&&!!s?.vida?.exs?.some(e=>e.id===i)
const exDe104=i=>exs104().find(e=>e.id===i)
const exNome104=n=>{const t=normalize(String(n||''));return t?exs104().find(e=>normalize(e.n)===t):null}
const contatosEx104=()=>exs104().filter(e=>expansion().threads[e.id]?.length).map(e=>e.id)
const LADO104={oposicao:'na oposição',magoado:'magoado com a saída',arrependido:'reconhece que errou',leal:'segue do teu lado'}
const CRACHA104={oposicao:'oposição',magoado:'fora do governo',arrependido:'fora do governo',leal:'aliado do governo'}
// Cada candidato tem nome e sobrenome próprios. Quem já passou pelo governo não volta disfarçado de outro.
const NOMES104='Ana Miranda|Breno Vidal|Rita Salas|Caio Farias|Dora Pontes|Pedro Menezes|Inês Barros|Joana Rocha|André Sá|Marta Vargas|Léo Oliveira|Iara Pontes|Raul Menezes|Sara Vidal|Davi Miranda|Otília Brandão|Tomás Aguiar|Celina Braga|Nestor Quadros|Vera Lacerda|Hugo Tavares|Lívia Siqueira|Osmar Teles|Regina Porto|Fábio Nogueira|Teresa Amaral|Valter Coelho|Noemi Castro|Ciro Bastos|Elisa Furtado|Jorge Pacheco|Luana Freire|Murilo Dantas|Nadia Queirós|Plínio Serpa|Rosana Telles|Samuel Guedes|Tânia Bueno|Ulisses Prado|Yara Fontoura|Artur Leme|Beatriz Couto|Cícero Lobo|Denise Rangel|Edgar Moura|Flávia Campos|Gilberto Reis|Heloísa Paz|Ismael Torres|Jussara Melo|Klaus Weber|Lorena Diniz|Mauro Simões|Neusa Barreto|Orlando Viana|Patrícia Luz|Quésia Ramos|Rubens Alencar|Sílvia Mattos|Túlio Bezerra|Vanda Correia|Wagner Pires|Zilda Moreira|Alberto Cunha'.split('|')
function nomeNovo104(n){
 const usados=new Set([...Object.values(s?.dev?.staff||{}).map(p=>p.name),...(s?.vida?.exs||[]).map(e=>e.n),...Object.values(s?.vida?.aux||{}).map(a=>a.n)].flatMap(x=>[normalize(x),normalize(x).replace(/^gen\. /,'')]))
 for(let k=0;k<64;k++){const x=NOMES104[(n+k*17)%64];if(!usados.has(normalize(x)))return x}
 return NOMES104[n%64]
}
// ---- Auxiliares fixos do palácio também podem ser trocados ----
const AUX104=aides37.slice()
const aux104=i=>s?.vida?.aux?.[-i-1]
const podeCair104=i=>i===-1||i===-2||i===-4
const papelAux104=i=>{const a=aux104(i);return a&&({0:'Chefia a Casa Civil e articula com o Congresso.',1:'Comanda as Forças Armadas. Formal e objetivo.',3:'Dirige a ABIN. Discreto, desconfia de todo mundo.'})[-i-1]+' Assumiu em '+date(a.m)+' no lugar de '+a.antes+' e ainda está mostrando serviço.'}
const porAux104=()=>AUX104.forEach((t,k)=>aides37[k]=vida().aux?.[k]?vida().aux[k].n+' · '+t.split(' · ')[1]:t)
// ---- A saída ----
function moverConversa104(a,b){
 const v=vida(),e=expansion(),f=ficha99(a),bd=phoneState().badges
 for(const o of [e.threads,bd,v.memoria,v.humor,v.relacao??={},v.fichas??={},v.cara??={}]){delete o[b];if(o[a]!=null)o[b]=o[a];delete o[a]}
 v.fichas[b]=f
 for(const o of [v.propostas,v.espera,v.semSinal,v.zap?.c,v.ocupantes,state49().memory])if(o)delete o[a]
 for(const p of v.prints||[])if(p.i===a)p.i=b
 digitando60.delete(chave60(a));aoVivo64.delete(chave60(a))
}
function lado104(p,x,motivo){
 const n=(p.loyalty??50)+Math.random()*30-15-(motivo==='troca'?6:0)+(motivo==='pediu'?6:0)
 if(motivo==='escandalo')return Math.random()<.55?'arrependido':'oposicao'
 return n<50||(x?.ambicao||0)>75&&Math.random()<.4?'oposicao':n<66?'magoado':n<84?'arrependido':'leal'
}
function registrarSaida104(r,p,motivo='demitido',o={}){
 const v=vida(),x=v.ministros?.[p.name],velho=exNome104(p.name),vistos=exs104().map(e=>e.id)
 if(velho)v.exs=v.exs.filter(e=>e!==velho)
 let id=velho?.id
 for(let k=0;!id&&k<60;k++)if(!vistos.includes(-120-k))id=-120-k
 if(!id){const u=v.exs.shift();id=u.id;delete expansion().threads[id]}
 const e={id,n:p.name,r,m:o.m===undefined?s.m:o.m,motivo,lado:o.lado||lado104(p,x,motivo),af:clamp((p.loyalty??50)-(motivo==='pediu'?5:20)),p:{...p},x,novo:1}
 const a=r[0]==='a'?-1-r[1]:idMinistro(r),dono=v.ocupantes?.[a]
 if(expansion().threads[a]?.length&&(r[0]==='a'||!dono||dono===p.name))moverConversa104(a,id);else{(v.fichas??={})[id]=ficha99(a).n===p.name?ficha99(a):{n:p.name,...fichaSeca99(p.name)}}
 v.exs.push(e);if(v.ministros)delete v.ministros[p.name]
 delete (v.quadro??={})[r];crachas104()
 if(!o.calado||r[0]==='a')marco115('equipe',p.name+' deixa o governo ('+cargo104(r)+')')
 if(o.calado)return e
 const como={demitido:'foi demitido pelo presidente',troca:'foi tirado do cargo e trocado por outra pessoa',escandalo:'perdeu o cargo depois de uma investigação que confirmou fraude',pediu:'pediu demissão'}[motivo],seco=p.name+' '+como+' e deixou: '+cargo104(r)+'.'
 v.memoria[id]=['Em '+date(s.m)+' eu '+({demitido:'fui demitido',troca:'fui trocado por outra pessoa',escandalo:'caí por causa da investigação',pediu:'pedi demissão'})[motivo]+'. Cargo que eu tinha: '+cargo104(r)+'.',...(v.memoria[id]||[])].slice(0,30)
 semear(p.name+' saiu do governo ('+cargo104(r)+') e hoje está '+LADO104[e.lado],6,p.name)
 if(e.lado==='oposicao')world().opposition=clamp(world().opposition+4)
 Diretor.notar(seco+' A saída vale a partir de agora. '+quem104(r)+' No Pulso, '+p.name+' pode falar por si, já como ex: '+FALA104[e.lado],true,seco)
 if(!IA.viva())publicar104(e,18000+Math.random()*20000)
 return e
}
const quem104=r=>{const n=r[0]==='a'?aides37[+r[1]].split(' · ')[0]:s.dev.staff[r]?.name;return n?'Quem responde pela área hoje é '+n+'.':'O cargo está VAGO: quem responde pela área hoje é o próprio presidente.'}
const FALA104={oposicao:'foi para a oposição, critica o governo e cobra do presidente, com um exemplo concreto do que viu lá dentro.',magoado:'está magoado, desabafa sem atacar demais.',arrependido:'admite um erro concreto que cometeu no cargo e pede desculpa.',leal:'agradece, defende o presidente e deseja sorte a quem entrar.'}
const POSTS104={
 oposicao:['Fui demitido por discordar. Agora posso falar o que lá dentro ninguém fala.','Avisei várias vezes e ninguém quis ouvir. Fora do governo, vou cobrar como qualquer brasileiro.','Me perguntam se me arrependo. Só de não ter saído antes. Hoje sou oposição.'],
 magoado:['Soube que estava fora e nem um café. Vida que segue.','Dei o meu melhor. Saio triste com o jeito que foi feito.'],
 arrependido:['Errei, e o erro foi meu. Demorei a agir e assumo isso. Peço desculpa a quem esperava mais.','Olhando de fora, vejo onde falhei. Tomara que quem entrar faça melhor do que eu.'],
 leal:['Saio agradecido. O presidente tem o meu respeito e a minha torcida.','Cumpri minha parte. Boa sorte a quem assumir, vai precisar de coragem.']}
function publicar104(e,espera=8000){naFila92({author:pessoa(e.n,'','Política'),topic:'Ex-'+curto104(e.r),text:pick(POSTS104[e.lado]),when:date(s.m),ia:1},espera);e.fala=s.m}
// Crachá de cada um nas redes: quem saiu aparece como ex, quem está aparece com o cargo.
const bio104=e=>limpo('Ex-'+curto104(e.r)+' · '+CRACHA104[e.lado],46)
const titular104=n=>{const t=normalize(n),x=Object.entries(s.dev?.staff||{}).find(([,p])=>normalize(p.name)===t);return x&&limpo((x[0][0]==='d'?agencyName(+x[0][1]):'Ministério '+PASTA104[+x[0][1]])+' · Governo',46)}
const FALSO104=()=>new RegExp('^(ministr|secretari|chefe|diretor)\\w*\\b.*\\b('+departments.map(d=>normalize(d)).join('|')+')\\b')
function cracha104(nome,bio,grupo){const e=exNome104(nome),t=titular104(nome);return t||(e?bio104(e):grupo!=='Exterior'&&FALSO104().test(normalize(bio))?'Comentarista de política · Brasília':bio)}
function crachas104(){
 for(const g of vida().gente){const b=cracha104(g[0],g[1],g[2]);if(b===g[1])continue;g[1]=b;const a=authors.find((a,i)=>i>=BASE_AUTORES&&a[0]===g[0]);if(a)a[1]=b}
}
// Aviso no WhatsApp: a própria pessoa escreve, já sabendo que está fora.
function chamarEx104(e,texto='',espera=2500){
 const jogo=s
 setTimeout(()=>{if(s===jogo&&ex104(e.id)&&!muted49(e.id))responder60(e.id,texto)},espera)
}
function demitir104(r,motivo='demitido',texto=''){
 const p=s.dev.staff[r];if(!p)return null
 if(texto){const i=idMinistro(r);conferirOcupante(i);note37(i,texto,true)}
 delete s.dev.staff[r];const e=registrarSaida104(r,p,motivo)
 log('Demissão • '+p.name,roleName(r));persist();chamarEx104(e,texto,texto?300:2500);return e
}
function demitirAux104(i,texto=''){
 const k=-i-1,v=vida(),n=aides37[k].split(' · ')[0]
 if(texto)note37(i,texto,true)
 const e=registrarSaida104('a'+k,{name:n,loyalty:clamp(58+(v.humor[i]||0)*3),style:'Articulador',skill:80,salary:40},'demitido',{calado:1})
 ;(v.aux??={})[k]={n:(k===1?'Gen. ':'')+nomeNovo104(40+k*5),m:s.m,antes:n};porAux104()
 const novo=aides37[k],seco=n+' foi demitido pelo presidente e deixou: '+cargo104('a'+k)+'. Assumiu '+novo.split(' · ')[0]+'.'
 v.memoria[e.id]=['Em '+date(s.m)+' fui demitido. Cargo que eu tinha: '+cargo104('a'+k)+'.',...(v.memoria[e.id]||[])].slice(0,30)
 Diretor.notar(seco+' No Pulso, '+n+' pode falar por si, já como ex: '+FALA104[e.lado],true,seco)
 if(e.lado==='oposicao')world().opposition=clamp(world().opposition+4)
 if(!IA.viva())publicar104(e,20000)
 log('Demissão • '+n,cargo104('a'+k));persist();chamarEx104(e,texto,texto?300:2500)
 const jogo=s;setTimeout(()=>{if(s===jogo)puxarAssunto(i,['Presidente, aqui é '+novo.split(' · ')[0]+'. Assumi a '+cargo104('a'+k)+' agora.','Me dá um dia pra arrumar a mesa. O que é mais urgente pra você?'],null,'urgente')},22000)
 return e
}
function avisoSaida104(e){toast(e.n+' está fora do governo.')}
const dismiss104=i=>show('Demitir '+escapeText(aides37[-i-1].split(' · ')[0])+'?','<p>Vale na hora. Outra pessoa assume '+cargo104('a'+(-i-1))+' no mesmo dia.</p>'+actions(btn('Cancelar','chat37('+i+')'),btn('Demitir','confirma104('+i+')','danger')))
function confirma104(i){const e=demitirAux104(i);modal.close();avisoSaida104(e)}
// ---- "Você está demitido", escrito na conversa ----
const FORA104=/\b(demitid[oa]|exonerad[oa]|(te|lhe) (demito|demiti|exonero|exonerei)|te demitindo|te exonerando|demitindo voce|demito voce|(voce|vc|tu|ce) (ja )?(ta|esta) (na rua|fora do (governo|cargo|ministerio))|(arruma|arrume|junta|junte|pega|pegue) (as )?(suas|tuas) coisas|vou te (demitir|exonerar) (agora|hoje|ja)|pode (deixar o|sair do) (cargo|governo|ministerio)|entregue? o cargo|quero (sua|tua) demissao)\b|^(rua|(voce|vc|tu) na rua|ja pra rua|pra rua)$/
const NAO104=/\?|\b(nao|nunca|jamais|nem)\b.{0,30}\b(demit|exoner|na rua|fora d)|\b(se|caso|senao|quase|talvez|sera|vai ser|medo de|pensei em|pensando em|queria)\b.{0,40}(demit|exoner|na rua|fora d)|\b(ele|ela|eles|era|seria|ser|foram|fui) (\w+ )?(demitid|exonerad)/
const mandaEmbora104=t=>{const q=t.includes('?');t=normalize(t).replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();return !q&&!NAO104.test(t)&&FORA104.test(t)}
const ORDEM104=/\b(demit\w*|exoner\w*|manda\w* embora|tir(a|e|ei|ar) .{0,20}d[oe] (governo|cargo|ministerio))\b/
function citado104(t){
 t=' '+normalize(t).replace(/[^a-z0-9 ]+/g,' ')+' '
 const l=Object.entries(s.dev.staff).map(([r,p])=>[r,normalize(p.name)]),cheio=l.filter(([,n])=>t.includes(' '+n+' ')),um=cheio.length?cheio:l.filter(([,n])=>t.includes(' '+n.split(' ')[0]+' '))
 return um.length===1?um[0][0]:null
}
// Devolve true quando a mensagem já foi tratada aqui.
function demissaoNoZap104(i,texto){
 if(s.fora||texto.length>400)return false
 if(ministro62(i)&&pessoa62(i)||podeCair104(i)){
  const outro=citado104(texto),meu=ministro62(i)?cargo62(i):''
  if(mandaEmbora104(texto)&&(!outro||outro===meu)){
   Som.tocar('enviar');const e=meu?demitir104(meu,'demitido',texto):demitirAux104(i,texto)
   avisoSaida104(e);chat37(e.id);return true
  }
 }
 // No grupo dos ministros, com a Casa Civil ou com a Maya, basta citar o nome.
 if(i===-6||i===-1||i===-5){
  const t=normalize(texto),r=citado104(texto)
  if(r&&ORDEM104.test(t)&&!/\?|\b(nao|nunca|jamais|nem|se|caso|talvez|acha|devo|deveria|pensando|pensei|queria|quase)\b/.test(t)){const e=demitir104(r);if(e)avisoSaida104(e)}
 }
 return false
}
// ---- Conversa com quem saiu ----
function papelEx104(i){
 const e=exDe104(i),x=e.x,ha=e.m==null?null:s.m-e.m
 return {quem:e.n,papel:'EX-ocupante de: '+cargo104(e.r)+'. '+({demitido:'O presidente te demitiu',troca:'O presidente te tirou e pôs outra pessoa',escandalo:'Você caiu depois de uma investigação que confirmou fraude',pediu:'Você pediu demissão',saiu:'Você saiu do governo'})[e.motivo]+(ha==null?'':ha?' há '+ha+(ha>1?' meses':' mês'):' AGORA HÁ POUCO')+'. Você NÃO manda mais em nada, não recebe relatório, não fala em nome do governo e não promete providência. '+quem104(e.r)+' Se ele cobrar algo da área, lembre que isso já não é contigo. POSTURA: '+({oposicao:'virou oposição. Está com raiva, diz o que pensa, ameaça falar em público e sabe de coisas de bastidor.',magoado:'magoado. Sente que foi injusto e quer uma explicação.',arrependido:'reconhece que errou no cargo, cita um erro concreto e assume a culpa, com dignidade.',leal:'continua gostando dele, entende a decisão e deseja sorte.'})[e.lado]+(e.novo?' ESTA É A TUA PRIMEIRA REAÇÃO À DEMISSÃO: reaja a ela agora, do teu jeito.':'')+(x?' Queria '+x.desejo+'. SEGREDO que só escapa sob pressão: '+x.segredo+'.':''),dados:{consideracao_por_ele:e.af}}
}
const RES104={
 oposicao:[['É assim, por mensagem? Depois de tudo que eu segurei pra você?','Tá certo. Agora eu falo o que eu quiser, e tem muita coisa pra falar.'],['Eu avisei e você não quis ouvir.','A gente se vê do outro lado.']],
 magoado:[['Podia ter me ligado, né.','Eu merecia pelo menos uma conversa.'],['Tô digerindo ainda.','Não foi justo do jeito que foi.']],
 arrependido:[['Eu entendo. Errei, demorei a agir e isso caiu no teu colo.','Desculpa de verdade.'],['Fico pensando no que eu devia ter feito diferente. A culpa ali foi minha.']],
 leal:[['Decisão tua, eu respeito.','Se precisar de mim, tô aqui. Boa sorte pra quem entrar.'],['Sem mágoa. Torço por você.']]}
function reservaEx104(i,texto){
 if(!ex104(i))return null
 const e=exDe104(i),t=normalize(texto||'')
 if(!e.novo&&/relatorio|situacao|como (esta|ta|anda)|resolve|providencia|seguranca|verba/.test(t))return ['Isso não é mais comigo. '+(s.dev.staff[e.r]?'Fala com '+s.dev.staff[e.r].name+'.':'O cargo tá vago, lembra?')]
 if(/desculpa|paz|perdao|obrigad/.test(t))return [e.lado==='oposicao'?'Desculpa não apaga. Mas eu ouvi.':'Valeu por dizer isso. Fez diferença.']
 if(e.novo&&!texto&&e.lado==='oposicao')return ['Fiquei sabendo pelos outros. Nem coragem de me falar você teve.','Tá certo. Agora eu falo o que eu quiser, e tem muita coisa pra falar.']
 return RES104[e.lado][e.novo?0:1]
}
function depoisEx104(i,humor){const e=exDe104(i);if(!e)return;e.af=clamp(e.af+humor*4);const a=e.lado;if(a==='oposicao'&&e.af>=55)e.lado='magoado';else if(a!=='oposicao'&&e.af<=15)e.lado='oposicao';else if(a==='magoado'&&e.af>=75)e.lado='leal';if(a!==e.lado)crachas104()}
const acoesEx104=i=>s.fora?'':btn('Chamar de volta','voltar104('+i+')')+btn('Fazer as pazes','pazes104('+i+')')
function pazes104(i){
 const e=exDe104(i);if(e.paz===s.m)return toast('Dá um tempo. Você já tentou neste mês.')
 e.paz=s.m;depoisEx104(i,3);const t='Não quero ficar mal contigo. Desculpa pelo jeito que foi.';note37(i,t,true);chat37(i);responder60(i,t)
}
function voltar104(i){
 const e=exDe104(i),vagas=CARGOS62.filter(r=>!s.dev.staff[r]&&(r[0]==='m'||founded(+r[1])))
 show('Chamar '+escapeText(e.n)+' de volta','<p>'+(vagas.length?'Escolha o cargo. '+(e.lado==='oposicao'?'Hoje está na oposição e pode recusar.':''):'Nenhum cargo vago. Demita alguém antes.')+'</p>'+vagas.map(r=>btn(roleName(r),"aceita104("+i+",'"+r+"')",'wide')).join('')+btn('Voltar à conversa','chat37('+i+')','link'))
}
function aceita104(i,r){
 const e=exDe104(i),v=vida();if(!e||s.dev.staff[r])return
 if(e.lado==='oposicao'&&Math.random()*100>e.af+15){const t='Quero você de volta no governo.';note37(i,t,true);e.af=clamp(e.af+4);chat37(i);if(IA.viva())v.memoria[i]=['Ele me chamou de volta e eu recusei.',...(v.memoria[i]||[])];note37(i,'Agora? Não. Resolve primeiro o que você fez comigo.');persist();return chat37(i)}
 const a=idMinistro(r);moverConversa104(i,a)
 s.dev.staff[r]={...e.p,name:e.n,loyalty:clamp(Math.max(e.af,40))};if(e.x)(v.ministros??={})[e.n]=e.x
 v.exs=v.exs.filter(x=>x!==e);(v.ocupantes??={})[a]=e.n;v.quadro[r]={...s.dev.staff[r]};crachas104()
 v.memoria[a]=['Em '+date(s.m)+' ele me chamou de volta. Cargo: '+cargo104(r)+'.',...(v.memoria[a]||[])].slice(0,30)
 Diretor.notar(e.n+' voltou ao governo. Cargo: '+cargo104(r)+'.',true);log('Nomeação • '+e.n,roleName(r));persist()
 const t='Quero você de volta. O cargo é teu: '+cargo104(r)+'.';note37(a,t,true);chat37(a);responder60(a,t)
}
// ---- O que todas as IAs precisam saber ----
function tratoEquipe104(){
 if(!s?.vida||!s.dev?.staff||s.fora?.tipo)return ''
 const tem=Object.entries(s.dev.staff).map(([r,p])=>curto104(r)+': '+p.name),vago=departments.map((_,k)=>'m'+k).filter(r=>!s.dev.staff[r]).map(curto104),ex=exs104().filter(e=>e.m==null||s.m-e.m<=24).slice(-8)
 return '\nEQUIPE DO GOVERNO HOJE: '+tem.concat(aides37.filter((_,k)=>k!==2).map(t=>t.split(' · ').reverse().join(': '))).join('; ')+(vago.length?'. SEM TITULAR: '+vago.join(', '):'')+'.'+
 (ex.length?'\nJÁ SAÍRAM DO GOVERNO: '+ex.map(e=>e.n+' (era '+curto104(e.r)+', '+LADO104[e.lado]+')').join('; ')+'. REGRA: quem saiu não manda em nada. Ninguém cobra, elogia ou marca essas pessoas como responsáveis por algo atual, nem as chama de ministro; use "ex". Cobrança de hoje vai para o titular da lista ou para o presidente. Elas podem falar como ex, uma vez ou outra. Notícias antigas podem citá-las no cargo: isso já passou.':'')
}
// ---- Vigia: pega qualquer outra saída e troca ----
function vigiar104(){
 if(!s?.vida||!s.dev?.staff||document.body.classList.contains('opening'))return
 const v=vida(),st=s.dev.staff,q=v.quadro??={},nomes=new Set(Object.values(st).map(p=>p.name)),fora=Object.entries(q).filter(([,p])=>!nomes.has(p.name)&&!exNome104(p.name))
 // Queda do governo inteiro não é demissão.
 if(!s.fora&&fora.length&&fora.length<4)for(const [r,p] of fora)chamarEx104(registrarSaida104(r,p,st[r]?'troca':'demitido'))
 v.quadro=Object.fromEntries(Object.entries(st).map(([r,p])=>[r,{...p}]))
}
setInterval(vigiar104,1500)
function mesEx104(){
 const v=vida();if(s.fora||s.m-(v.exMes??-9)<2||Math.random()>.6)return
 const l=exs104().filter(e=>s.m-(e.m??s.m-6)<=18&&s.m-(e.fala??e.m??s.m-6)>=3&&!muted49(e.id)),e=pick(l.flatMap(e=>e.lado==='oposicao'?[e,e,e]:[e]))
 if(!e)return
 v.exMes=e.fala=s.m
 if(e.lado==='oposicao')world().opposition=clamp(world().opposition+3)
 if(e.lado==='leal')mexer92({congresso:1})
 if(IA.viva())Diretor.notar(e.n+', que já saiu do governo (era '+curto104(e.r)+'), voltou a aparecer no Pulso: '+FALA104[e.lado]);else publicar104(e)
}
// ---- Partidas antigas: quem já tinha sido demitido continuava com o crachá do cargo ----
function arrumarEx104(){
 const v=vida();porAux104();if(!s.dev?.staff)return
 if(!v.exs){
  v.exs=[]
  const st=s.dev.staff,atuais=()=>Object.values(st).map(p=>p.name),pasta=n=>{const k=firstNames.indexOf(n.split(' ')[0]);return k<0?null:k<8?'m'+k:'d'+(k-8)}
  const gente=v.gente.filter(g=>g[2]!=='Exterior'&&FALSO104().test(normalize(g[1]))&&pasta(g[0])).map(g=>g[0])
  const sairam=[...new Set([...Object.keys(v.ministros||{}),...gente])].filter(n=>!atuais().includes(n)&&pasta(n)).slice(-8)
  // O jogo dava o mesmo primeiro nome a todos os candidatos da pasta. O titular atual ganha nome próprio.
  for(const n of sairam)for(const p of Object.values(st))if(p.name.split(' ')[0]===n.split(' ')[0]){
   const de=p.name,para=nomeNovo104(semente89(de)%64);p.name=para
   const troca=x=>typeof x==='string'?x.split(de).join(para):x
   v.fatos=v.fatos.map(troca);for(const k of Object.keys(v.memoria))v.memoria[k]=(v.memoria[k]||[]).map(troca)
   for(const g of v.gente)g[0]=troca(g[0]);for(const x of s.posts)x.text=troca(x.text)
   if(v.ministros?.[de]){v.ministros[para]=v.ministros[de];delete v.ministros[de]}
   for(const [i,o] of Object.entries(v.ocupantes||{}))if(o===de){v.ocupantes[i]=para;if(v.fichas?.[i])v.fichas[i].n=para}
  }
  for(const n of sairam){const f=v.fatos.find(t=>t.includes(n)&&/demiti|exonera/.test(t)),e=registrarSaida104(pasta(n),{name:n,loyalty:50,style:'Gestor',skill:80,salary:35},f?'demitido':'saiu',{calado:1,m:null});delete e.novo}
  authors.length=BASE_AUTORES;for(const [n,b,g] of v.gente)authors.push([n,b,g])
 }
 for(const k of Object.keys(expansion().threads))if(+k<=-120&&+k>=-179&&!ex104(+k)){delete expansion().threads[k];delete expansion().badges?.[k]}
 crachas104()
}
