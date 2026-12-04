# Ciclo 005: código

**Arquivos alterados:** `src/core/tradeoff.ts` (novo)
**O que foi implementado:** `TradeOffSchema` com `opcaoId`, `vantagens` e `desvantagens` (listas de string), rejeitando quando as duas listas estão vazias.
**Resultado:** `npm test` passou (6 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** listas com padrão `[]`, itens vazios nas listas, tipo `TradeOff`, ligação do `opcaoId` com uma `Opcao` existente.
**Dúvidas para a pessoa:** as listas podem ser omitidas (padrão `[]`)? Hoje são obrigatórias.
