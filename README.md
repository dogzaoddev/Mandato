# Mandato
Execute `python server.py` nesta pasta e acesse http://localhost:3000. Para instalar remotamente, coloque o servidor atrás de HTTPS, incluindo a rota POST /api/save. Teste a simulação com `node test.js` em Node 20 ou superior.

A partida fica no localStorage do navegador e pode ser vinculada à conta. O cache estático em sw.js deve receber uma nova versão ao alterar os arquivos. A simulação usa classificação textual local por vizinho mais próximo, minutas por modelos fixos e decisões por regras. O texto editado não é reclassificado. Ajuste área, sentido e duração antes de publicar. Indicadores, eventos e regras constitucionais são fictícios. Mapas simplificados do Natural Earth em domínio público.

Cada governo ocupa um registro local separado. A versão anterior é importada como Partida anterior. Não apague os dados do site se quiser manter os governos. A instalação deve ser solicitada em aba normal do Chrome Android no endereço HTTPS, fora de navegadores embutidos. O ZIP contém fontes, não um instalador Android.

Teste local de navegador com Chromium em /usr/bin/chromium e Playwright para Python, servidor na porta 3000, execute python test-pwa.py. Usa perfil temporário e gera capturas em /tmp.

Pulso é uma simulação local, com até 150 publicações por governo e até 15 entradas antigas do diário na migração. Os perfis são fictícios. Os efeitos, temas e indicadores determinam as falas. Pedidos espontâneos entram no Gabinete em meses alternados. O contador zera ao abrir o Pulso. Teste com python test-pulse.py.

## Gestão nacional
Em Mais, escolha uma das oito áreas de Gestão nacional. A agência civil funciona por uma verba fixa mensal de R$ 1 bi. Verbas do Exército e de Defesa são compartilhadas. Marinha, Aeronáutica, patrulha e agência nuclear têm linhas adicionais consolidadas em Gestão nacional no orçamento. A folha acumula em milhares de reais até atingir um bilhão. Empresas e obras têm gastos de implantação e prazos. Há uma indústria de cada tipo por campanha e uma obra de cada tipo por cidade.

Na camada Bases e agências, toque nas siglas para abrir os órgãos. Sedes são sorteadas entre cidades e salvas na partida. As bases e trajetos são ilustrativos. Para construir, escolha a camada Obras públicas. Ordens de patrulhamento de fronteira podem ser dadas em Forças Armadas ou por leis com esses termos. O comando manual prevalece até nova lei de patrulha. Testes adicionais em test-development.py.

## Segurança e relações exteriores
Em Mais, abra Segurança e prisões. A cada mês o jogo registra entradas e saídas de custódia, lotação, influência das facções e apoio. A parte específica das leis é inferida por palavras-chave e pode ser corrigida em Efeitos das leis. Os indicadores são fictícios e começam a ser calculados na atualização. Há 24 boletins de histórico.
Em ABIN · Exterior, as missões são abstratas e usam sorteio de risco. A partir de 70 pontos de tensão, comércio e relações sofrem perdas. Compras nacionais têm pagamento imediato e entrega em turnos. Execute test-security.py para o teste de integração.

## Mundo Vivo (v25)
Acesse o Gabinete ou Relações para abrir crises, mercado, alianças e política. As crises entre governos e as notícias são simuladas, sem fontes externas ou dados atuais. Em modo automático há atualizações a cada 25 segundos de jogo ativo, além dos eventos mensais. No modo manual as decisões e as mensagens já enfileiradas continuam disponíveis.

No Pulso, use Responder para escrever um comentário público dentro da partida. A interpretação é local, usa regras linguísticas e pode errar intenções. Confira a leitura e a meta antes de publicar. Somente metas selecionadas são cobradas, após dois meses. Prometer não executa a ação. A meta de lei considera a categoria e o estado da nova lei. As respostas não são enviadas para serviços externos. Testes em test-world.py, test-living.py e test-promises.py.

