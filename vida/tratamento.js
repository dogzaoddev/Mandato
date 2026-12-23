// Na monarquia, quem joga é Rei ou Rainha. Troca o tratamento em toda a interface e nos pedidos à IA.
const monarquia=(j=s)=>[1,2].includes(j?.expansion?.rules?.form)
const tituloDe=j=>monarquia(j)?j.titulo||'Rei':'Presidente'
const caixa62=(modelo,t)=>modelo===modelo.toUpperCase()&&modelo.length>1?t.toUpperCase():modelo[0]===modelo[0].toUpperCase()?t[0].toUpperCase()+t.slice(1):t
const FEM62={o:'a',ao:'à',do:'da',no:'na',pelo:'pela',um:'uma',seu:'sua',meu:'minha',nosso:'nossa',este:'esta',esse:'essa',deste:'desta',desse:'dessa',novo:'nova',teu:'tua',senhor:'senhora'}
function tratar(texto){
 if(!monarquia()||!/presid|rep[úu]blica|relat[óo]rio de posse/i.test(texto))return texto
 const rainha=['Rainha','Imperatriz'].includes(s.titulo),t=(s.titulo||'Rei').toLowerCase(),reino=/^Imper/.test(s.titulo)?'Império':'Reino',nome=normalize(s.name).split(' ')[0]
 // Presidentes de outros países continuam presidentes.
 const outro=depois=>{
  if(/^\s+d[aoe]s?\s+/i.test(depois)&&!/^\s+d[aoe]s?\s+(brasil|rep[úu]blica|pa[íi]s|na[çc][ãa]o)/i.test(depois))return true
  const m=depois.match(/^\s+(\p{Lu}[\p{L}'-]+)/u)
  return !!m&&m[1]!==m[1].toUpperCase()&&normalize(m[1])!==nome
 }
 return texto
  .replace(/Posse presidencial/g,'Coroação').replace(/Relatório de posse/g,'Relatório da coroação').replace(/RELATÓRIO DE POSSE/g,'RELATÓRIO DA COROAÇÃO')
  .replace(/República Federativa do Brasil/g,reino+' do Brasil').replace(/\b([Dd])a República\b/g,'$1o '+reino).replace(/DA REPÚBLICA\b/g,'DO '+reino.toUpperCase())
  .replace(/(?<![\p{L}])presidenciais(?![\p{L}])/giu,m=>caixa62(m,'reais')).replace(/(?<![\p{L}])presidencial(?![\p{L}])/giu,m=>caixa62(m,'real'))
  .replace(/(?<![\p{L}])presidência(?![\p{L}])/giu,(m,i,todo)=>/^ · \p{Lu}/u.test(todo.slice(i+m.length))?m:caixa62(m,'coroa'))
  .replace(/(?:(?<![\p{L}])(o|ao|do|no|pelo|um|seu|meu|nosso|este|esse|deste|desse|novo|teu|senhor)(\s+))?(?<![\p{L}-])(presidente)(?![\p{L}])/giu,(m,art,esp,p,i,todo)=>{
   const depois=todo.slice(i+m.length),antes=todo.slice(0,i)
   if(outro(depois))return m
   const vocativo=!art&&/(^|[,.!?…:“"(]|\n)\s*$/.test(antes)&&/^\s*([,.!?…;:)”"]|$)/.test(depois)&&(antes.trim()||depois.trim())
   if(vocativo)return caixa62(p,'majestade').replace(/^m/,'M')
   return (art?(rainha?caixa62(art,FEM62[art.toLowerCase()]):art)+esp:'')+caixa62(p,t)
  })
}
const tratoIA=()=>monarquia()&&!s.fora?.tipo?'\nREGRA QUE VALE ACIMA DAS OUTRAS SOBRE O TRATAMENTO: o governo é uma MONARQUIA e o jogador é '+tituloDe(s)+' '+s.name+'. Nunca o chame de presidente nem fale em Presidência ou República. Use '+({Rainha:'a rainha, Majestade, minha rainha',Imperatriz:'a imperatriz, Majestade Imperial',Imperador:'o imperador, Majestade Imperial'}[s.titulo]||'o rei, Majestade, Vossa Majestade, meu rei')+', conforme a intimidade e a opinião de quem fala. Existem coroa, trono, corte, súditos e gente que é contra a monarquia. Chefes de outros países mantêm os cargos deles.':''
// Percorre só o que entrou na tela. O que o jogador escreveu fica como está.
function tratarTela(raiz){
 if(!monarquia()||document.body.classList.contains('opening')&&!$('.outlook')&&!$('.espera61'))return
 if(raiz.nodeType===3){
  if(raiz.parentElement?.closest('textarea,script,style,.mine38,.eu61'))return
  const n=tratar(raiz.data);if(n!==raiz.data)raiz.data=n
  return
 }
 if(raiz.nodeType!==1||raiz.closest('script,style,.mine38,.eu61'))return
 const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT)
 while(w.nextNode()){const x=w.currentNode;if(x.parentElement.closest('textarea,script,style,.mine38,.eu61'))continue;const n=tratar(x.data);if(n!==x.data)x.data=n}
 for(const el of [raiz,...raiz.querySelectorAll('[placeholder],[aria-label],title')])for(const a of ['placeholder','aria-label']){const v=el.getAttribute?.(a);if(v){const n=tratar(v);if(n!==v)el.setAttribute(a,n)}}
}
new MutationObserver(ms=>{for(const m of ms)if(m.type==='characterData')tratarTela(m.target);else m.addedNodes.forEach(tratarTela)}).observe(document.body,{childList:true,characterData:true,subtree:true})
