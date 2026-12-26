// Modos de jogo. Mudam o peso das perdas, os prazos, a guerra e se dá para cair.
const MODOS62={
 divertido:{nome:'Livre e divertido',frase:'Ninguém tira você da cadeira. Guerra à vontade e zero cobrança de prazo. O mundo ainda reage a tudo.',perda:.35,prazo:null,guerra:-28,imune:true},
 facil:{nome:'Fácil',frase:'Os erros pesam menos e há mais tempo para responder.',perda:.65,prazo:2,guerra:-7},
 normal:{nome:'Normal',frase:'O equilíbrio pensado para o jogo.',perda:1,prazo:0,guerra:0},
 dificil:{nome:'Difícil',frase:'O país não perdoa, os prazos são curtos e o inimigo é mais forte.',perda:1.3,prazo:-1,guerra:9}}
const modo62=()=>MODOS62[s.dif]||MODOS62.normal
const imune=()=>!!modo62().imune
// Só as perdas de apoio mudam de peso. Ganhos e dinheiro ficam como estão.
const pesar=n=>n<0?(modo62().perda===1?n:Math.min(0,Math.round(n*modo62().perda))):n
const ajustarModo=v=>v.map((n,i)=>i>0&&i<8?pesar(n):n)
function mudarModo(id){
 s.dif=id
 // Dinheiro ilimitado é uma escolha à parte e não muda junto.
 if(id==='divertido')world().challenge=null
 persist();if(!document.body.classList.contains('opening')){render();telaModo()}
}
function telaModo(){
 show('Dificuldade','<p>Dá para trocar no meio da partida.</p>'+Object.entries(MODOS62).map(([id,m])=>'<button class="card modo62 '+((s.dif||'normal')===id?'on62':'')+'" onclick="mudarModo(\''+id+'\')"><strong>'+((s.dif||'normal')===id?'✓ ':'')+m.nome+'</strong><span>'+m.frase+'</span></button>').join(''))
}
const camposModo=()=>'<label for="ritmo127">Ritmo do tempo</label><select id="ritmo127">'+RITMOS127.map(([n,t,x])=>'<option value="'+n+'" '+(n===480?'selected':'')+'>'+t+' · '+x+'</option>').join('')+'</select><fieldset class="modos62"><legend>Dificuldade</legend>'+Object.entries(MODOS62).map(([id,m])=>'<label><input type="radio" name="dif62" value="'+id+'" onchange="sugerirDinheiro()" '+(id==='normal'?'checked':'')+'><span><strong>'+m.nome+'</strong><small>'+m.frase+'</small></span></label>').join('')+'</fieldset><fieldset class="modos62"><legend>Dinheiro</legend><label><input type="checkbox" id="dinheiro65" onchange="this.dataset.mexeu=1"><span><strong>Dinheiro ilimitado</strong><small>O Brasil é uma potência mundial: gaste sem olhar o saldo e imponha condições a outros países. Dá para ligar ou desligar depois, em Configurações, MODs.</small></span></label></fieldset>'
// O modo livre já vem com dinheiro ilimitado, mas quem decide é o jogador.
function sugerirDinheiro(){const c=$('#dinheiro65');if(c&&!c.dataset.mexeu)c.checked=document.querySelector('[name=dif62]:checked')?.value==='divertido'}