## v29 · Central da República

Em Mais, abra a Central da República. Agora reúne os alertas. Estados dá acesso às obras e bases. Defesa permite produzir e enviar unidades. A ABIN requer a conclusão do projeto de inteligência. Eleições reúne pesquisas, campanha e emendas. Legado compara mandatos dentro de uma partida. O Pulso oferece perfis, checagem de boatos e memória limitada de medidas e promessas por tema e direção.

São regras locais fictícias. As faixas de ocupação representam setores abstratos das Américas. A eleição municipal simula as prefeituras das capitais em conjunto. Em caso de sucessão o jogador assume a próxima gestão. As estatísticas novas começam na atualização de cada save. Para testar com o servidor na porta 3000, use python test-republic.py com Playwright e Chromium.

## v30 · Comando e presença internacional

Em Mais → Central da República → Defesa, crie divisões e equipe-as com unidades da indústria. Em Bases e alianças, negocie uma base, um pacto bilateral ou a adesão ao bloco de defesa. A opção Guarnecer envia uma divisão. Mapa de forças mostra as instalações e missões em outros países. Toque no marcador para consultar o efetivo ou repatriar divisões. Guarnições ficam no local até a retirada ou o fim do acordo. Missões avulsas continuam com retorno mensal.

A simulação aceita uma guerra brasileira direta por vez. Após confirmar a declaração, escolha se deseja invadir ou negociar a paz. Cada rodada dura 12 segundos de jogo ativo, e avançar um mês também processa uma rodada. Feche as janelas de decisão para o relógio correr. As faixas verdes representam setores abstratos de controle brasileiro. A anexação completa depende da assinatura da paz com 100% de controle. A ocupação é uma abstração do mapa, sem incorporação administrativa de novos estados. Reuniões escolhem diretrizes e os projetos secretos duram dois meses. Teste com python test-campaign.py.

## v32 · Satélites, pautas e produção em lote

Mais → Produção militar · +100 abre diretamente a indústria. Mais → Satélites · AEB e ABIN abre os programas orbitais. A Rede Cruzeiro exige a AEB e conecta 9 UFs por lançamento. O Sentinela usa a AEB e a ABIN para emitir relatórios fictícios da simulação. Mantenha as agências implantadas com a verba mínima. As missões são processadas na virada do mês.

Decisões sobre pautas do Congresso e pedidos populares passam a ser guardadas na partida. Ao abrir um save anterior, o jogo consulta as leis e o histórico restante do diário e do Pulso. Não reverte custos e efeitos históricos. Teste com python test-orbital.py.

## v33 · Abas das agências

Mais → Agências federais → Defesa, AEB ou ABIN. Os controles de produção, da Rede Cruzeiro e do Sentinela ficam acima das informações administrativas. O número da versão aparece ao lado do título. Teste com python test-tabs.py.

## v34 · Tropas

Mais → Mapa de tropas. A marcha representa o efetivo por guarnição, inclusive nas bases do exterior. As divisões em território nacional começam no DF e podem ser transferidas para bases estaduais. Toque nos números do estoque para consultar equipamentos disponíveis, em divisões e em missão. Exercícios visuais não consomem estoque. Teste com python test-troops.py.

## v35 · Agenda militar

Mais → Agenda militar reúne visitas presidenciais, missões de socorro, exercícios com aliados, bases em construção, veteranos, notícias e assembleias de territórios anexados. A aba Defesa da Central da República também abre a agenda. O desfile ocorre durante o mês de setembro. As ações de campo reservam a divisão até a próxima virada do mês. As bases estaduais novas levam dois meses para ficar prontas. As existentes são preservadas. A experiência começa a contar nesta versão e recebe promoções aos 10, 20 e 30 XP.

