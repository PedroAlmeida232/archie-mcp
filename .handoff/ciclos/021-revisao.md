# Ciclo 021: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/tools/ask-decision.ts:10` | A resposta provisória como erro é a escolha segura: um agente que chamar a ferramenta agora não segue achando que houve decisão. | Manter até o T09. |
| sugestão | `test/server.test.ts:16` | O primeiro teste ficou com o corpo antigo (cria o par à mão) em vez de usar `conectar()`. | Unificar quando o arquivo crescer. |

Verificado: os testes antigos alterados estão justificados no 021-teste, `npm test` (22) e `npm run typecheck` passam.

**Casos de borda sem teste:** chamada da ferramenta (ciclo 022).
