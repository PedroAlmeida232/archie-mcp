# Ciclo 010: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/decisao.ts:7` | Pergunta vazia ainda é aceita. | Ciclo 011: `pergunta` com trim e no mínimo 1 caractere (e possível extração do `TextoNaoVazio`, já usado 3 vezes). |
| sugestão | `src/core/decisao.ts` | `tradeoffs[].opcaoId` pode apontar para opção que não existe. | Regra entre campos; tratar após o T04. |
| sugestão | `src/core/decisao.ts` | Falta o tipo `Decisao`. | Exportar quando o store (T06/M3) precisar. |

Verificado: teste inalterado, `npm test` (11) e `npm run typecheck` passam. O teste do ciclo 008 voltou a ser significativo (conferido por mutação).

**Casos de borda sem teste:** pergunta vazia, `opcaoId` inexistente, ids repetidos (T04).
