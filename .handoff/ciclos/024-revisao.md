# Ciclo 024: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/core/decisao.ts:25` | A checagem da recomendação é a mesma da `Resposta` (`criarRespostaSchema`). | Extrair um helper se aparecer um terceiro uso. |

Verificado: código mínimo, teste inalterado, `npm test` (25) e `npm run typecheck` passam.

**Casos de borda sem teste:** recomendação com espaços nas pontas (o `trim()` já cobre).