A resistência é calculada nos territórios integralmente anexados. Aos 40 pontos começam as manifestações, aos 65 a assembleia pede independência. A decisão de reconhecer independência exige confirmação. Os conflitos e as notícias são fictícios. Teste com python test-service.py.

## v36 · Pautas e intervalos entre crises

Ao abrir a partida, o jogo confere leis, decisões salvas, diário e Pulso para retirar propostas já resolvidas. Projetos idênticos ainda em votação são arquivados por duplicidade sem apagar o histórico. Propostas permanentes aprovadas saem do sorteio. Propostas recusadas aguardam seis meses e eventos recorrentes aprovados aguardam doze. Custos e efeitos anteriores não são recalculados.

Mundo Vivo → Crises → Conflitos permite escolher o ritmo. Tranquilo é o padrão. A primeira tentativa de gerar uma crise e a tentativa após uma trégua aguardam quatro meses simulados ou dez minutos ativos, o que vier primeiro. O sorteio pode não gerar uma crise. Intenso restaura frentes simultâneas. O ajuste preserva campanhas do jogador e conflitos já em andamento.

## Versão 37

Abra Mais → Mundo e presidência. No mapa, escolha Mundo ou um continente para ver os 58 parceiros. Toque nos países verdes ou escolha Negociar. Os demais contornos servem de referência geográfica. As fronteiras vêm de Natural Earth, Admin 0 Countries, 1:110m, domínio público.

A Linha direta usa respostas pré-definidas e indicadores da partida. O jornal guarda as últimas 24 edições. O ranking usa perfis fictícios e varia com estabilidade, crescimento e decisões. A Constituição usa ciclos a partir de janeiro de 2027. Alterar nome ou bandeira muda a apresentação do país, preservando o cenário e as referências ao Brasil. Projetos novos têm custo único e avançam por mês de jogo.

Para testar os recursos da expansão com o servidor em execução, rode python test-expansion.py.

## Versão 38

Gabinete → WhatsApp presidencial abre o celular da partida. Mensagens livres recebem respostas simuladas por regras locais. Os botões de decisão mensal aplicam ações oficiais. O histórico conserva as últimas 24 mensagens por contato. Execute python test-phone.py para testar a interface.

## Versão 39

Leis → Criar lei → Gerar minuta. Edite a ementa e os dispositivos. O jogo numera artigos, parágrafos e incisos, e calcula a cláusula de vigência em meses. A prévia permite comparar projeto de lei e decreto. O botão de envio ou assinatura determina o rito da simulação. Os textos seguem modelos locais e exigem revisão. Teste com python test-legislation.py.

## Versão 40

Execute com Python 3.11 ou superior. O servidor serve apenas public/ e oferece sincronização em /api/save. PORT define a porta (3000 por padrão). MANDATO_DB define o caminho de um arquivo SQLite persistente e privado, fora de public/ e do pacote de download. Por padrão o banco fica na pasta acima da pasta do projeto. Preserve o arquivo ao atualizar o jogo. O servidor é para uso pessoal, atrás de uma conexão HTTPS e acesso privado. A hospedagem estática sozinha permite jogo local, sem contas.

Em Mais → Conta e sincronização, crie sua conta e toque em Vincular partida. Cada partida é vinculada separadamente. Espere Partida sincronizada, feche o jogo e use Conta e partidas sincronizadas na tela inicial do outro dispositivo, no mesmo endereço. A sessão dura 30 dias. Não há recuperação de senha. Evite duas sessões de jogo simultâneas. Se houver conflito, mantenha as duas e selecione a que deseja continuar. A cópia local divergente fica desvinculada. Sair da conta não apaga as partidas do navegador. A exclusão local não apaga o save no servidor.

Em Mais → Gráficos e animações, escolha Econômico, Equilibrado ou Ultra. O modo de movimento reduzido do dispositivo também é respeitado. As cenas ilustradas são breves e não bloqueiam os controles. O tempo visual não representa a duração real das viagens. Bastidores reúne as ofertas fictícias, o patrimônio pessoal e o histórico de investigações da partida. Toda proposta é simulada localmente.

