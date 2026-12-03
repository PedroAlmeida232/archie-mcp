# Ciclo 001: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/opcao.ts:4` | `id` e `descricao` são descartados em silêncio: `{id:"a",titulo:"x",descricao:"d"}` devolve `{titulo:"x"}`. Quem usar o schema perde dados sem aviso. | Próximo ciclo: teste de que uma opção válida mantém `id` e `descricao`. |
| deveria corrigir | `src/core/opcao.ts:4` | Título vazio (`""`) e só com espaços (`"   "`) são aceitos. | Ciclo próprio: teste que rejeita título vazio/em branco (`.trim().min(1)`). |
| sugestão | `src/core/opcao.ts` | Falta exportar o tipo `Opcao` (`z.infer`). | Adicionar quando algum teste ou o código de `Decisao` precisar. |
| sugestão | `test/core/opcao.test.ts` | Só há o caso de rejeição; nenhum teste de entrada válida. Um schema que rejeita tudo passaria. | O próximo teste (aceitar opção válida) resolve. |

Verificado no diff: o código é o mínimo para o teste, o teste não foi alterado, `npm test` e `npm run typecheck` passam. Os pontos acima foram confirmados rodando o schema com entradas de teste (arquivo temporário, removido).

**Casos de borda sem teste:** título vazio, título só com espaços, `id` ausente, `descricao` ausente.
