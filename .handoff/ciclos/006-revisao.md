# Ciclo 006: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/core/tradeoff.ts:6-7` | Itens vazios (`""`) continuam aceitos, então `{ vantagens: [""] }` passa na regra "ao menos uma vantagem ou desvantagem". | Ciclo próprio com `z.string().trim().min(1)` nos itens. |
| sugestão | `src/core/tradeoff.ts:5` | `opcaoId` vazio é aceito. | Cobrir junto com a ligação a uma `Opcao` existente (T03/T04). |

Verificado: código mínimo (só os dois `.default([])`), teste inalterado, `npm test` (7) e `npm run typecheck` passam. Conferido à parte que `{ opcaoId: "a" }` sem listas continua rejeitado, porque o `refine` roda após os padrões. Com isso o T02 está concluído.

**Casos de borda sem teste:** itens vazios nas listas, `opcaoId` vazio, tipos errados.
