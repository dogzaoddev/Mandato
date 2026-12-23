// Nuclear, Assembleia, Laboratório, Megaobras, Estúdio e Constituição: um visual para cada app.
// ---- Nuclear ----
function relogio82(){
 const g=strategy46(),n=g.countries.filter((c,i)=>!annexed(i)&&c.phase===4).length+(g.br.phase===4?1:0),o=g.countries.filter((c,i)=>!annexed(i)&&c.phase===2).length+(g.br.phase===2?1:0),w=world().wars.filter(x=>x.stage===2).length+(defense().war?1:0)
 return Math.max(1,Math.min(15,15-n*2-o-w))
}
function paginaNuc82(){
 const m=device52?.mode||0,min=relogio82(),a=-min*6
 return tabs52(['Arsenal','Energia','No mundo'])+(m===1?'<section class="reator82"><svg viewBox="0 0 120 90" aria-hidden="true"><path d="M14 86Q30 50 20 14H48Q40 50 54 86ZM62 86Q76 52 68 24H92Q86 52 102 86Z" fill="#d9d4bd"/><g class="vapor82" fill="#fff" opacity=".6"><circle cx="34" cy="8" r="8"/><circle cx="44" cy="3" r="6"/><circle cx="80" cy="18" r="7"/></g></svg><div><small>ENERGIA CIVIL</small><h2>'+energy()+'%</h2><p>de autonomia energética</p></div></section>'+atomic():
 '<section class="fim82"><svg viewBox="0 0 200 200" aria-label="Faltam '+min+' minutos para a meia-noite"><circle cx="100" cy="100" r="92" fill="#1d1a0c" stroke="#ffd21f" stroke-width="5"/>'+Array.from({length:12},(_,k)=>'<path d="M100 16V'+(k%3?24:32)+'" stroke="'+(k?'#ffd21f':'#ff4b32')+'" stroke-width="'+(k%3?3:6)+'" transform="rotate('+k*30+' 100 100)"/>').join('')+'<path d="M100 100V52" stroke="#fff" stroke-width="7" stroke-linecap="round" transform="rotate('+(a/12)+' 100 100)"/><path d="M100 100V28" stroke="#ff4b32" stroke-width="4" stroke-linecap="round" transform="rotate('+a+' 100 100)"/><circle cx="100" cy="100" r="7" fill="#ffd21f"/></svg><div><small>RELÓGIO DO FIM DO MUNDO</small><h2>'+min+(min>1?' minutos':' minuto')+'</h2><p>para a meia-noite. Armas prontas, obras e guerras adiantam o ponteiro.</p></div></section>'+nuclear46(m===2))
}
// ---- Assembleia ----
let mesa82={k:0,v:0,vivo:null}
function votos82(k,i,yes,argumento){
 const g=state49(),c=strategy46().countries[i],lob=g.lobby?.m===s.m?g.lobby.ids:[]
 return neighbors.map((_,j)=>{
  if(annexed(j))return null
  let n=s.countries[j][1]+bond37(j)*2+stance46(j)+(allied(j)?12:0)+(lob.includes(j)?12:0)+(yes===0?argumento:yes===1?-argumento:0)
  if(k===1)n+=tension(i)/3-20+(c.phase===4?14:0)
  if(k===2)n+=c.phase>=2&&c.phase<=4?10:-15
  if(k===3)n+=(s.a[5]-60)/2-(strategy46().br.phase===4?20:0)
  if(j===i&&(k===1||k===2)||enemy(j))n=0
  return n>=55?0:n>=45?2:1
 })
}
const CORV82=['#3fcf8e','#f0635a','#f1c453']
function plenario82(v,anima){
 const l=v.map((x,j)=>[x,j]).filter(([x])=>x!=null).sort((a,b)=>[0,2,1][a[0]]-[0,2,1][b[0]]),filas=[62,82,102,122,142],tot=filas.reduce((a,b)=>a+b,0),pts=[]
 let falta=l.length+1;filas.forEach((r,f)=>{const n=f===4?falta:Math.round((l.length+1)*r/tot);falta-=n;for(let k=0;k<n;k++)pts.push([Math.PI*(1-(n>1?k/(n-1):.5)),r])})
 pts.sort((a,b)=>b[0]-a[0]||a[1]-b[1])
 const tudo=[...l];tudo.splice(l.filter(([x])=>x===0).length,0,[mesa82.v===2?2:mesa82.v,-1])
 return '<svg viewBox="0 0 320 172" class="plenario82 '+(anima?'conta82':'')+'" aria-label="Plenário">'+tudo.map(([x,j],k)=>{const [a,r]=pts[k]||[0,142],X=160+Math.cos(a)*r,Y=158-Math.sin(a)*r;return '<circle cx="'+X.toFixed(1)+'" cy="'+Y.toFixed(1)+'" r="'+(j<0?7.5:5.6)+'" fill="'+CORV82[x]+'" '+(j<0?'stroke="#fff" stroke-width="2.5"':'')+' style="animation-delay:'+(k*28)+'ms" onclick="toast(\''+(j<0?'Brasil':escapeText(cn(j)).replaceAll("'",'’'))+' · '+['a favor','contra','em cima do muro'][x]+'\')"/>'}).join('')+'<path d="M128 170V156H192V170Z" fill="#c69a55"/></svg>'
}
function paginaOnu82(){
 const g=state49(),m=device52?.mode||0
 if(m===1)return tabs52(['Plenário','Histórico'])+(g.votes.map(v=>'<article><small>'+date(v.month)+'</small><h3>'+escapeText(v.summary)+'</h3><p>'+escapeText(v.effect)+'</p><details><summary>Quem votou em quê</summary>'+v.list.map((a,j)=>'<p><b>'+['A favor','Contra','Abstenção'][j]+'</b> · '+a.map(escapeText).join(', ')+'</p>').join('')+'</details></article>').join('')||'<p>Nenhuma votação ainda.</p>')
 const livre=g.session!==s.m,vivo=mesa82.vivo?.m===s.m&&mesa82.vivo.jogo===s?mesa82.vivo:null,v=vivo?vivo.v:votos82(mesa82.k,counterpart,mesa82.v,0),n=[0,1,2].map(x=>v.filter(y=>y===x).length+(mesa82.v===x?1:0)),anima=vivo&&!vivo.visto;if(vivo)vivo.visto=true
 return tabs52(['Plenário','Histórico'])+'<section class="sala82"><small>'+(vivo?'RESULTADO':'COMO OS PAÍSES DEVEM VOTAR HOJE')+'</small>'+plenario82(v,anima)+'<div class="placar82">'+['A favor','Contra','Indecisos'].map((t,k)=>'<span><b style="color:'+CORV82[k]+'">'+n[k]+'</b>'+(vivo&&k===2?'Abstenções':t)+'</span>').join('')+'</div>'+(vivo?'<p><b>'+escapeText(g.votes[0].summary.split(' · ').slice(0,-1).join(' · '))+'</b><br>'+escapeText(g.votes[0].effect)+'</p>':'')+'</section>'+
 '<p>'+(g.seat?'O Brasil tem cadeira permanente e pode vetar.':'O Brasil ainda disputa uma cadeira permanente.')+' Conselho: '+council49().map(cn).concat(g.seat?['Brasil']:[]).map(escapeText).join(', ')+'.</p>'+
 (livre?'<h3>Proposta</h3><div class="opcoes73">'+resolutions49.map((t,k)=>k===3&&g.seat?'':'<button aria-pressed="'+(mesa82.k===k)+'" onclick="mesa82.k='+k+';mexer82()"><span>'+t+'</span></button>').join('')+'</div>'+(mesa82.k===3?'':chooseCountry())+
 '<h3>Voto do Brasil</h3><div class="opcoes73 tres82">'+['A favor','Contra','Abstenção'].map((t,k)=>'<button aria-pressed="'+(mesa82.v===k)+'" onclick="mesa82.v='+k+';mexer82()"><span>'+t+'</span></button>').join('')+'</div>'+
 btn('🤝 Conquistar votos · 1 bi por país','lobby82()','wide')+'<label>Discurso na tribuna<textarea maxlength="500" id="speech49" placeholder="Falar de paz, diálogo e cooperação convence mais gente."></textarea></label>'+btn('Discursar e abrir a votação','vote49()','gold wide'):'<p>A próxima sessão é em '+date(s.m+1)+'.</p>')
}
function mexer82(){const t=$('#speech49')?.value||'',el=$('aside'),y=el.scrollTop;render();if($('#speech49'))$('#speech49').value=t;el.scrollTop=y}
function lobby82(){
 const g=state49(),ja=g.lobby?.m===s.m?g.lobby.ids:[],v=votos82(mesa82.k,counterpart,mesa82.v,0),l=neighbors.map((_,i)=>i).filter(i=>v[i]!=null&&v[i]!==0&&!ja.includes(i)&&!enemy(i)&&!(i===counterpart&&[1,2].includes(mesa82.k))).sort((a,b)=>s.countries[b][1]-s.countries[a][1])
 if(!l.length)return toast('Não há mais votos para conquistar.')
 const fala=$('#speech49')?.value||''
 escolherPaises72({titulo:'Conquistar votos',texto:'Cada país recebe 1 bi em cooperação e fica mais perto de votar com o Brasil neste mês.',lista:l,max:20,detalhe:i=>(v[i]===2?'Indeciso':'Contra')+' · apoio '+s.countries[i][1]+'%',botao:n=>'Negociar com '+n+(n>1?' países · ':' país · ')+n+' bi',ok:ids=>{
  if(!canPay(ids.length))return toast('Faltam recursos no Tesouro.')
  transfer(-ids.length);g.lobby={m:s.m,ids:[...ja,...ids]};const d=votos82(mesa82.k,counterpart,mesa82.v,0),n=ids.filter(i=>d[i]===0).length;modal.close();persist();render();if($('#speech49'))$('#speech49').value=fala;toast(n+' de '+ids.length+' passaram para o teu lado.')}})
}
// ---- Laboratório ----
function paginaLab82(){
 const t=standings49(),eu=t.findIndex(x=>x[0]==='Brasil'),lista=[...new Set([0,1,2,3,eu])].sort((a,b)=>a-b),max=t[0][1]||1
 return '<section class="pista82"><small>CORRIDA TECNOLÓGICA</small><h2>'+(eu+1)+'º lugar no mundo</h2>'+lista.map(k=>'<div class="'+(k===eu?'eu82':'')+'"><span>'+(k+1)+'º '+escapeText(t[k][0])+'</span><i><b style="width:'+Math.max(6,t[k][1]/max*100)+'%"></b></i><em>'+t[k][1]+'</em></div>').join('')+'</section>'+
 '<h3>Projetos</h3><div class="tubos82">'+tech49.map(([n,c,d,b],j)=>{const p=state49().tech[j],f=p?p.done?100:clamp(Math.round(100*(1-(p.end-s.m)/d))):0;return '<article><div class="tubo82"><i style="height:'+f+'%"></i><b>'+['🧠','💻','📱','⚛','🌐'][j]+'</b></div><div><h3>'+n+'</h3><p>'+b+'</p>'+(p?p.done?'<strong>Pronto</strong>':'<small>Fica pronto em '+date(p.end)+' · '+f+'%</small>':btn('Investir '+c+' bi · '+d+' meses','fund49('+j+')','wide'))+'</div></article>'}).join('')+'</div>'+
 (done(3)?'<h3>Missões da '+agencies[3][0]+'</h3>'+operations(3):'')+sede80(3)
}
// ---- Megaobras ----
let obra82=0
const obras82=()=>builds37.map((_,i)=>i).filter(i=>i!==4&&(i<8||i>=14))
function paginaMega82(){
 const l=obras82();if(!l.includes(obra82))obra82=l[0]
 const e=expansion(),est=i=>built37(i)?'feita82':e.works[i]?'indo82':'',cont=l.filter(built37).length
 const [n,,,c,d,b,req]=builds37[obra82],p=e.works[obra82]
 return '<section class="planta82"><small>PLANTA NACIONAL · '+cont+' DE '+l.length+' PRONTAS</small><svg viewBox="50 53 715 720" aria-label="Mapa das megaobras">'+Object.values(states).map(x=>'<path d="'+x+'"/>').join('')+l.map((i,k)=>{const [x,y]=place44(i),X=x||110+(k%4)*46,Y=y||700;return '<g class="'+est(i)+(i===obra82?' on82':'')+'" transform="translate('+X+' '+Y+')" onclick="obra82='+i+';mexer82()"><circle r="30" fill="transparent"/><circle r="20"/><text y="8" text-anchor="middle">'+(k+1)+'</text></g>'}).join('')+(l.some(i=>!place44(i)[0])?'<text x="80" y="755" class="nota82">Local definido no início</text>':'')+'</svg></section>'+
 '<article class="obra82"><h3>'+(l.indexOf(obra82)+1)+'. '+n+'</h3><p>'+b+' · PIB +0,2</p>'+(built37(obra82)?'<strong>Obra concluída</strong>'+btn('Ver no mapa','locate37('+obra82+')','link'):p?meter('Entrega em '+date(p.end),clamp(Math.round(100*(s.m-p.start)/(p.end-p.start)))):req!=null&&!built37(req)?'<p>Precisa antes de: '+builds37[req][0]+'</p>':btn('Construir · '+c+' bi · '+d+' meses','start37('+obra82+')','gold wide'))+'</article>'+
 '<div class="lista82">'+l.map((i,k)=>'<button aria-pressed="'+(i===obra82)+'" class="'+est(i)+'" onclick="obra82='+i+';mexer82();$(\'aside\').scrollTop=0"><b>'+(k+1)+'</b><span>'+builds37[i][0]+'</span><small>'+(built37(i)?'✓ pronta':e.works[i]?'até '+date(e.works[i].end):builds37[i][3]+' bi')+'</small></button>').join('')+'</div>'
}
// ---- Estúdio ----
function paginaEst82(){
 const g=state49(),m=device52?.mode||0
 return tabs52(['Ao vivo','Falar ao país','Pesquisas'])+[()=>'<section class="tv82"><svg viewBox="0 0 320 170" aria-hidden="true"><rect width="320" height="170" fill="#22101a"/><path d="M0 0H320V110H0Z" fill="#3a1626"/><g fill="#ffd9a0" class="brilha72"><path d="M30 0H70L52 22ZM250 0H290L268 22Z"/></g><path d="M96 30H224V96H96Z" fill="#1c6b4c"/><path d="M160 40L204 63 160 86 116 63Z" fill="#f1cf55"/><circle cx="160" cy="63" r="13" fill="#27558f"/><path d="M70 120H250V170H70Z" fill="#8a3048"/><circle cx="160" cy="98" r="13" fill="#0f0a10"/><path d="M136 132Q140 112 160 112T184 132Z" fill="#0f0a10"/></svg><span>'+(g.live===s.m?'FORA DO AR':'● PRONTO')+'</span></section>'+
  (g.live===s.m?'<p>Você já fez a live deste mês. A próxima fica para '+date(s.m+1)+'.</p>':'<label>Sobre o que é a live?<textarea id="live49" maxlength="420" placeholder="Boa noite, Brasil. Hoje eu quero falar de…"></textarea></label>'+btn('● Entrar ao vivo','aoVivo82()','gold wide'))+
  '<article><p>'+escapeText(socialBrief49())+'</p>'+meter('Apoio popular',approval())+'</article>',
 ()=>'<div class="palcos82">'+btn('<b>🎤</b><strong>Coletiva de imprensa</strong><small>'+(socialState().press===s.m?'Já feita neste mês':'Jornalistas perguntam ao vivo')+'</small>','pressRoom()')+btn('<b>📜</b><strong>Pronunciamento</strong><small>'+(s.speech===s.m?'Já feito neste mês':'Escolha um público e fale à nação')+'</small>','speech()')+'</div>',
 ()=>btn(g.poll===s.m?'Rever a pesquisa do mês':'Pesquisar o que o povo quer','poll49()','gold wide')+(g.reports.slice(0,10).map(r=>'<article>'+escapeText(r)+'</article>').join('')||'<p>Nenhuma pesquisa ainda.</p>')][m]()
}
let live82=null
const FALLIVE82=['Presente de Belém! 👏','E o preço do gás, presidente?','Primeira vez na live 🇧🇷','Promessa boa, quero ver no papel','Meu avô está assistindo e aplaudindo','Responde o pessoal do interior!','kkkk esse jeito de falar','Quando chega na minha cidade?','Fala do hospital','Isso aí! 🔥','Tô sem emprego há 8 meses, olha pra gente','Som está baixo','Muito bem explicado','Conversa fiada','Manda um salve pra Caruaru']
function aoVivo82(){
 const t=limpo($('#live49')?.value,420),g=state49()
 if(!t)return toast('Escreva sobre o que você vai falar.')
 if(g.live===s.m)return
 g.live=s.m;g.tag='#BrasilAoVivo';post(12,'Ao vivo da Presidência',t);fato('O presidente fez uma live: '+t.slice(0,160))
 const v=live82={jogo:s,falas:[t],gente:Math.round((approval()+20)*13500),n:0,efeito:0,fila:[]}
 show('Ao vivo','<div class="live82"><div class="topo82"><span>● AO VIVO</span><b id="gente82"></b></div><div id="chat82" aria-live="polite"></div><div class="amor82" aria-hidden="true"></div><form onsubmit="event.preventDefault();responder82()"><input id="resp82" maxlength="240" autocomplete="off" placeholder="Responder ao vivo" aria-label="Responder ao vivo"><button aria-label="Enviar">➤</button></form>'+btn('Encerrar a live','modal.close();fimLive82()','wide')+'</div>')
 persist();dizerLive82(t);rodada82()
 const r=setInterval(()=>{
  if(live82!==v){clearInterval(r);return}
  if(!modal.open||!$('#chat82')){clearInterval(r);return fimLive82()}
  v.gente=Math.max(900,Math.round(v.gente*(1+(Math.random()-.46)*.03+v.efeito*.002)));$('#gente82').textContent='👁 '+men(v.gente)
  const c=v.fila.shift();if(c)linhaLive82(c[0],c[1])
  if(moving()&&Math.random()<.5+v.efeito*.08){const h=document.createElement('i');h.textContent=v.efeito<-1?'👎':pick(['❤️','❤️','👏','🇧🇷']);h.style.right=8+Math.random()*50+'px';$('.amor82').append(h);setTimeout(()=>h.remove(),2600)}
 },850)
}
function linhaLive82(n,t,eu){const el=$('#chat82');if(!el)return;const x=document.createElement('p');if(eu)x.className='eu82';x.innerHTML='<b>'+escapeText(n)+'</b> '+escapeText(t);el.append(x);while(el.children.length>40)el.firstChild.remove();el.scrollTop=el.scrollHeight}
const dizerLive82=t=>linhaLive82(s.name||'Presidente',t,true)
async function rodada82(){
 const v=live82;let l=null
 if(IA.viva())try{
  const r=await IA.json(`Live do presidente em um jogo. ${REGRAS}
ESTADO DO JOGO: ${JSON.stringify(retrato())}
FALAS DELE NA LIVE, EM ORDEM: ${JSON.stringify(v.falas)}
Escreva os comentários que sobem na tela logo depois da ÚLTIMA fala: gente de cidades diferentes, fãs, críticos, piadistas, quem pede coisa concreta. Curtos, com emoji às vezes, reagindo ao que ele disse.
Responda só com JSON: {"comentarios":[{"nome":"apelido curto","texto":"até 80 caracteres"}],"efeito":0}
12 comentários. efeito de -3 a 3: quanto essa fala agradou o público.`,30000)
  l=(Array.isArray(r.comentarios)?r.comentarios:[]).map(c=>[limpo(c?.nome,24)||'anônimo',limpo(c?.texto,120)]).filter(c=>c[1]).slice(0,14);if(live82===v)v.efeito+=entre(r.efeito,-3,3)
 }catch{}
 if(live82!==v)return
 if(!l?.length){l=FALLIVE82.slice().sort(()=>Math.random()-.5).slice(0,9).map(t=>[pick(firstNames)+Math.floor(Math.random()*90+10),t]);v.efeito+=pick([-1,0,1,1])}
 v.fila.push(...l)
}
function responder82(){
 const v=live82,c=$('#resp82'),t=limpo(c?.value,240);if(!v||!t)return
 if(v.n>=4)return toast('A produção avisa: hora de encerrar.')
 v.n++;c.value='';v.falas.push(t);v.fila=v.fila.slice(0,2);dizerLive82(t);rodada82()
}
function fimLive82(){
 const v=live82;live82=null;if(!v||v.jogo!==s)return
 const e=Math.max(-4,Math.min(4,v.efeito)),p=ajustarModo([0,e,0,Math.round(e/2),0,0,0,0,0]);s.a=s.a.map((x,k)=>clamp(x+(p[k+1]||0)))
 state49().reports.unshift(date(s.m)+' · Live com '+men(v.gente)+' pessoas · '+(e>1?'agradou':e<-1?'pegou mal':'dividiu opiniões')+' · '+v.falas[0].slice(0,120))
 Diretor.notar('O presidente fez uma live para '+men(v.gente)+' pessoas e '+(e>1?'agradou':e<-1?'pegou mal':'dividiu opiniões')+'. Falas: '+v.falas.join(' | ').slice(0,600),true)
 persist();render();toast('Live encerrada · '+(e>1?'o público gostou':e<-1?'pegou mal':'opiniões divididas'))
}
// ---- Constituição ----
function paginaCon82(){
 const c=charter()
 return '<section class="carta82"><b>'+(c.flag||'🇧🇷')+'</b><small>CONSTITUIÇÃO</small><h2>'+escapeText(country37())+'</h2><p>'+forms37[c.form]+' · '+(advisory()?'STF só com pareceres':'STF com revisão judicial')+' · Congresso '+['normal','consultivo','forte'][c.house]+'</p><hr><p><i>Art. 1º</i> O poder emana '+(c.form===2?'da Coroa':'do povo')+' e é exercido por '+escapeText(tituloDe(s)+' '+s.name)+'.</p><p><i>Art. 2º</i> São '+(3+expansion().ministries.length)+' os grandes públicos atendidos pelo governo.</p></section><h3>Reescrever a Carta</h3>'+constitution37()
}
