// WhatsApp do presidente: Conversas só com quem já se falou, Contatos com todo mundo, Ligações e Você.
let aba89='conversas',filtro89=0,segurar89=null
const ICO89={conversas:'M4 5H20V16H10L5 20V16H4Z',contatos:'M12 4A4 4 0 1 0 12 12A4 4 0 1 0 12 4M4 21Q4 14 12 14Q20 14 20 21',tel:'M6 3L10 4L11 9L8.500 10.500Q10 14 13.500 15.500L15 13L20 14L21 18Q20 21 17 21Q4 19 3 7Q3 4 6 3Z',voce:'M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3M12 7.500A3 3 0 1 0 12 13.500A3 3 0 1 0 12 7.500M6.500 19Q8 15.500 12 15.500Q16 15.500 17.500 19',nova:'M4 5H20V16H10L5 20V16H4ZM12 7.500V13.500M9 10.500H15',grupo:'M9 5A3.500 3.500 0 1 0 9 12A3.500 3.500 0 1 0 9 5M2 20Q2 14 9 14Q16 14 16 20M16 6A3 3 0 0 1 16 12M18 14.500Q22 15.500 22 20',escudo:'M12 3L20 6V12Q19 18 12 21Q5 18 4 12V6Z',alerta:'M12 3L22 20H2ZM12 9V14M12 17V17.500',jornal:'M4 5H17V20H6Q4 20 4 18ZM17 9H20V18Q20 20 18 20M7 9H14M7 12.500H14M7 16H11',lei:'M12 4V20M7 20H17M5 7H19M5 7L2.500 13H7.500ZM19 7L16.500 13H21.500Z',predio:'M5 21V4H15V21M15 10H20V21M3 21H21M8 8H12M8 12H12M8 16H12'}
const svg89=(k,n=22)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICO89[k]+'"/></svg>'
const FARDA89={roupa:'farda',idade:.8}
const glifo89=(k,c)=>'<span class="glifo89" style="--c:'+c+'">'+svg89(k,24)+'</span>'
const farda89=i=>i===-2||ministro62(i)&&cargo62(i)==='m0'&&/^gen/i.test(who37(i))
function rosto89(i){
 const h=cara103(i),H=h?{h}:{}
 if(i>=0)return lider89(i,h)
 if(familia95(i)){const f=parente95(i);return retrato89(f.n,{...opRosto95(f),...H})}
 if(group46(i))return glifo89('grupo',['#2f7a68','#8a5a2b','#3d5f9a'][-i-6])
 if(i===-40)return glifo89('contatos','#8a969c')
 if(i===-41)return glifo89('escudo','#3a4654')
 if(i===-42)return glifo89('alerta','#a8443c')
 if(business48(i))return retrato89(directors44[firmIndex44(i)])
 return retrato89(who37(i),{...(farda89(i)?FARDA89:creator53(i)?{roupa:'casual',idade:.2}:{}),...H})
}
function avatar38(i,c=''){
 return '<span class="face38 '+c+'">'+rosto89(i)+(i>=0?bandeira89(i,'canto89'):business48(i)?'<i class="canto89 firma89">'+svg89('predio',11)+'</i>':'')+'</span>'
}
const nome89=i=>who37(i).split(' · ')[0]
function papel89(i){
 if(familia95(i)){const f=parente95(i);return rotulo95(f)+(f.id?' · '+f.id+(f.id>1?' anos':' ano'):'')}
 if(i>=0)return 'Governo · '+cn(i)
 if(vicep116(i))return i===ID116?'Vice-presidência':'Preside o '+nomePartido116()
 if(gov87(i))return 'Governo '+doEst87(ufGov87(i))
 if(business48(i))return directors44[firmIndex44(i)]+' · '+firms44[firmIndex44(i)][1]
 if(private48(i))return people48[index48(i)][1]
 if(creator53(i))return shows53[-60-i]
 if(special49(i))return role49(i)[1]
 if(group46(i))return 'Grupo · '+['ministros','governadores','líderes de países'][-i-6]
 return who37(i).split(' · ')[1]||''
}
const liga89=i=>!muted49(i)&&(i>=-5||ministro62(i)||ex104(i)||dep110(i)||vicep116(i)||gov87(i)||familia95(i)&&parente95(i).id>3)
const falou89=i=>expansion().threads[i]?.length>0
// Quem o presidente não conhece só entra na agenda depois que chama.
const agenda89=()=>phoneContacts().filter(i=>i===-40||private48(i)&&i!==-34?falou89(i):true)
const fixos89=()=>expansion().fixos||[]
const GRUPOS89=[['Todos',()=>true],['Família',i=>familia95(i)],['Governo',i=>i<0&&i>=-5||ministro62(i)||ex104(i)||dep110(i)||vicep116(i)],['Presidentes',i=>i>=0],['Empresas',i=>business48(i)],['Grupos',i=>group46(i)||i===-41||i===-42],['Bastidores',i=>private48(i)||i===-40],['Influenciadores',i=>creator53(i)],['Governadores',i=>gov87(i)]]
function contatos89(g=0){aba89='contatos';phoneGroup=g;phoneQuery='';phoneList()}
function irAba89(a){aba89=a;phoneQuery='';if(a==='contatos')phoneGroup=0;phoneList()}
function phoneList(){
 if(aba89==='conversas'&&intro48())persist()
 const e=phoneState(),titulo={conversas:'WhatsApp',contatos:'Contatos',ligacoes:'Ligações',voce:'Você'}[aba89],busca=aba89==='conversas'||aba89==='contatos'
 phoneFrame('<div class="waBar">'+btn('‹',aba89==='conversas'?'phoneHome()':"irAba89('conversas')")+titulo+(aba89==='conversas'&&e.unread>0?btn('Ler tudo','lerTudo67()','lerTudo67'):'')+'</div>'+
 (aba89==='conversas'&&!IA.viva()?seloIA():'')+
 (busca?'<input id="find38" type="search" placeholder="'+(aba89==='contatos'?'Pesquisar nome, país ou estado':'Pesquisar conversas')+'" aria-label="'+(aba89==='contatos'?'Pesquisar contatos':'Pesquisar conversas')+'" oninput="phoneQuery=this.value;phoneRows()"><div class="filters38"></div>':'')+
 '<div id="rows38" class="aba-'+aba89+'"></div>'+(aba89==='conversas'?'<button class="nova89" aria-label="Nova conversa" onclick="irAba89(\'contatos\')">'+svg89('nova',26)+'</button>':'')+
 '<div class="abas89" role="navigation" aria-label="WhatsApp">'+[['conversas','Conversas','conversas'],['contatos','Contatos','contatos'],['ligacoes','Ligações','tel'],['voce','Você','voce']].map(([k,t,ic])=>'<button onclick="irAba89(\''+k+'\')" '+(k===aba89?'aria-current="page"':'')+'><span>'+svg89(ic,24)+(k==='conversas'&&e.unread>0?'<em>'+Math.min(99,e.unread)+'</em>':'')+'</span>'+t+'</button>').join('')+'</div>','waList')
 if(busca)$('#find38').value=phoneQuery
 phoneRows()
}
const cru89=t=>String(t||'').replace(/\s+/g,' ')
function tique89(i,q,k){
 const lida=q.slice(k+1).some(m=>!m.mine)||digitando60.has(chave60(i))
 return muted49(i)||!lida&&vida().semSinal?.[i]?' <i class="tique89">✓</i>':' <i class="tique89 '+(lida?'lida89':'')+'" aria-label="'+(lida?'Lida':'Entregue')+'">✓✓</i>'
}
function phoneRows(){
 const box=$('#rows38');if(!box)return
 const e=phoneState(),y=box.scrollTop
 if(aba89==='ligacoes'){box.innerHTML=ligacoes89();return}
 if(aba89==='voce'){box.innerHTML=voce89();return}
 const acha=i=>normalize(who37(i)+' '+papel89(i)).includes(normalize(phoneQuery.trim()))
 if(aba89==='contatos'){
  $('.filters38').innerHTML=GRUPOS89.map((g,j)=>btn(g[0],'phoneGroup='+j+';phoneRows();$(\'#rows38\').scrollTop=0',j===phoneGroup?'sel38':'')).join('')
  const l=agenda89().filter(i=>(GRUPOS89[phoneGroup]||GRUPOS89[0])[1](i)&&acha(i)).map(i=>[i,nome89(i)]).sort((a,b)=>a[1].localeCompare(b[1],'pt-BR')||papel89(a[0]).localeCompare(papel89(b[0]),'pt-BR'))
  let letra=''
  box.innerHTML=l.map(([i,n])=>{const L=normalize(n)[0].toUpperCase(),t=L!==letra?'<h3 class="letra89">'+(letra=L)+'</h3>':'';return t+btn(avatar38(i)+'<div><strong>'+escapeText(n)+'</strong><span>'+escapeText(papel89(i))+'</span></div>'+(muted49(i)?'<small>Bloqueado</small>':''),'chat37('+i+')','contact38')}).join('')||'<div class="empty38">Nenhum contato com esse nome.</div>'
  box.scrollTop=y;return
 }
 const last=i=>e.threads[i].at(-1),fixo=i=>fixos89().includes(i),todas=phoneContacts().filter(falou89)
 $('.filters38').innerHTML=['Todas','Não lidas','Grupos'].map((n,j)=>btn(n,'filtro89='+j+';phoneRows()',j===filtro89?'sel38':'')).join('')
 $('.filters38').hidden=!todas.length&&!phoneQuery
 box.innerHTML=todas.filter(i=>[true,e.badges[i],group46(i)||i===-41||i===-42][filtro89]&&(acha(i)||phoneQuery.trim().length>2&&e.threads[i].some(m=>normalize(m.t).includes(normalize(phoneQuery.trim()))))).sort((a,b)=>fixo(b)-fixo(a)||last(b).seq-last(a).seq).map(i=>{
  const m=last(i),q=e.threads[i],n=e.badges[i]
  const linha=digitando60.has(chave60(i))?'<em class="escreve89">digitando…</em>':(m.mine?tique89(i,q,q.length-1)+' ':'')+(m.voz?escapeText(m.voz.split(' ')[0])+': ':'')+escapeText(cru89(m.t).slice(0,90))
  return btn(avatar38(i)+'<div><strong>'+escapeText(who37(i))+'</strong><span>'+linha+'</span></div><small class="'+(n?'novo89':'')+'">'+(m.date===date(s.m)?m.time||'':escapeText(m.date))+'<i>'+(muted49(i)?'🔇':'')+(fixo(i)?'📌':'')+(n?'<b>'+n+'</b>':'')+'</i></small>','chat37('+i+')','contact38" data-c="'+i)
 }).join('')+(phoneQuery.trim().length>1?(l=>l.length?'<h3 class="letra89">Contatos</h3>'+l.slice(0,30).map(i=>btn(avatar38(i)+'<div><strong>'+escapeText(nome89(i))+'</strong><span>'+escapeText(papel89(i))+'</span></div>','chat37('+i+')','contact38')).join(''):'')(agenda89().filter(i=>!falou89(i)&&acha(i))):'')||(todas.length?'<div class="empty38">Nada por aqui.</div>':'<div class="vazio89">'+svg89('conversas',46)+'<strong>Nenhuma conversa ainda</strong><p>Quando alguém chamar, a conversa aparece aqui. Para falar primeiro, escolha um contato.</p>'+btn('Abrir contatos',"irAba89('contatos')",'gold')+'</div>')
 box.scrollTop=y
}
function ligacoes89(){
 const l=state49().calls
 return '<div class="chamar89">'+btn(svg89('tel')+'<span>Ligar para alguém</span>','discar89()')+'</div>'+(l.length?'<h3 class="letra89">Recentes</h3>'+l.map(c=>'<div class="contact38 linha89"><button class="quem89" onclick="perfil89('+c.i+')">'+avatar38(c.i)+'<div><strong>'+escapeText(who37(c.i))+'</strong><span>'+(c.perdida?'<em class="perdida89">Recusada</em>':'Ligação')+' · '+date(c.m)+'</span></div></button>'+(liga89(c.i)?'<button class="tel89" aria-label="Ligar para '+escapeText(nome89(c.i))+'" onclick="call49('+c.i+')">'+svg89('tel')+'</button>':'')+'</div>').join(''):'<div class="empty38">Nenhuma ligação ainda.</div>')
}
function discar89(){
 const l=agenda89().filter(liga89)
 modal.querySelector('#rows38').innerHTML='<h3 class="letra89">Para quem?</h3>'+l.sort((a,b)=>nome89(a).localeCompare(nome89(b),'pt-BR')).map(i=>btn(avatar38(i)+'<div><strong>'+escapeText(nome89(i))+'</strong><span>'+escapeText(papel89(i))+'</span></div><small>'+svg89('tel',20)+'</small>','call49('+i+')','contact38')).join('')
}
function voce89(){
 const bl=state49().blocked,eu=s.fora?'Ex-'+(s.fora.titulo||'presidente').toLowerCase():tituloDe(s)
 return '<div class="ficha89"><span class="face38 grande89">'+eu89()+bandeira89(-1,'canto89')+'</span><h2>'+escapeText(s.name)+'</h2><p>'+escapeText(eu+' · '+country37())+'</p>'+btn('Trocar minha foto','trocarRosto89()','trocar89')+'</div>'+
 '<div class="bloco89"><small>INTELIGÊNCIA ARTIFICIAL</small>'+seloIA()+'</div>'+
 '<div class="bloco89"><small>CONTATOS BLOQUEADOS</small>'+(bl.map(i=>btn(avatar38(i)+'<div><strong>'+escapeText(who37(i))+'</strong><span>Toque para ver</span></div>','perfil89('+i+')','contact38')).join('')||'<p>Ninguém bloqueado.</p>')+'</div>'
}
function trocarRosto89(ela=meuRosto89().ela,p=0){
 const m=meuRosto89()
 $('#rows38').innerHTML='<h3 class="letra89">Escolha o seu rosto</h3><div class="sexo89">'+btn('Homem','trocarRosto89(false)',ela?'':'sel38')+btn('Mulher','trocarRosto89(true)',ela?'sel38':'')+'</div><div class="rostos89">'+Array.from({length:12},(_,k)=>{const n=p*12+k;return '<button aria-label="Rosto '+(n+1)+'" class="'+(m.n===n&&m.ela===ela?'on89':'')+'" onclick="usarRosto89('+n+','+ela+')">'+eu89({n,ela})+'</button>'}).join('')+'</div>'+btn('Ver outros','trocarRosto89('+ela+','+(p+1)%5+')','trocar89')
 $('#rows38').scrollTop=0
}
function usarRosto89(n,ela){vida().rosto={n,ela};persist();phoneRows();toast('Foto trocada')}
// Começo de uma conversa que ainda não existe. Ela só entra em Conversas depois da primeira mensagem.
function cartao89(i){return '<div class="inicio89">'+avatar38(i,'grande89')+'<strong>'+escapeText(nome89(i))+'</strong><span>'+escapeText(papel89(i))+'</span><p>Vocês ainda não conversaram. Mande a primeira mensagem.</p></div>'}
function perfil89(i){
 const acao=(ic,t,f)=>'<button onclick="'+f+'">'+(ICO89[ic]?svg89(ic):'<b>'+ic+'</b>')+t+'</button>',fixo=fixos89().includes(i),linhas=[]
 if(i>=0)linhas.push(['Apoio ao Brasil',s.countries[i][1]+'%'],['Tensão',tension(i)+'%'],['Posição',opiniao70(i)])
 else if(gov87(i)){const u=uf84(ufGov87(i));linhas.push(['Apoio no estado',u.pop+'%'],['Posição',u.ally?'Base do governo':'Oposição'],['O estado produz',setores87(ufGov87(i)).slice(0,3).map(x=>x.n).join(', ')])}
 else if(ministro62(i)&&pessoa62(i))linhas.push(['Lealdade',pessoa62(i).loyalty+'%'],['Perfil',pessoa62(i).style])
 else if(vicep116(i))linhas.push(...(!apita116()?[['Poder real','Nenhum']]:i===ID116?[['Lealdade',vice116().af+'%'],['Jeito',ESTILO116[vice116().e]]]:[['Partido contigo',partido116().af+'%'],['Linha',PARTIDO110[partido116().p]]]))
 else if(dep110(i)){const k=kDep110(i);linhas.push(['Confiança em você',cam110().d[k].af+'%'],['Votos que leva',PESO110(k)],['Quer',DEP110[k][5]])}
 else if(ex104(i))linhas.push(['Consideração por você',exDe104(i).af+'%'],['Hoje',LADO104[exDe104(i).lado]])
 else if(familia95(i))linhas.push(['Carinho por você',parente95(i).af+'%'],['Jeito',parente95(i).j])
 else if(creator53(i))linhas.push(['Seguidores',mil92(fans53(voices53[-60-i]))],['Assunto',CRIADORES92[-60-i].area],['Posição',postura92(-60-i)])
 linhas.push(['Discrição',discricao92(i)])
 phoneFrame('<div class="waBar">'+btn('‹',"voltar89("+i+")")+'Dados do contato</div><div id="perfil89"><div class="ficha89">'+avatar38(i,'grande89')+'<h2>'+escapeText(nome89(i))+'</h2><p>'+escapeText(papel89(i))+'</p><div class="acoes89">'+acao('conversas','Mensagem','chat37('+i+')')+(liga89(i)?acao('tel','Ligar','call49('+i+')'):'')+(i>=0?acao('✈','Ver país','modal.close();partner('+i+')'):gov87(i)?acao('predio','Ver estado','telaEstado87('+ufGov87(i)+')'):'')+'</div></div>'+
 (i>=0?'<div class="bloco89 pais89">'+bandeira89(i)+'<div><strong>'+escapeText(cn(i))+'</strong><small>'+escapeText(profiles46[profile46(i)]||'')+'</small></div></div>':'')+
 (linhas.length?'<div class="bloco89">'+linhas.map(([a,b])=>'<p class="dado89"><span>'+a+'</span><b>'+escapeText(String(b))+'</b></p>').join('')+'</div>':'')+
 '<div class="bloco89 lista89">'+(falou89(i)?btn(fixo?'Desafixar conversa':'Fixar conversa no topo','fixar89('+i+')')+btn('Apagar conversa','apagar89('+i+')','ruim89'):'')+btn(muted49(i)?'Desbloquear contato':'Bloquear contato','bloquear89('+i+')','ruim89')+'</div></div>','waList')
}
let origem89=null
function voltar89(i){if(origem89==='lista'){origem89=null;phoneList()}else falou89(i)?chat37(i):phoneList()}
function fixar89(i){const e=expansion(),l=e.fixos||=[],k=l.indexOf(i);if(k>=0)l.splice(k,1);else if(l.length>=3)return toast('Dá para fixar até 3 conversas.');else l.push(i);persist();perfil89(i);toast(k>=0?'Conversa solta':'Conversa fixada')}
function bloquear89(i){const g=state49();g.blocked=muted49(i)?g.blocked.filter(k=>k!==i):[...g.blocked,i];persist();perfil89(i)}
function apagar89(i){
 show('Apagar conversa','<p>As mensagens com '+escapeText(nome89(i))+' somem do celular. O contato continua na agenda e lembra do que vocês combinaram.</p>'+btn('Apagar','apagou89('+i+')','danger wide')+btn('Cancelar','perfil89('+i+')','wide'))
}
function apagou89(i){
 const e=expansion();delete vida().espera?.[i];digitando60.delete(chave60(i));aoVivo64.delete(chave60(i))
 e.unread=Math.max(0,e.unread-(e.badges?.[i]||0));delete e.badges?.[i];delete e.threads[i]
 if(e.fixos)e.fixos=e.fixos.filter(k=>k!==i)
 persist();aba89='conversas';phoneList();toast('Conversa apagada')
}
// Segurar o dedo em uma conversa abre os dados do contato, com fixar, apagar e bloquear.
modal.addEventListener('pointerdown',e=>{const c=e.target.closest?.('.contact38[data-c]');clearTimeout(segurar89?.t);segurar89=c?{y:e.clientY,x:e.clientX,t:setTimeout(()=>{segurar89={fim:true};origem89='lista';perfil89(+c.dataset.c)},550)}:null})
modal.addEventListener('pointermove',e=>{if(segurar89?.t&&Math.hypot(e.clientX-segurar89.x,e.clientY-segurar89.y)>9){clearTimeout(segurar89.t);segurar89=null}})
for(const t of ['pointerup','pointercancel'])modal.addEventListener(t,()=>{clearTimeout(segurar89?.t);if(!segurar89?.fim)segurar89=null})
modal.addEventListener('click',e=>{if(segurar89?.fim){segurar89=null;e.stopPropagation();e.preventDefault()}},true)
modal.addEventListener('contextmenu',e=>{const c=e.target.closest?.('.contact38[data-c]');if(c)e.preventDefault()})
