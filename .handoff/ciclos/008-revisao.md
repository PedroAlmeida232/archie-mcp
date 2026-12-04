# Ciclo 008: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/decisao.ts:6` | `tradeoffs` enviados são descartados em silêncio (confirmado rodando o schema). | Ciclo 009: teste que mantém os trade-offs. |
| deveria corrigir | `src/core/decisao.ts:5` | Pergunta vazia é aceita (confirmado). | Ciclo próprio. |
| sugestão | `src/core/decisao.ts` | Falta teste de decisão válida; um schema que rejeita tudo passaria. | Coberto pelo ciclo 009. |
| sugestão | `src/core/decisao.ts` | Falta o tipo `Decisao`. | Exportar quando um teste ou o store precisar. |

Verificado: código mínimo, teste inalterado, `npm test` (9) e `npm run typecheck` passam.

**Casos de borda sem teste:** pergunta vazia, ids de opção repetidos (T04), `tradeoffs` com `opcaoId` inexistente.
