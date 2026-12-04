# Ciclo 026: código

**Arquivos alterados:** `src/store.ts` (novo), `src/core/resposta.ts` (exporta o tipo `Resposta`)
**O que foi implementado:** `criarStore()` guarda num `Map` a decisão e a função que cumpre a promessa, indexadas por um `randomUUID()`. `resolver` chama essa função.
**Resultado:** `npm test` passou (27 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** erro para id inexistente, remover a pendente depois de resolvida, buscar a decisão.
**Dúvidas para a pessoa:** nenhuma.
