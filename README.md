# Reino dos Cristais — Jogo de Plataforma 2D

![Status](https://img.shields.io/badge/status-em_desenvolvimento-22c55e)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?logo=javascript&logoColor=111)
![Phaser](https://img.shields.io/badge/Phaser-3.80.1-6c43a5)
![Licença](https://img.shields.io/badge/licença-MIT-blue)

Projeto de jogo de plataforma 2D desenvolvido com **JavaScript, HTML5, CSS3 e Phaser 3**. O jogador explora um cenário, salta entre plataformas, evita inimigos, coleta cristais e alcança o portal de saída.

> O projeto utiliza identidade visual, personagens e elementos originais. A inspiração é o gênero clássico de jogos de plataforma; não são incluídos personagens, sprites, marcas ou músicas pertencentes a terceiros.

## Visão geral

- Movimento lateral e salto com teclado.
- Cenário com plataformas e obstáculos.
- Cristais colecionáveis e sistema de pontuação.
- Inimigos com patrulha horizontal e colisão.
- Sistema de três vidas e reinício da fase.
- Portal de conclusão condicionado à coleta de todos os cristais.
- Interface responsiva e instruções de controles.
- Texturas geométricas geradas pelo próprio código, sem dependência de pacotes de imagens.

## Tecnologias

| Tecnologia | Responsabilidade |
|---|---|
| HTML5 | Estrutura semântica da página |
| CSS3 | Layout, responsividade e identidade visual |
| JavaScript ES Modules | Lógica e organização do jogo |
| Phaser 3 | Renderização, física, colisões e cenas |
| Vite | Servidor local e geração da versão de produção |

## Como executar

### Pré-requisitos

- Node.js 20 ou superior.
- npm.

### Instalação

```bash
git clone https://github.com/WendellSantoss/game-mario.git
cd game-mario
npm install
npm run iniciar
```

Abra no navegador o endereço local informado pelo Vite (normalmente `http://localhost:5173`).

### Gerar versão de produção

```bash
npm run build
npm run visualizar
```

Também é possível abrir o `index.html` por um servidor estático que ofereça suporte a módulos JavaScript. Para desenvolvimento, prefira o Vite.

## Controles

| Tecla | Ação |
|---|---|
| Setas esquerda/direita ou A/D | Mover o personagem |
| Espaço, seta para cima ou W | Pular |
| R | Reiniciar a fase |

## Estrutura do projeto

```text
game-mario/
├── index.html
├── package.json
├── .gitignore
├── README.md
└── src/
    ├── estilos/
    │   └── principal.css
    └── jogo/
        ├── configuracao.js
        ├── inicializacao.js
        └── cenas/
            └── CenaPrincipal.js
```

## Arquitetura

- **Inicialização:** configura o Phaser, registra as cenas e cria texturas procedurais.
- **Configuração:** centraliza dimensões, gravidade, velocidade, força do salto e quantidade de colecionáveis.
- **Cena principal:** concentra cenário, plataformas, personagem, inimigos, coleta, pontuação, vidas e condição de vitória.
- **Estilos:** mantém a apresentação visual separada da lógica do jogo.

## Próximas evoluções

- [ ] Menu inicial, pausa e tela de opções.
- [ ] Múltiplas fases com progressão de dificuldade.
- [ ] Checkpoints e salvamento local de progresso.
- [ ] Efeitos sonoros e trilha sonora original/licenciada.
- [ ] Animações de movimento e efeitos de partículas.
- [ ] Controles táteis para dispositivos móveis.
- [ ] Testes automatizados da lógica de pontuação e progressão.
- [ ] Pipeline de integração contínua e publicação automática.

## Licença

Distribuído sob a licença MIT. Consulte o arquivo `LICENSE`.
