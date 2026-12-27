// Ministros com ambição, segredo e rivalidade. Cada um tem conversa própria no WhatsApp.
const CARGOS62=[...Array(8).keys()].flatMap(i=>['m'+i]).concat([...Array(8).keys()].map(i=>'d'+i))
const idMinistro=r=>-100-CARGOS62.indexOf(r)
const ministro62=i=>i<=-100&&i>=-115
const cargo62=i=>CARGOS62[-100-i]
const pessoa62=i=>s.dev?.staff?.[cargo62(i)]
const SEGREDOS62=['tem conversado com a oposição às escondidas','deve um favor enorme a um empresário','escreve um diário com tudo que ouve no palácio','sonha com a cadeira do governante e já escolheu até a cor da parede','perdeu dinheiro público em um contrato e esconde isso','é fonte de um jornalista há anos','foi ameaçado por alguém do alto escalão','tem um caso de família que daria manchete']
const DESEJOS62=['ser vice','ganhar a pasta da Defesa','derrubar o rival','aparecer mais na imprensa','aposentar com honras','mandar no orçamento inteiro','proteger o próprio estado','provar que é mais capaz que o chefe']
function perfil62(r){
 const p=s.dev.staff[r],v=vida().ministros??={}
 if(!p)return null
 if(v[p.name])return v[p.name]
 const outros=Object.values(s.dev.staff).filter(x=>x.name!==p.name)
 return v[p.name]={ambicao:20+Math.floor(Math.random()*75),segredo:pick(SEGREDOS62),desejo:pick(DESEJOS62),rival:pick(outros)?.name||'ninguém ainda'}
}
function montarEquipe(){
 for(const r of ['m0','m1','m2','m3','m4','m6'])s.dev.staff[r]??=candidate(+r[1],Math.floor(Math.random()*3))
 for(const r of Object.keys(s.dev.staff))perfil62(r)
}
const contatosMinistros=()=>CARGOS62.filter(r=>s.dev?.staff?.[r]).map(idMinistro)
const idPorNome=n=>{const t=normalize(String(n||'')),x=t&&Object.entries(s.dev?.staff||{}).find(([,p])=>normalize(p.name)===t);return x?idMinistro(x[0]):exNome104(n)?.id??idPorNomeFam95(n)??idGovPorNome87(n)}
const nomeMinistro=i=>{const p=pessoa62(i);return (p?.name||'Cargo vago')+' · '+(cargo62(i)[0]==='d'?agencyName(+cargo62(i)[1]):departments[+cargo62(i)[1]])}
// Quando outra pessoa assume o cargo, a conversa começa do zero.
function conferirOcupante(i){
 const v=vida(),o=v.ocupantes??={},p=pessoa62(i)
 if(p&&o[i]&&o[i]!==p.name){delete expansion().threads[i];delete v.memoria[i];delete v.humor[i]}
 if(p)o[i]=p.name
}
const retratoEquipe=()=>Object.entries(s.dev.staff).map(([r,p])=>{const x=perfil62(r);return {nome:p.name,cargo:roleName(r),lealdade:p.loyalty,ambicao:x.ambicao,quer:x.desejo,rival:x.rival,segredo:x.segredo}})
function papelMinistro(i){
 const r=cargo62(i),p=pessoa62(i),x=perfil62(r)
 return {quem:p.name,papel:roleName(r)+'. Estilo '+p.style.toLowerCase()+'. Lealdade '+p.loyalty+' de 100, ambição '+x.ambicao+' de 100. Quer '+x.desejo+'. Não suporta '+x.rival+'. SEGREDO que só escapa por deslize, pressão ou confiança alta: '+x.segredo+'. Fala da própria área, mas também joga o jogo dele.'+papelCaso112(r),dados:{area:departments[+r[1]],verba_bi:s.budget[+r[1]],relatorio:p.report}}
}
function agirMinistro(o){
 const n=normalize(String(o?.nome||'')),par=Object.entries(s.dev.staff).find(([,p])=>normalize(p.name)===n)
 if(!par)return
 const [r,p]=par,t=limpo(o.texto,220),nome=p.name
 const f={
  vazou(){p.loyalty=clamp(p.loyalty-6);p.leaked=s.m;s.a[4]=clamp(s.a[4]+pesar(-3));const x=prints92().find(q=>q.i===idMinistro(r)||q.i===-6);if(x&&livreParaVazar92())vida().vazaEm??={t:Date.now()+20000,p:x}},
  demissao(){delete s.dev.staff[r];chamarEx104(registrarSaida104(r,p,'pediu'));s.a[4]=clamp(s.a[4]+pesar(-2))},
  conspirou(){p.loyalty=clamp(p.loyalty-14);world().opposition=clamp(world().opposition+6)},
  brigou(){p.loyalty=clamp(p.loyalty-7);const q=Object.values(s.dev.staff).find(x=>normalize(x.name)===normalize(String(o.com||'')));if(q)q.loyalty=clamp(q.loyalty-7)},
  apoiou(){p.loyalty=clamp(p.loyalty+8)}
 }[o.acao]
 if(!f||!t)return
 f();fato(nome+' ('+roleName(r)+'): '+t);recordNews(nome,t,9,'Política');record46(nome,t)
 if(o.acao==='conspirou')semear(nome+' conspirou contra você: '+t,5,nome)
 if(o.acao==='demissao'&&!modal.open)toast(nome+' pediu demissão')
}
function acoesMinistro(i){
 const r=cargo62(i)
 return pessoa62(i)?btn('📋 Dar uma ordem','telaOrdem131('+i+')')+btn('Prometer verba','agradar62('+i+')')+btn('Cobrar lealdade','cobrar62('+i+')')+btn('Demitir',"dismiss51('"+r+"')"):btn('Nomear alguém',"hire('"+r+"')")
}
function agradar62(i){const p=pessoa62(i);p.loyalty=clamp(p.loyalty+4);semear('Você prometeu mais verba para a área de '+departments[+cargo62(i)[1]]+' a '+p.name,4,p.name);const t='Tua área vai receber mais verba. Conta comigo.';note37(i,t,true);responder60(i,t)}
function cobrar62(i){const p=pessoa62(i),x=perfil62(cargo62(i));p.loyalty=clamp(p.loyalty+(x.ambicao>60?-6:5));const t='Preciso saber de que lado você está.';note37(i,t,true);responder60(i,t)}
