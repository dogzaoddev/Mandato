// Agenda do presidente: cinco blocos de tempo por mês. O padrão é equilibrado e se repete sozinho.
const AREAS121=[['🏛','Governar','Economia e lealdade da equipe'],['🏘','Rua','Apoio do povo e dos estados esquecidos'],['⚖️','Congresso','Mais articulação e deputados mais próximos'],['🏠','Família','Carinho em casa'],['😴','Descanso','Energia e saúde']]
const agenda121=()=>vida().agenda??=[1,1,1,1,1]
const extra121=k=>s.vida?.agenda?s.vida.agenda[k]-1:0
const CHOQUES121=[
 {t:()=>'A apresentação da escola de alguém da família caiu no dia da reunião com governadores.',a:['Ir à escola',()=>{vivos95().slice(0,3).forEach(([,i])=>mudarAf95(i,8));republic().regions.slice(0,3).forEach(u=>u.pop=clamp(u.pop-2));return 'Você chegou atrasado, sentou no fundo e chorou escondido.'}],b:['Receber os governadores',()=>{republic().regions.forEach(u=>u.pop=clamp(u.pop+1));vivos95().slice(0,3).forEach(([,i])=>mudarAf95(i,-5));return 'Reunião boa. O vídeo da escola chegou pelo celular.'}]},
 {t:()=>'Líderes do Congresso marcaram um café na mesma hora em que uma comunidade espera a tua visita.',a:['Tomar o café',()=>{cam110().d.forEach(d=>d.af=clamp(d.af+2));s.a[0]=clamp(s.a[0]-1);return 'O café foi longo e rendeu. Na comunidade, a cadeira ficou vazia.'}],b:['Ir à comunidade',()=>{s.a[0]=clamp(s.a[0]+2);cam110().d.slice(0,8).forEach(d=>d.af=clamp(d.af-3));return 'Dona Lurdes te deu um pedaço de bolo e três cobranças.'}]},
 {t:()=>'Teu médico pede um dia de exames. A equipe econômica pede o mesmo dia.',a:['Fazer os exames',()=>{pessoal95().saude=clamp(pessoal95().saude+12);s.a[1]=clamp(s.a[1]-1);return 'Tudo em ordem. “Menos café, presidente.”'}],b:['Ficar com a economia',()=>{s.gdp=Math.round((s.gdp+.1)*10)/10;pessoal95().saude=clamp(pessoal95().saude-6);return 'O plano ficou bom. A dor nas costas também ficou.'}]},
 {t:()=>'Um embaixador convida para um jantar. Os estudantes convidam para um debate, na mesma noite.',a:['Jantar com o embaixador',()=>{s.a[5]=clamp(s.a[5]+2);s.a[2]=clamp(s.a[2]-1);return 'Vinho bom, conversa melhor.'}],b:['Debater com os estudantes',()=>{s.a[2]=clamp(s.a[2]+2);s.a[5]=clamp(s.a[5]-1);return 'Vaiaram no começo e pediram foto no fim.'}]}]
function telaAgenda121(){
 const a=agenda121(),r=5-a.reduce((x,y)=>x+y,0),v=vida(),c=v.choque!=null&&v.choque.m===s.m&&!v.choque.f?CHOQUES121[v.choque.k]:null
 show('Dividir meu tempo','<p>Você tem cinco blocos de tempo. A agenda se repete todo mês, mude quando quiser.</p><div class="agenda121">'+AREAS121.map(([e,n,d],k)=>'<div><span>'+e+'</span><p><b>'+n+'</b><small>'+d+'</small></p><button aria-label="Menos '+n+'" onclick="muda121('+k+',-1)" '+(a[k]?'':'disabled')+'>−</button><em aria-label="'+a[k]+' blocos">'+('●'.repeat(a[k])||'○')+'</em><button aria-label="Mais '+n+'" onclick="muda121('+k+',1)" '+(r>0&&a[k]<3?'':'disabled')+'>+</button></div>').join('')+'</div><p>'+(r>0?'<b>'+r+' bloco'+(r>1?'s livres':' livre')+'.</b> Tire de um lugar e ponha em outro.':'Um bloco mantém tudo como está. Dois ou três dão resultado. Zero cobra a conta.')+'</p>'+(c?'<div class="papel73"><small>Choque de agenda</small><strong>'+c.t()+'</strong></div><div class="saidas92">'+btn('<strong>'+c.a[0]+'</strong>',"choque121('a')")+btn('<strong>'+c.b[0]+'</strong>',"choque121('b')")+'</div>':v.choque?.m===s.m&&v.choque.f?'<p>📌 '+escapeText(v.choque.f)+'</p>':'')+btn('🗓 Voltar ao calendário','telaCal127()','link wide')+btn('Fechar','modal.close()','wide'))
}
function muda121(k,n){const a=agenda121(),t=a.reduce((x,y)=>x+y,0);if(n>0&&(t>=5||a[k]>=3)||n<0&&!a[k])return;a[k]+=n;persist();telaAgenda121()}
function choque121(k){const v=vida(),c=CHOQUES121[v.choque.k];v.choque.f=c[k][1]();fato(v.choque.f);persist();telaAgenda121()}
function mesAgenda121(){
 if(s.fora)return
 const v=vida(),d=agenda121().map(n=>n-1),p=pessoal95()
 if(d[0]){s.gdp=Math.round((s.gdp+.05*d[0])*100)/100;for(const x of Object.values(s.dev.staff))x.loyalty=clamp(x.loyalty+d[0])}
 if(d[1]){if(d[1]>0||Math.random()<.5)s.a[0]=clamp(s.a[0]+Math.sign(d[1]));for(const u of republic().regions.slice().sort((a,b)=>a.pop-b.pop).slice(0,4))u.pop=clamp(u.pop+2*d[1])}
 if(d[2]&&charter().house!==1)cam110().d.forEach(x=>{if(Math.random()<.5)x.af=clamp(x.af+d[2])})
 if(d[3])for(const [,i] of vivos95())mudarAf95(i,d[3]>0?2*d[3]:-1)
 if(d[4]){p.energia=clamp(p.energia+7*d[4]);p.saude=clamp(p.saude+2*d[4])}
 if(s.m>2&&s.m-(v.choque?.m??-9)>=4&&Math.random()<.3)v.choque={m:s.m,k:((v.choque?.k??Math.floor(Math.random()*4))+1)%4}
}
const temChoque121=()=>vida().choque?.m===s.m&&!vida().choque.f
