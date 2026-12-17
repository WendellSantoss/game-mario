<div align="center">

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:101B35,45:164E63,100:13A88A&height=190&section=header&text=REINO%20DOS%20CRISTAIS&fontSize=38&fontColor=FFFFFF&fontAlignY=36&animation=fadeIn" width="100%" alt="Banner animado Reino dos Cristais">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=600&size=18&duration=2800&pause=850&color=75E6C1&center=true&vCenter=true&width=850&height=55&lines=UMA+AVENTURA+ORIGINAL+DE+PLATAFORMA+2D;EXPLORE+MUNDOS+ESQUECIDOS;COLETE+CRISTAIS+LENDARIOS;ENFRENTE+OS+GUARDIOES;RESTAURE+O+EQUILIBRIO+DO+REINO" alt="Texto animado com a proposta do jogo">

</div>

# REINO DOS CRISTAIS

### Uma aventura original de plataforma 2D

**Explore mundos esquecidos. Colete cristais lendários. Enfrente os guardiões. Restaure o equilíbrio do reino.**

<p>
  <img src="https://img.shields.io/badge/STATUS-EM%20DESENVOLVIMENTO-20C997?style=for-the-badge" alt="Status: em desenvolvimento">
  <img src="https://img.shields.io/badge/JAVASCRIPT-ES%20MODULES-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="JavaScript ES Modules">
  <img src="https://img.shields.io/badge/PHASER-3.80.1-7654A6?style=for-the-badge" alt="Phaser 3.80.1">
  <img src="https://img.shields.io/badge/NODE.JS-20%2B-43853D?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 20 ou superior">
  <img src="https://img.shields.io/badge/LICENÇA-MIT-2878B5?style=for-the-badge" alt="Licença MIT">
</p>

