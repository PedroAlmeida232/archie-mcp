# Ciclo 001: código

**Arquivos alterados:** `src/core/opcao.ts` (novo)
**O que foi implementado:** `OpcaoSchema`, um schema zod com o campo obrigatório `titulo` (string).
**Resultado:** `npm test` passou (2 testes) e `npm run typecheck` passou.
**O que ficou de fora de propósito:** `id`, `descricao`, título vazio e o tipo TypeScript `Opcao`. Nenhum teste pede isso ainda; entram nos próximos ciclos.
**Dúvidas para a pessoa:** `descricao` será opcional? (sugestão: sim). O teste não foi alterado.
