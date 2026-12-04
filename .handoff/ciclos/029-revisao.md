# Ciclo 029: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/web.ts:12` | Qualquer requisição recebe 200, com ou sem token. | Ciclo 030. |
| sugestão | `src/web.ts:11` | Token aleatório antes do teste que o exige; a justificativa no 029-codigo é aceitável. | Ciclo 031. |

Verificado: ouve só em `127.0.0.1` (não em `0.0.0.0`), porta escolhida pelo sistema, `npm test` (30) e `npm run typecheck` passam.

**Casos de borda sem teste:** token ausente ou errado.