[**JOGAR LOCALMENTE**](#instalação-e-execução) · [**FUNCIONALIDADES**](#funcionalidades) · [**ARQUITETURA**](#arquitetura-do-projeto) · [**ROADMAP**](#roadmap)

</div>

---

##  Sobre o projeto

**Reino dos Cristais** é um jogo de plataforma 2D desenvolvido com JavaScript, HTML5, CSS3 e Phaser 3. O projeto foi concebido para oferecer uma experiência de aventura com exploração lateral, desafios de precisão, combate, itens colecionáveis, poderes temporários e progressão por fases.

A jornada acontece em três mundos com identidade visual, extensão e dificuldade próprias. Em cada etapa, o jogador precisa atravessar plataformas, superar inimigos, encontrar todos os cristais, ativar pontos de controle e derrotar o guardião que protege o portal de saída.

Mais do que uma demonstração de movimentação em duas dimensões, o projeto reúne uma base de jogo organizada em módulos: cenas, entidades, dados de fases, interface, áudio, persistência e testes automatizados.

### A proposta

| Pilar | Experiência |
|:--|:--|
| **Exploração** | Percorrer cenários extensos, descobrir caminhos e avançar por plataformas. |
| **Desafio** | Superar obstáculos, inimigos e guardiões com padrões de movimentação. |
| **Colecionáveis** | Reunir cristais espalhados pelas fases e ampliar a pontuação. |
| **Evolução** | Encontrar habilidades especiais e desbloquear os próximos mundos. |
| **Continuidade** | Utilizar checkpoints e manter o progresso salvo no navegador. |

> **Identidade original:** o projeto utiliza personagens, cenários, nomes, formas, texturas e efeitos sonoros próprios, gerados ou desenhados pelo código. A inspiração está no gênero de plataforma clássico, sem incorporar sprites, músicas, personagens ou marcas de franquias de terceiros.

---



## Painel visual e animações da documentação

O README utiliza elementos visuais remotos para criar uma apresentação mais dinâmica no GitHub. Esses recursos são carregados como imagens SVG hospedadas por serviços especializados; não dependem de JavaScript executado dentro da página do repositório.

### Cabeçalho com transição visual

O banner superior utiliza uma arte gerada dinamicamente com gradiente e animação de entrada. A imagem é decorativa e não interfere na execução do jogo.

### Texto com efeito de digitação

A linha animada alterna mensagens sobre a experiência de jogo. O efeito de digitação é fornecido pelo serviço Readme Typing SVG.

### Limitações da plataforma GitHub

O GitHub sanitiza conteúdo HTML de README e não executa scripts ou folhas de estilo arbitrárias incorporadas ao Markdown. Por isso, animações de interface feitas com JavaScript ou CSS não podem ser executadas diretamente dentro do README. A documentação utiliza SVG animado hospedado externamente, GIFs versionados no próprio repositório ou imagens estáticas otimizadas.

As animações do README são independentes das animações internas. O jogo agora possui ciclos procedurais de parado, corrida, salto, queda e dano para o herói, além de animações de patrulha para inimigos terrestres e voadores. Esses quadros são gerados localmente pelo Phaser, sem depender de spritesheets externos.

---

## Direção de arte e identidade visual

A identidade visual do Reino dos Cristais foi organizada em torno de três ideias: descoberta, energia e progressão. Cada mundo possui uma paleta própria, enquanto a interface mantém elementos recorrentes para que o jogador reconheça informações importantes.

### Princípios visuais

| Princípio | Aplicação |
|:--|:--|
| Contraste | Textos claros sobre fundos escuros para facilitar a leitura. |
| Hierarquia | Títulos, indicadores e mensagens possuem níveis visuais diferentes. |
| Consistência | Botões, painéis e avisos seguem padrões reutilizáveis. |
| Identidade por mundo | Cada fase possui cores próprias para diferenciar sua atmosfera. |
| Feedback | Coletas, dano e mudanças de estado são comunicados visualmente. |
| Legibilidade | Informações importantes permanecem em áreas previsíveis da tela. |

### Paleta de referência

| Elemento | Cor | Uso |
|:--|:--|:--|
| Verde profundo | `#183B3B` | Ambiente da Floresta das Brumas. |
| Azul noturno | `#193B5A` | Céu da primeira região. |
| Violeta escuro | `#34315B` | Ambiente das Cavernas de Cristal. |
| Azul profundo | `#171B39` | Fundo subterrâneo. |
| Terracota | `#663B36` | Ambiente da Fortaleza Vulcânica. |
| Vinho escuro | `#391D2D` | Céu da região vulcânica. |
| Verde claro | `#8CEBD0` | Destaques e elementos de interface. |
| Azul claro | `#B9D6E8` | Informações auxiliares. |

As cores são referências da configuração atual. A paleta pode ser refinada conforme a criação de novos cenários, personagens e recursos gráficos.

### Diretrizes para novos elementos gráficos

- Evitar excesso de detalhes que prejudiquem a leitura do cenário.
- Utilizar silhuetas reconhecíveis para diferenciar personagem, inimigos e itens.
- Manter consistência de escala entre entidades que interagem fisicamente.
- Diferenciar itens colecionáveis de elementos decorativos.
- Usar cores de destaque para sinalizar estados importantes.
- Não utilizar imagens, personagens, fontes ou sons de terceiros sem verificar suas licenças.

---

## Modelo de estados da partida

A partida possui estados que controlam a interação do jogador com a fase. A separação desses estados evita que ações de jogo continuem sendo processadas quando uma tela de pausa ou de conclusão está ativa.

| Estado | Descrição | Comportamento esperado |
|:--|:--|:--|
| Menu | O jogador ainda não iniciou uma fase. | Exibe opções de navegação. |
| Em jogo | A fase está ativa. | Atualiza física, entidades, coleta e HUD. |
| Pausado | A partida está temporariamente suspensa. | Aguarda uma ação para continuar ou sair. |
| Vitória | Os objetivos da fase foram cumpridos. | Exibe resultado e opções de progressão. |
| Derrota | Todas as vidas foram perdidas. | Exibe opções de reinício ou retorno ao menu. |

### Transições de estado

```mermaid
stateDiagram-v2
    [*] --> Menu
    Menu --> EmJogo: iniciar fase
    EmJogo --> Pausado: pressionar ESC
    Pausado --> EmJogo: continuar
    Pausado --> Menu: voltar ao menu
    EmJogo --> Vitoria: concluir objetivos e alcançar portal
    EmJogo --> Derrota: perder todas as vidas
    Derrota --> EmJogo: tentar novamente
    Derrota --> Menu: voltar ao menu
    Vitoria --> EmJogo: próxima fase
    Vitoria --> Menu: retornar
```

O diagrama descreve o fluxo funcional esperado. A implementação concreta é coordenada pelas cenas do Phaser e pelos painéis apresentados durante a partida.

---

## Física, movimentação e colisões

A movimentação do personagem utiliza o sistema Arcade Physics do Phaser. A entidade do jogador possui velocidade horizontal, impulso vertical de salto, gravidade e um corpo físico com dimensões ajustadas para a colisão.

### Parâmetros do personagem

| Parâmetro | Valor configurado | Finalidade |
|:--|--:|:--|
| Velocidade base | 245 | Deslocamento horizontal normal. |
| Multiplicador de corrida | 1,42 | Aumento de velocidade durante a corrida. |
| Força de salto | 510 | Impulso vertical aplicado no salto. |
| Vidas iniciais | 3 | Tentativas disponíveis no início da fase. |
| Duração da invulnerabilidade normal | 1.450 ms | Janela de proteção após receber dano. |
| Duração da proteção do escudo | 900 ms | Proteção após consumir o escudo. |
| Duração dos poderes | 12.000 ms | Tempo de ativação das habilidades temporárias. |

Os valores são parâmetros da implementação atual, não uma especificação definitiva de balanceamento.

### Corrida e salto

A corrida utiliza o modificador de velocidade enquanto Shift ou o controle virtual correspondente estiver pressionado. Ao soltar o comando, o personagem retorna à velocidade normal.

O salto principal só é executado quando o corpo está apoiado. A habilidade de salto duplo libera um impulso adicional enquanto o personagem está no ar. Ao tocar novamente uma plataforma, a capacidade de salto é restaurada.

### Invulnerabilidade

Ao receber dano, o personagem recebe um intervalo temporário de proteção. Durante esse período, a entidade alterna sua opacidade para comunicar visualmente que não pode receber outro dano.

### Comportamento dos inimigos

Os inimigos terrestres utilizam gravidade e patrulham entre dois limites horizontais. Os inimigos voadores não utilizam gravidade e oscilam verticalmente enquanto percorrem sua faixa de movimento.

---

## Sistemas de combate

O combate combina contato físico, saltos sobre inimigos e projéteis temporários. A implementação procura manter as regras de dano centralizadas na cena e na entidade do personagem.

### Dano recebido

Quando ocorre uma colisão perigosa, o personagem solicita a aplicação de dano. A entidade verifica se está invulnerável e se possui escudo ativo antes de reduzir a quantidade de vidas.

### Derrota de inimigos

O contato superior do personagem com um inimigo pode derrotá-lo. Contatos laterais ou inferiores podem causar dano ao jogador, respeitando a janela de invulnerabilidade.

### Projéteis e guardiões

O poder de fogo permite lançar projéteis temporários. Os projéteis são objetos físicos independentes, com direção de deslocamento e colisões com alvos válidos.

Os guardiões possuem pontos de vida e uma barra visual que representa a quantidade restante. O combate termina quando a vida chega a zero. A derrota do guardião libera a condição correspondente para a saída da fase.

### Regras para expansão do combate

1. Definir claramente a origem do dano.
2. Evitar aplicar dano repetidamente sem respeitar invulnerabilidade.
3. Destruir ou desativar projéteis após colisões.
4. Atualizar o HUD quando o estado de combate mudar.
5. Garantir que o jogador possa compreender visualmente o perigo.
6. Testar o comportamento em diferentes velocidades de jogo.

---

## Sistema de poderes especiais

Os poderes modificam temporariamente as capacidades do personagem. O atributo `poder` identifica a habilidade ativa e `tempoPoder` controla sua duração.

| Identificador | Efeito principal | Representação |
|:--|:--|:--|
| `normal` | Comportamento padrão. | Aparência original. |
| `duplo` | Permite um salto extra. | Tonalidade azul clara. |
| `fogo` | Permite disparar projéteis. | Tonalidade alaranjada. |
| `escudo` | Absorve um impacto. | Tonalidade dourada. |

### Ciclo de vida de uma habilidade

1. O jogador coleta ou ativa o item correspondente.
2. O personagem recebe o identificador da habilidade.
3. O tempo de duração é iniciado.
4. A aparência visual é atualizada.
5. A cena verifica as ações permitidas pelo poder.
6. Ao terminar o tempo, o personagem retorna ao estado normal.

### Recomendações para novas habilidades

- Criar identificadores consistentes e documentados.
- Definir duração e regras de cancelamento.
- Implementar feedback visual para ativação e expiração.
- Evitar que poderes incompatíveis sejam aplicados simultaneamente sem uma regra explícita.
- Adicionar cenários de teste para duração, consumo e expiração.

---

## Modelo de persistência e integridade dos dados

O módulo `Progresso` concentra o acesso ao armazenamento local. As cenas não precisam manipular diretamente a chave do navegador; elas solicitam operações ao sistema de persistência.

### Estrutura lógica do progresso

```json
{
  "faseDesbloqueada": 1,
  "melhorPontuacao": 0,
  "cristaisTotais": 0,
  "conquistas": [],
  "volume": 0.65
}
```

Esse exemplo representa os valores padrão da aplicação. O conteúdo real varia conforme a evolução do jogador.

### Operações disponíveis

| Operação | Responsabilidade |
|:--|:--|
| `carregar()` | Recuperar os dados armazenados ou retornar valores padrão. |
| `salvar(dados)` | Gravar o objeto de progresso no navegador. |
| `concluirFase(numero, pontos, cristais)` | Atualizar desbloqueio, recorde e total de cristais. |
| `desbloquear(conquista)` | Registrar uma conquista sem duplicá-la. |
| `apagar()` | Restaurar os valores padrão do progresso. |

### Cuidados com persistência

- Dados locais não devem ser tratados como registro seguro de servidor.
- O jogador pode limpar ou editar o armazenamento do navegador.
- A aplicação deve continuar funcional quando o armazenamento estiver indisponível.
- Uma futura sincronização online exigirá API, autenticação e validação no servidor.
- Alterações no formato dos dados devem considerar compatibilidade com versões anteriores.

---

## Estratégia de qualidade e validação

A qualidade do jogo depende de mais do que uma compilação bem-sucedida. É necessário verificar regras, comportamento em execução e experiência de uso.

### Níveis de verificação

| Nível | Objetivo | Exemplo |
|:--|:--|:--|
| Testes unitários | Verificar regras isoladas. | Desbloqueio e recorde. |
| Testes de dados | Validar configuração. | Campos obrigatórios das fases. |
| Testes de integração | Verificar interação entre sistemas. | Coleta atualizando o HUD. |
| Testes exploratórios | Observar a jogabilidade real. | Saltos, colisões e combate. |
| Testes de compatibilidade | Verificar diferentes navegadores e telas. | Desktop e dispositivos móveis. |
| Testes de regressão | Evitar que uma alteração quebre recursos existentes. | Repetir o fluxo de conclusão após mudanças. |

### Matriz de testes manuais

| Identificador | Cenário | Resultado esperado |
|:--|:--|:--|
| JG-001 | Abrir o endereço local. | O menu inicial deve ser exibido. |
| JG-002 | Iniciar a primeira fase. | A cena de jogo deve ser carregada. |
| JG-003 | Pressionar os comandos direcionais. | O personagem deve se deslocar. |
| JG-004 | Executar um salto em solo. | O personagem deve subir e retornar ao solo. |
| JG-005 | Executar salto duplo com o poder ativo. | O segundo impulso deve ser permitido. |
| JG-006 | Coletar um cristal. | O item deve desaparecer e o HUD atualizar. |
| JG-007 | Tocar em um checkpoint. | O ponto seguro deve ser atualizado. |
| JG-008 | Receber dano com escudo ativo. | O escudo deve absorver o impacto. |
| JG-009 | Receber dano sem proteção. | Uma vida deve ser perdida. |
| JG-010 | Pausar a partida. | O painel de pausa deve aparecer. |
| JG-011 | Retomar a partida. | A simulação deve continuar. |
| JG-012 | Derrotar o guardião. | A barra de vida deve desaparecer. |
| JG-013 | Tentar sair com cristais pendentes. | A conclusão deve permanecer bloqueada. |
| JG-014 | Concluir a fase. | A próxima fase deve ser desbloqueada. |
| JG-015 | Atualizar a página. | O progresso local deve ser recuperado. |
| JG-016 | Silenciar o áudio. | Os efeitos sonoros devem deixar de tocar. |
| JG-017 | Utilizar os controles por toque. | O personagem deve responder aos botões virtuais. |
| JG-018 | Perder todas as vidas. | O painel de derrota deve ser apresentado. |

A matriz é um roteiro de validação. Os cenários devem ser executados em navegador antes de serem considerados aprovados.

### Critérios para considerar uma entrega pronta

- O código deve ser integrado à branch de destino.
- Os testes automatizados devem terminar sem falhas.
- A compilação de produção deve ser concluída.
- As alterações devem ser verificadas no navegador quando afetarem a interface ou a jogabilidade.
- A documentação deve refletir o comportamento efetivamente entregue.
- Problemas conhecidos devem ser registrados em uma issue.

---

## Desempenho e otimização

O jogo é executado no navegador e utiliza o Phaser para renderização e física. A evolução do projeto deve preservar uma experiência responsiva mesmo com o aumento da quantidade de entidades e efeitos.

### Boas práticas de desempenho

- Evitar criar objetos continuamente dentro do ciclo de atualização.
- Remover projéteis e efeitos temporários após o uso.
- Reutilizar texturas quando diferentes entidades compartilham a mesma aparência.
- Limitar a quantidade de partículas simultâneas.
- Evitar cálculos pesados em cada quadro.
- Preferir eventos e temporizadores para ações que não exigem atualização contínua.
- Manter os corpos físicos com dimensões adequadas.
- Carregar apenas recursos necessários para a cena atual quando a quantidade de assets aumentar.

### Câmera e mundo

Cada fase possui uma largura própria. A câmera acompanha o personagem ao longo do cenário, enquanto o HUD permanece fixo na tela por meio da configuração de fator de rolagem.

### Evolução de assets

Para futuras expansões dos recursos gráficos:

- Utilizar dimensões padronizadas por personagem.
- Separar animações por estado.
- Evitar arquivos excessivamente grandes.
- Preferir formatos e compressões compatíveis com navegadores modernos.
- Documentar origem, autoria e licença de cada recurso.

---

## Acessibilidade e experiência de uso

A acessibilidade deve ser considerada desde a concepção dos controles e das mensagens de interface.

### Melhorias previstas

- Permitir remapeamento de teclas.
- Oferecer ajuste de volume e silenciamento independente.
- Diferenciar estados por mais de uma característica visual, não apenas cor.
- Evitar textos pequenos em painéis importantes.
- Manter áreas de toque adequadas em telas menores.
- Oferecer alternativa para efeitos visuais intensos.
- Permitir reduzir tremores, flashes e transições rápidas.
- Tornar as mensagens de erro e orientação objetivas.

### Testes de usabilidade

Uma avaliação futura pode observar:

1. Se novos jogadores compreendem os controles.
2. Se o objetivo de cada fase é apresentado claramente.
3. Se os cristais restantes são fáceis de identificar.
4. Se o jogador percebe quando recebe dano.
5. Se os poderes especiais são compreendidos.
6. Se a pausa e o reinício são encontrados facilmente.
7. Se os controles por toque funcionam em telas pequenas.

---

## Compatibilidade e ambiente de execução

O projeto utiliza APIs web modernas e deve ser executado em navegadores com suporte a JavaScript ES Modules, Canvas ou WebGL e Web Audio.

| Ambiente | Observação |
|:--|:--|
| Chrome e Chromium | Ambiente recomendado para desenvolvimento e validação inicial. |
| Microsoft Edge | Compatível com as APIs web utilizadas em versões atuais. |
| Firefox | Deve ser validado para renderização, entrada e áudio. |
| Safari | Deve ser validado especialmente em dispositivos móveis. |
| Android | Utiliza controles virtuais e interação por toque. |
| iOS | Deve ser validado quanto a áudio, tela e gestos. |

A tabela indica ambientes-alvo, não uma certificação de testes em todos os dispositivos.

---

## Convenções de desenvolvimento

Para manter a consistência do código, novas contribuições devem respeitar as convenções abaixo.

### Idioma

- Nomes de arquivos e diretórios em português.
- Classes e métodos com nomes descritivos.
- Mensagens visíveis ao jogador em português do Brasil.
- Documentação técnica em português.
- Termos técnicos conhecidos podem ser mantidos quando forem mais precisos.

### Organização

- Uma responsabilidade principal por módulo.
- Dados de fase separados da lógica de execução.
- Entidades responsáveis por seus próprios atributos.
- Sistemas reutilizáveis fora das cenas sempre que possível.
- Interface concentrada em componentes próprios.
- Evitar dependências circulares entre módulos.

### Manutenção

- Atualizar testes ao modificar regras.
- Atualizar o README quando uma funcionalidade mudar.
- Registrar decisões arquiteturais relevantes.
- Evitar alterar arquivos gerados em `dist/`.
- Não versionar dependências instaladas em `node_modules/`.
- Utilizar commits com mensagens que expliquem a mudança.

### Exemplos de mensagens de commit

```text
feat: adiciona novo guardião ao mundo subterrâneo
fix: corrige colisão entre personagem e plataforma
docs: atualiza guia de controles
test: adiciona validação dos dados das fases
refactor: separa regras de combate da cena principal
style: ajusta espaçamento dos painéis
```

---

## Processo de publicação

A publicação em hospedagem estática é uma etapa planejada. Como o projeto utiliza Vite, os arquivos de produção são gerados no diretório `dist/`.

### Preparar a versão

```bash
npm install
npm test
npm run build
```

### Verificar a saída

Após a compilação, conferir:

- Se o diretório `dist/` foi criado.
- Se o arquivo HTML principal está presente.
- Se os módulos e recursos foram copiados.
- Se os caminhos dos recursos funcionam no endereço de hospedagem.
- Se o jogo abre sem erros no console.
- Se os controles e o salvamento funcionam no ambiente publicado.

### Publicação futura

A automação de publicação deverá definir a hospedagem, o caminho-base do Vite, a branch ou artefato de publicação e as permissões do GitHub Actions. A existência do workflow de validação não significa que a publicação automática já esteja configurada.

---

## Perguntas frequentes

### O jogo precisa de instalação?

Para jogar a versão hospedada, não será necessário instalar dependências. Para executar o projeto localmente e desenvolver, é necessário instalar Node.js e as dependências com npm.

### O jogo funciona sem internet?

O código local pode ser servido pelo Vite, mas a configuração atual carrega Phaser por CDN no HTML. Portanto, a execução depende de acesso à rede para obter essa biblioteca, a menos que a estratégia de carregamento seja alterada para utilizar a dependência instalada localmente.

### Existe música de fundo?

Sim. Cada mundo possui uma sequência musical ambiente sintetizada em tempo de execução, além dos efeitos de coleta, salto, dano e vitória. O áudio depende da ativação permitida pelo navegador após a primeira interação do jogador.

### O progresso é salvo automaticamente?

O sistema grava os dados de progresso no armazenamento local do navegador quando as operações correspondentes são executadas.

### Posso continuar em outro computador?

Não existe sincronização em nuvem na versão atual. O armazenamento é específico do navegador e dispositivo.

### Quantas fases estão disponíveis?

A campanha possui nove etapas distribuídas em três mundos: Floresta das Brumas, Cavernas de Cristal e Fortaleza Vulcânica. Cada mundo contém três etapas progressivas.

### Existem animações completas do personagem?

A versão atual gera quadros procedurais e animações por estado para o herói e para os inimigos. Animações artísticas em spritesheets desenhados quadro a quadro ainda podem substituir ou complementar essa implementação.

### Como reportar um problema?

Abra uma issue no repositório e informe o comportamento observado, os passos para reproduzir, o navegador utilizado e, se possível, uma captura de tela ou mensagem do console.

### Como sugerir uma funcionalidade?

Abra uma issue descrevendo o problema que a ideia resolve, o comportamento esperado e como ela se encaixaria na experiência do jogo.

---

##  Índice

- [Sobre o projeto](#sobre-o-projeto)
- [O universo do jogo](#o-universo-do-jogo)
- [Funcionalidades](#funcionalidades)
- [Como jogar](#como-jogar)
- [Mecânicas e regras](#mecânicas-e-regras)
- [Pontuação e progressão](#pontuação-e-progressão)
- [Interface e experiência](#interface-e-experiência)
- [Tecnologias](#tecnologias-e-ferramentas)
- [Arquitetura do projeto](#arquitetura-do-projeto)
- [Instalação e execução](#instalação-e-execução)
- [Comandos disponíveis](#comandos-disponíveis)
- [Testes e qualidade](#testes-e-qualidade)
- [Integração contínua](#integração-contínua)
- [Persistência de dados](#persistência-de-dados)
- [Estrutura de dados das fases](#estrutura-de-dados-das-fases)
- [Personalização e expansão](#personalização-e-expansão)
- [Roadmap](#roadmap)
- [Diretrizes de contribuição](#diretrizes-de-contribuição)
- [Solução de problemas](#solução-de-problemas)
- [Licença](#licença)
- [Créditos](#créditos)

---

##  O universo do jogo

O reino foi dividido em regiões distantes. Cada mundo apresenta uma paleta de cores, um ambiente e uma configuração de desafios. A progressão foi organizada para aumentar gradualmente a extensão das fases e a resistência dos guardiões.

<table>
  <thead>
    <tr>
      <th align="left">Mundo</th>
      <th align="left">Fase</th>
      <th align="left">Identidade</th>
      <th align="center">Cristais</th>
      <th align="center">Dificuldade</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>01 · Verdejante</strong></td>
      <td>Floresta das Brumas</td>
      <td>Vegetação, plataformas naturais e tons esverdeados.</td>
      <td align="center">24</td>
      <td align="center"></td>
    </tr>
    <tr>
      <td><strong>02 · Subterrâneo</strong></td>
      <td>Cavernas de Cristal</td>
      <td>Ambiente subterrâneo, tons violetas e caminhos elevados.</td>
      <td align="center">30</td>
      <td align="center"></td>
    </tr>
    <tr>
      <td><strong>03 · Forja</strong></td>
      <td>Fortaleza Vulcânica</td>
      <td>Fortaleza, atmosfera quente e percurso mais extenso.</td>
      <td align="center">36</td>
      <td align="center"></td>
    </tr>
  </tbody>
</table>

### 01 — Floresta das Brumas

A primeira região apresenta os fundamentos da aventura. O jogador aprende a controlar o personagem, calcular saltos, observar a posição dos cristais e identificar os movimentos dos inimigos.

- Mundo inicial e primeira etapa de progressão.
- Percurso configurado com 3.600 unidades de largura.
- 24 cristais distribuídos pelo cenário.
- Plataformas em diferentes alturas.
- Inimigos terrestres e voadores.
- Checkpoint intermediário e guardião da floresta.

### 02 — Cavernas de Cristal

A segunda região amplia o percurso e exige mais atenção ao posicionamento do personagem. A distribuição das plataformas e dos colecionáveis aumenta a necessidade de planejar os movimentos.

- Percurso configurado com 4.200 unidades de largura.
- 30 cristais colecionáveis.
- Maior quantidade de plataformas e inimigos.
- Novos desafios de deslocamento e precisão.
- Checkpoint e guardião das cavernas.

### 03 — Fortaleza Vulcânica

A última região representa o maior desafio da versão atual. O percurso é mais extenso e o guardião possui mais pontos de vida do que os anteriores.

- Percurso configurado com 4.800 unidades de largura.
- 36 cristais colecionáveis.
- Maior quantidade de plataformas e inimigos.
- Dificuldade de fase configurada no nível máximo da campanha.
- Guardião final e conclusão da aventura.

---

##  Funcionalidades

O jogo reúne sistemas que trabalham em conjunto para compor o ciclo de exploração, combate e progressão.

###  Personagem e movimentação

- Movimentação horizontal para a esquerda e para a direita.
- Controle de velocidade com aceleração e desaceleração.
- Corrida temporária acionada pelo Shift.
- Salto com aplicação de força vertical.
- Salto duplo quando a habilidade correspondente está ativa.
- Detecção de colisões com plataformas e limites do cenário.
- Orientação visual do personagem conforme a direção do movimento.
- Animação de invulnerabilidade visual após receber dano.
- Retorno ao ponto inicial ou ao checkpoint após perder uma vida.

###  Sistema de cristais

- Cristais distribuídos ao longo dos percursos.
- Coleta por colisão com o personagem.
- Atualização imediata do contador do HUD.
- Acréscimo de pontuação a cada item coletado.
- Mensagem especial ao encontrar todos os cristais da fase.
- Portal bloqueado enquanto houver cristais pendentes.

###  Inimigos

A implementação atual possui duas categorias principais:

| Tipo | Comportamento |
|:--|:--|
| **Terrestre** | Patrulha horizontal entre limites definidos na configuração da fase e utiliza gravidade. |
| **Voador** | Percorre uma região horizontal e oscila verticalmente sem depender da gravidade. |

O jogador pode derrotar inimigos ao aterrissar sobre eles. O contato lateral ou por baixo pode provocar dano.

###  Guardiões

Cada mundo possui um guardião que protege a conclusão da fase.

- Entidade com corpo físico e movimentação horizontal.
- Quantidade de vida configurada de acordo com a etapa.
- Barra de vida visual.
- Dano aplicado ao saltar sobre o guardião.
- Dano adicional por projéteis quando o poder de fogo está ativo.
- Portal de saída condicionado à derrota do guardião.

###  Poderes especiais

| Poder | Efeito | Como utilizar |
|:--|:--|:--|
| **Salto duplo** | Concede um salto adicional no ar. | Ative o poder e pressione o comando de salto novamente durante o salto. |
| **Fogo** | Permite lançar projéteis contra inimigos e guardiões. | Pressione **X** enquanto o poder estiver ativo. |
| **Escudo** | Absorve um impacto e concede breve proteção. | O efeito é aplicado automaticamente ao receber dano. |

Os poderes são temporários e possuem indicação visual por meio da alteração de cor do personagem. O HUD também informa a habilidade ativa.

###  Checkpoints

- Ponto de controle posicionado no percurso de cada mundo.
- Ativação por contato com o personagem.
- Mensagem visual de confirmação.
- Bônus de pontuação ao ativar.
- Atualização do ponto seguro utilizado após perder uma vida.

###  Vidas e condições de derrota

- Três vidas iniciais por tentativa.
- Dano por colisão com inimigos ou guardiões.
- Proteção temporária após receber dano.
- Perda de vida ao cair para fora da área jogável.
- Retorno ao ponto seguro quando ainda existem vidas.
- Painel de fim de jogo quando todas as vidas são perdidas.
- Opção para tentar novamente ou voltar ao menu.

###  Progressão

- Menu inicial com acesso à aventura.
- Seleção de fases.
- Bloqueio das fases ainda não desbloqueadas.
- Desbloqueio progressivo após concluir a etapa anterior.
- Registro da melhor pontuação.
- Registro acumulado de cristais coletados.
- Salvamento local no navegador.

###  Áudio

Os efeitos sonoros são sintetizados durante a execução por meio da API Web Audio. O projeto não depende de arquivos musicais externos para os efeitos implementados.

- Som de coleta.
- Som de salto.
- Efeito de dano.
- Efeitos de combate.
- Sequência sonora de vitória.
- Alternância entre áudio ativado e silenciado.

###  Controles por toque

A cena de jogo inclui botões virtuais para dispositivos com tela sensível ao toque:

- Movimento para a esquerda.
- Movimento para a direita.
- Salto.
- Corrida.

O disparo do poder de fogo permanece associado à tecla **X** nesta versão.

---

##  Como jogar

### Objetivo principal

Para concluir um mundo, o jogador precisa:

1. Percorrer o cenário e superar as plataformas.
2. Coletar todos os cristais daquela fase.
3. Ativar o checkpoint para estabelecer um ponto seguro.
4. Encontrar e derrotar o guardião.
5. Alcançar o portal de saída depois de cumprir os objetivos.

O portal não conclui a fase se ainda houver cristais pendentes ou se o guardião continuar ativo.

### Controles do teclado

| Tecla | Ação | Descrição |
|:--:|:--|:--|
| `A` ou `←` | Mover à esquerda | Desloca o personagem para a esquerda. |
| `D` ou `→` | Mover à direita | Desloca o personagem para a direita. |
| `ESPAÇO` | Saltar | Executa o salto principal. |
| `W` ou `↑` | Saltar | Alternativas para o comando de salto. |
| `SHIFT` | Correr | Aumenta temporariamente a velocidade horizontal. |
| `X` | Atirar | Lança um projétil quando o poder de fogo está ativo. |
| `ESC` | Pausar | Abre ou fecha o painel de pausa. |
| `M` | Áudio | Alterna entre áudio ativado e silenciado. |
| `R` | Reiniciar | Reinicia a fase atual. |

### Recomendações para a aventura

- Observe as plataformas antes de executar saltos longos.
- Não confunda o portal com o objetivo final: os cristais e o guardião também são necessários.
- Utilize os poderes especiais nos trechos em que eles oferecem maior vantagem.
- Ative o checkpoint assim que alcançá-lo.
- Observe a barra de vida do guardião durante o combate.
- Evite avançar rapidamente sem verificar os cristais restantes.

---

##  Mecânicas e regras

### Ciclo principal de jogo

O fluxo básico de uma partida pode ser representado da seguinte maneira:

```mermaid
flowchart TD
    A[Menu inicial] --> B[Selecionar ou iniciar fase]
    B --> C[Explorar o mundo]
    C --> D[Coletar cristais e poderes]
    D --> E[Ativar checkpoint]
    E --> F[Enfrentar guardião]
    F --> G{Guardião derrotado?}
    G -- Não --> F
    G -- Sim --> H{Todos os cristais coletados?}
    H -- Não --> C
    H -- Sim --> I[Alcançar o portal]
    I --> J{Existe próxima fase?}
    J -- Sim --> K[Desbloquear próxima fase]
    K --> B
    J -- Não --> L[Reino restaurado]
```

### Regras de colisão

O motor de física Arcade do Phaser gerencia os corpos físicos, colisões e sobreposições entre os elementos da fase.

- Personagem e plataformas: colisão física.
- Inimigos e plataformas: colisão física.
- Guardião e plataformas: colisão física.
- Personagem e cristais: coleta.
- Personagem e poderes: ativação de habilidade.
- Personagem e inimigos: dano ou derrota por salto.
- Personagem e checkpoint: ativação do ponto seguro.
- Personagem e guardião: combate.
- Personagem e portal: verificação das condições de conclusão.
- Projéteis e inimigos: remoção do inimigo atingido.
- Projéteis e guardião: redução dos pontos de vida do chefe.

### Condições de conclusão

Uma fase é considerada concluída quando:

- Todos os cristais previstos para aquela fase foram coletados.
- O guardião correspondente foi derrotado.
- O personagem alcançou o portal de saída.

Ao concluir, o sistema registra a pontuação, atualiza o desbloqueio e apresenta as opções de continuar ou retornar ao menu.

---

##  Pontuação e progressão

A pontuação é utilizada como indicador de desempenho durante a partida.

| Evento | Pontos |
|:--|--:|
| Coletar um cristal | +100 |
| Derrotar um inimigo | +200 |
| Coletar um poder especial | +250 |
| Ativar um checkpoint | +300 |
| Atingir um guardião | +500 |
| Derrotar um guardião | +1.500 |

Os valores são definidos na lógica da cena de jogo e podem ser ajustados durante o balanceamento.

### Indicadores apresentados no HUD

O painel de informações exibe:

- **Vidas:** quantidade de tentativas restantes.
- **Cristais:** quantidade coletada e total exigido na fase.
- **Pontuação:** pontos obtidos na partida.
- **Fase:** posição atual na campanha.
- **Poder:** habilidade especial atualmente ativa.

---

##  Interface e experiência

A interface foi construída para manter as informações essenciais visíveis sem competir excessivamente com a área de jogo.

### Página principal

A página inicial utiliza uma identidade visual escura, com tons azulados, detalhes em verde e elementos de destaque para apresentar o jogo.

### Menu do jogo

O menu oferece três caminhos principais:

- Iniciar aventura.
- Selecionar fase.
- Consultar controles e créditos.

Também apresenta informações do progresso local, como melhor pontuação e total de cristais acumulados.

### HUD — Heads-Up Display

O HUD permanece fixo na tela enquanto a câmera acompanha o personagem. Ele apresenta os indicadores de estado da partida e mensagens contextuais.

### Painéis de estado

A interface apresenta painéis para:

- Pausa.
- Fim de jogo.
- Conclusão de fase.
- Conclusão da campanha.

### Responsividade

A página utiliza CSS responsivo e o sistema de escala do Phaser para adaptar a área de jogo a diferentes dimensões de tela. Os controles virtuais complementam a experiência em dispositivos sensíveis ao toque.

---

##  Tecnologias e ferramentas

O projeto utiliza tecnologias web e uma biblioteca dedicada ao desenvolvimento de jogos 2D.

| Tecnologia | Aplicação no projeto |
|:--|:--|
| **HTML5** | Estrutura semântica da página e área de renderização. |
| **CSS3** | Layout, cores, tipografia, responsividade e apresentação visual. |
| **JavaScript ES Modules** | Implementação dos sistemas e organização do código em módulos. |
| **Phaser 3.80.1** | Motor de jogo, cenas, renderização, câmera, física e colisões. |
| **Vite 6** | Servidor de desenvolvimento e geração da versão de produção. |
| **Node.js 20+** | Ambiente de execução dos comandos de desenvolvimento e testes. |
| **Node.js Test Runner** | Execução dos testes automatizados com `node:test`. |
| **Git e GitHub** | Versionamento, colaboração e hospedagem do código-fonte. |
| **GitHub Actions** | Automação das verificações de teste e compilação. |
| **Web Audio API** | Síntese dos efeitos sonoros durante a execução. |
| **localStorage** | Persistência local das informações de progresso. |

### Por que Phaser?

O Phaser oferece recursos apropriados para jogos 2D executados no navegador, incluindo:

- Gerenciamento de cenas.
- Renderização por Canvas ou WebGL.
- Sistema de câmera.
- Física Arcade.
- Corpos estáticos e dinâmicos.
- Colisões e sobreposições.
- Entrada por teclado e ponteiro.
- Temporizadores e tweens.
- Gerenciamento de objetos e grupos.

### Por que Vite?

O Vite fornece um ambiente de desenvolvimento rápido e uma etapa de compilação para gerar os arquivos estáticos da aplicação.

---

##  Arquitetura do projeto

A organização do código procura separar as responsabilidades e permitir que novas funcionalidades sejam adicionadas sem concentrar toda a implementação em uma única cena.

### Visão geral dos módulos

| Camada | Diretório | Responsabilidade |
|:--|:--|:--|
| Apresentação | `src/estilos` e `index.html` | Página, identidade visual e área de jogo. |
| Inicialização | `src/jogo/inicializacao.js` | Configuração do Phaser, registro de cenas e criação de texturas. |
| Cenas | `src/jogo/cenas` | Menu, partida e instruções. |
| Dados | `src/jogo/dados` | Definições declarativas dos mundos e fases. |
| Entidades | `src/jogo/entidades` | Personagem e inimigos. |
| Interface | `src/jogo/interface` | HUD, mensagens e painéis. |
| Sistemas | `src/jogo/sistemas` | Áudio e persistência de progresso. |
| Testes | `testes` | Verificação automatizada das regras de dados e progressão. |
| Documentação | `docs` | Arquitetura, guia de jogo e planejamento. |

### Estrutura de diretórios

```text
game-mario/
│
├── .github/
│   └── workflows/
│       └── validacao.yml
│
├── docs/
│   ├── ARQUITETURA.md
│   ├── GUIA_DE_JOGO.md
│   └── PLANO_DE_DESENVOLVIMENTO.md
│
├── src/
│   ├── estilos/
│   │   └── principal.css
│   │
│   └── jogo/
│       ├── cenas/
│       │   ├── CenaCreditos.js
│       │   ├── CenaJogo.js
│       │   ├── CenaMenu.js
│       │   └── CenaPrincipal.js
│       │
│       ├── dados/
│       │   └── fases.js
│       │
│       ├── entidades/
│       │   ├── Inimigo.js
│       │   └── Jogador.js
│       │
│       ├── interface/
│       │   └── HUD.js
│       │
│       ├── sistemas/
│       │   ├── AudioJogo.js
│       │   └── Progresso.js
│       │
│       ├── configuracao.js
│       └── inicializacao.js
│
├── testes/
│   └── fases.test.js
│
├── .editorconfig
├── .gitignore
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── index.html
└── package.json
```

### Responsabilidade de cada arquivo

#### Inicialização

**`src/jogo/inicializacao.js`**

- Cria a instância principal do Phaser.
- Define dimensões e configurações gerais.
- Registra as cenas do jogo.
- Gera texturas utilizadas pelas entidades.
- Inicializa a cena de carregamento e direciona para o menu.

**`src/jogo/configuracao.js`**

Centraliza parâmetros básicos da configuração do jogo, como largura, altura e gravidade.

#### Cenas

**`CenaMenu.js`**

Controla a tela inicial, os botões de navegação, a seleção de fases e a apresentação dos dados de progresso.

**`CenaJogo.js`**

Coordena o ciclo de uma partida: construção do cenário, criação de entidades, registro de colisões, coleta de itens, combate, checkpoints, pausa e conclusão.

**`CenaCreditos.js`**

Apresenta as instruções de controle e as orientações básicas para jogar.

**`CenaPrincipal.js`**

Mantém a cena anterior do projeto. A inicialização atual utiliza as cenas de menu, jogo e instruções.

#### Dados

**`dados/fases.js`**

Armazena a configuração declarativa das nove etapas, agrupadas em três mundos, incluindo:

- Identificador.
- Nome e mundo.
- Cores do cenário.
- Largura do percurso.
- Posição inicial.
- Posição do portal.
- Quantidade de cristais.
- Nível de dificuldade.
- Coordenadas das plataformas.
- Posições e limites dos inimigos.
- Posição do checkpoint.
- Posição do guardião.

#### Entidades

**`Jogador.js`**

Encapsula os atributos e comportamentos do personagem, incluindo velocidade, salto, vidas, invulnerabilidade e poderes.

**`Inimigo.js`**

Implementa os inimigos terrestres e voadores, com limites de patrulha e movimentação.

#### Interface

**`HUD.js`**

Centraliza a atualização dos indicadores, mensagens temporárias e painéis de estado.

#### Sistemas

**`AudioJogo.js`**

Controla a inicialização do áudio, a síntese dos efeitos e a opção de silenciar.

**`Progresso.js`**

Gerencia a leitura, atualização e gravação dos dados de progresso no armazenamento local.

---

##  Instalação e execução

### Pré-requisitos

Antes de iniciar, verifique se o ambiente possui:

| Ferramenta | Requisito |
|:--|:--|
| Node.js | Versão 20 ou superior |
| npm | Incluído na instalação do Node.js |
| Git | Recomendado para clonar o repositório |
| Navegador | Versão moderna com suporte a Canvas, JavaScript Modules e Web Audio |

### 1. Clonar o repositório

Abra o terminal e execute:

```bash
git clone https://github.com/WendellSantoss/game-mario.git
```

### 2. Entrar no diretório

```bash
cd game-mario
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar o ambiente de desenvolvimento

```bash
npm run iniciar
```

### 5. Abrir o jogo

O Vite exibirá o endereço local no terminal. Por padrão:

```text
http://localhost:5173
```

Abra esse endereço em um navegador atualizado.

### Fluxo resumido

```bash
git clone https://github.com/WendellSantoss/game-mario.git
cd game-mario
npm install
npm run iniciar
```

---

##  Comandos disponíveis

Os comandos são definidos no arquivo `package.json`.

| Comando | Finalidade |
|:--|:--|
| `npm install` | Instala as dependências do projeto. |
| `npm run iniciar` | Inicia o servidor de desenvolvimento Vite. |
| `npm test` | Executa os testes automatizados. |
| `npm run build` | Gera os arquivos otimizados para produção. |
| `npm run visualizar` | Inicia o servidor local para visualizar a compilação de produção. |

### Gerar a versão de produção

```bash
npm run build
```

Os arquivos gerados ficam no diretório `dist/`.

### Visualizar a compilação

Depois de gerar a versão de produção:

```bash
npm run visualizar
```

O Vite informará o endereço local para acessar a versão compilada.

---

##  Testes e qualidade

O projeto possui testes automatizados para verificar regras fundamentais dos dados de fases e do sistema de progressão.

### Executar os testes

```bash
npm test
```

### Cenários cobertos

| Teste | O que verifica |
|:--|:--|
| Quantidade de fases | Confirma as nove etapas distribuídas pelos três mundos. |
| Estrutura das fases | Verifica dimensões, cristais, checkpoint, guardião, saída, plataformas e inimigos. |
| Progressão de dificuldade | Confere a ordem crescente dos níveis configurados. |
| Limites de seleção | Verifica o comportamento de obtenção de fase para índices fora do intervalo. |
| Desbloqueio | Confirma que concluir uma fase libera a próxima. |
| Melhor pontuação | Verifica que uma pontuação inferior não substitui o recorde. |
| Conquistas | Confirma que uma conquista não é registrada repetidamente. |

### Organização dos testes

Os testes estão em `testes/fases.test.js` e utilizam o executor nativo `node:test`, sem exigir uma biblioteca adicional de testes.

> **Escopo atual:** os testes automatizados verificam regras de dados e persistência. Eles não substituem testes manuais de jogabilidade nem testes de interação visual em navegador.

---

##  Integração contínua

O repositório possui um fluxo de integração contínua configurado em:

`.github/workflows/validacao.yml`

O workflow é acionado em:

- Push direcionado à branch `main`.
- Pull request direcionado à branch `main`.

### Etapas automatizadas

1. Baixar o código do repositório.
2. Configurar o ambiente Node.js 20.
3. Instalar as dependências.
4. Executar os testes automatizados.
5. Gerar a versão de produção.

### Consultar as execuções

Acompanhe os resultados diretamente na aba de Actions:

[**Abrir GitHub Actions — Reino dos Cristais**](https://github.com/WendellSantoss/game-mario/actions)

O objetivo desse fluxo é identificar problemas de teste ou compilação antes que as alterações sejam consideradas prontas.

---

##  Persistência de dados

O sistema `Progresso` utiliza o `localStorage` do navegador para armazenar informações entre sessões.

### Dados mantidos

| Campo | Descrição |
|:--|:--|
| `faseDesbloqueada` | Número da fase mais avançada liberada. |
| `melhorPontuacao` | Maior pontuação registrada. |
| `cristaisTotais` | Quantidade acumulada de cristais coletados em fases concluídas. |
| `conquistas` | Lista de identificadores de conquistas registrados pelo sistema. |
| `volume` | Campo reservado para configuração de volume. |

### Chave de armazenamento

```text
reino-cristais-progresso-v1
```

### Limitações da persistência atual

- Os dados ficam no navegador e dispositivo utilizados.
- Não existe autenticação ou conta de jogador.
- Não existe sincronização em nuvem.
- Limpar os dados do site pode apagar o progresso.
- O armazenamento pode estar indisponível em determinados contextos; nesse caso, o sistema utiliza os valores padrão.

---

##  Estrutura de dados das fases

As fases são declaradas em `src/jogo/dados/fases.js`. Essa separação permite ajustar o desenho dos percursos sem reescrever a lógica central da cena.

### Exemplo simplificado

```javascript
{
  id: 1,
  nome: "Floresta das Brumas",
  mundo: "Mundo Verdejante",
  largura: 3600,
  spawn: 100,
  saida: 3450,
  cristais: 24,
  dificuldade: 1,
  plataformas: [
    [360, 430, 180],
    [650, 350, 150],
    [940, 410, 180]
  ],
  inimigos: [
    [520, 480, 430, 620],
    [1040, 480, 970, 1150]
  ],
  checkpoint: 1900,
  chefe: 3300
}
```

### Campos de configuração

| Campo | Tipo | Descrição |
|:--|:--|:--|
| `id` | Número | Identificador da fase. |
| `nome` | Texto | Nome exibido para a fase. |
| `mundo` | Texto | Região ou mundo ao qual pertence. |
| `tema` | Número | Cor principal do ambiente. |
| `ceu` | Número | Cor de fundo do cenário. |
| `largura` | Número | Extensão horizontal do mundo. |
| `spawn` | Número | Posição horizontal inicial do personagem. |
| `saida` | Número | Posição horizontal do portal. |
| `cristais` | Número | Total de cristais exigidos. |
| `dificuldade` | Número | Nível progressivo da fase. |
| `plataformas` | Lista | Coordenadas e largura das plataformas. |
| `inimigos` | Lista | Posição inicial e limites de patrulha. |
| `checkpoint` | Número | Posição horizontal do ponto de controle. |
| `chefe` | Número | Posição horizontal do guardião. |

### Como adicionar uma fase

1. Abra `src/jogo/dados/fases.js`.
2. Adicione um novo objeto ao vetor `FASES`.
3. Defina um identificador, nome, mundo e paleta.
4. Configure largura, posição inicial e portal.
5. Defina cristais, plataformas e inimigos.
6. Informe as posições do checkpoint e guardião.
7. Atualize os limites de progressão e a interface caso a campanha passe a ter mais de nove etapas.
8. Atualize os testes automatizados e a documentação.
9. Execute `npm test` e `npm run build`.

---

##  Personalização e expansão

A arquitetura permite evoluir o jogo em diferentes frentes.

### Criar uma nova entidade

Para adicionar um novo tipo de personagem ou inimigo:

1. Crie um módulo em `src/jogo/entidades`.
2. Defina atributos e comportamento.
3. Configure o corpo físico quando necessário.
4. Instancie a entidade na cena de jogo.
5. Registre colisões e sobreposições.
6. Inclua os comportamentos na documentação.

### Criar um novo poder

Para incluir uma habilidade:

1. Defina o identificador do poder.
2. Determine a duração e o efeito.
3. Inclua sua representação visual.
4. Implemente a ativação no personagem.
5. Integre o efeito ao HUD.
6. Defina como o poder interage com inimigos, plataformas e guardiões.
7. Adicione testes para as regras que possam ser verificadas sem o navegador.

### Personalizar o visual

Os elementos gráficos atuais são gerados por texturas procedurais. Isso permite modificar formas, cores e detalhes diretamente no código.

Uma evolução futura pode substituir ou complementar essas texturas por spritesheets originais, mantendo a separação entre lógica e apresentação.

---

##  Roadmap

O projeto está em desenvolvimento contínuo. O planejamento abaixo separa a base já implementada das próximas entregas.

### Base implementada

- [x] Estrutura inicial com HTML, CSS e JavaScript.
- [x] Integração com Phaser 3.
- [x] Servidor e compilação com Vite.
- [x] Menu inicial e navegação.
- [x] Seleção de fases desbloqueadas.
- [x] Três mundos com configurações próprias.
- [x] Personagem com movimentação e salto.
- [x] Corrida e salto duplo.
- [x] Inimigos terrestres e voadores.
- [x] Guardião por mundo.
- [x] Barra de vida dos guardiões.
- [x] Cristais e pontuação.
- [x] Poderes de fogo, escudo e salto duplo.
- [x] Projéteis de fogo.
- [x] Checkpoints.
- [x] Sistema de vidas e invulnerabilidade temporária.
- [x] Painéis de pausa, vitória e derrota.
- [x] Controles virtuais de movimento.
- [x] Efeitos sonoros procedurais.
- [x] Trilha ambiente procedural específica para cada mundo.
- [x] Persistência local de progresso.
- [x] Documentação técnica.
- [x] Testes automatizados de dados e progressão.
- [x] Pipeline de testes e compilação no GitHub Actions.

### Próximas entregas

- [x] Animações procedurais de parado, corrida, salto, queda e dano do herói. 
- [x] Animações de patrulha para inimigos terrestres e voadores. 
- [ ] Spritesheets artísticos originais com animações quadro a quadro.
- [ ] Animações específicas para cada família de inimigos.
- [ ] Chefes com padrões de ataque e comportamentos distintos.
- [ ] Novos tipos de inimigos e obstáculos dinâmicos.
- [ ] Áreas secretas e caminhos alternativos.
- [ ] Fases bônus e desafios opcionais.
- [x] Galeria de conquistas com registros de coleta, guardiões e conclusão das etapas.
- [ ] Opções de acessibilidade e remapeamento de controles.
- [ ] Configurações de áudio e volume.
- [ ] Testes de interação automatizados no navegador.
- [ ] Balanceamento de dificuldade com sessões de jogabilidade.
- [ ] Publicação contínua no GitHub Pages.
- [ ] Salvamento de progresso com sincronização online, caso seja adicionada uma infraestrutura de servidor.

O roadmap é um plano de evolução; itens ainda não marcados como concluídos não devem ser considerados funcionalidades disponíveis.

---

##  Diretrizes de contribuição

Contribuições são bem-vindas. Antes de propor mudanças, consulte o arquivo [CONTRIBUTING.md](CONTRIBUTING.md).

### Fluxo recomendado

1. Faça um fork ou crie uma branch de trabalho.
2. Implemente uma alteração objetiva.
3. Mantenha a organização modular.
4. Escreva nomes e documentação em português.
5. Inclua testes quando adicionar regras verificáveis.
6. Execute os testes e a compilação.
7. Abra um pull request com descrição clara.

### Padrões do projeto

- Preserve a separação de responsabilidades.
- Evite concentrar sistemas independentes em uma única cena.
- Prefira configurações declarativas para os dados das fases.
- Evite dependências desnecessárias.
- Mantenha a compatibilidade com a versão de Node.js documentada.
- Não incorpore recursos protegidos por direitos autorais sem autorização.
- Atualize README, guias e roadmap quando alterar funcionalidades.

---

##  Solução de problemas

### O comando `npm` não é reconhecido

Verifique se o Node.js está instalado e se o npm está disponível no PATH do sistema.

```bash
node --version
npm --version
```

### O servidor não inicia

Confira se as dependências foram instaladas:

```bash
npm install
npm run iniciar
```

Se a porta padrão estiver ocupada, utilize a URL ou a porta alternativa informada pelo Vite.

### O jogo abre, mas não apresenta o conteúdo esperado

- Atualize a página.
- Verifique se o navegador permite a execução de JavaScript.
- Confira o console do navegador para identificar erros.
- Verifique a conexão com a internet, pois a página carrega a biblioteca Phaser por CDN.
- Utilize uma versão moderna do navegador.

### O áudio não funciona

A reprodução de áudio no navegador pode depender de uma interação do usuário. Clique na página ou inicie a partida e verifique se o áudio não está silenciado.

### O progresso desapareceu

O salvamento é local. Verifique se os dados do site foram limpos, se está utilizando outro navegador ou se abriu o jogo em outro dispositivo.

### A compilação apresenta erro

Execute novamente a instalação e as verificações:

```bash
npm install
npm test
npm run build
```

Consulte também a aba [GitHub Actions](https://github.com/WendellSantoss/game-mario/actions) para visualizar o resultado da integração contínua.

---

##  Segurança e direitos autorais

O projeto busca manter uma identidade visual e sonora original.

- Não incorpora personagens ou sprites de franquias comerciais.
- Não distribui trilhas sonoras de terceiros.
- Não solicita credenciais do jogador.
- Não implementa autenticação ou coleta de dados pessoais.
- O progresso é mantido localmente no navegador.

Caso sejam adicionados recursos externos, suas licenças e condições de uso deverão ser verificadas e documentadas.

---

##  Licença

Este projeto é distribuído sob a licença **MIT**.

Você pode consultar as condições de uso, cópia, modificação e distribuição no arquivo [LICENSE](LICENSE).

---

##  Informações do repositório

| Item | Informação |
|:--|:--|
| **Projeto** | Reino dos Cristais |
| **Repositório** | [WendellSantoss/game-mario](https://github.com/WendellSantoss/game-mario) |
| **Branch principal** | `main` |
| **Linguagem principal** | JavaScript |
| **Motor de jogo** | Phaser 3 |
| **Ferramenta de build** | Vite |
| **Licença** | MIT |
| **Documentação** | Português do Brasil |

### Links úteis

- [Código-fonte](https://github.com/WendellSantoss/game-mario)
- [Arquivos do projeto](https://github.com/WendellSantoss/game-mario/tree/main)
- [Issues e sugestões](https://github.com/WendellSantoss/game-mario/issues)
- [Pull requests](https://github.com/WendellSantoss/game-mario/pulls)
- [Execuções do CI](https://github.com/WendellSantoss/game-mario/actions)
- [Histórico de alterações](CHANGELOG.md)
- [Guia de contribuição](CONTRIBUTING.md)
- [Documentação da arquitetura](docs/ARQUITETURA.md)
- [Guia de jogo](docs/GUIA_DE_JOGO.md)
- [Plano de desenvolvimento](docs/PLANO_DE_DESENVOLVIMENTO.md)

---

<div align="center">

### ◆ O REINO PRECISA DE UM NOVO HERÓI ◆

**Explore. Supere. Colete. Lute. Conquiste.**

*Reino dos Cristais — uma aventura construída com código, criatividade e dedicação.*

[**VOLTAR AO TOPO ↑**](#reino-dos-cristais)

</div>
