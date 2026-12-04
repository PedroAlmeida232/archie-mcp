# Ciclo 005: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/tradeoff.ts:5-6` | As duas listas são obrigatórias; um trade-off só com vantagens exige `desvantagens: []`. | Teste "aceita trade-off só com vantagens" e padrão `[]`. |
| deveria corrigir | `src/core/tradeoff.ts:5` | Falta o teste de trade-off válido; um schema que rejeita tudo passaria. | Próximo ciclo. |
| sugestão | `src/core/tradeoff.ts:5-6` | Itens vazios (`""`) nas listas são aceitos. | Ciclo próprio. |
| sugestão | `src/core/tradeoff.ts` | `refine` sobre `object` impede usar `.extend()` depois. | Atenção ao compor com `Decisao` (T03). |

Verificado: código mínimo, teste inalterado, `npm test` (6) e `npm run typecheck` passam.

**Casos de borda sem teste:** só vantagens, só desvantagens, itens vazios, `opcaoId` vazio.
