# Ciclo 017: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/core/resposta.ts:3` | A função confia que a decisão já passou pelo `DecisaoSchema`; uma decisão crua com `id: " a "` não casaria. | Tipar o parâmetro com a `Decisao` validada quando as ferramentas MCP (T08/T09) usarem a função. |

Verificado: código mínimo, teste inalterado, `npm test` (18) e `npm run typecheck` passam. `id`, `opcaoId` do `TradeOff` e `opcaoId` da `Resposta` agora têm o mesmo tratamento.

**Casos de borda sem teste:** decisão não validada.