Texturas usadas no mapa: earth_atmos_2048.jpg e earth_lights_2048.png da coleção de exemplos three.js (https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets), fair_clouds_4k.png e elev_bump_4k.jpg de https://github.com/turban/webgl-earth/tree/master/images. Ilustração dos Bastidores gerada para o conceito do jogo. Os testes test-new.py e test-sync.py validam os novos recursos. Para rodar os testes de contas fora do servidor pessoal, use um banco de testes separado.

## Versão 42

Atualizar aplicativo na entrada ou em Mais consulta o instalador e solicita ao navegador uma atualização do service worker. O aplicativo confirma o pacote offline antes da recarga. Se já estiver atualizado, o jogo permanece na tela atual. Em novas versões, use o mesmo número em atualizar.html, no parâmetro v dos scripts e no cache mandato-N do service worker. A rota atualizar.html?cadastro abre diretamente o cadastro após a atualização. O login e o cadastro usam telas separadas.

## Versão 43

As 15 camadas compartilham o mapa vetorial clássico. Toque na hora indicada no mapa para escolher Automático, Dia fixo ou Noite fixa e acertar o horário. A cada segundo ativo, o mapa avança cinco minutos fictícios, sem alterar a duração do mês. O ciclo acompanha a pausa do relógio da partida. A luz muda gradualmente ao redor das 06h e das 18h. O horário e o modo ficam no save. Teste com python test-light.py.

## Versão 44

Durante a partida, empresas ficticiamente representadas por executivos enviam convites para negociar. O primeiro contato automático ocorre após 20 a 39 segundos de jogo visível fora de diálogos. Os próximos sorteios levam de 140 a 240 segundos. O jogo limita o acúmulo de convites. Os avisos são internos e não precisam de permissão do Android. Entre em WhatsApp → Empresas para retomar as conversas. A confirmação de um contrato desconta o custo uma vez. A entrega das obras gera as vagas.

Maya usa regras locais, palavras-chave e indicadores da partida. O histórico em Mais → Instituições começa com o valor da partida na atualização. No mapa, toque em Legenda para consultar as faixas e os dados da região. Em Pulso → Ritmo, escolha a frequência das reações simuladas.

Com o servidor em execução, use python test-offer.py, python test-council.py e python test-rhythm.py para testar as novidades no Chromium.

## Versão 45

O botão Atualizar aplicativo consulta o servidor e, quando ele não tem versão mais nova ou o acesso falha, consulta o repositório público dogzaoddev/Mandato. O PWA já instalado com o service worker da v45 baixa os arquivos estáticos da revisão de main por HTTPS. O pacote só fica disponível quando todos os arquivos são gravados. A primeira instalação e alterações no próprio service worker dependem do servidor original. Cada nova versão precisa aumentar o número no HTML, no instalador e no service worker. O repositório é uma fonte de código confiável do aplicativo. Restrinja quem pode enviar alterações para main.

Contas e partidas continuam na origem do jogo. A API usa SQLite fora da pasta do projeto. O PWA tenta reenviar alterações após falhas temporárias e permite renovar o acesso à hospedagem. A sincronização exige que o servidor esteja disponível e que o navegador tenha uma sessão válida. GitHub Pages sozinho não executa a API Python.

Os testes test-github.py e test-reconnect.py simulam falha de acesso, pacote incompleto, atualização offline e reconexão. Execute os testes de conta com um banco descartável, por exemplo iniciando o servidor com MANDATO_DB=/tmp/mandato-test.sqlite python server.py.

## Versão 46

Em Mais → Poder e crises, o Conselho reúne os alertas da Maya, os acordos com bancadas e as investigações. A aba Exército mostra um quadro de representantes por patente, separado do efetivo das divisões. O posto de marechal exige guerra. Não há eleições brasileiras. Crises de governo ainda podem causar sucessão. O cartão da partida identifica também quem iniciou a campanha.

