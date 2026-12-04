# Ciclo 037: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/adr.ts` | Um título só com símbolos gera `0001-.md`. | Usar `decisao` como fallback quando o slug ficar vazio. |
| sugestão | `src/adr.ts` | Uma pergunta muito longa gera um nome de arquivo enorme. | Cortar em uns 60 caracteres. |

Verificado: o slug só tem `[a-z0-9-]`, então não há como escapar da pasta (`../`), `npm test` (38) e `npm run typecheck` passam.

**Casos de borda sem teste:** slug vazio, título longo.
