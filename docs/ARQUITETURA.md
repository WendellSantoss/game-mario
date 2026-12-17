# Arquitetura do Reino dos Cristais

## Visão geral

O projeto utiliza JavaScript com módulos ES e Phaser 3. A aplicação separa inicialização, cenas, dados de fase, entidades, interface, persistência e áudio.

## Organização por responsabilidade

| Diretório | Responsabilidade |
|---|---|
| `src/jogo/cenas` | Menu, execução da fase e tela de instruções |
| `src/jogo/entidades` | Personagem e inimigos com física própria |
| `src/jogo/dados` | Configuração declarativa dos mundos e fases |
| `src/jogo/interface` | HUD, mensagens e painéis de estado |
| `src/jogo/sistemas` | Progresso persistente e áudio procedural |
| `src/estilos` | Identidade visual da página e adaptação de tela |
| `testes` | Verificações automatizadas de regras de dados e progressão |

## Fluxo de inicialização

1. O navegador carrega a página HTML e a folha de estilos.
2. O módulo de inicialização configura o Phaser e cria texturas procedurais.
3. A cena de menu consulta o progresso salvo no armazenamento local.
4. A cena de jogo carrega a definição do mundo selecionado.
5. Entidades, plataformas, itens, inimigos e guardião são instanciados.
6. O HUD acompanha vidas, cristais, pontuação, fase e poder ativo.
7. A conclusão de uma fase persiste pontuação, cristais e desbloqueios.

## Ciclo de jogo

A física Arcade do Phaser controla gravidade, velocidade, colisões e sobreposições. A cena de jogo coordena os eventos de coleta, dano, checkpoint, combate, pausa e conclusão. O personagem encapsula movimentação, corrida, salto duplo, invulnerabilidade e poderes temporários.

## Persistência

O módulo `Progresso` armazena dados em `localStorage`. O salvamento é local ao navegador e dispositivo; não representa uma conta online nem sincroniza entre dispositivos. Se o armazenamento estiver indisponível, o jogo continua usando valores padrão.

## Áudio

Os efeitos são sintetizados em tempo de execução por osciladores Web Audio. Nenhum arquivo musical de terceiros é incorporado. O áudio é opcional e pode ser silenciado durante a partida.

## Extensibilidade

Para incluir uma fase, adicione um objeto em `src/jogo/dados/fases.js`, respeitando os campos de mundo, dimensões, plataformas, inimigos, checkpoint, guardião e saída. Para uma nova entidade, crie uma classe em `src/jogo/entidades` e registre suas colisões na cena.
