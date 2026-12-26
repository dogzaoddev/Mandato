// O mapa respira: dia e noite, nuvens, chuva, queimada, protesto, obras prontas e guerra.
const mes103=()=>s.m%12
const UF103={norte:['AM','PA','AC','RO','RR','AP','TO'],nordeste:['BA','PE','CE','MA','PB','RN','AL','SE','PI'],meio:['MT','MS','GO','DF'],sudeste:['SP','RJ','MG','ES'],sul:['PR','SC','RS']}
// O tempo segue a estação do ano e muda a cada mês. Um alerta do jogo manda mais que o calendário.
function tempo103(){
 const m=mes103(),r=sorteio89(semente89('tempo'+s.m+s.scenario)),um=l=>l[Math.floor(r()*l.length)],t={}
 const a=expansion().alert,n=a?normalize(weather37[a.i]?.[0]||''):'',civil=s.inbox.find(e=>e[0]==='Defesa Civil'),txt=n+' '+normalize((civil?.[1]||'')+' '+(civil?.[2]||''))
 if(m<=2||m>=10){t[um(UF103.sudeste)]='chuva';t[um(UF103.norte)]='chuva';if(r()<.6)t[um(UF103.meio)]='chuva'}
 if(m>=3&&m<=6){t[um(UF103.nordeste)]='chuva';if(r()<.6)t[um(UF103.sul)]='chuva'}
 if(m>=6&&m<=9){t[um(['MT','PA','RO','AM','TO'])]='fogo';if(r()<.7)t[um(['MT','PA','TO','MS'])]='fogo';if(r()<.5)t[um(['CE','PI','RN','PB'])]='seca'}
 if(/manaus/.test(txt))t.AM='chuva'
 if(/pantanal/.test(txt))t.MS='fogo'
 if(/enchente|chuva|inunda/.test(txt)){t.RS='chuva';t.SC='chuva'}
 if(/seca|estiagem/.test(txt)){t.CE='seca';t.PI='seca'}
 if(/queimada|incendio|fogo/.test(txt)){t.MT='fogo';t.PA='fogo'}
 return t
}
const nuvem103=(c,o)=>'<g fill="'+c+'" opacity="'+o+'"><ellipse cx="0" cy="0" rx="26" ry="10"/><circle cx="-10" cy="-7" r="10"/><circle cx="6" cy="-11" r="13"/><circle cx="18" cy="-4" r="8"/></g>'
const TEMPO103={
 chuva:nuvem103('#56708a',.95)+'<g class="pinga103" stroke="#a8dcff" stroke-width="2.200" stroke-linecap="round"><path d="M-16 13l-3 8M-6 13l-3 8M4 13l-3 8M14 13l-3 8"/><path d="M-11 24l-3 8M-1 24l-3 8M9 24l-3 8"/></g><path class="raio103" d="M4 8L-4 21H2L-2 32L10 17H4L8 8Z" fill="#ffe27a"/>',
 fogo:'<g class="fumo103" fill="#4a4340"><circle cx="0" cy="-8" r="7" opacity=".6"/><circle cx="7" cy="-19" r="9" opacity=".42"/><circle cx="15" cy="-32" r="11" opacity=".26"/></g><g class="chama101"><path d="M-9 8C-13 -2 -3 -5 -5 -15C5 -9 11 0 8 8Z" fill="#ff7a2a"/><path d="M-4 8C-6 2 1 0 0 -6C5 -2 6 4 4 8Z" fill="#ffe27a"/></g>',
 seca:'<g class="gira103"><path d="M0 -21V-15M0 21V15M-21 0H-15M21 0H15M-15 -15l4 4M15 15l-4 -4M15 -15l-4 4M-15 15l4 -4" stroke="#ffc04d" stroke-width="3" stroke-linecap="round"/></g><circle r="10" fill="#ffd968" stroke="#e08d2a" stroke-width="2"/>'}
