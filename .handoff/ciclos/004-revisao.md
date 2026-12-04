# Ciclo 004: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/core/opcao.ts:5` | `trim()` altera o valor devolvido (`" x "` vira `"x"`). Provavelmente desejável, mas não está especificado nem testado. | Se a normalização importar, cobrir com teste próprio. |
| sugestão | `src/core/opcao.ts:4` | `id` vazio é aceito. | Cobrir quando `Decisao` exigir ids únicos (T04). |
| sugestão | `src/core/opcao.ts` | Falta o tipo `Opcao`. | Exportar quando `Decisao` precisar. |

Verificado: teste inalterado, `npm test` (5) e `npm run typecheck` passam. Com isso o T01 está concluído.

**Casos de borda sem teste:** `id` vazio, `descricao` vazia, tipos errados.
