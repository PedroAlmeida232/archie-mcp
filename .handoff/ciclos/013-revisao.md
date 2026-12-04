# Ciclo 013: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/resposta.ts:10` | O README diz que a justificativa é obrigatória ("o coração do projeto"), mas `motivo: ""` é aceito. | Próximo ciclo: rejeitar motivo vazio ou só com espaços. |
| deveria corrigir | `src/core/resposta.ts` | Falta o teste de resposta válida; um schema que rejeita tudo passaria. | Próximo ciclo, fechando o T05. |
| sugestão | `src/core/resposta.ts:3` | O parâmetro é um tipo estrutural mínimo, não a `Decisao` validada; aceita uma decisão que não passou pelo `DecisaoSchema`. | Exportar o tipo `Decisao` quando as ferramentas MCP (T08/T09) usarem esta função. |
| sugestão | `src/core/resposta.ts:7` | `opcaoId` não passa por `trim()`, ao contrário do `id` da opção (ciclo 012). | Alinhar junto com o `opcaoId` do `TradeOff`. |

Verificado: código mínimo, teste inalterado, `npm test` (14) e `npm run typecheck` passam. T05 iniciado, não concluído.

**Casos de borda sem teste:** resposta válida, motivo vazio, `opcaoId` com espaços.
