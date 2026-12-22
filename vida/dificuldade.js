// Modos de jogo. Mudam o peso das perdas, os prazos, a guerra e se dá para cair.
const MODOS62={
 divertido:{nome:'Livre e divertido',frase:'Ninguém tira você da cadeira. Dinheiro sem limite, guerra à vontade e zero cobrança de prazo. O mundo ainda reage a tudo.',perda:.35,prazo:null,guerra:-28,imune:true},
 facil:{nome:'Fácil',frase:'Os erros pesam menos e há mais tempo para responder.',perda:.65,prazo:2,guerra:-7},
 normal:{nome:'Normal',frase:'O equilíbrio pensado para o jogo.',perda:1,prazo:0,guerra:0},
 dificil:{nome:'Difícil',frase:'O país não perdoa, os prazos são curtos e o inimigo é mais forte.',perda:1.3,prazo:-1,guerra:9}}
const modo62=()=>MODOS62[s.dif]||MODOS62.normal
const imune=()=>!!modo62().imune
// Só as perdas de apoio mudam de peso. Ganhos e dinheiro ficam como estão.
const pesar=n=>n<0?(modo62().perda===1?n:Math.min(0,Math.round(n*modo62().perda))):n
const ajustarModo=v=>v.map((n,i)=>i>0&&i<8?pesar(n):n)
function mudarModo(id){
 const antes=s.dif||'normal';s.dif=id
 if(id==='divertido'){s.mods={...s.mods,money:true};world().challenge=null}
 else if(antes==='divertido')s.mods={...s.mods,money:false}
 persist();if(!document.body.classList.contains('opening')){render();telaModo()}
}
function telaModo(){
 show('Dificuldade','<p>Dá para trocar no meio da partida.</p>'+Object.entries(MODOS62).map(([id,m])=>'<button class="card modo62 '+((s.dif||'normal')===id?'on62':'')+'" onclick="mudarModo(\''+id+'\')"><strong>'+((s.dif||'normal')===id?'✓ ':'')+m.nome+'</strong><span>'+m.frase+'</span></button>').join(''))
}
const camposModo=()=>'<fieldset class="modos62"><legend>Dificuldade</legend>'+Object.entries(MODOS62).map(([id,m])=>'<label><input type="radio" name="dif62" value="'+id+'" '+(id==='normal'?'checked':'')+'><span><strong>'+m.nome+'</strong><small>'+m.frase+'</small></span></label>').join('')+'</fieldset>'
