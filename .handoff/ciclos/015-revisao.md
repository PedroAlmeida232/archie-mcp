# Ciclo 015: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/core/opcao.ts:4`, `src/core/tradeoff.ts:5`, `src/core/resposta.ts:7` | O `id` da opção passa por `trim()`, mas `opcaoId` no `TradeOff` e na `Resposta` não. Ids com espaços nas pontas deixam de casar. | Ciclo próprio para alinhar os três (pendente desde a revisão 012). |

Verificado: nenhum código alterado, `npm test` (16) e `npm run typecheck` passam. Com isso o T05 está concluído e o M1 fica só com o T06 (serialização JSON).

**Casos de borda sem teste:** `opcaoId` com espaços, trade-off órfão.
