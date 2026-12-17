<div align="center">

# ◆ REINO DOS CRISTAIS

### Uma aventura original de plataforma 2D

**Explore mundos esquecidos. Colete cristais lendários. Enfrente os guardiões. Restaure o equilíbrio do reino.**

<p>
  <img src="https://img.shields.io/badge/STATUS-EM%20DESENVOLVIMENTO-20C997?style=for-the-badge" alt="Status: em desenvolvimento">
  <img src="https://img.shields.io/badge/JAVASCRIPT-ES%20MODULES-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="JavaScript ES Modules">
  <img src="https://img.shields.io/badge/PHASER-3.80.1-7654A6?style=for-the-badge" alt="Phaser 3.80.1">
  <img src="https://img.shields.io/badge/NODE.JS-20%2B-43853D?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 20 ou superior">
  <img src="https://img.shields.io/badge/LICENÇA-MIT-2878B5?style=for-the-badge" alt="Licença MIT">
</p>

[**JOGAR LOCALMENTE**](#-instalação-e-execução) · [**FUNCIONALIDADES**](#-funcionalidades) · [**ARQUITETURA**](#-arquitetura-do-projeto) · [**ROADMAP**](#-roadmap)

</div>

---

## ✦ Sobre o projeto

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

## 📚 Índice

- [Sobre o projeto](#-sobre-o-projeto)
- [O universo do jogo](#-o-universo-do-jogo)
- [Funcionalidades](#-funcionalidades)
- [Como jogar](#-como-jogar)
- [Mecânicas e regras](#-mecânicas-e-regras)
- [Pontuação e progressão](#-pontuação-e-progressão)
- [Interface e experiência](#-interface-e-experiência)
- [Tecnologias](#-tecnologias-e-ferramentas)
- [Arquitetura do projeto](#-arquitetura-do-projeto)
- [Instalação e execução](#-instalação-e-execução)
- [Comandos disponíveis](#-comandos-disponíveis)
- [Testes e qualidade](#-testes-e-qualidade)
- [Integração contínua](#-integração-contínua)
- [Persistência de dados](#-persistência-de-dados)
- [Estrutura de dados das fases](#-estrutura-de-dados-das-fases)
- [Personalização e expansão](#-personalização-e-expansão)
- [Roadmap](#-roadmap)
- [Diretrizes de contribuição](#-diretrizes-de-contribuição)
- [Solução de problemas](#-solução-de-problemas)
- [Licença](#-licença)
- [Créditos](#-créditos)

---

## 🌎 O universo do jogo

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
      <td align="center">★☆☆</td>
    </tr>
    <tr>
      <td><strong>02 · Subterrâneo</strong></td>
      <td>Cavernas de Cristal</td>
      <td>Ambiente subterrâneo, tons violetas e caminhos elevados.</td>
      <td align="center">30</td>
      <td align="center">★★☆</td>
    </tr>
    <tr>
      <td><strong>03 · Forja</strong></td>
      <td>Fortaleza Vulcânica</td>
      <td>Fortaleza, atmosfera quente e percurso mais extenso.</td>
      <td align="center">36</td>
      <td align="center">★★★</td>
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

## 🚀 Funcionalidades

O jogo reúne sistemas que trabalham em conjunto para compor o ciclo de exploração, combate e progressão.

### 🎮 Personagem e movimentação

- Movimentação horizontal para a esquerda e para a direita.
- Controle de velocidade com aceleração e desaceleração.
- Corrida temporária acionada pelo Shift.
- Salto com aplicação de força vertical.
- Salto duplo quando a habilidade correspondente está ativa.
- Detecção de colisões com plataformas e limites do cenário.
- Orientação visual do personagem conforme a direção do movimento.
- Animação de invulnerabilidade visual após receber dano.
- Retorno ao ponto inicial ou ao checkpoint após perder uma vida.

### 💎 Sistema de cristais

- Cristais distribuídos ao longo dos percursos.
- Coleta por colisão com o personagem.
- Atualização imediata do contador do HUD.
- Acréscimo de pontuação a cada item coletado.
- Mensagem especial ao encontrar todos os cristais da fase.
- Portal bloqueado enquanto houver cristais pendentes.

### 👾 Inimigos

A implementação atual possui duas categorias principais:

| Tipo | Comportamento |
|:--|:--|
| **Terrestre** | Patrulha horizontal entre limites definidos na configuração da fase e utiliza gravidade. |
| **Voador** | Percorre uma região horizontal e oscila verticalmente sem depender da gravidade. |

O jogador pode derrotar inimigos ao aterrissar sobre eles. O contato lateral ou por baixo pode provocar dano.

### 👑 Guardiões

Cada mundo possui um guardião que protege a conclusão da fase.

- Entidade com corpo físico e movimentação horizontal.
- Quantidade de vida configurada de acordo com a etapa.
- Barra de vida visual.
- Dano aplicado ao saltar sobre o guardião.
- Dano adicional por projéteis quando o poder de fogo está ativo.
- Portal de saída condicionado à derrota do guardião.

### ✨ Poderes especiais

| Poder | Efeito | Como utilizar |
|:--|:--|:--|
| **Salto duplo** | Concede um salto adicional no ar. | Ative o poder e pressione o comando de salto novamente durante o salto. |
| **Fogo** | Permite lançar projéteis contra inimigos e guardiões. | Pressione **X** enquanto o poder estiver ativo. |
| **Escudo** | Absorve um impacto e concede breve proteção. | O efeito é aplicado automaticamente ao receber dano. |

Os poderes são temporários e possuem indicação visual por meio da alteração de cor do personagem. O HUD também informa a habilidade ativa.

### 🚩 Checkpoints

- Ponto de controle posicionado no percurso de cada mundo.
- Ativação por contato com o personagem.
- Mensagem visual de confirmação.
- Bônus de pontuação ao ativar.
- Atualização do ponto seguro utilizado após perder uma vida.

### ❤️ Vidas e condições de derrota

- Três vidas iniciais por tentativa.
- Dano por colisão com inimigos ou guardiões.
- Proteção temporária após receber dano.
- Perda de vida ao cair para fora da área jogável.
- Retorno ao ponto seguro quando ainda existem vidas.
- Painel de fim de jogo quando todas as vidas são perdidas.
- Opção para tentar novamente ou voltar ao menu.

### 🏆 Progressão

- Menu inicial com acesso à aventura.
- Seleção de fases.
- Bloqueio das fases ainda não desbloqueadas.
- Desbloqueio progressivo após concluir a etapa anterior.
- Registro da melhor pontuação.
- Registro acumulado de cristais coletados.
- Salvamento local no navegador.

### 🔊 Áudio

Os efeitos sonoros são sintetizados durante a execução por meio da API Web Audio. O projeto não depende de arquivos musicais externos para os efeitos implementados.

- Som de coleta.
- Som de salto.
- Efeito de dano.
- Efeitos de combate.
- Sequência sonora de vitória.
- Alternância entre áudio ativado e silenciado.

### 📱 Controles por toque

A cena de jogo inclui botões virtuais para dispositivos com tela sensível ao toque:

- Movimento para a esquerda.
- Movimento para a direita.
- Salto.
- Corrida.

O disparo do poder de fogo permanece associado à tecla **X** nesta versão.

---

## 🕹️ Como jogar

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

## ⚙️ Mecânicas e regras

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

## 📊 Pontuação e progressão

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

## 🎨 Interface e experiência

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

## 🧰 Tecnologias e ferramentas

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

## 🏗️ Arquitetura do projeto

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

Armazena a configuração declarativa das três fases, incluindo:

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

## 💻 Instalação e execução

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

## 📦 Comandos disponíveis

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

## 🧪 Testes e qualidade

O projeto possui testes automatizados para verificar regras fundamentais dos dados de fases e do sistema de progressão.

### Executar os testes

```bash
npm test
```

### Cenários cobertos

| Teste | O que verifica |
|:--|:--|
| Quantidade de fases | Confirma a existência dos três mundos configurados. |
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

## 🔄 Integração contínua

O repositório possui um fluxo de integração contínua configurado em:

` .github/workflows/validacao.yml `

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

## 💾 Persistência de dados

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

## 🗺️ Estrutura de dados das fases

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
7. Atualize os limites de progressão e a interface caso a campanha passe a ter mais de três fases.
8. Atualize os testes automatizados e a documentação.
9. Execute `npm test` e `npm run build`.

---

## 🧩 Personalização e expansão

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

## 🛣️ Roadmap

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
- [x] Persistência local de progresso.
- [x] Documentação técnica.
- [x] Testes automatizados de dados e progressão.
- [x] Pipeline de testes e compilação no GitHub Actions.

### Próximas entregas

- [ ] Spritesheets originais com animações de idle, corrida, salto, dano e vitória.
- [ ] Animações específicas para cada família de inimigos.
- [ ] Chefes com padrões de ataque e comportamentos distintos.
- [ ] Novos tipos de inimigos e obstáculos dinâmicos.
- [ ] Áreas secretas e caminhos alternativos.
- [ ] Fases bônus e desafios opcionais.
- [ ] Sistema de conquistas com tela própria.
- [ ] Opções de acessibilidade e remapeamento de controles.
- [ ] Configurações de áudio e volume.
- [ ] Testes de interação automatizados no navegador.
- [ ] Balanceamento de dificuldade com sessões de jogabilidade.
- [ ] Publicação contínua no GitHub Pages.
- [ ] Salvamento de progresso com sincronização online, caso seja adicionada uma infraestrutura de servidor.

O roadmap é um plano de evolução; itens ainda não marcados como concluídos não devem ser considerados funcionalidades disponíveis.

---

## 🤝 Diretrizes de contribuição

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

## 🛠️ Solução de problemas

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

## 🔐 Segurança e direitos autorais

O projeto busca manter uma identidade visual e sonora original.

- Não incorpora personagens ou sprites de franquias comerciais.
- Não distribui trilhas sonoras de terceiros.
- Não solicita credenciais do jogador.
- Não implementa autenticação ou coleta de dados pessoais.
- O progresso é mantido localmente no navegador.

Caso sejam adicionados recursos externos, suas licenças e condições de uso deverão ser verificadas e documentadas.

---

## 📄 Licença

Este projeto é distribuído sob a licença **MIT**.

Você pode consultar as condições de uso, cópia, modificação e distribuição no arquivo [LICENSE](LICENSE).

---

## 📌 Informações do repositório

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

[**VOLTAR AO TOPO ↑**](#-reino-dos-cristais)

</div>
