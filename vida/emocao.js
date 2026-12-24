// Emoção: o rosto acompanha a conversa. A última fala pesa mais, depois vem o humor da relação.
const CARAS103=[[/[😡🤬👿]|absurdo|vergonha|mentir|inaceit|ultimat|chega\b|tra[ií]|raiva|furi|exij|palha[çc]ada|desrespeit/iu,'bravo'],[/[😢😭💔]|triste|chor(o|ei|ando)|sinto muito|mago|decep|que pena|saudade/iu,'triste'],[/[😱😳]|meu deus|caramba|n[aã]o acredito|como assim|o qu[eê]\?|s[eé]rio\?|susto/iu,'susto'],[/[😂🤣😄😊🥰😍❤💛🎉🙈]|k{3,}|haha|rsrs|parab[eé]ns|adorei|que bom|feliz|amei|obrigad/iu,'feliz']]
const caraDoTexto103=t=>CARAS103.find(([r])=>r.test(t))?.[1]||''
function cara103(i){
 if(!s?.vida||group46(i))return ''
 const v=vida(),q=s.expansion?.threads?.[i]||[],c=v.cara?.[i],m=q.slice(-4).filter(m=>!m.mine).at(-1),h=v.humor[i]||0
 if(c&&q.length-c.n<4&&c.n<=q.length)return c.c
 const f=m&&caraDoTexto103(m.t);if(f)return f
 if(i>=0)return enemy(i)||tension(i)>=62?'bravo':s.countries[i][1]>=74?'feliz':''
 if(familia95(i)){const a=parente95(i).af;return a<25?'triste':a>=80||h>=5?'feliz':h<=-4?'bravo':''}
 return h<=-4?'bravo':h>=5?'feliz':''
}
const HUMORES103=['feliz','bravo','triste','susto']
// Sobrancelhas, boca e olhos de cada emoção. Nada aqui mexe no sorteio que define o rosto.
function sobrancelha103(h,x,y,cor,esp){
 const d=x<50?1:-1,[a,b,c]={bravo:[9.5,3.6,7],triste:[5.4,10.4,9],susto:[11.5,12,15],feliz:[8.200,8.400,11.500],cansado:[5.600,6.800,7.500]}[h]
 return '<path d="M'+(x-5.8*d)+' '+(y-a)+'Q'+x+' '+(y-c)+' '+(x+5.6*d)+' '+(y-b)+'" fill="none" stroke="'+cor+'" stroke-width="'+(h==='bravo'?esp+.5:esp)+'" stroke-linecap="round"/>'
}
const boca103=(h,cor)=>({
 bravo:'<path d="M42.500 64.500Q50 58.500 57.500 64.500" fill="none" stroke="'+cor+'" stroke-width="2.200" stroke-linecap="round"/>',
 triste:'<path d="M43.500 64.500Q50 60.200 56.500 64.500" fill="none" stroke="'+cor+'" stroke-width="1.900" stroke-linecap="round"/>',
 susto:'<ellipse cx="50" cy="63.500" rx="3.700" ry="4.800" fill="#54201d"/>',
 feliz:'<path d="M40.500 59Q50 61.500 59.500 59Q57.500 69.500 50 69.500T40.500 59Z" fill="#6e2624"/><path d="M42.600 59.900Q50 61.900 57.400 59.900L56.400 63Q50 64.600 43.600 63Z" fill="#fff"/>',
 cansado:'<path d="M43.500 62.500Q50 61.500 56.500 63" fill="none" stroke="'+cor+'" stroke-width="1.800" stroke-linecap="round"/>'})[h]
const extra103=(h,e,d,y,pele)=>h==='feliz'?'<g fill="#e2604f" opacity=".24"><circle cx="35" cy="55" r="5"/><circle cx="65" cy="55" r="5"/></g>':h==='bravo'?'<g fill="#d43c2c" opacity=".2"><circle cx="35" cy="54" r="6"/><circle cx="65" cy="54" r="6"/></g><path d="M48.500 '+(y-7)+'v3.500M51.500 '+(y-7)+'v3.500" stroke="#0004" stroke-width="1"/>':h==='triste'?'<path d="M'+(e-1)+' '+(y+4)+'q-2.600 5 0 6.600q2.700 -1.600 0 -6.600Z" fill="#8fd0ff"/>':h==='susto'?'<path d="M70 26q-2.600 5 0 6.600q2.700 -1.600 0 -6.600Z" fill="#a8dcff"/>':h==='cansado'?[e,d].map(x=>'<path d="M'+(x-4.800)+' '+(y-.4)+'Q'+x+' '+(y-5)+' '+(x+4.800)+' '+(y-.4)+'Z" fill="'+pele+'"/><path d="M'+(x-4.200)+' '+(y+4.600)+'Q'+x+' '+(y+7.400)+' '+(x+4.200)+' '+(y+4.600)+'" fill="none" stroke="#5b3a58" stroke-width="2" opacity=".42" stroke-linecap="round"/>').join(''):''
const minhaCara103=()=>{const v=s?.vida;if(!v?.pessoal)return '';return v.pessoal.energia<30?'cansado':approval()<30?'triste':approval()>=72?'feliz':''}
