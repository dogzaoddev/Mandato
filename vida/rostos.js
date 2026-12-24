// Retratos desenhados. O mesmo nome gera sempre o mesmo rosto, em qualquer tela.
const ELAS89=new Set('carol yasmin gabi tati karol dona vo beatriz raquel isabel ines iris zefa mel lourdes maite helo alice cecilia liv astrid aino birta elise liis selma grace aline rose diane reine celeste dulce fatou amal aylar ani thida mere leah lagi ruby pema ayan rudo pilar eleni domingas tran lin mutale aisyah meron marie helena maya iris ana rita dora ines celia sofia livia mari clara vera lucia paula nia maria camille avery valeria elena diana rosa celia irene asha nora kay ada alana marie robin alix nina irina ola thandi sora min ece jess aria andrea dani lia bia mara marina raquel eva joana marta iara sara cris beatriz julia laura carla luiza fernanda patricia renata'.split(' '))
const ELES89=new Set('nikola tevita sokha zeca luca femi joshua mustafa ilya nikita elias'.split(' '))
const PELES89=['#f6d3b8','#eebf9b','#dba37a','#c48a5f','#a66d45','#804f31','#5d3823']
const CABELOS89=['#1c1613','#2e2019','#4a3020','#70482a','#a87842','#cfa562','#8d3f22']
const semente89=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return(h^h>>>15)>>>0}
const sorteio89=n=>()=>{n=n+0x6d2b79f5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const nomeLimpo89=n=>normalize(String(n||'').split(' · ')[0]).replace(/^(gen|dep|sen|dr|dra|pres)\. /,'').trim()
const ela89=n=>{const p=nomeLimpo89(n).split(' ')[0];return ELAS89.has(p)||!ELES89.has(p)&&/a$/.test(p)}
const tom89=(c,f)=>'#'+[1,3,5].map(k=>Math.max(0,Math.min(255,Math.round(parseInt(c.slice(k,k+2),16)*f))).toString(16).padStart(2,'0')).join('')
// o: {pele:[de,até], cabelo:[de,até], roupa:'terno'|'farda'|'casual', ela, idade}
function desenhar89(chave,o={}){
 const r=sorteio89(semente89(chave)),um=l=>l[Math.floor(r()*l.length)],faixa=(a,b)=>a+Math.floor(r()*(b-a+1))
 const F=o.ela,p=o.pele||[0,5],P=PELES89[faixa(...p)],k=o.cabelo||(PELES89.indexOf(P)>3?[0,1]:PELES89.indexOf(P)>1?[0,3]:[0,6])
 const idade=o.idade??r(),grisalho=idade>.72||!!o.grisalho,H=grisalho?um(['#8d8b89','#b9b6b2','#6d6966','#dedad4']):CABELOS89[faixa(...k)]
 const sombra=tom89(P,.86),linha=tom89(P,.6),fundo=o.fundo||um(['#8fc1b5','#9db4d8','#e3b58f','#d9a0a5','#b5a5d6','#a9c48a','#e2c878','#8fb9cf']),olho=PELES89.indexOf(P)>2?'#33211a':um(['#33211a','#4b3423','#3d5d4a','#3f6486']),HS=tom89(H,.78)
 const largo=.94+r()*.13,olhos=45+r()*1.5,sep=9.6+r()*1.6,terno=um(['#22314a','#2c2f36','#3b2f3f','#1f4a45','#4a3a30','#5a2734']),grava=um(['#a8323c','#2c5fa0','#d1a13b','#2f7a58','#6b4a9b'])
 let atras='',frente='',barba='',extra=''
 if(F){
  const e=o.corte??faixa(0,6)
  atras=['<path d="M23 45Q20 13 50 12Q80 13 77 45L79 74Q70 80 64 74V40H36V74Q30 80 21 74Z"/>','<path d="M23 44Q21 13 50 13Q79 13 77 44Q78 62 71 66H29Q22 62 23 44Z"/>','<circle cx="50" cy="12" r="10"/><path d="M26 44Q24 15 50 15Q76 15 74 44L70 56H30Z"/>','<path d="M20 48Q14 30 27 21Q34 8 50 10Q67 8 74 21Q86 30 80 48Q86 60 77 68Q70 74 66 66H34Q30 74 23 68Q14 60 20 48Z"/>','<path d="M27 46Q24 15 50 14Q76 15 73 46Z"/>','<path d="M25 44Q23 14 50 14Q77 14 75 44L72 56H28ZM70 30Q88 34 83 62Q81 74 75 80Q78 58 69 46Z"/>','<path d="M22 46Q20 12 50 12Q80 12 78 46Q84 60 76 80Q68 84 65 72V40H35V72Q32 84 24 80Q16 60 22 46Z"/>'][e]
  frente=['<path d="M28 43Q27 20 50 18Q73 20 72 43Q67 29 54 26Q40 36 28 43Z"/>','<path d="M27 44Q26 18 50 17Q74 18 73 44Q71 34 67 31H33Q29 34 27 44Z"/>','<path d="M28 42Q28 19 50 18Q72 19 72 42Q66 27 50 26Q34 27 28 42Z"/>','<path d="M27 42Q28 18 50 17Q72 18 73 42Q69 37 66 31Q60 34 55 28Q49 33 43 28Q38 34 34 31Q31 37 27 42Z"/>','<path d="M27 45Q25 19 48 17Q74 17 73 43Q69 38 67 30Q51 35 38 28Q31 34 27 45Z"/>','<path d="M28 42Q27 19 50 18Q73 19 72 42Q68 26 45 26Q34 30 28 42Z"/>','<path d="M27 46Q26 20 50 18Q74 20 73 46Q70 31 50 21Q30 31 27 46Z"/>'][e]
  if(r()<.6)extra+='<g fill="'+um(['#e9c66b','#f2f0ea'])+'"><circle cx="27.4" cy="56" r="1.9"/><circle cx="72.6" cy="56" r="1.9"/></g>'
 }else{
  const e=o.corte??(idade>.55&&r()<.45?um([5,6]):faixa(0,4))
  frente=['<path d="M28 41Q25 19 45 16Q74 13 72 41Q70 34 68 30Q52 31 41 25Q32 30 28 41Z"/>','<path d="M28 39Q27 18 50 17Q73 18 72 39Q69 29 66 27H34Q31 29 28 39Z"/>','<path d="M27 41Q23 22 36 18Q44 9 56 14Q74 14 73 41Q71 33 67 29Q61 31 57 26Q50 31 44 26Q38 31 33 29Q29 33 27 41Z"/>','<path d="M28 40Q26 14 58 13Q77 16 72 40Q70 31 66 28Q46 27 36 28Q30 31 28 40Z"/>','<path d="M27 42Q24 17 50 15Q76 17 73 42Q70 28 58 25L42 31Q32 32 27 42Z"/>','<path d="M27.600 47Q26 32 31 27Q31 38 29.500 47ZM72.400 47Q74 32 69 27Q69 38 70.500 47Z"/>','<path d="M27.600 46Q25 22 42 18Q34 26 32 33Q29 38 29.500 46ZM72.400 46Q75 22 58 18Q66 26 68 33Q71 38 70.500 46ZM42 18Q50 15 58 18Q50 20 42 18Z"/>'][e]
  const b=o.crianca?1:r()
  if(b<.2)barba='<path fill="'+H+'" d="M28.500 47Q29 63 41 70Q50 74.500 59 70Q71 63 71.500 47Q68 57 61 57Q50 52 39 57Q32 57 28.500 47Z"/>'
  else if(b<.34)barba='<path fill="'+H+'" d="M40 58Q45 53.500 50 55.500Q55 53.500 60 58Q55 58.500 50 57.500Q45 58.500 40 58Z"/>'
  else if(b<.44)barba='<path fill="'+H+'" d="M40 57Q45 53.500 50 55.500Q55 53.500 60 57Q62 68 56 71Q50 73.500 44 71Q38 68 40 57ZM44 59Q50 66 56 59Q50 57 44 59Z"/>'
  else if(b<.56)barba='<path fill="'+H+'" opacity=".2" d="M28.500 48Q29 63 41 70Q50 74.500 59 70Q71 63 71.500 48Q66 56 60 56Q50 52 40 56Q34 56 28.500 48Z"/>'
 }
 if(idade>.6)extra+='<path d="M35 '+(olhos+6)+'q3.500 2 7 .3M58 '+(olhos+6)+'q3.500 1.700 7-.3M40.500 55q-2.500 2-3 5M59.500 55q2.500 2 3 5" fill="none" stroke="'+linha+'" stroke-width=".8" opacity=".4"/>'
 if(r()<(idade>.6?.42:.22)){const c=um(['#23262b','#5b3a22','#9b7a34']),q=um([3,5.7]);extra+='<g fill="#ffffff22" stroke="'+c+'" stroke-width="1.5"><rect x="'+(50-sep-7)+'" y="'+(olhos-5.5)+'" width="14" height="11.500" rx="'+q+'"/><rect x="'+(50+sep-7)+'" y="'+(olhos-5.5)+'" width="14" height="11.500" rx="'+q+'"/><path fill="none" d="M'+(50-sep+7)+' '+(olhos-1)+'Q50 '+(olhos-3)+' '+(50+sep-7)+' '+(olhos-1)+'M'+(50-sep-7)+' '+(olhos-1)+'L27 '+(olhos-2)+'M'+(50+sep+7)+' '+(olhos-1)+'L73 '+(olhos-2)+'"/></g>'}
 const roupa=o.roupa==='farda'?'<path fill="'+(o.farda||'#4c5f3f')+'" d="M5 102Q7 80 34 75L50 84L66 75Q93 80 95 102Z"/><path fill="'+tom89(o.farda||'#4c5f3f',.76)+'" d="M34 75L50 84L40 92ZM66 75L50 84L60 92Z"/><path fill="#d8b24d" d="M12 82L27 77.500L29 81L13 86ZM88 82L73 77.500L71 81L87 86Z"/><g stroke-width="0"><rect x="63" y="90" width="5" height="3" fill="#b8404a"/><rect x="68.500" y="90" width="5" height="3" fill="#e2c05a"/><rect x="74" y="90" width="5" height="3" fill="#4776b3"/></g>':
  o.roupa==='casual'?'<path fill="'+um(['#d8734f','#3f7f8f','#5f7f4a','#7a5a9a','#c9a13c','#40546f'])+'" d="M7 102Q9 82 36 76Q50 86 64 76Q91 82 93 102Z"/>':
  F?'<path fill="'+terno+'" d="M7 102Q9 81 35 75L50 95L65 75Q91 81 93 102Z"/><path fill="'+um(['#f4efe6','#e9d3cf','#d5e2ea','#f0dfae'])+'" d="M38.500 74L50 95L61.500 74Q50 82 38.500 74Z"/><path fill="'+tom89(terno,.74)+'" d="M35 75L50 95L37 90ZM65 75L50 95L63 90Z"/>':
  '<path fill="'+terno+'" d="M6 102Q8 80 35 75L50 96L65 75Q92 80 94 102Z"/><path fill="#f5f3ee" d="M39 73L50 97L61 73L50 81Z"/><path fill="'+grava+'" d="M47 80.500H53L54.500 84L52.300 86L54 102H46L47.700 86L45.500 84Z"/><path fill="'+tom89(terno,.74)+'" d="M35 75L50 97L36 90ZM65 75L50 97L64 90Z"/>'
 const olhoSvg=x=>'<ellipse cx="'+x+'" cy="'+olhos+'" rx="4.300" ry="2.900" fill="#fff"/><circle cx="'+x+'" cy="'+(olhos+.2)+'" r="2.500" fill="'+olho+'"/><circle cx="'+(x+.9)+'" cy="'+(olhos-.7)+'" r=".8" fill="#fff"/><path d="M'+(x-4.800)+' '+(olhos-.6)+'Q'+x+' '+(olhos-(F?4.700:4.100))+' '+(x+4.800)+' '+(olhos-.6)+'" fill="none" stroke="'+(F?'#2a1c18':linha)+'" stroke-width="'+(F?1.500:1.100)+'" stroke-linecap="round"/>'
 const bs=(F?1.500:2.200)+r()*.6,arco=2+r()*2,SB=grisalho?tom89(H,.8):tom89(H,.9)
 const sobr=x=>'<path d="M'+(x-5.600)+' '+(olhos-7)+'Q'+x+' '+(olhos-7-arco)+' '+(x+5.600)+' '+(olhos-7)+'" fill="none" stroke="'+SB+'" stroke-width="'+bs+'" stroke-linecap="round"/>'
 const boca=F?'<path fill="'+tom89(um(['#c2575a','#b8484f','#cf7a70']),PELES89.indexOf(P)>3?.8:1)+'" d="M42.500 61Q46.500 58.700 50 60Q53.500 58.700 57.500 61Q50 67 42.500 61Z"/>':'<path d="M43 61Q50 '+(63.500+r()*2.500)+' 57 61" fill="none" stroke="'+tom89(P,.5)+'" stroke-width="1.700" stroke-linecap="round"/>'
 const h=o.h,sob=x=>h?sobrancelha103(h,x,olhos,SB,bs):sobr(x),labio=h?boca103(h,F?'#8d3a3c':tom89(P,.45)):boca
 if(h)extra=extra103(h,50-sep,50+sep,olhos,sombra)+extra
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="'+fundo+'"/><circle cx="50" cy="44" r="44" fill="#fff" opacity=".16"/><g transform="translate(50 0) scale('+largo.toFixed(3)+' 1) translate(-50 0)"><g fill="'+HS+'">'+atras+'</g></g>'+
 '<path fill="'+sombra+'" d="M41 58H59V76Q50 84 41 76Z"/>'+roupa+
 '<g transform="translate(50 0) scale('+largo.toFixed(3)+' 1) translate(-50 0)"><g fill="'+sombra+'"><ellipse cx="27.600" cy="48" rx="3.800" ry="5.600"/><ellipse cx="72.400" cy="48" rx="3.800" ry="5.600"/></g><path fill="'+P+'" d="M28 42Q28 18 50 18Q72 18 72 42Q72 '+(F?'61 59 69Q50 74 41 69Q28 61':'62 60 70Q50 74.500 40 70Q28 62')+' 28 42Z"/><g fill="#e2604f" opacity=".13"><circle cx="36" cy="55" r="4.500"/><circle cx="64" cy="55" r="4.500"/></g>'+barba+olhoSvg(50-sep)+olhoSvg(50+sep)+sob(50-sep)+sob(50+sep)+'<path d="M50.500 '+(olhos+2)+'Q47 53 47.500 54.500Q50 56.500 53 54.500" fill="none" stroke="'+linha+'" stroke-width="1.300" stroke-linecap="round" opacity=".75"/>'+labio+'<g fill="'+H+'">'+frente+'</g>'+extra+'</g></svg>'
}
const TONS89={AGO:[5,6],NGA:[5,6],KEN:[5,6],ZAF:[3,6],HTI:[5,6],JAM:[4,6],BRB:[4,6],BHS:[4,6],ATG:[4,6],DMA:[4,6],GRD:[4,6],KNA:[4,6],LCA:[4,6],VCT:[4,6],TTO:[3,5],GUY:[3,5],SUR:[3,5],BLZ:[3,5],DOM:[2,5],CUB:[1,5],IND:[3,4],PAK:[2,4],IDN:[2,3],EGY:[2,3],MAR:[2,3],SAU:[2,3],CHN:[1,2],JPN:[0,1],KOR:[0,1],TUR:[1,2],ESP:[0,2],PRT:[0,2],ITA:[0,2],GBR:[0,1],FRA:[0,1],DEU:[0,1],RUS:[0,1],POL:[0,1],ARG:[0,2],URY:[0,2],CHL:[1,2],USA:[0,5],CAN:[0,4],AUS:[0,2],NZL:[0,3]}
const ESCUROS89=new Set('AGO NGA KEN ZAF IND PAK IDN EGY MAR SAU CHN JPN KOR HTI JAM BRB BHS ATG DMA GRD KNA LCA VCT TTO GUY SUR BLZ'.split(' '))
function retrato89(nome,o={}){
 const n=nomeLimpo89(nome),k=n+JSON.stringify(o)
 if(!guarda89.has(k))guarda89.set(k,svgUrl89(desenhar89(n,{ela:ela89(n),...o})))
 return '<img src="'+guarda89.get(k)+'" alt="" draggable="false">'
}
for(const l of MUNDO94)TONS89[l[1]]=l[7]
const lider89=(i,h='')=>{const c=neighbors[i][0];return retrato89(world().leaders[i]||presidents[i],{...(h?{h}:{}),pele:TONS89[c]||[1,4],cabelo:ESCUROS89.has(c)||neighbors.length>BASE94&&i>=BASE94&&TONS89[c][1]>1?[0,1]:TONS89[c]?.[1]<2?[1,6]:[0,3],idade:(semente89(c)%100)/100})}
// O jogador escolhe o próprio rosto na aba Você do WhatsApp.
const meuRosto89=()=>vida().rosto||{n:0,ela:/^(Rainha|Imperatriz|Presidenta|Primeira-ministra)$/.test(tituloDe(s))}
const eu89=(m=meuRosto89(),h=minhaCara103())=>{const g=s?.m>=36,k='eu'+m.n+m.ela+h+g;if(!guarda89.has(k))guarda89.set(k,svgUrl89(desenhar89('jogador '+m.n,{ela:m.ela,fundo:'#e2c878',...(g?{grisalho:1}:{}),...(h?{h}:{})})));return '<img src="'+guarda89.get(k)+'" alt="" draggable="false">'}
