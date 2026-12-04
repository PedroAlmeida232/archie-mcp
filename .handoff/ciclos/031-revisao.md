# Ciclo 031: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `test/web.test.ts` | O segundo servidor é fechado no `finally` do próprio teste, fora do `afterEach`. Funciona, mas são dois jeitos de limpar no mesmo arquivo. | Uma lista de servidores no `afterEach` se aparecer um terceiro caso. |

Verificado: a prova de que o teste pega a regressão (token fixo deixa o teste vermelho) está registrada no 031-teste, `npm test` (32) e `npm run typecheck` passam. Com isso o **T38 está concluído**.

**Casos de borda sem teste:** expiração do token, que o README não pede (o servidor só vive enquanto a decisão está pendente).
