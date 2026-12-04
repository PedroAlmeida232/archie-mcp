# Ciclo 016: código

**Arquivos alterados:** `src/core/tradeoff.ts`
**O que foi implementado:** `opcaoId` passa a ser `z.string().trim().min(1)`, igual ao `id` da `Opcao`. O `min(1)` vem junto para manter os dois campos com a mesma regra.
**Resultado:** `npm test` passou (17 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** `opcaoId` da `Resposta`, trade-off órfão.
**Dúvidas para a pessoa:** nenhuma.
