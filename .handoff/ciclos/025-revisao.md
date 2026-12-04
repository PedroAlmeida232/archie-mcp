# Ciclo 025: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `test/core/decisao.test.ts` | Três ciclos seguidos editaram os mesmos exemplos copiados em vários arquivos (já apontado na revisão 023). | Próximo ciclo de teste começa extraindo `decisaoValida()` para `test/fixtures.ts`. |
| sugestão | `src/core/decisao.ts:7` | `pergunta` continua aceitando vazio, ao contrário dos outros textos. | Ciclo próprio. |
| sugestão | `src/tools/ask-decision.ts` | Os campos novos não têm `describe()` no schema; o agente vê só os nomes na listagem da ferramenta. | Descrever cada campo quando a ferramenta ficar pronta (T09). |

Verificado: código mínimo, teste inalterado, `npm test` (26) e `npm run typecheck` passam. Com os ciclos 023 a 025, a entrada da `ask_decision` cobre o que o README lista: contexto, opções, prós e contras (`tradeoffs`), recomendação e pergunta de reflexão. O **T36 está concluído**.

**Casos de borda sem teste:** `pergunta` vazia, descrições dos campos.
