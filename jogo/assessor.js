// Cada lei tem sua própria decisão de divulgação, independente da fala mensal.
function addressText(law){
 const text=(law.provisions||law.body).replace(/Art\.\s*\d+[º°.]?\s*/gi,'')
  .replace(/Esta medida entra em vigor na data de sua publicação\.?/gi,'')
  .replace(/^Fica estabelecida a seguinte diretriz nacional:\s*/i,'')
  .replace(/^Deputados propõem /i,'').trim()
 const first=text.charAt(0).toLocaleLowerCase('pt-BR')+text.slice(1)
 const approved={
  'Energia solar popular':'Vamos subsidiar a instalação de painéis solares em casas de baixa renda.',
  'Piso dos professores':'Vamos reajustar os salários dos professores da rede pública em todo o país.',
  'Crédito industrial':'Vamos abrir uma linha de crédito para pequenas fábricas, com foco na geração de empregos.',
  'Imposto sobre dividendos':'Vamos tributar dividendos para aumentar a arrecadação federal.'
 }
 const content=!law.decree&&law.id==null&&approved[law.title]?approved[law.title]:/^(ampliar|criar|aumentar|reduzir|investir|construir|garantir|implantar|proibir|financiar|melhorar|suspender|liberar|instituir)\b/i.test(text)
  ? 'Vamos '+first : 'A medida estabelece o seguinte.\n“'+text+'”'
 const period=law.duration?' O prazo previsto é de '+law.duration+(law.duration===1?' mês.':' meses.'):''
 const cost=law.v[0]<0?' A execução tem custo estimado de R$ '+Math.abs(law.v[0])+' bi.':''
 return 'Brasileiras e brasileiros, hoje entrou em vigor a medida “'+law.title+'”.\n\n'+content+period+cost+'\n\nPeço que acompanhem os resultados e tragam suas experiências ao Pulso.\n\nPresidente '+s.name
}
function offerAddress(after){
 const l=s.laws.find(l=>l.address==='pending')
 if(!l)return after?.()
 const text=addressText(l)
 show('Pronunciamento à nação','<p>A medida já está em vigor. Quer publicar esta mensagem no Pulso?</p><article class="pre">'+escapeText(text)+'</article>'+actions(btn('Não publicar','','plain'),btn('Publicar no Pulso','','gold')))
 const answer=yes=>{
  if(l.address!=='pending')return
  l.address=yes?'posted':'declined'
  if(yes){
   initPulse()
   post(12,'Presidente '+s.name,text,date(s.m),null,{thread:l.pulseId})
   s.log.unshift([date(s.m),'Pronunciamento • '+l.title,text])
  }
  modal.oncancel=null
  modal.close()
  persist();render()
  toast(yes?'Pronunciamento publicado no Pulso':'A lei continua em vigor sem pronunciamento.')
  offerAddress(after)
 }
 modal.querySelector('.row button').onclick=()=>answer(false)
 modal.oncancel=e=>{e.preventDefault();answer(false)}
 modal.querySelector('.actions .plain').onclick=()=>answer(false)
 modal.querySelector('.actions .gold').onclick=()=>answer(true)
}
const briefs=[
 ['População',[0,2,3,10],[
  ['Fila única no SUS',2,'Os municípios publicarão o tempo de espera por especialidade e oferecerão consultas extras nas unidades com maior demanda.',/hospital|saúde|consulta|posto/i],
  ['Passe estudantil',1,'Estudantes da rede pública terão direito a duas viagens gratuitas por dia letivo.',/estud|escola|ônibus|educa|transporte/i],
  ['Bairros seguros',3,'Os municípios poderão receber verba para iluminação pública e rondas em áreas de maior risco.',/seguran|ronda|polícia/i],
  ['Tarifa social de energia',7,'Famílias de baixa renda receberão desconto no consumo básico de energia elétrica.',/energia|luz|solar/i]]],
 ['Políticos',[4,5],[
  ['Transparência do orçamento',10,'O Executivo divulgará mensalmente os gastos de cada ministério em um portal público.',/verba|gasto|orçamento|comissão/i],
  ['Consulta pública',10,'Projetos nacionais de grande impacto passarão por consulta pública aberta durante quinze dias.',/debate|vota|câmara|congresso/i],
  ['Prestação de contas',10,'Cada ministério apresentará ao Congresso um relatório trimestral com as metas atingidas e os gastos realizados.',/apoio|institui|explica/i]]],
 ['Empresários',[1],[
  ['Crédito para pequenos negócios',9,'Pequenas empresas terão acesso a crédito com juros reduzidos para compra de máquinas e equipamentos.',/crédito|financ|loja|estoque/i],
  ['Frete regional',9,'Pequenas empresas do Norte receberão apoio para transportar mercadorias por vias fluviais.',/frete|carga|transporte/i],
  ['Primeira contratação',8,'Empresas que contratarem jovens no primeiro emprego receberão apoio para oferecer formação profissional.',/contrat|emprego|equipe/i]]]
]
function updateBriefs(){
 if(s.advised===s.m)return
 s.ideas??=[]
 s.advised=s.m
 briefs.forEach(([group,ids,options],i)=>{
  if(s.ideas.some(a=>a.group===group&&a.state==='new'))return
  const feed=s.posts.filter(p=>ids.includes(p.author)).slice(0,5)
  const available=options.filter(([title,,body])=>!skipAgenda(title,s.m,body)&&!s.ideas.some(a=>a.title===title))
  if(!available.length){
   const old=s.ideas.findLast(a=>a.group===group&&a.state==='declined'&&!skipAgenda(a.title,s.m,a.body)&&a.month<=s.m-6&&feed[0]&&a.reason.indexOf(feed[0].text)<0)
   if(!old)return
   available.push(options.find(o=>o[0]===old.title))
   s.ideas.splice(s.ideas.indexOf(old),1)
  }
  let source,choice
  for(const p of feed){
   choice=available.find(o=>o[3].test(p.topic+' '+p.text))
   if(choice){source=p;break}
  }
  const [title,id,article]=choice||available.find(o=>o[3].test(s.inbox.map(e=>e[1]).join(' ')))||available[s.m%available.length]
  const reason=source?authors[source.author][0]+' no Pulso • “'+source.text+'”':
   ['Aprovação popular em '+approval()+'%.','Apoio no Congresso em '+s.a[4]+'%.','Apoio empresarial em '+s.a[1]+'%.'][i]+' '+(feed[0]?'Última pauta no Pulso • '+feed[0].topic:'Sugestão inicial da assessoria.')
  s.ideas.unshift({group,title,reason,id,state:'new',month:s.m,body:'Art. 1º '+article+'\n\nArt. 2º Esta medida entra em vigor na data de sua publicação.'})
 })
 persist()
}
function advisorLink(){
 updateBriefs()
 return btn('Assessor　·　'+s.ideas.filter(a=>a.state==='new').length+' novas　›','go(9)','link')
}
function changeIdea(i,state){
 s.ideas[i].state=state
 persist();render()
 toast(state==='saved'?'Guardada em Rascunhos. Nenhuma lei foi publicada.':'Sugestão recusada.')
}
async function copyIdea(i){
 const text=s.ideas[i].body
 try{await navigator.clipboard.writeText(text);toast('Minuta copiada')}
 catch{show('Copiar minuta','<p>Selecione e copie o texto abaixo.</p><textarea readonly rows="8">'+escapeText(text)+'</textarea>');$('dialog textarea').select()}
}
function useIdea(i){
 const a=s.ideas[i]
 openReview({body:a.body,id:a.id,duration:0,reverse:false,ideaTitle:a.title})
}
function advisor(){
 updateBriefs()
 const used=new Set(s.laws.filter(l=>l.status!=='Rejeitada').map(l=>l.ideaTitle))
 const lists=['new','saved'].map(state=>s.ideas.map((a,i)=>[a,i]).filter(([a])=>a.state===state&&!used.has(a.title)&&!skipAgenda(a.title,s.m,a.body)))
 const items=lists[filter]
 return '<h2>Assessor</h2><p>Presidente '+escapeText(s.name)+', consultei o Pulso, as pautas do Gabinete e os índices de apoio. Guardar uma ideia não a envia à Câmara.</p><div class="tabs">'+['Sugestões','Rascunhos'].map((n,i)=>btn(n+' ('+lists[i].length+')','filter='+i+';render()',filter===i?'active':'')).join('')+'</div>'+
 (items.map(([a,i])=>'<article><span class="eyebrow">'+a.group+' · '+date(a.month)+'</span><h3>'+a.title+'</h3><p>'+escapeText(a.reason)+'</p><div class="pre">'+escapeText(a.body)+'</div><br>'+actions(...(filter?[btn('Copiar','copyIdea('+i+')'),btn('Revisar e usar','useIdea('+i+')','gold')]:[btn('Recusar',"changeIdea("+i+",'declined')",'danger'),btn('Guardar ideia',"changeIdea("+i+",'saved')",'gold')]))+'</article>').join('')||'<p>'+(filter?'Guarde uma sugestão para usá-la depois.':'Nenhuma sugestão nova neste mês.')+'</p>')
}
