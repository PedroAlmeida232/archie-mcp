# Ciclo 035: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/pages.ts` | Sem CSS a página funciona, mas fica crua (fonte serifada, caixa de texto pequena). | Estilo mínimo embutido num ciclo próprio, antes de a página ir para uso real. |
| sugestão | `test/pages.test.ts` | O teste prende a ordem exata dos atributos (`name` antes de `required`), o que deixa a marcação rígida. | Trocar por checagens com `DOMParser`/regex por atributo se isso atrapalhar. |
| sugestão | `src/pages.ts` | O `formnovalidate` só desliga a validação no navegador; o servidor ainda precisa aceitar "não sei" sem motivo e recusar "decidir" sem motivo. | Testar no T09. |

Verificado: nenhuma opção vem marcada (decisão ativa da pessoa, como pede o README), o `acao` passa pelo `e()`, `npm test` (36) e `npm run typecheck` passam. Com isso o **T39 está concluído**.

**Casos de borda sem teste:** muitas opções, textos longos.
