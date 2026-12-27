# Mandato

Simulador de presidência com um mundo movido por inteligência artificial. Roda no navegador e funciona sem conta. Quem cria um login guarda perfis e partidas no Supabase.

## Jogar pelo GitHub Pages

1. No repositório, abra **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
3. Depois de alguns minutos o endereço aparece nessa mesma tela.
4. No jogo, toque em **Inteligência artificial** e cole uma chave do Gemini (Google AI Studio).

A chave fica no navegador de quem joga e vai direto para o Google. **Nunca coloque a chave em um arquivo deste repositório.** Quem publicar para outras pessoas deve pedir que cada uma use a própria chave.

Para testar no computador: `python3 -m http.server 3000` e abra http://localhost:3000.

## Como está organizado

- `vida/ia.js` fala com a IA (Claude ou Gemini), com limite de tempo e pausa quando a cota acaba.
- `vida/diretor.js` observa cada decisão, consulta a IA e aplica as reações de países, povo, imprensa e ministros.
- `vida/conversa.js` cuida do WhatsApp: papel, memória e humor de cada contato, e propostas de acordo.
- `vida/pulso.js` cuida da rede social.
- `vida/leis.js` escreve a lei e calcula o impacto dela.
- `vida/imprensa.js` escreve o jornal e as perguntas da coletiva.
- `vida/ligacao.js` faz as ligações por voz.
- `vida/partidas.js` tem a tela inicial, os tipos de mandato e as partidas salvas.
- `vida/aparelho.js` abre os aplicativos dentro do celular.
- `vida/mapa.js` desenha o mapa: cores por relação, pontos agrupados, balões e gestos. `vida/globo.js` é o globo.
- `vida/objetivos.js` tem os objetivos, a história do jogador, os prazos do Gabinete e o legado final.
- `vida/reserva.js` mantém o jogo andando sem IA.
- `vida/salvar.js` salva no navegador e em arquivo, e cuida do login, dos perfis e da cópia no Supabase. A chave que aparece nele é pública por natureza: quem protege os dados são as regras do banco (RLS), que só entregam a cada login o que é dele.
- A chave do Gemini de cada jogador fica na tabela `chaves_ia`, que só o próprio login consegue ler. Nunca coloque uma chave nos arquivos do projeto.
- `vida/dificuldade.js` tem os quatro modos de jogo.
- `vida/guerra.js` conduz a guerra por ordens. O jogo calcula, a IA narra e comanda o inimigo.
- `vida/planos.js` dá um plano secreto a cada governo estrangeiro: pactos, exigências, ultimatos e ataques.
- `vida/potencia.js` trata o Brasil como potência no dinheiro ilimitado, com imposições a outros países, e controla o ritmo do WhatsApp.
- `vida/cupula.js` é a Cúpula, rede social só de presidentes e países.
- `vida/criadores.js` tem os dez influenciadores, o podcast ao vivo e as campanhas. `vida/vazamento.js` cuida dos prints que vazam do WhatsApp.
- `jogo/mundo94.js` tem os 138 países que completam o mapa, os territórios e os sorteios do mundo.
- `vida/pessoal.js` cuida da família, energia, folgas e dos quatro perfis de presidente. `vida/clique.js` é a rede de fotos e a conta pessoal do Pulso. `vida/paquera.js` cuida do direct de quem se interessa pelo presidente solteiro. `vida/forum.js` é o fórum anônimo Sussurro e o escândalo de quem paquera comprometido. `vida/surpresas.js` traz os acontecimentos com relógio e o assunto do dia.
- `vida/personagens.js` guarda a ficha, a memória longa e a relação de cada pessoa, e faz a conversa livre. `vida/ia.js` reparte o trabalho entre três modelos: conversas, mundo e roteiro.
- `vida/eventos.js` cuida dos grandes eventos: candidatura, campanha por votos, votação, obras, jogos ao vivo e legado.
- `vida/festamapa.js` desenha os grandes eventos no mapa, com animação.
- `vida/mapavivo.js` traz tempo, protesto, obras e guerra para o mapa. `vida/emocao.js` dá expressão aos rostos. `vida/gabinete.js` desenha a sala, os grandes momentos e a capa do jornal.
- `vida/demissao.js` cuida de quem sai do governo: demissão pelo WhatsApp, lado que a pessoa escolhe e crachá de ex.
- `vida/protestos.js` dá líder, motivo e saída a cada protesto. `vida/cobranca.js` faz quem ficou sem resposta cobrar e cuida do tom da família. `vida/obrasnovas.js` guarda as obras novas.
- `vida/romance.js` cuida de fases, encontros e do direct. `vida/congresso.js` tem os deputados e a votação. `vida/pastas.js` traz as decisões dos ministros. `vida/guia.js` guia o primeiro mês.
- `vida/povo.js` leva a população ao direct do Clique.
- `vida/epilogo.js` cuida da linha do tempo, da eleição do sucessor e do legado. `jogo/avisos.js` segura os avisos que surgem sozinhos.
- `vida/vice.js` cuida do vice e do partido. `vida/crise.js` cuida da denúncia, da CPI e do depoimento.
- `vida/tramas.js` cuida das histórias entre outros países. `vida/conferencia.js` cuida da conferência na Cúpula.
- `vida/videos.js` é o app Vídeos, a rede de vídeos curtos. `vida/agenda.js` cuida da agenda do mês.
- `vida/pacote.js` sobe leis em massa: separa por número e título, mede o impacto em blocos e envia tudo junto.
- `vida/tempo.js` junta mensagens seguidas antes da resposta e cria a demora. `vida/porteira.js` faz tudo no WhatsApp passar pela Maya, pessoa por pessoa. `vida/agente.js` faz a Maya agir: chamar alguém, dar recado e combinar encontros. `vida/ronda.js` é a Sentinela dando a volta ao mundo. `vida/ordens.js` faz os ministros cumprirem ordens dadas no WhatsApp. `vida/reservas.js` liga IAs de outras empresas (Groq e OpenRouter) para quando o Gemini cansa.
- `vida/capa.js` faz a primeira página do jornal quando um mandato começa.
- `vida/calendario.js` cuida das semanas, dos compromissos, dos lembretes e do ritmo do tempo.
- `vida/escrita.js` guarda o texto que está sendo digitado quando a tela é redesenhada e põe os avisos na frente das janelas.
- `vida/zap.js` é o WhatsApp (Conversas, Contatos, Ligações e Você). `vida/rostos.js` desenha os retratos a partir do nome. `vida/bandeiras.js` tem as bandeiras, feitas a partir de country-flag-icons (licença MIT, © 2020 @catamphetamine).
- `vida/producao.js` tem o que cada estado produz e `vida/governadores.js` cuida dos governadores no WhatsApp: pedidos de investimento, subsídio, exportação e socorro, e o app Estados.
- `vida/obras.js` é a tela única de obras: por estado, grandes cidades, indústria e energia, megaobras e fora do Brasil, com andamento e entregas.
- `vida/painelmapa.js` é o painel lateral com camadas, cores, região e horário do mapa.
- `vida/entregas.js` compara o que estava em andamento antes e depois do mês, avisa no celular o que ficou pronto e guarda a lista no app Obras.
- `vida/lote.js` pergunta se a obra é só naquele estado, em todos ou nos escolhidos, e constrói tudo de uma vez.
- `vida/lingua.js` garante português em tudo que a IA escreve e traduz conversas salvas em outra língua.
- `vida/apps.js` registra os apps novos, as pastas do celular e leva os endereços antigos para o app certo. Também tem o planisfério usado por `vida/orbita.js` (Satélites) e `vida/espia.js` (Espionagem). `vida/salas.js` tem Nuclear, Assembleia, Laboratório, Megaobras, Estúdio e Constituição.
- `vida/imperio.js` cuida dos blocos do Brasil: vários países de uma vez, nome fictício, coesão, moeda, bases, rebeliões e o Império.
- `vida/palco.js` é o motor das cenas ao vivo (clima, etapas, opções, voz) e a lista de escolher vários países. `vida/viagem.js` e `vida/coletiva.js` usam esse motor.
- `vida/posse.js` faz o mundo começar sem opinião: primeiros contatos, convites e julgamento só pelas decisões.
- `vida/equipe.js` dá ambição, segredo e rivalidade aos ministros.
- `vida/memoria.js` guarda a memória longa e o que volta para cobrar.
- `vida/queda.js` tem a oposição, o exílio e a volta ao poder.
- `vida/som.js` cria os sons e a música no próprio navegador.
- `jogo/` tem as regras: economia, leis, mapa, defesa, diplomacia.
- `estilo/vivo.css` tem o visual da conversa e da rede social.

As mudanças que a IA faz nos números têm limites fixos no código. Pessoas e falas são fictícias.

Mapas do Natural Earth, em domínio público. Textura do mapa inicial da coleção de exemplos do three.js.

A versão anterior (v58, com servidor Python) está guardada na branch `versao-antiga`.

Ao publicar mudanças, aumente juntos o número `?v=` no `index.html`, o `v` do `versao.json` e o nome do cache no `sw.js`. O botão **Atualizar jogo** usa esse número.

## Como editar

Edite os arquivos de `jogo/`, `vida/` e `estilo/`. A lista deles fica em `dev.html`, que abre o jogo sem juntar nada. Depois rode `npm i esbuild && node montar.mjs`: ele gera `index.html`, `jogo/pronto.js` e `estilo/pronto.css`, que são o que o site usa. A cada versão, troque o número em `dev.html`, `sw.js` e `versao.json`.
