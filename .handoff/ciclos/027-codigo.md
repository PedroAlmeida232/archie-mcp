# Ciclo 027: código

**Arquivos alterados:** `src/store.ts`
**O que foi implementado:** `resolver` lança `Error("decisão pendente não encontrada: <id>")` quando o id não está no `Map`, e remove a pendente antes de entregar a resposta. Assim a segunda resolução também cai no erro.
**Resultado:** `npm test` passou (28 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** classe de erro própria.
**Dúvidas para a pessoa:** nenhuma.
