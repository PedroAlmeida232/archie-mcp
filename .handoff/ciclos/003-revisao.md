# Ciclo 003: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/opcao.ts:5` | Título vazio e em branco continuam aceitos. | Ciclo 004. |
| sugestão | `src/core/opcao.ts` | Falta o tipo `Opcao` (`z.infer`). | Adicionar quando `Decisao` precisar. |

Verificado: mudança de uma linha, teste inalterado, `npm test` (4) e `npm run typecheck` passam.

**Casos de borda sem teste:** `id` vazio, `descricao` vazia, tipos errados em `id` e `descricao`.
