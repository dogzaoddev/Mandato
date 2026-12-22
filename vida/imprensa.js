// Jornal do mês e coletiva, escritos pela IA a partir do que aconteceu na partida.
let redacao61=false
async function escreverJornal(){
 const e=expansion(),jogo=s,ed=e.papers[0]
 if(redacao61||!IA.viva()||!ed||ed.ia||ed.tentou>Date.now()-120000)return
 redacao61=true;ed.tentou=Date.now()
 setTimeout(()=>$('#paper37')?.insertAdjacentHTML('beforebegin','<p class="espera61 jornal61"><i></i>A redação está escrevendo a edição deste mês…</p>'))
 try{
  const r=await IA.json(`Você é a imprensa de um país em um jogo. ${REGRAS}
FATOS DA PARTIDA: ${JSON.stringify(vida().fatos.slice(0,14))}
REGISTRO DO MÊS: ${JSON.stringify(s.log.filter(a=>a[0]===date(s.m)).slice(0,10).map(a=>a[1]+': '+a[2]))}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
Escreva a edição do mês com 4 matérias de veículos inventados e com linhas editoriais diferentes: um próximo do governo, um crítico, um econômico e um estrangeiro. Eles tratam os mesmos fatos por ângulos opostos. Em ditadura ou mão de ferro, mostre censura e medo nas entrelinhas.
Responda só com JSON: {"materias":[{"veiculo":"nome · linha editorial","titulo":"manchete","texto":"2 parágrafos curtos, com uma fala de fonte inventada"}]}`,60000)
  const news=(Array.isArray(r.materias)?r.materias:[]).map(m=>({fonte:limpo(m?.veiculo,60),title:limpo(m?.titulo,120),text:limpo(m?.texto,900)})).filter(m=>m.title&&m.text).slice(0,5)
  if(s===jogo&&news.length){ed.news=news;ed.ia=1;persist();if($('#paper37'))$('#paper37').innerHTML=print37(e.papers.indexOf(ed))}
 }catch{}
 redacao61=false;document.querySelectorAll('.jornal61').forEach(x=>x.remove())
}
async function pressRoom(article){
 const aberta=s.posts.find(q=>q.press&&!q.answered&&q.when===date(s.m))
 if(aberta)return discussion(aberta.uid)
 if(socialState().press===s.m)return toast('Coletiva já realizada neste mês.')
 const topic=article||s.laws.at(-1)?.title||s.scenario||'Orçamento',jogo=s
 let texto='Presidente, sobre '+topic+', qual resultado a população pode cobrar e em que prazo?',autor=social+3
 if(IA.viva()){
  show('Coletiva de imprensa','<div class="espera61"><i></i><p>Os jornalistas estão entrando na sala…</p></div>')
  const marca=modal.querySelector('.espera61')
  try{
   const r=await IA.json(`Você é um jornalista inventado em uma coletiva com o presidente, em um jogo. ${REGRAS}
ASSUNTO: ${JSON.stringify(topic)}
FATOS: ${JSON.stringify(vida().fatos.slice(0,10))}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
Faça uma pergunta dura e específica, que aponte uma contradição ou cobre um número. Responda só com JSON: {"nome":"","bio":"veículo · cidade","pergunta":"até 240 caracteres"}`,30000)
   if(limpo(r.pergunta)){texto=limpo(r.pergunta,300);autor=pessoa(r.nome,r.bio,'Imprensa')}
  }catch{}
  if(s!==jogo||!marca.isConnected||!modal.open)return
 }
 const p=stamp({author:autor,topic,text:texto,when:date(s.m),press:true})
 deliver(p);persist();discussion(p.uid)
}
