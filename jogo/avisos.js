// Sabe se o código está rodando por causa de um toque do jogador ou sozinho, em segundo plano.
const fundo115={on:0,ult:0,zap:0}
for(const k of ['setInterval','setTimeout']){
 const f=window[k].bind(window)
 window[k]=(fn,t,...a)=>f(typeof fn==='function'&&(k==='setInterval'||t>=4000)?(...x)=>{fundo115.on++;try{return fn(...x)}finally{fundo115.on--}}:fn,t,...a)
}
const NIVEIS115=[['Só o essencial',60000,75000],['Equilibrado',22000,40000],['Mostrar tudo',0,0]]
const nivel115=()=>NIVEIS115[(typeof IA!=='undefined'&&IA.cfg.avisos)??1]||NIVEIS115[1]
// Aviso que surge sozinho espera a vez. O que não couber fica guardado na lista de avisos.
function podeAviso115(t){
 const v=typeof s!=='undefined'&&s?.vida
 if(v&&t){const l=v.avisos??=[];if(l[0]?.t!==t)l.unshift({t:String(t).slice(0,160),m:s.m});l.length=Math.min(40,l.length)}
 if(!fundo115.on)return true
 // Fora do “Mostrar tudo”, conversa do Pulso e notícia de outro país só aparecem no lugar delas.
 if(nivel115()[1]&&/^◉ (?!.*(presidente|planalto|governo))|^(Recessão|Eleição|Pacto regional|Descoberta|Recuperação|Crescimento)[^•]* • /i.test(String(t||'')))return false
 const n=Date.now();if(n-fundo115.ult<nivel115()[1])return false
 fundo115.ult=n;return true
}