A aba Nuclear usa um indicador fictício de progresso e simula decisões políticas, inspeções, sanções e desarmamento. A ANEC continua dedicada à energia civil. Em Diplomacia, acompanhe ultimatos, novos governos e blocos econômicos. A memória da partida inclui compromissos e ajuda internacional. A baixa lealdade pode provocar vazamentos de conversas marcadas como reservadas no próprio jogo.

No WhatsApp, abra Grupos. Em Mundo e presidência → Megaprojetos, confira as obras e o progresso no mapa. Os nomes, declarações e cenários representam uma simulação local por regras. Teste de integração em test-strategy.py.

## Versão 47

O botão Renovar acesso abre a página de renovação na janela atual do PWA. A hospedagem exige autenticação no navegador do proprietário. Após o retorno, a conta verifica as gravações pendentes. Uma sessão expirada do Mandato pede novo login no jogo. Se a hospedagem estiver inacessível, mantenha os dados do app e abra o link de renovação no mesmo perfil do Chrome.

Cada envio possui um recibo para reconhecer a gravação após uma queda de conexão. O app serializa envios por vínculo entre abas com Web Locks quando disponível. Alterações divergentes continuam exigindo revisão. O teste test-renew.py simula os dois tipos de expiração e o caso em que a resposta de uma gravação se perde.

## Versão 48

Bastidores fica no WhatsApp presidencial. Abra o filtro Bastidores ou o atalho de mesmo nome no Gabinete. Uma mensagem do contato inicia cada rodada. Responda “Pode falar”, peça detalhes ou pergunte pelo prazo. As respostas rápidas e comandos explícitos como “aceito”, “recuso” e “denunciar” registram decisões. Perguntas não confirmam um acordo. As conversas são fictícias e ficam na partida.

A assessora jurídica Lívia Reis informa o patrimônio pessoal, as apurações e o histórico pelo chat. Para iniciar uma proposta, procure um contato disponível e confirme o envio. A antiga proposta de financiamento eleitoral agora altera o apoio empresarial. O teste test-private.py cobre a migração de partidas, denúncias, expiração, decisões e retomada offline.

## Presidência Viva · v49

Em Gabinete → Abrir escritório, use os objetos da sala ou acesse as áreas de Defesa, Organização Mundial, Inteligência, Tecnologia, Redes e Cidades. O WhatsApp simula conversas e ligações por texto. As respostas usam regras locais, contexto por contato e indicadores da partida. Não há envio de mensagens para um modelo externo.

Em Mais → Sala de guerra · Patrulhas, escolha uma das 12 regiões, o equipamento e a quantidade. Produzir e enviar são decisões separadas. Cada envio custa 2 bi e retira as unidades do estoque. A missão dura até três meses, com retorno de um mês e manutenção por um ou dois meses. O comando avisa quando as unidades voltam a ficar disponíveis. Recolher antecipa o retorno.

Execute python test-presidency.py com o servidor local na porta 3000 para testar conversas, patrulhas simultâneas, recuperação, votação, projetos e retomada offline.

## Desempenho e telas · v50

O mapa mantém a geometria dos países e reaproveita camadas que não mudaram. O zoom aplica a escala imediatamente e recalcula rótulos depois de 135 ms sem novos cliques. A movimentação usa o ritmo de atualização do navegador. O mapa pausa animações quando fica oculto, inclusive em diálogos. O Pulso reaproveita as publicações inalteradas ao receber mensagens.

Com o servidor local em execução, rode `python test-performance.py` para verificar arraste, zoom, pausa de animações, adaptação dos controles a diferentes telas e atualização de uma lista com 150 publicações.

## Aplicativos da Presidência · v51

