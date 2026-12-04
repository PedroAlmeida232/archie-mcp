# Ciclo 017: código

**Arquivos alterados:** `src/core/resposta.ts`
**O que foi implementado:** `trim()` no `opcaoId` antes da checagem contra os ids da decisão.
**Resultado:** `npm test` passou (18 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** normalizar os ids da decisão recebida (ela deve chegar já validada pelo `DecisaoSchema`).
**Dúvidas para a pessoa:** nenhuma.
