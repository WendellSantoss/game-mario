# Guia de contribuição

Obrigado por contribuir com o Reino dos Cristais.

## Ambiente

- Node.js 20 ou superior
- npm
- Git

## Preparação

```bash
git clone https://github.com/WendellSantoss/game-mario.git
cd game-mario
npm install
npm run iniciar
```

## Verificações antes de enviar alterações

```bash
npm test
npm run build
```

## Convenções

- Escreva nomes de módulos, comentários e documentação em português.
- Mantenha cada responsabilidade em seu módulo.
- Evite dependências desnecessárias.
- Não adicione recursos protegidos por direitos autorais sem autorização.
- Atualize a documentação quando alterar controles ou regras.
- Inclua testes para novas regras de progressão sempre que possível.

## Fluxo sugerido

1. Crie uma branch para sua alteração.
2. Implemente uma mudança pequena e objetiva.
3. Execute os testes e a compilação.
4. Abra um pull request com resumo, motivação e evidências.
