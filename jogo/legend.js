const bands44=['0–24%','25–49%','50–74%','75–100%']
const charts44=[
 [['#c47a15','Tensão'],['#c53936','Guerra'],['#087766','Paz em negociação']],
 [['#e78b77','Queda'],['#e8ddbd','0 a <2%'],['#93d5b5','2 a <4%'],['#50b598','4% ou mais']],
 [['#ea907b','0–39%'],['#f5d685','40–59%'],['#50b598','60–100%']],
 [['#c28021','Em obras'],['#135965','Entregue'],['#453a82','Empresa']],
 [['#155564','Sedes e bases'],['#453a82','Unidades produtivas']],
 [['#228cff','Rondas'],['#62845a','Apoio militar'],['#ae3834','Superlotação']],
 [['#e27862','Guerra'],['#f4c270','Crise ou negociação'],['#e8e7dc','Sem conflito']],
 [['#47b590','Aliado do Brasil'],['#ab9cdb','Pacto entre outros países'],['#e6e7df','Sem pacto indicado']],
 [['#dadfd3','0–39%'],['#f3b668','40–69%'],['#d86152','70–100%']],
 [['#66b8ce','Acordo bilateral registrado'],['#e8e7dc','Sem registro']],
 ['#dedcee','#b4abda','#9482c8','#70539e'].map((x,i)=>[x,bands44[i]]),
 ['#dc7963','#efc96a','#b8cd98','#5ab389'].map((x,i)=>[x,bands44[i]]),
 [['#43485a','Comércio bloqueado'],['#e8e7dc','Sem bloqueio']],
 [['#ea907b','0–39%'],['#f5d685','40–59%'],['#50b598','60–100%']],
 [['#10483e','Guarnição brasileira'],['#a54031','Emergência']]
]
function shade44(i){
 const [g,a]=s.countries[i]
 return charts44[layer][layer===1?(g<0?0:g<2?1:g<4?2:3):a<40?0:a<60?1:2][0]
}
function metric44(i){
 const [g,a]=s.countries[i]
 return ({1:signed(g)+'%',2:a+'%',6:inWar(i)?'Guerra':world().wars.some(c=>c.stage&&[c.a,c.b].includes(i))?'Crise':'Paz',7:allied(i)?'Aliado':'—',8:tension(i)+'%',9:s.countries[i][3]!=null?'Acordo':'—',10:a+'%',11:world().stability[i]+'%',12:blocked(i)?'Bloqueio':'Livre'})[layer]||signed(g)+'%'
}
function legend44(){
 const chips=charts44[layer].map(([color,label])=>'<span><i style="background:'+color+'"></i>'+label+'</span>').join('')
 return '<button class="key44" onclick="keyDetails44()" aria-label="Legenda do mapa"><b>Legenda ›</b>'+([0,1,2,8,10,11,13].includes(layer)?chips:'')+'</button>'
}
function keyDetails44(){
 const names=['Mapa político','Crescimento do PIB','Apoio bilateral ao Brasil','Obras e empresas','Bases e agências','Segurança',...worldLayers,'Apoio nos estados','Tropas']
 const notes=['Os símbolos indicam ações, tropas e alertas. Toque neles para abrir os detalhes.','Variação do PIB por país.','A partir de 60% o apoio é alto. Um acordo de defesa é negociado separadamente.','Toque nos símbolos para acompanhar o progresso ou conversar com a empresa.','Toque em uma base para acessar seu comando.','As viaturas indicam patrulhas. Confira as prisões no boletim.','Os marcadores mostram as crises da simulação.','O roxo marca o último pacto entre governos estrangeiros.','Quanto maior a tensão bilateral, maior a hostilidade.','A cor indica um acordo registrado no histórico bilateral.','O roxo mede a influência brasileira pelo apoio bilateral. Quanto mais escuro, maior o apoio.','A estabilidade interna de cada governo é independente do apoio ao Brasil.','Inclui embargos, guerras com o Brasil e anexações.','Aprovação regional do governo. Toque no estado para ver os serviços.','A quantidade nos marcadores indica o efetivo ou o estoque.']
 const rows=neighbors.map((_,i)=>i).filter(i=>inZone(i,area)).sort((a,b)=>[2,10].includes(layer)?s.countries[b][1]-s.countries[a][1]:0)
 let body='<p>'+notes[layer]+'</p><div class="keys44">'+charts44[layer].map(([c,t])=>'<span><i style="background:'+c+'"></i>'+t+'</span>').join('')+'</div>'
 if(layer===13)body+=republic().regions.map((u,i)=>btn(u.uf+' · '+u.pop+'%','regional('+i+')','card')).join('')
 if([1,2,6,7,8,9,10,11,12].includes(layer)){
  body+='<h3>'+areas[area]+'</h3>' +([2,10].includes(layer)?'<p>'+rows.filter(i=>s.countries[i][1]>=60).length+' de '+rows.length+' países com apoio alto.</p>':'')
  body+=rows.map(i=>btn('<div class="row">'+cn(i)+'<b>'+metric44(i)+'</b></div>','partner('+i+')','card')).join('')
 }
 if([0,3,4].includes(layer))body+=btn('Ver empresas','modal.close();go(29)','worldLink')+btn('Megaprojetos','hub37(2)','worldLink')
 show(names[layer],body)
}
const extra44=[['Rede de hospitais universitários',17,4,'Saúde regional +15'],['Parque eólico nacional',15,4,'Ciência +5'],['Porto de águas profundas',22,6,'Emprego regional +12'],['Aqueduto do Sertão',19,5,'Apoio regional +10']]
for(const [name,cost,time,benefit] of extra44)builds37.push([name,0,0,cost,time,benefit])
builds37.push(['Canal interoceânico · corredor binacional',234,325,32,9,'Empresários +8 e apoio externo +4'],['Cidade tecnológica de Manaus',231,196,20,5,'Ciência +10 e emprego no AM +15'],['Superporto do Atlântico',625,466,28,7,'Apoio externo +8 e receita de 3 bi/mês',16])
function place44(i){
 const p=expansion().works[i]
 return p?.point||builds37[i].slice(1,3)
}
function placeExtra44(i,p){
 const region=pick([[0,1,3,5,7,10,11,16],[2,4,6,8,12,15],[14,18,24,25,26],[13,17,19,20,22,23]][i-14])
 p.region=region;p.point=[seats[region][0]-24,seats[region][1]+12]
}
const shapes44=[
 'M-9 6V-7Q0-12 9-7V6ZM-7-1H7M-6 7L-9 11M6 7L9 11M-5 3h2M4 3h2',
 'M-10 10L-5-10M10 10L5-10M0 10V6M0 2V-2M0-6V-10',
 'M-10 9V-4H-3V9M-3 9V-10H5V9M5-1H10V9ZM0-6H2M0-2H2M0 2H2',
 'M-11-3L0-10L11-3ZM-8 0V7M0 0V7M8 0V7M-11 10H11',
 'M-4 4Q-7-4 0-11Q7-4 4 4ZM-4 0L-9 8L-3 5M4 0L9 8L3 5M0 6V11',
 'M-7-7H7V7H-7ZM-3-3H3V3H-3ZM0-11V-7M0 7V11M-11 0H-7M7 0H11',
 'M0-10L10-6Q10 5 0 11Q-10 5-10-6ZM-5 0L-1 4L5-4',
 'M-11-4Q0-15 11-4M-7 1Q0-6 7 1M-3 6Q0 3 3 6M0 9V10',
 'M-10 9V-3L-3 1V-4L4 0V-10H9V9ZM-6 5H-4M0 5H2',
 'M-3-10H3V-3H10V3H3V10H-3V3H-10V-3H-3Z',
 'M0 10V-3L-9 3M0-3L9 1M0-3L-2-11M-4 10H4',
 'M-10 1H10L6 8H-6ZM0 0V-10L8-3H0M-10 11H10',
 'M0-11Q-16 8 0 10Q16 8 0-11Z',
 'M-4-4H4V4H-4ZM-11-6H-5V6H-11ZM11-6H5V6H11ZM0 5V10'
]
function pin44(i,firm=false){
 const p=firm?site44(i):expansion().works[i],done=firm?p.stage!=='building':built37(i)
 const [x,y]=firm?[p.x,p.y]:place44(i)
 const name=firm?firms44[i][0]:builds37[i][0]
 const shape=firm?8:i<8?i:i>=21?(i%2?11:2):i>=18?[11,2,11][i-18]:i>=14?i-5:13
 const fraction=done?1:firm?1-(p.end-s.m)/p.deal.months:(s.m-p.start)/(p.end-p.start)
 const progress=done?'':'<circle r="21" fill="none" stroke="#ffc448" stroke-width="4" pathLength="100" stroke-dasharray="'+clamp(fraction*100)+' 100" transform="rotate(-90)"/>'
 return '<g class="country pin44" role="button" tabindex="0" aria-label="'+name+'" onclick="pinInfo44('+i+','+firm+')" onkeydown="if(event.key===\'Enter\')this.onclick()" transform="translate('+x+' '+y+') scale('+Math.min(1.6,1.35/zoom)+')"><title>'+name+'</title>'+progress+'<circle r="17" fill="'+(!done?'#c28021':firm?'#453a82':'#135965')+'" stroke="white" stroke-width="2"/><path fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="'+shapes44[shape]+'"/></g>'
}
function pins44(){
 if(![0,3,4].includes(layer))return ''
 return firms44.map((_,i)=>site44(i).existing||site44(i).deal?pin44(i,true):'').join('')+builds37.map((_,i)=>built37(i)||expansion().works[i]?pin44(i):'').join('')
}
function pinInfo44(i,firm){
 if(firm)return show(firms44[i][0]+' · '+provinces[site44(i).r],'<p>'+briefFirm44(i)+'</p>'+btn('WhatsApp','chat37('+firmID44(i)+')','gold'))
 const p=expansion().works[i]
 show(builds37[i][0],'<p>'+(p?.region!=null?provinces[p.region]+' · ':'')+(built37(i)?'Concluída':'Entrega em '+date(p.end))+'</p><p>'+builds37[i][5]+'</p>'+btn('Ver projetos','hub37('+(i>=8&&i<14?3:2)+')','gold'))
}
