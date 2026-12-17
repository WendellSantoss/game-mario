# Reino Pixel

Jogo de plataforma 2D em pixel art, feito com JavaScript, HTML5, CSS3 e Phaser 3. Explore três fases, colete moedas, derrote inimigos, alcance checkpoints e chegue à bandeira final.

## Requisitos

- Navegador moderno com suporte a JavaScript ES modules, Canvas e Web Audio.
- Node.js 18 ou superior para executar os testes.
- Conexão com a internet para carregar Phaser 3.80.1 pelo jsDelivr.

## Instalação e execução

Não é necessário instalar dependências para jogar. Sirva a pasta do projeto por HTTP (abrir `index.html` diretamente não funciona com o carregamento de módulos):

```sh
python3 -m http.server 8000
```

Abra <http://localhost:8000>. Também é possível usar qualquer servidor estático local.

## Controles

| Ação | Teclas |
| --- | --- |
| Mover | ← / → ou A / D |
| Pular | Espaço, ↑ ou W |
| Correr | Shift |
| Pausar / continuar | P ou Esc na tela de pausa |

Pise nos inimigos para derrotá-los. Colisões laterais, lava e quedas consomem uma vida; as vidas restantes são preservadas ao reiniciar no último checkpoint. Ao perder as três vidas, volte ao menu e comece outra partida. As moedas valem 100 pontos e inimigos derrotados valem 200.

## Testes

```sh
npm test
```

Os testes usam o executor nativo `node:test`; não há dependências de desenvolvimento.

## Arquitetura

O código de execução está em `src/` e é separado por responsabilidade:

- `main.js`: configuração responsiva do Phaser e registro de cenas.
- `data/levels.js`: dados declarativos de plataformas, tubulações, perigos, itens, inimigos, checkpoints e saída das fases.
- `entities/`: personagem controlável e inimigos com física Arcade.
- `systems/`: estado da partida e efeitos sonoros/trilha gerados por Web Audio.
- `scenes/`: carregamento de recursos, menu, fase, pausa e resultado.
- `assets/`: arte vetorial em estilo pixel art carregada pelo loader do Phaser.
- `tests/`: testes unitários de estado e estrutura das fases.

Detalhes da arquitetura e instruções para adicionar conteúdo estão em [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md).

## Contribuição

Correções e novas fases são bem-vindas. Consulte [`CONTRIBUTING.md`](CONTRIBUTING.md) para o fluxo de trabalho e os critérios de contribuição. O projeto é distribuído sob a licença MIT; consulte [`LICENSE`](LICENSE).
