# Ciclo 010: código

**Arquivos alterados:** `src/core/decisao.ts`
**O que foi implementado:** `tradeoffs` ganhou `.default([])`.
**Resultado:** `npm test` passou (11 testes) e `npm run typecheck` passou. O teste não foi alterado.
**Conferência extra:** removendo `.min(2)` de propósito, o teste do ciclo 008 falha de novo (`rejeita uma decisão com menos de duas opções`); o `.min(2)` foi restaurado.
**O que ficou de fora de propósito:** pergunta vazia, `opcaoId` inexistente, ids únicos, tipo `Decisao`.
**Dúvidas para a pessoa:** nenhuma.
