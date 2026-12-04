# Ciclo 039: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/web.ts:26` | `void tratar(req, res)`: se o `tratar` assíncrono lançar, a promessa rejeitada fica sem tratamento e a requisição fica pendurada. | Responder 500 no `catch`, junto do ciclo 040, que tem o primeiro `tratar` real. |

Verificado: a checagem do token continua antes do `tratar` (o teste confere que a requisição sem token não chega nele), `npm test` (40) e `npm run typecheck` passam.

**Casos de borda sem teste:** `tratar` que lança.