const sede103=u=>seats[provinces.indexOf(u)]
function vivo103(){
 if(layer!==0||Globo61.ligado||s.fora&&!s.fora.tipo)return ''
 const k=1/(k61*zoom),bota=(x,y,g,e=1)=>'<g transform="translate('+x+' '+y+') scale('+(k*e).toFixed(4)+')">'+g+'</g>',anda=moving();let h=''
 // Nuvens de tempo bom, bem devagar.
 if(quality40()>0)[[120,60,1.9,95],[520,210,1.5,120],[300,640,1.7,105],[700,470,1.3,130],[1050,-150,2.1,140],[-200,330,1.8,115]].forEach(([x,y,e,d],n)=>{h+='<g>'+(anda?'<animateTransform attributeName="transform" type="translate" values="-190 0;210 26;-190 0" dur="'+d+'s" begin="-'+n*17+'s" repeatCount="indefinite"/>':'')+'<g transform="translate('+x+' '+y+') scale('+e+')"><g transform="translate(16 30)">'+nuvem103('#0b2a35',.13)+'</g>'+nuvem103('#ffffff',.42)+'</g></g>'})
 for(const [u,t] of Object.entries(tempo103())){const [x,y]=sede103(u);h+=bota(x-(t==='chuva'?26:-20)*k,y-(t==='chuva'?34:16)*k,TEMPO103[t],.95)}
 // O que ficou pronto aparece onde foi feito.
 if(escala61()>1.15)provinces.forEach((u,i)=>{const l=[0,1,3,4].filter(j=>feitas84(i,'local'+j)>0).map(j=>EMOJI88.local[j]);if(feitas84(i,'bairro1')||state49().cities[i*10+1]?.done)l.push('🚆');if(l.length){const [x,y]=seats[i];h+=bota(x,y,'<g class="obra103">'+l.slice(0,4).map((e,n)=>'<g transform="translate('+(n*19-l.slice(0,4).length*9.5+9)+' -17)"><circle r="10" fill="#0d2b38" opacity=".82"/><text y="4.500" text-anchor="middle" font-size="12" style="stroke:none">'+e+'</text></g>').join('')+'</g>')}})
 const w=defense().war
 if(w){
  const [a,b]=seats[provinces.indexOf('DF')],[c,d]=capitals[w.i],p='M'+a+' '+b+'Q'+((a+c)/2+30)+' '+((b+d)/2-20)+' '+c+' '+d
  h+='<path d="'+p+'" fill="none" stroke="#c8402f" stroke-width="3" vector-effect="non-scaling-stroke" stroke-dasharray="9 8" class="frente103"/>'
  if(anda)[0,1,2].forEach(n=>{h+='<g><g transform="scale('+(k*.95).toFixed(4)+')"><path d="M-13 3H13L10 9H-10ZM-8 -4H6V3H-8ZM5 -2.500H17V-.300H5Z" fill="#3e5a34" stroke="#12240f"/></g><animateMotion dur="16s" begin="-'+n*1.7+'s" repeatCount="indefinite" path="'+p+'"/></g>'})
  h+=bota(c,d,[[-14,-6,0],[12,-12,.5],[2,9,1],[-24,10,1.4],[22,6,.8]].map(([x,y,t])=>'<g transform="translate('+x+' '+y+')"><g class="bum103" style="animation-delay:'+t+'s"><circle r="11" fill="#ff8a2a"/><circle r="6" fill="#ffe27a"/></g></g>').join(''))
 }
 return h
}
const pintarVivo103=()=>{if($('#vivo103'))paint50('vivo103',vivo103())}
// Estado bravo tem gente na rua. Tocar leva ao governador daquele estado.
function marcas103(usados){
 if(s.fora)return ''
 return provinces.map((u,i)=>[i,uf84(i).pop]).filter(([,p])=>p<40).sort((a,b)=>a[1]-b[1]).slice(0,2).map(([i,p])=>{
  const u=provinces[i],[x,y]=seats[i],[a,b,v]=naTela61(x,y);if(v&&usados.some(q=>q[2]>40&&Math.abs(q[0]-a)<46&&Math.abs(q[1]-b)<46))return ''
  if(v)usados.push([a,b-14,60,46])
  return '<button class="mev101 prot103" data-x="'+x+'" data-y="'+y+'" style="--w:52px" aria-label="Protesto em '+u+', apoio de '+p+'%" onclick="protesto105('+i+')"><span class="corpo101"><svg viewBox="-4 0 88 64"><g class="placa103"><path d="M18 34V14M62 34V12" stroke="#8a6436" stroke-width="3"/><path d="M4 2H32V18H4Z" fill="#fff"/><path d="M8 7H28M8 12H22" stroke="#c8402f" stroke-width="2.500"/><path d="M48 0H78V16H48Z" fill="#ffd23f"/><path d="M63 3V9M63 12V13" stroke="#7b1f16" stroke-width="3"/></g><g class="pula101"><circle cx="12" cy="42" r="6" fill="#dba37a"/><path d="M3 64Q3 50 12 50T21 64Z" fill="#c8402f"/><circle cx="40" cy="39" r="6" fill="#804f31"/><path d="M31 64Q31 47 40 47T49 64Z" fill="#2c5fa0"/><circle cx="68" cy="42" r="6" fill="#f6d3b8"/><path d="M59 64Q59 50 68 50T77 64Z" fill="#2f7a58"/></g><g class="pula101" style="animation-delay:-.2s"><circle cx="26" cy="46" r="6" fill="#a66d45"/><path d="M17 66Q17 54 26 54T35 66Z" fill="#6b4a9b"/><circle cx="54" cy="46" r="6" fill="#eebf9b"/><path d="M45 66Q45 54 54 54T63 66Z" fill="#d1a13b"/></g></svg><em>'+u+' · '+p+'%</em></span></button>'
 }).join('')
}
