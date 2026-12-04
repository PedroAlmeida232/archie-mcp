# Ciclo 006: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/tradeoff.ts:5-6` | Itens vazios são aceitos: `vantagens: [""]` passa e conta como "ao menos uma vantagem", burlando a regra do T02. Confirmado rodando o schema. | Ciclo 007: teste que rejeita item vazio ou em branco nas listas. |
| sugestão | `src/core/tradeoff.ts` | `opcaoId` vazio é aceito. | Tratar junto do T04/T05 (ids). |
| sugestão | `src/core/tradeoff.ts` | Falta o tipo `TradeOff`. | Exportar quando `Decisao` precisar. |

Verificado: código mínimo, teste inalterado, `npm test` (7) e `npm run typecheck` passam. Só desvantagens também é aceito e devolve `vantagens: []` (comportamento coerente, sem teste próprio).

**Casos de borda sem teste:** só desvantagens, itens vazios, `opcaoId` vazio.
