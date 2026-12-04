# Ciclo 010: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/core/decisao.ts:13` | A mensagem não diz qual id repetiu; com muitas opções, o agente teria de procurar. | Incluir o id quando os erros forem devolvidos ao agente (T08). |
| sugestão | `src/core/opcao.ts:4` | `id` vazio ainda é aceito; duas opções com `""` caem nesta regra, mas uma só passa. | Ciclo próprio com `min(1)` no `id`. |
| sugestão | `src/core/decisao.ts` | Trade-off apontando para opção inexistente segue aceito. | Ciclo próprio antes do T05. |

Verificado: código mínimo, teste inalterado, ciclos anteriores verdes, `npm test` (11) e `npm run typecheck` passam. Com isso o T04 está concluído.

**Casos de borda sem teste:** `id` vazio, trade-off órfão, ids com diferença só de caixa.
