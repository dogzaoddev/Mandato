// O resto do mundo. Cada linha: região, código, nome, longitude, latitude, líder fictício, ciência e tons de pele do retrato.
// Entram sempre no fim da lista: o número de cada país fica gravado nas partidas.
const BASE94=58
const MUNDO94=[
 [5,'NOR','Noruega',10.7,59.9,'Liv Halvorsen',84,[0,1]], [5,'SWE','Suécia',18.1,59.3,'Astrid Lindholm',88,[0,1]], [5,'FIN','Finlândia',24.9,60.2,'Aino Salmela',86,[0,1]],
 [5,'DNK','Dinamarca',12.6,55.7,'Freja Bruun',85,[0,1]], [5,'ISL','Islândia',-21.9,64.1,'Birta Olafs',76,[0,1]], [5,'IRL','Irlanda',-6.3,53.3,'Nora Keane',83,[0,1]],
 [5,'NLD','Holanda',4.9,52.4,'Joost Haan',87,[0,2]], [5,'BEL','Bélgica',4.35,50.85,'Elise Claes',82,[0,2]], [5,'LUX','Luxemburgo',6.1,49.6,'Marc Thill',75,[0,1]],
 [5,'CHE','Suíça',7.45,46.95,'Lena Amsler',90,[0,1]], [5,'AUT','Áustria',16.4,48.2,'Emil Gruber',81,[0,1]], [5,'CZE','República Tcheca',14.4,50.1,'Marek Dolezal',75,[0,1]],
 [5,'SVK','Eslováquia',17.1,48.15,'Jana Horak',66,[0,1]], [5,'HUN','Hungria',19,47.5,'Bence Kocsis',69,[0,1]], [5,'SVN','Eslovênia',14.5,46.05,'Maja Zupan',68,[0,1]],
 [5,'HRV','Croácia',16,45.8,'Ivan Peric',64,[0,1]], [5,'BIH','Bósnia e Herzegovina',18.4,43.85,'Emina Hodzic',50,[0,1]], [5,'SRB','Sérvia',20.45,44.8,'Nikola Savic',60,[0,1]],
 [5,'MNE','Montenegro',19.25,42.45,'Mila Radovic',50,[0,1]], [5,'KOS','Kosovo',21.15,42.65,'Arben Gashi',46,[0,1]], [5,'MKD','Macedônia do Norte',21.4,42,'Elena Trajko',49,[0,1]],
 [5,'ALB','Albânia',19.8,41.3,'Besnik Leka',48,[0,1]], [5,'GRC','Grécia',23.7,38,'Eleni Markou',66,[0,2]], [5,'BGR','Bulgária',23.3,42.7,'Petar Dimov',60,[0,1]],
 [5,'ROU','Romênia',26.1,44.4,'Ioana Munte',63,[0,1]], [5,'MDA','Moldávia',28.85,47,'Ion Rusu',45,[0,1]], [5,'UKR','Ucrânia',30.5,50.45,'Oksana Bondar',65,[0,1]],
 [5,'BLR','Bielorrússia',27.55,53.9,'Pavel Zhuk',56,[0,1]], [5,'LTU','Lituânia',25.3,54.7,'Ruta Balsys',67,[0,1]], [5,'LVA','Letônia',24.1,56.95,'Janis Ozols',65,[0,1]],
 [5,'EST','Estônia',24.75,59.45,'Liis Tamm',76,[0,1]], [5,'CYP','Chipre',33.4,35.15,'Andreas Loizou',62,[0,2]], [5,'MLT','Malta',14.5,35.9,'Karl Zahra',60,[0,2]],
 [5,'AND','Andorra',1.5,42.5,'Marta Font',52,[0,1]], [5,'MCO','Mônaco',7.4,43.7,'Louis Garnier',58,[0,1]], [5,'SMR','San Marino',12.45,43.95,'Chiara Belli',48,[0,1]],
 [5,'LIE','Liechtenstein',9.5,47.15,'Anton Frick',60,[0,1]], [5,'VAT','Vaticano',12.2,41.7,'Cardeal Pietro Sala',40,[0,1]], [6,'DZA','Argélia',3.05,36.75,'Yacine Belkacem',50,[1,3]],
 [6,'TUN','Tunísia',10.2,36.8,'Leila Jaziri',52,[1,3]], [6,'LBY','Líbia',13.2,32.9,'Omar Tarhuni',40,[2,3]], [6,'SDN','Sudão',32.55,15.6,'Hassan Idris',32,[4,6]],
 [6,'SDS','Sudão do Sul',31.6,4.85,'Deng Akol',20,[5,6]], [6,'ETH','Etiópia',38.75,9,'Meron Tesfa',38,[4,5]], [6,'ERI','Eritreia',38.95,15.3,'Yonas Habte',25,[4,5]],
 [6,'DJI','Djibuti',43.1,11.6,'Ayan Warsame',28,[4,6]], [6,'SOM','Somália',45.35,2.05,'Faduma Abdi',20,[4,6]], [6,'UGA','Uganda',32.6,.3,'Grace Okello',34,[5,6]],
 [6,'RWA','Ruanda',30.05,-1.95,'Aline Uwase',42,[5,6]], [6,'BDI','Burundi',29.9,-3.4,'Eric Nkunzi',22,[5,6]], [6,'TZA','Tanzânia',35.75,-6.2,'Neema Mushi',35,[5,6]],
 [6,'MOZ','Moçambique',32.6,-25.9,'Alberto Tivane',32,[5,6]], [6,'MWI','Malaui',33.8,-13.95,'Chifundo Banda',25,[5,6]], [6,'ZMB','Zâmbia',28.3,-15.4,'Mutale Zulu',32,[5,6]],
 [6,'ZWE','Zimbábue',31.05,-17.8,'Rudo Moyo',36,[5,6]], [6,'BWA','Botsuana',25.9,-24.65,'Kago Tau',42,[5,6]], [6,'NAM','Namíbia',17.1,-22.55,'Selma Haufiku',40,[4,6]],
 [6,'SWZ','Essuatíni',31.15,-26.3,'Sipho Mamba',28,[5,6]], [6,'LSO','Lesoto',27.5,-29.3,'Palesa Mokoena',26,[5,6]], [6,'MDG','Madagascar',47.5,-18.9,'Hery Rakoto',28,[3,5]],
 [6,'COM','Comores',43.25,-11.7,'Said Mze',20,[4,6]], [6,'MUS','Ilhas Maurício',57.5,-20.2,'Anjali Ramdin',52,[3,5]], [6,'SYC','Seicheles',55.45,-4.6,'Marie Payet',42,[3,5]],
 [6,'COD','República Democrática do Congo',15.3,-4.3,'Patrice Ilunga',28,[5,6]], [6,'COG','Congo',15.3,-4.1,'Rose Makosso',28,[5,6]], [6,'GAB','Gabão',9.45,.4,'Jean Mba',33,[5,6]],
 [6,'GNQ','Guiné Equatorial',10.3,1.6,'Pilar Nsue',28,[5,6]], [6,'STP','São Tomé e Príncipe',6.7,.3,'Celeste Trovoa',26,[4,6]], [6,'CMR','Camarões',11.5,3.85,'Samuel Etame',35,[5,6]],
 [6,'CAF','República Centro-Africana',18.55,4.4,'Diane Zoko',18,[5,6]], [6,'TCD','Chade',15.05,12.1,'Youssouf Abakar',18,[5,6]], [6,'NER','Níger',2.1,13.5,'Aissa Moussa',20,[5,6]],
 [6,'MLI','Mali',-8,12.65,'Awa Coulibaly',24,[5,6]], [6,'BFA','Burkina Faso',-1.5,12.35,'Idrissa Zongo',24,[5,6]], [6,'BEN','Benim',2.6,6.5,'Reine Dossou',28,[5,6]],
 [6,'TGO','Togo',1.2,6.15,'Kossi Amegah',26,[5,6]], [6,'GHA','Gana',-.2,5.6,'Kofi Boadu',42,[5,6]], [6,'CIV','Costa do Marfim',-5.3,6.8,'Aya Konan',38,[5,6]],
 [6,'LBR','Libéria',-10.8,6.3,'Joseph Kollie',20,[5,6]], [6,'SLE','Serra Leoa',-13.2,8.5,'Isata Kamara',21,[5,6]], [6,'GIN','Guiné',-13.7,9.5,'Sekou Bangoura',24,[5,6]],
 [6,'GNB','Guiné-Bissau',-15.6,11.85,'Domingos Té',20,[5,6]], [6,'GMB','Gâmbia',-16.6,13.45,'Fatou Ceesay',22,[5,6]], [6,'SEN','Senegal',-17.4,14.7,'Mamadou Diagne',40,[5,6]],
 [6,'CPV','Cabo Verde',-23.5,14.9,'Dulce Lima',36,[3,5]], [6,'MRT','Mauritânia',-16,18.1,'Sidi Bah',24,[3,5]], [7,'ISR','Israel',34.85,32,'Noam Peled',88,[0,2]],
 [7,'PSX','Palestina',35.2,31.95,'Samira Khoury',42,[1,2]], [7,'LBN','Líbano',35.5,33.9,'Karim Haddad',50,[1,2]], [7,'SYR','Síria',36.3,33.5,'Rana Darwish',34,[1,2]],
 [7,'JOR','Jordânia',35.95,31.95,'Tariq Majali',52,[1,2]], [7,'IRQ','Iraque',44.4,33.3,'Zaid Jabbar',42,[1,3]], [7,'KWT','Kuwait',47.95,29.35,'Fahad Mutairi',58,[2,3]],
 [7,'BHR','Bahrein',50.55,26.2,'Nasser Dosari',57,[2,3]], [7,'QAT','Catar',51.5,25.3,'Jassim Kuwari',68,[2,3]], [7,'ARE','Emirados Árabes Unidos',54.4,24.45,'Salem Mazrouei',74,[2,3]],
 [7,'OMN','Omã',58.4,23.6,'Badr Harthy',54,[2,3]], [7,'YEM','Iêmen',44.2,15.35,'Amal Sanabani',24,[2,4]], [7,'IRN','Irã',51.4,35.7,'Dariush Farahani',66,[1,2]],
 [7,'AFG','Afeganistão',69.2,34.5,'Zalmay Wardak',24,[1,2]], [7,'TKM','Turcomenistão',58.4,37.95,'Aylar Orazova',40,[1,2]], [7,'UZB','Uzbequistão',69.25,41.3,'Rustam Yuldash',48,[1,2]],
 [7,'TJK','Tajiquistão',68.8,38.55,'Zarina Nazarova',34,[1,2]], [7,'KGZ','Quirguistão',74.6,42.9,'Aizada Toktorova',38,[1,2]], [7,'KAZ','Cazaquistão',71.4,51.2,'Daulet Seitkali',62,[1,2]],
 [7,'GEO','Geórgia',44.8,41.7,'Tamara Beridze',54,[0,1]], [7,'ARM','Armênia',44.5,40.2,'Ani Petrosyan',57,[0,1]], [7,'AZE','Azerbaijão',49.4,40.4,'Elchin Guliyev',52,[0,2]],
 [7,'MNG','Mongólia',106.9,47.9,'Sarnai Bold',44,[1,2]], [7,'PRK','Coreia do Norte',125.75,39,'Kang Tae Ho',52,[0,1]], [7,'TWN','Taiwan',121.3,24.8,'Lin Mei Hua',88,[0,1]],
 [7,'NPL','Nepal',85.3,27.7,'Bishnu Gurung',34,[2,3]], [7,'BTN','Butão',89.65,27.5,'Pema Choden',34,[1,3]], [7,'BGD','Bangladesh',90.4,23.8,'Farhana Akter',44,[2,4]],
 [7,'LKA','Sri Lanka',80.3,7.1,'Nimal Jayakody',48,[3,4]], [7,'MDV','Maldivas',73.5,4.2,'Ibrahim Zahir',32,[3,4]], [7,'MMR','Mianmar',96.1,19.75,'Thida Win',34,[1,3]],
 [7,'THA','Tailândia',100.5,13.75,'Niran Suksai',64,[1,2]], [7,'LAO','Laos',102.6,17.95,'Kham Vongsa',32,[1,2]], [7,'KHM','Camboja',104.9,11.55,'Sokha Chea',38,[1,3]],
 [7,'VNM','Vietnã',105.85,21,'Tran Bao Ngoc',62,[0,2]], [7,'MYS','Malásia',101.7,3.15,'Aisyah Rahman',68,[1,2]], [7,'SGP','Singapura',103.9,1.3,'Wei Ling Koh',90,[0,2]],
 [7,'BRN','Brunei',114.95,4.9,'Hafiz Damit',52,[1,2]], [7,'PHL','Filipinas',121,14.6,'Liza Reyes',52,[1,2]], [7,'TLS','Timor-Leste',125.6,-8.6,'Domingas Soares',26,[2,4]],
 [8,'PNG','Papua-Nova Guiné',147.2,-9.45,'Joseph Kila',26,[4,6]], [8,'FJI','Fiji',178,-17.8,'Mere Vakaloa',36,[3,5]], [8,'SLB','Ilhas Salomão',159.95,-9.45,'Peter Maelanga',22,[4,6]],
 [8,'VUT','Vanuatu',168.3,-17.75,'Leah Tari',24,[4,5]], [8,'WSM','Samoa',-171.8,-13.85,'Sina Leota',30,[3,4]], [8,'TON','Tonga',-175.2,-21.15,'Tevita Fonua',29,[3,4]],
 [8,'KIR','Kiribati',173,1.4,'Teresia Beia',20,[3,4]], [8,'TUV','Tuvalu',179.2,-8.5,'Lagi Paenui',18,[3,4]], [8,'NRU','Nauru',166.9,-.55,'Ruby Detudamo',18,[3,4]],
 [8,'PLW','Palau',134.5,7.5,'Kiana Ngirmang',24,[3,4]], [8,'FSM','Micronésia',158.2,6.9,'Johnny Hadley',20,[3,4]], [8,'MHL','Ilhas Marshall',171.4,7.1,'Hilda Jorju',20,[3,4]]
]
// Territórios que não são países no jogo levam a quem os administra. Os disputados mostram as duas partes.
const DONOS94={GRL:'DNK',PRI:'USA',ATF:'FRA',NCL:'FRA',SOL:'SOM',CYN:'CYP'}
const DISPUTAS94={FLK:['Ilhas Malvinas (Falkland)',['ARG','GBR']],SAH:['Saara Ocidental',['MAR','DZA']]}
const codigo94=k=>neighbors.findIndex(n=>n[0]===k)
const pais94=k=>codigo94(DONOS94[k]||k)
function tocarPais94(k){
 const d=DISPUTAS94[k]
 if(d)return show(d[0],'<p>Território em disputa. Converse com quem está envolvido.</p>'+d[1].map(c=>{const i=codigo94(c);return btn(cn(i),'modal.close();partner('+i+')','card')}).join(''))
 const i=pais94(k);if(i>=0)partner(i)
}
// Toque que cai no mar ou na beirada vale para a capital mais perto do dedo.
function perto94(px,py){
 const l=capitals.map(([a,b],i)=>{const q=naTela61(a,b);return [q[2]?Math.hypot(q[0]-px,q[1]-py):1e9,i]}).sort((a,b)=>a[0]-b[0])[0]
 if(l&&l[0]<20)partner(l[1])
}
// Ilhas e países pequenos demais para o contorno ganham um ponto que dá para tocar.
function pontosPequenos94(){
 neighbors.forEach(([k],i)=>{
  if(land[k])return
  const [a,b]=capitals[i];land[k]='M'+Array.from({length:10},(_,j)=>(a+5*Math.cos(j*Math.PI/5)).toFixed(1)+','+(b+5*Math.sin(j*Math.PI/5)).toFixed(1)).join(' ')+'Z'
 })
}
// Partidas antigas recebem os países novos sem perder nada.
function sincronizar94(){
 const g=s.strategy46?.countries,l=s.live49
 if(g)while(g.length<neighbors.length)g.push({profile:g.length%4,regime:'República',phase:0,progress:0,until:0})
 for(const k of ['previous','before'])if(l?.[k])while(l[k].length<neighbors.length)l[k].push(s.countries[l[k].length][1])
}
// Sorteios do mundo: mais da metade cai nos países de maior peso, o resto pode ser qualquer um.
function sorteio94(filtro=()=>true){
 const l=neighbors.map((_,i)=>i).filter(filtro),a=l.filter(i=>i<BASE94)
 return pick(a.length&&Math.random()<.6?a:l)
}
// Perfil de líder no Pulso para os países novos nasce quando ele fala pela primeira vez e fica no save.
function lider94(i){
 const v=vida(),m=v.lideres??={}
 if(m[i]!=null&&authors[m[i]])return m[i]
 v.gente.push([world().leaders[i]||presidents[i],'Presidência · '+cn(i),'Exterior'])
 return m[i]=authors.push([...v.gente.at(-1)])-1
}
const liderDoAutor94=a=>{const i=leaderIDs.indexOf(a);if(i>=0)return i;const e=Object.entries(s.vida?.lideres||{}).find(([,k])=>k===a);return e?+e[0]:-1}
// O país citado em um texto. Nome mais comprido primeiro, para Guiné não ganhar de Guiné-Bissau.
function citado94(t){
 const l=' '+normalize(t).replace(/[^a-z0-9]+/g,' ')+' '
 return neighbors.map((n,i)=>[normalize(n[1]).replace(/[^a-z0-9]+/g,' '),i]).sort((a,b)=>b[0].length-a[0].length).find(([n])=>l.includes(' '+n+' '))?.[1]??-1
}
// Centro e largura do maior pedaço de cada país, para o nome aparecer dentro dele quando couber.
const tamanhos94=new Map()
function tamanho94(i){
 if(!tamanhos94.has(i)){
  const l=(land[neighbors[i][0]]||'').split('M').filter(Boolean).map(r=>{const p=(r.match(/-?[\d.]+,-?[\d.]+/g)||[]).map(q=>q.split(',').map(Number)),X=p.map(q=>q[0]),Y=p.map(q=>q[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);return [(a+b)/2,(c+d)/2,b-a,(b-a)*(d-c)]}).sort((a,b)=>b[3]-a[3])[0]
  tamanhos94.set(i,l||[...capitals[i],0,0])
 }
 return tamanhos94.get(i)
}
// Do maior para o menor, para o país pequeno nunca ficar embaixo de quem o cerca.
const terras94=()=>Object.entries(land).map(e=>{const p=e[1].match(/-?[\d.]+,-?[\d.]+/g).map(q=>q.split(',').map(Number)),X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return [e,(Math.max(...X)-Math.min(...X))*(Math.max(...Y)-Math.min(...Y))]}).sort((a,b)=>b[1]-a[1]).map(([e])=>e)
