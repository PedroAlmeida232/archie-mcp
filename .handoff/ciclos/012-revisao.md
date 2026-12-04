# Ciclo 012: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/decisao.ts` | Um trade-off com `opcaoId` que não existe nas opções é aceito (confirmado rodando o schema com `opcaoId: "zzz"`). | Ciclo 013: rejeitar trade-off que aponta para opção inexistente. |
| sugestão | `src/core/opcao.ts` | `id` vazio isolado é aceito; dois ids vazios já são barrados pela unicidade. | Ciclo próprio, junto da extração do `TextoNaoVazio`. |
| sugestão | `src/core/decisao.ts` | Comparação de ids é sensível a maiúsculas (`"A"` e `"a"` valem como diferentes). | Decidir com a pessoa se isso importa para as respostas por DM. |

Verificado: teste inalterado, `npm test` (13) e `npm run typecheck` passam. O T04 está concluído, e o T03 também.

**Casos de borda sem teste:** `opcaoId` inexistente, `id` vazio, ids que diferem só por maiúsculas.
