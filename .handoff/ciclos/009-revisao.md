# Ciclo 009: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| bloqueia o ciclo 010 | `src/core/decisao.ts:8` | Com `tradeoffs` obrigatório, o teste do ciclo 008 ("menos de duas opções") passa por falta de `tradeoffs`, e não por ter 1 opção: ficou vazio. | Ciclo 010: `tradeoffs` com padrão `[]`; depois conferir removendo `.min(2)` que o teste 008 volta a falhar. |
| deveria corrigir | `src/core/decisao.ts:5` | Pergunta vazia é aceita. | Ciclo próprio. |
| sugestão | `src/core/decisao.ts` | `opcaoId` de trade-off pode apontar para opção inexistente. | T05/T04 ou ciclo dedicado. |

Verificado: teste inalterado, `npm test` (10) e `npm run typecheck` passam.

**Casos de borda sem teste:** decisão sem trade-offs, pergunta vazia, `opcaoId` inexistente.
