# Reino dos Cristais — Aventura de Plataforma 2D

![Status](https://img.shields.io/badge/status-em_desenvolvimento-22c55e)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-f7df1e?logo=javascript&logoColor=111)
![Phaser](https://img.shields.io/badge/Phaser-3.80.1-6c43a5)
![Node](https://img.shields.io/badge/Node.js-20+-43853d?logo=node.js&logoColor=white)
![Licença](https://img.shields.io/badge/licença-MIT-blue)

**Reino dos Cristais** é um jogo original de plataforma 2D desenvolvido com JavaScript, HTML5, CSS3 e Phaser 3. A aventura combina exploração, saltos, combate, itens colecionáveis, poderes temporários, checkpoints e chefes em três mundos progressivos.

> O projeto homenageia a jogabilidade clássica de plataforma, mas utiliza personagens, cenários, nomes, elementos gráficos e efeitos sonoros próprios. Não utiliza sprites, músicas, marcas ou personagens protegidos de franquias de terceiros.

## A aventura

| Mundo | Fase | Cenário | Desafio |
|---|---|---|---|
| Mundo Verdejante | 1 — Floresta das Brumas | Floresta e plataformas naturais | Guardião da floresta |
| Mundo Subterrâneo | 2 — Cavernas de Cristal | Cavernas e formações cristalinas | Guardião das cavernas |
| Mundo da Forja | 3 — Fortaleza Vulcânica | Fortaleza e ambiente vulcânico | Guardião da forja |

Cada fase possui cenário próprio, plataformas, inimigos, cristais, checkpoint, itens especiais, guardião e portal de conclusão.

## Funcionalidades

### Personagem e movimentação
- Movimento lateral com aceleração e desaceleração.
- Corrida temporária com tecla Shift.
- Salto e salto duplo quando o poder correspondente está ativo.
- Colisão com plataformas e limites do cenário.
- Invulnerabilidade temporária após receber dano.
- Controles por teclado e botões de toque.

### Combate e inimigos
- Inimigos terrestres com patrulha horizontal.
- Inimigos voadores com deslocamento vertical.
- Combate por salto sobre inimigos.
- Guardião com pontos de vida em cada fase.
- Poder de fogo com projéteis e tempo de recarga.

### Exploração e progressão
- Três mundos com dimensões e dificuldade crescentes.
- Cristais colecionáveis e pontuação.
- Checkpoints para retorno a posições seguras.
- Poderes de salto duplo, fogo e escudo.
- Três vidas por partida.
- Portal condicionado à conclusão dos objetivos da fase.
- Menu inicial, seleção de fases, pausa, vitória e derrota.
- Desbloqueio progressivo das fases.
- Salvamento local de pontuação e progresso.

### Interface e áudio
- HUD com vidas, cristais, pontuação, fase e poder ativo.
- Mensagens contextuais e painéis de estado.
- Interface responsiva para diferentes tamanhos de tela.
- Efeitos sonoros sintetizados proceduralmente.
- Controle para silenciar o áudio.
- Texturas geométricas geradas pelo código.

## Capturas e demonstração

O jogo é executado diretamente no navegador após iniciar o servidor de desenvolvimento. A interface principal e o motor do jogo são carregados pela página inicial.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura da aplicação |
| CSS3 | Interface, layout e responsividade |
| JavaScript ES Modules | Lógica e modularização |
| Phaser 3 | Cenas, renderização, física e colisões |
| Vite | Servidor de desenvolvimento e compilação |
| Node.js Test Runner | Testes automatizados das regras de dados e progresso |
| GitHub Actions | Integração contínua |

## Requisitos

- Node.js 20 ou superior.
- npm.
- Navegador moderno com suporte a módulos JavaScript, Canvas e Web Audio.

## Instalação e execução

Clone o repositório:

```bash
git clone https://github.com/WendellSantoss/game-mario.git
cd game-mario
```

Instale as dependências:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run iniciar
```

Abra o endereço informado pelo Vite, normalmente `http://localhost:5173`.

## Testes e compilação

Executar os testes automatizados:

```bash
npm test
```

Gerar a versão otimizada:

```bash
npm run build
```

Visualizar a versão de produção:

```bash
npm run visualizar
```

A integração contínua executa os testes e a compilação quando há alterações na branch principal ou em pull requests direcionados à `main`.

## Controles

| Tecla | Ação |
|---|---|
| A / ← | Mover para a esquerda |
| D / → | Mover para a direita |
| Espaço / W / ↑ | Saltar |
| Shift | Correr |
| X | Disparar enquanto o poder de fogo estiver ativo |
| Esc | Pausar ou continuar |
| M | Ativar ou silenciar o áudio |
| R | Reiniciar a fase |

Em dispositivos com tela sensível ao toque, os controles virtuais aparecem na parte inferior da área de jogo.

## Poderes especiais

| Poder | Efeito |
|---|---|
| Salto duplo | Permite um segundo salto no ar |
| Fogo | Habilita projéteis disparados com X |
| Escudo | Absorve um impacto e concede breve invulnerabilidade |

Os poderes possuem duração limitada e são exibidos no HUD.

## Estrutura do projeto

```text
game-mario/
├── .github/
│   └── workflows/
│       └── validacao.yml
├── docs/
│   ├── ARQUITETURA.md
│   ├── GUIA_DE_JOGO.md
│   └── PLANO_DE_DESENVOLVIMENTO.md
├── src/
│   ├── estilos/
│   │   └── principal.css
│   └── jogo/
│       ├── cenas/
│       │   ├── CenaCreditos.js
│       │   ├── CenaJogo.js
│       │   └── CenaMenu.js
│       ├── dados/
│       │   └── fases.js
│       ├── entidades/
│       │   ├── Inimigo.js
│       │   └── Jogador.js
│       ├── interface/
│       │   └── HUD.js
│       ├── sistemas/
│       │   ├── AudioJogo.js
│       │   └── Progresso.js
│       ├── configuracao.js
│       └── inicializacao.js
├── testes/
│   └── fases.test.js
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── index.html
└── package.json
```

## Arquitetura

- **Cenas:** controlam menu, partida e instruções.
- **Entidades:** encapsulam comportamento físico do personagem e dos inimigos.
- **Dados:** definem a estrutura de cada mundo sem misturar configuração e lógica.
- **Interface:** apresenta estado da partida e mensagens.
- **Sistemas:** cuidam de persistência local e efeitos sonoros.
- **Testes:** verificam integridade dos dados das fases e regras de desbloqueio.

A documentação detalhada está em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Persistência de dados

O progresso é salvo no armazenamento local do navegador. A pontuação máxima, fases desbloqueadas e total de cristais ficam associados ao navegador e dispositivo utilizados. Não há conta online nem sincronização em nuvem nesta versão.

## Roadmap

Consulte [docs/PLANO_DE_DESENVOLVIMENTO.md](docs/PLANO_DE_DESENVOLVIMENTO.md) para acompanhar as funcionalidades concluídas e as próximas entregas.

Próximas evoluções planejadas:
- Spritesheets originais e animações completas.
- Mais famílias de inimigos e padrões de ataque.
- Áreas secretas e fases bônus.
- Tela de conquistas e opções de acessibilidade.
- Testes automatizados de interação no navegador.
- Publicação contínua e balanceamento de dificuldade.

## Contribuição

Leia [CONTRIBUTING.md](CONTRIBUTING.md) antes de propor alterações.

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE).