O botão Celular ocupa o lugar do antigo Mais. O atalho do mapa e o telefone do escritório abrem a mesma grade de 16 aplicativos. Use a busca para localizar funções como patrulhas, organograma, satélites e MODs. Em Configurações ficam a atualização, instalação, conta, sincronização, partidas, gráficos e ritmo da simulação.

Agências mostra as oito instituições e o estágio de implantação. Cada diretoria depende da criação da respectiva agência. Em Equipe, o organograma liga a Presidência aos ministérios e diretorias. Demitir deixa o cargo vago e encerra os efeitos do titular nos próximos meses. Substituir permite fazer a troca diretamente.

Empregos separa as contratações efetivadas das vagas previstas por empresas em obras. Uma turma de formação por estado pode estar ativa de cada vez. O investimento de 1 bi melhora o índice local de emprego em até quatro pontos depois de dois meses. O índice continua sujeito às demais variações mensais da simulação.

O teste `python test-apps.py` cobre o celular, buscas, nomeações, demissões, trocas, formação profissional e retomada offline.

## Aplicativos do celular na v52

A seta volta à tela anterior, a barra inferior abre os 16 apps e o X retorna ao jogo. O relógio automático pausa enquanto o aparelho está aberto. O mapa em tela cheia fecha o aparelho.

Em Exército, abra Arsenal para produzir equipamento ou comprar lotes. Os contadores usam a partida e o radar é ilustrativo. Em AEB e ABIN, a aba Agência permite criar e financiar a instituição. Os mapas aceitam toque ou seleção de UF. Em Empregos a UF selecionada sobe para o topo da lista de formação. Em Mundo, selecionar o parceiro atualiza os indicadores e o destinatário da negociação.

Execute `python test-device.py` com o servidor local para conferir os aplicativos, a navegação e os painéis no Chromium.

## Pulso e influenciadores na v53

Abra **Celular → Pulso → Influenciadores** ou busque “influenciadores” na tela do celular. Mari Reis, Ivo Maia e Cris Nobre acompanham leis e indicadores estaduais. A aba mostra a posição, a popularidade, os seguidores e o alcance da última publicação de cada perfil. Os cortes são simulações em texto com controles de reprodução.

O primeiro convite chega no mês seguinte. Outras edições são propostas a cada quatro meses se houver contato disponível e nenhuma entrevista pendente. Em **WhatsApp → Influenciadores**, também é possível sugerir uma pauta. Aceitar inicia a gravação. A próxima mensagem será publicada no Pulso, salvo se a participação for cancelada antes do envio.

Os posts aguardam a fila do Pulso. A cada três meses, uma campanha pode alterar a aprovação na entrega da publicação, em até dois pontos percentuais. A posição muda com leis, respostas, entrevistas e aprovação. Todos esses dados pertencem à partida. Execute `python test-creators.py` com o servidor local para testar as interações e o retorno offline.

## Gemini no WhatsApp · v54

Defina GEMINI_API_KEY no processo do servidor. Para desenvolvimento privado, há suporte opcional ao arquivo .mandato.env no diretório pai do projeto, com a linha GEMINI_API_KEY= seguida do valor. Mantenha esse arquivo fora do Git, com acesso restrito ao proprietário. GEMINI_MODEL permite trocar o modelo padrão gemini-2.5-flash-lite.

Em Celular → Configurações → Gemini no WhatsApp, entre na conta e ative por aparelho. A integração envia ao Google até oito mensagens, contato, indicadores e resposta local sugerida. O modelo só fornece texto. Grupos, bastidores, canais especiais e influenciadores usam o sistema local. Falhas de rede e de cota também usam respostas locais. A chave é compartilhada por todas as contas autenticadas que ativarem o recurso. O servidor limita a cinco pedidos por minuto por conta, dez por minuto e cem por dia no total por processo, com reinício dos limites ao reiniciar o servidor. Restrinja o acesso ao servidor e configure cotas no Google antes de disponibilizar para outras pessoas.
