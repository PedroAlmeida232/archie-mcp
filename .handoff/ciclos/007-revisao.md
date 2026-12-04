# Ciclo 007: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/core/tradeoff.ts:3` | A constante `Item` repete a regra de texto não vazio do `titulo` em `opcao.ts`. | Extrair um `TextoNaoVazio` compartilhado se uma terceira ocorrência aparecer (provável em `Decisao`/`Resposta`). |
| sugestão | `src/core/tradeoff.ts:8` | `opcaoId` vazio é aceito. | Tratar junto do T04/T05 (ids). |
| sugestão | `src/core/tradeoff.ts` | Falta o tipo `TradeOff`. | Exportar quando `Decisao` precisar. |

Verificado: teste inalterado, `npm test` (8) e `npm run typecheck` passam. O `trim()` também normaliza os itens aceitos (`" x "` vira `"x"`), igual ao título da opção.
O T02 está concluído.

**Casos de borda sem teste:** `opcaoId` vazio, lista com item válido e item vazio misturados (coberto indiretamente).
