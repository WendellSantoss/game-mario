# Arquitetura técnica

## Inicialização e carregamento

`index.html` carrega o Phaser 3.80.1 instalado localmente e `src/main.js`. A cena `LoadScene` carrega os SVGs locais usando o loader do Phaser, exibe o progresso e só então abre o menu. Os blocos e moedas são texturas simples geradas com Graphics do Phaser. O áudio original é sintetizado pelo Web Audio após a primeira interação do jogador, respeitando a política de autoplay dos navegadores.

## Fluxo de cenas

`LoadScene` → `MenuScene` → `LevelScene` → próxima `LevelScene` → `EndScene`. A cena `PauseScene` é aberta sobre a fase ativa; ao continuar, a fase retoma a simulação. O menu inicializa uma nova partida. A vitória acontece ao concluir todas as fases, e a derrota quando as vidas acabam.

## Responsabilidades

| Módulo | Responsabilidade |
| --- | --- |
| `src/main.js` | Inicializa física Arcade, escala responsiva e cenas. |
| `src/data/levels.js` | Define o conteúdo e a dificuldade progressiva das fases. |
| `src/entities/Player.js` | Movimento lateral, corrida, salto, direção e feedback de dano. |
| `src/entities/Enemy.js` | Patrulha limitada e colisão com plataformas. |
| `src/systems/PhysicsSystem.js` | Configura limites do mundo físico e da câmera por fase. |
| `src/systems/CollisionSystem.js` | Registra colisões físicas e sobreposições de jogo. |
| `src/systems/ScoreSystem.js` | Centraliza recompensas e notifica mudanças na pontuação. |
| `src/systems/GameState.js` | Vidas, fase atual, checkpoint persistente e armazenamento da pontuação. |
| `src/systems/Audio.js` | Trilha em loop e efeitos tonais originais, sem arquivos de áudio externos. |
| `src/scenes/LevelScene.js` | Montagem do cenário, física, colisões, HUD e progressão. |
| `src/scenes/{Load,Menu,Pause,End}Scene.js` | Carregamento e interfaces de cada estado do jogo. |

## Adicionar uma fase

Acrescente um objeto ao array `LEVELS` em `src/data/levels.js`. `width` define o limite horizontal; `platforms` e `pipes` usam centro `x/y` e dimensões; moedas e inimigos são listas de coordenadas/dados; `hazards`, `checkpoints` e `goal` definem as interações correspondentes. Use o `npm test` para verificar os dados e manter uma progressão jogável até a saída. A velocidade dos inimigos e do personagem aumenta por fase.

## Física e colisões

O Phaser Arcade aplica gravidade global. `PhysicsSystem` mantém os limites da câmera no cenário visível e permite que quedas sejam detectadas abaixo da tela. Plataformas e tubulações pertencem ao grupo estático; o personagem e os inimigos usam corpos dinâmicos. `CollisionSystem` registra sobreposições independentes para moedas, inimigos, lava, checkpoints e saída. `ScoreSystem` aplica os valores de cada recompensa. O estado de checkpoint guarda a posição de reaparecimento, enquanto pontuação e vidas permanecem durante a progressão de fases.

## Interface e acessibilidade

O canvas se ajusta à largura disponível sem distorcer a proporção base de 16:9. Os botões de menu, pausa e resultado são interativos por mouse/toque; Enter inicia/retorna e P pausa. As instruções de teclado também aparecem abaixo do canvas.
