// Memória longa: tudo que acontece fica guardado, e algumas coisas voltam para cobrar.
const VAZIAS62=new Set('para como mais isso esse essa este esta pelo pela muito quando onde porque sobre entre depois antes ainda tambem voce seus suas dele dela eles elas nosso nossa brasil governo presidente pais meses mes ano'.split(' '))
const palavras62=t=>[...new Set((normalize(String(t)).match(/[a-z]{4,}/g)||[]).filter(w=>!VAZIAS62.has(w)).map(w=>w.slice(0,6)))]
function arquivar(t){
 const v=vida(),a=v.arquivo??=v.fatos.map(f=>[0,f]).reverse()
 a.push([s.m,t]);if(a.length>350)a.splice(20,a.length-350)
}
// Procura no passado o que tem a ver com o assunto de agora.
function lembrar62(assunto,n=5){
 const a=vida().arquivo||[],p=palavras62(assunto)
 if(!p.length)return []
 const recentes=new Set(vida().fatos.slice(0,14))
 return a.filter(([,t])=>!recentes.has(t)&&!falaDeRombo(t)).map(([m,t])=>[palavras62(t).filter(w=>p.includes(w)).length+(m/(s.m+1))*.4,t]).filter(([q])=>q>=1).sort((x,y)=>y[0]-x[0]).slice(0,n).map(x=>x[1])
}
function semear(texto,meses,quem=''){
 const x=vida().sementes??=[],t=limpo(texto,240)
 if(!t||x.some(z=>z.t===t))return
 x.push({t,q:limpo(quem,50),em:s.m+Math.max(2,Math.min(30,Math.round(meses)))});if(x.length>30)x.shift()
}
function brotar(){
 const v=vida(),x=v.sementes||[],agora=x.filter(z=>z.em<=s.m).slice(0,2)
 v.sementes=x.filter(z=>!agora.includes(z))
 for(const z of agora){
  Diretor.notar('O PASSADO VOLTOU'+(z.q?' por meio de '+z.q:'')+': '+z.t+'. Mostre a consequência disso agora, citando o que aconteceu naquela época.',true,'O passado voltou: '+z.t)
  if(!IA.viva()){recordNews('O passado volta',z.t,null,'Política');const i=paisDe(z.q);if(i>=0)receber(i,'Presidente, eu não esqueci: '+z.t[0].toLowerCase()+z.t.slice(1)+'. Como ficamos?')}
 }
}
