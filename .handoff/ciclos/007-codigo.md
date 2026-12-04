# Ciclo 007: código

**Arquivos alterados:** `src/core/decisao.ts` (novo)
**O que foi implementado:** `DecisaoSchema` com `pergunta` (string), `opcoes` (lista de `OpcaoSchema` com `.min(2)`) e `tradeoffs` (lista de `TradeOffSchema`), reaproveitando os schemas de T01 e T02.
**Resultado:** `npm test` passou (8 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** pergunta vazia, ids repetidos (T04), trade-off com `opcaoId` inexistente, exigir um contra por opção, tipo `Decisao` exportado.
**Dúvidas para a pessoa:** a mesma do ciclo 007-teste sobre a regra do "contra real" por opção.
