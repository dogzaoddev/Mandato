// A minuta guarda o texto normativo separado da identificação e do rito da partida.
const ordinal39=n=>n<10?n+'º':n+'.'
function roman39(n){
 let out=''
 for(const [v,t] of [[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])
 while(n>=v){out+=t;n-=v}
 return out
}
const end39=t=>t.trim().replace(/[.;:]+$/,'')+'.'
function wording39(data){
 const original=data.body.split('\n')[0].replace(/^Art\. 1º /,'').replace(/\.$/,'')
 const action=original.replace(/^Fica estabelecida a seguinte diretriz nacional: Ordeno ao Exército /i,'Compete ao Exército ').replace(/^Fica estabelecida a seguinte diretriz nacional:\s*/,'').replace(/^(?:a partir de hoje[, ]+|que seja |que se )/i,'').replace(/\s+(?:pelo prazo de|por)\s+\d+\s*(?:dias?|meses|mês|anos?)$/i,'')
 if(data.ideaTitle)return ['Dispõe sobre '+data.ideaTitle+'.',end39(action)]
 const match=action.match(/^(\S+)\s+(.+)$/)
 const verb=normalize(match?.[1]||''),obj=match?.[2]||''
 const verbs={criar:'Cria',instituir:'Institui',estabelecer:'Estabelece',ampliar:'Amplia',aumentar:'Aumenta',reduzir:'Reduz',construir:'Prevê a construção de',proibir:'Proíbe',suspender:'Suspende',permitir:'Permite',autorizar:'Autoriza',garantir:'Garante',assegurar:'Assegura',implementar:'Implementa',implantar:'Implanta',financiar:'Prevê o financiamento de',investir:'Prevê investimentos',combater:'Estabelece medidas para combater',melhorar:'Estabelece medidas para melhorar',liberar:'Libera',fechar:'Determina o fechamento de',revogar:'Revoga'}
 if(/^Fica (autorizada|suspensa) a entrada/.test(action))return [(data.reverse?'Autoriza':'Suspende')+' a entrada de estrangeiros em território brasileiro.',end39(action)]
 if(verbs[verb]){
  const summary=end39(verbs[verb]+' '+obj)
  let rule='Compete ao Poder Executivo '+action[0].toLowerCase()+action.slice(1)
  if(['criar','instituir','estabelecer'].includes(verb))rule='Institui-se '+obj
  if(['proibir','suspender','permitir','autorizar'].includes(verb))rule=({proibir:'É vedado',suspender:'Fica suspenso',permitir:'É permitido',autorizar:'Fica autorizado'})[verb]+' '+obj
  const gender=/^(as|os|a|o|uma|um) /i.exec(obj)?.[1].toLowerCase()
  if(!gender&&/^(criar|instituir|estabelecer)$/.test(verb))rule='Fica autorizada a criação de '+obj
  if(gender){
   const suffix=['a','as','uma'].includes(gender)?'a':'o',plural=['os','as'].includes(gender)
   rule=rule.replace(/^Institui-se /,plural?'Instituem-se ':'Institui-se ').replace(/^(É |Fica )(\w+)o /,(_,v,w)=>(plural?v==='É '?'São ':'Ficam ':v)+w+suffix+(plural?'s ':' '))
  }
  return [summary,end39(rule)]
 }
 const clause=action.replace(/^é proibid/i,'É proibid').replace(/^fica /i,'Fica ')
 return ['Dispõe sobre medidas na área de '+themes[data.id][0].toLocaleLowerCase('pt-BR')+'.',end39(/^(Compete |É |Fica |São |O |A |Os |As )/i.test(clause)?clause[0].toUpperCase()+clause.slice(1):'O Poder Executivo adotará as providências necessárias para '+clause)]
}
function labels39(parts){
 let art=0,par=0,item=0
 return parts.map((p,i)=>{
  if(p.kind==='cap')return ''
  if(p.kind==='art'){par=item=0;return 'Art. '+ordinal39(++art)}
  if(p.kind==='par'){
   item=0
   if(++par===1&&parts.slice(i+1).find(x=>x.kind!=='item')?.kind!=='par')return 'Parágrafo único.'
   return '§ '+ordinal39(par)
  }
  return roman39(++item)+' –'
 })
}
function provision39(kind,value=''){
 return '<div class="part39" data-kind="'+kind+'"><div class="row"><b></b>'+ (document.querySelector('.part39')?btn('Remover','this.closest(\'.part39\').remove();refresh39()','link'):'')+'</div><textarea rows="2" required oninput="refresh39()">'+escapeText(value)+'</textarea></div>'
}
function add39(kind){
 const el=$('#parts39')
 el.insertAdjacentHTML('beforeend',provision39(kind))
 refresh39()
 el.lastElementChild.querySelector('textarea').focus()
}
function refresh39(){
 const rows=[...document.querySelectorAll('.part39')],parts=rows.map(r=>({kind:r.dataset.kind,text:r.querySelector('textarea').value.trim()}))
 const labels=labels39(parts)
 const provisions=parts.map((p,i)=>{
  const field=rows[i].querySelector('textarea')
  field.setAttribute('aria-label',labels[i]||'Capítulo ou seção');field.setCustomValidity(p.text?'':'Preencha este dispositivo ou remova-o.')
  rows[i].querySelector('b').textContent=labels[i]||'Capítulo ou seção'
  ajustar67(field)
  if(p.kind==='cap')return p.text
  const following=parts[i+1]?.kind==='item'
  return labels[i]+' '+p.text.replace(/[.;:]+$/,'')+(following?p.kind==='item'?';':':':'.')
 }).join('\n\n')
 ajustar67($('#summary39'))
 const d=+$('#duration').value
 const term='Art. '+ordinal39(parts.filter(p=>p.kind==='art').length+1)+' Esta Lei entra em vigor na data de sua publicação'+(d>0?' e vigorará por '+d+(d===1?' mês':' meses'):'')+'.'
 $('#term39').textContent=term
 $('#summary39').setCustomValidity($('#summary39').value.trim()?'':'Preencha a ementa.')
 const info={provisions,body:provisions+'\n\n'+term,ementa:end39($('#summary39').value),number:s.laws.length+1,year:2027+Math.floor(s.m/12),author:s.name,nation:country37(),form:charter().form,seat:expansion().works[3]?.done?'Nova capital':'Brasília',issued:s.m}
 $('#preview39').innerHTML=document39({...info,decree:charter().house===1||$('#route39')?.value==='1',status:'Na Câmara'})
 return info
}
function document39(l){
 const bill=!l.decree&&l.start==null
 const heading=(l.decree?'DECRETO':bill?'PROJETO DE LEI':'LEI')+' Nº '+l.number+', DE '+(2027+Math.floor((l.start??l.issued)/12))
 const opening=l.decree?'A PRESIDÊNCIA, no uso de suas atribuições, decreta:':bill?'O CONGRESSO NACIONAL decreta:':'Faço saber que o Congresso Nacional decreta e eu sanciono a seguinte Lei:'
 const text=l.decree?l.body.replace('Esta Lei entra em vigor','Este Decreto entra em vigor'):l.body
 const country=l.nation==='Brasil'&&l.form===0?'República Federativa do Brasil':l.nation
 const details=new Date(2027,l.start??l.issued,1).toLocaleDateString('pt-BR',{month:'long',year:'numeric'})
 return '<div class="seal39">'+escapeText(country.toLocaleUpperCase('pt-BR'))+'<br>PRESIDÊNCIA</div><div class="heading39">'+heading+'</div><div class="ementa39">'+escapeText(l.ementa)+'</div>'+opening+'<div class="norm39">'+escapeText(text).replace(/^((?:CAP[IÍ]TULO|T[IÍ]TULO|SE[CÇ][AÃ]O)\s.*)$/gim,'<strong>$1</strong>').replace(/^(Art[.] \d+[º.]|Parágrafo único[.]|§ \d+[º.]|[IVXLC]+ –)/gm,'<strong>$1</strong>')+'</div><div class="sign39">'+escapeText(l.seat)+', '+details+'<br><strong>'+escapeText(l.signer||l.author)+'</strong></div>' 
}
function openReview(data){
 proposal=data
 const [summary,rule]=data.partes?[data.ementa]:wording39(data)
 const direct=charter().house===1
 show('Revisar minuta','<div class="law39"><small>PROCESSO LEGISLATIVO　 /　'+(2027+Math.floor(s.m/12))+'</small><h3>'+ (direct?'Decreto':'Projeto de lei')+' nº '+(s.laws.length+1)+'</h3><label for="summary39">Ementa</label><textarea id="summary39" rows="2" maxlength="3000" required oninput="refresh39()">'+escapeText(summary)+'</textarea><section id="parts39"></section><div class="add39">'+['Artigo','Parágrafo','Inciso'].map((n,i)=>btn('+ '+n,"add39('"+['art','par','item'][i]+"')")).join('')+'</div><p id="term39"></p></div>'+
 '<label for="duration">Vigência em meses · 0 para permanente</label><input type="number" id="duration" min="0" max="1200" required oninput="refresh39()" value="'+data.duration+'">'+
 '<details class="read39"><summary>Conferir texto integral</summary>'+(direct?'':'<select aria-label="Prévia do instrumento" id="route39" onchange="refresh39()"><option value="0">Projeto de lei</option><option value="1">Decreto</option></select>')+'<div class="law39 pre" id="preview39"></div></details>'+
 '<div id="parecer61"></div><div class="'+(data.ia?'some61':'')+'"><label for="theme">Área de impacto</label><select onchange="estimate()" id="theme">'+themes.map(([n],i)=>'<option value="'+i+'" '+(data.id===i?'selected':'')+'>'+n+'</option>').join('')+'</select><label for="reverse">Sentido dos efeitos</label><select id="reverse" onchange="estimate()"><option>Aplicar</option><option '+(data.reverse?'selected':'')+'>Inverter</option></select></div><p id="impact"></p><small>'+(direct?'Congresso consultivo. ': 'A Câmara vota no mês seguinte. ')+(advisory()?'A imposição tem efeito imediato. O STF só emite parecer.':'O decreto tem efeito imediato e será analisado pelo STF.')+'</small>'+actions(direct?'':btn('Enviar à Câmara','submitLaw(false)'),btn(advisory()?'Impor lei':'Assinar decreto','submitLaw(true)','gold')))
 $('#parts39').innerHTML=''
 for(const p of data.partes||[{kind:'art',text:rule}])$('#parts39').insertAdjacentHTML('beforeend',provision39(p.kind,p.text))
 mostrarPedido67(data)
 proposal.original39=refresh39().provisions
 estimate()
}
function file39(decree){
 const info=refresh39()
 for(const el of modal.querySelectorAll('[required]'))if(!el.reportValidity())return
 const {original39, partes, pedido, ementa, ...data}=proposal
 if(decree)info.body=info.body.replace(/Esta Lei entra em vigor/,'Este Decreto entra em vigor')
 return {...data,...info,decree,comparison:info.provisions.length>3000?undefined:info.provisions===original39?data.body:info.provisions,duration:+$('#duration').value,title:(data.ideaTitle||themes[data.id][0])+' nº '+info.number,status:'Na Câmara'}
}
