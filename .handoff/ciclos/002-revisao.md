# Ciclo 002: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/opcao.ts:6` | `descricao` é obrigatória, mas a decisão da pessoa é que seja opcional. | Ciclo 003 (teste "aceita uma opção sem descrição"). |
| deveria corrigir | `src/core/opcao.ts:5` | Título vazio e em branco continuam aceitos (achado do ciclo 001). | Ciclo próprio depois do 003. |
| sugestão | `src/core/opcao.ts` | Falta o tipo `Opcao` (`z.infer`). | Adicionar quando `Decisao` precisar. |

Verificado: código mínimo para o teste, teste inalterado, `npm test` (3) e `npm run typecheck` passam.

**Casos de borda sem teste:** `id` vazio, `descricao` vazia, tipos errados em `id` e `descricao`.
