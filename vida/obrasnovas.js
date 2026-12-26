// Obras novas: cinco por estado e catorze megaobras espalhadas pelo Brasil.
localWorks.push('Saneamento e água tratada','Creche integral','Restaurante popular','Estradas e pontes','Centro esportivo e cultural')
INDICE84.push(['Saúde','health'],['Educação','edu'],['Aprovação','pop'],['Emprego','jobs'],['Criminalidade','crime'])
EMOJI88.local.push('🚰','🧸','🍛','🌉','🏀')
const FRASE107=['Saúde +10 e fim da falta de água','Educação +8 e emprego +4','Aprovação local +13','Emprego +12','Criminalidade −9 e educação +4']
const LOCAL107={5:{health:10},6:{edu:8,jobs:1},7:{pop:5},8:{jobs:9},9:{crime:-9,edu:4}}
const entregaLocal107=(u,j)=>{for(const [k,n] of Object.entries(LOCAL107[j]||{}))u[k]=clamp(u[k]+n)}
// [nome, estado no mapa, desvio, custo, meses, benefício, emoji, efeitos]
const MEGA107=[
 ['Ferrovia Transnordestina','PI',[14,10],18,6,'Emprego no Nordeste +9','🚂',{ufs:UF103.nordeste,k:{jobs:9}}],
 ['Ferrovia dos Grãos','MT',[10,-26],20,6,'Empresários +7 e receita de 2 bi/mês','🌽',{a:{1:7},receita:2}],
 ['Metrô nas grandes capitais','SP',[-16,20],26,8,'Trabalhadores +8 e aprovação em 8 estados +6','🚇',{a:{0:8},ufs:['SP','RJ','MG','BA','PE','CE','RS','PR'],k:{pop:6}}],
 ['Ponte Salvador–Itaparica','BA',[20,16],14,5,'Emprego na Bahia +14 e empresários +3','🌉',{a:{1:3},ufs:['BA'],k:{jobs:14}}],
 ['Usina solar do Sertão','PE',[-26,6],16,4,'Ciência +4 e receita de 1 bi/mês','☀️',{sci:4,receita:1}],
 ['Eólicas em alto-mar','RN',[22,-14],22,6,'Ciência +5 e apoio externo +5','🌬',{sci:5,a:{5:5}}],
 ['Rios limpos: Tietê, Guaíba e Capibaribe','SP',[24,-14],24,9,'Saúde em SP, RS e PE +14','🏞',{ufs:['SP','RS','PE'],k:{health:14}}],
 ['Proteção contra enchentes no Sul','RS',[-16,-16],19,6,'Saúde +8 e aprovação +10 no Sul','🌊',{ufs:UF103.sul,k:{health:8,pop:10}}],
 ['Universidade da Amazônia','AM',[-24,20],12,4,'Estudantes +6 e educação no Norte +8','🎓',{a:{2:6},ufs:UF103.norte,k:{edu:8}}],
 ['Fábrica nacional de vacinas','RJ',[18,14],17,5,'Saúde em todo o país +5','💉',{ufs:provinces,k:{health:5}}],
 ['Fábrica brasileira de chips','MG',[-20,-16],30,8,'Ciência +9 e empresários +5','🔬',{sci:9,a:{1:5}}],
 ['Escudo verde da Amazônia','PA',[-30,14],15,5,'Apoio externo +8 e instituições +3','🌳',{a:{5:8,6:3}}],
 ['Um milhão de moradias','GO',[-20,18],28,9,'Trabalhadores +6 e aprovação em todo o país +6','🏘',{a:{0:6},ufs:provinces,k:{pop:6}}],
 ['Grande Museu do Brasil','DF',[26,-20],9,4,'Estudantes +4 e apoio externo +3','🏛',{a:{2:4,5:3}}]]
const BASE107=builds37.length
for(const [n,u,[dx,dy],c,m,b,e] of MEGA107){const [x,y]=seats[provinces.indexOf(u)];EMOJI88.mega[builds37.length]=e;builds37.push([n,x+dx,y+dy,c,m,b])}
function entregaMega107(i){
 const x=MEGA107[i-BASE107]?.[7];if(!x)return
 for(const [k,n] of Object.entries(x.a||{}))s.a[k]=clamp(s.a[k]+n)
 if(x.sci)s.science=clamp(s.science+x.sci)
 for(const u of x.ufs||[]){const r=republic().regions[provinces.indexOf(u)];if(r){for(const [k,n] of Object.entries(x.k))r[k]=clamp(r[k]+n);r.growth++}}
}
const receitaMega107=()=>MEGA107.reduce((t,m,k)=>t+(m[7].receita&&s.expansion?.works?.[BASE107+k]?.done?m[7].receita:0),0)
