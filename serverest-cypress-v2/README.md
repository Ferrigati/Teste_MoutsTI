# Serverest — Cypress E2E + API (v2)

- **Importante**: `testIsolation: false` no `cypress.config.js` para que os testes 2 e 3 rodem **logo após** o teste 1, mantendo a sessão.
- Fluxo: Teste 1 cadastra e entra na home → Teste 2 exclui usuário → Teste 3 cadastra produto.

## Instalação
```bash
npm i
```

## Abrir UI
```bash
npm run open
```

## Headless
```bash
npm test
```
