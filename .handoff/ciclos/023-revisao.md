# Ciclo 023: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `test/core/*.test.ts` | A mesma decisão de exemplo está copiada em vários arquivos; cada campo novo obriga a editar todos. | Extrair um `decisaoValida()` em `test/fixtures.ts` antes do próximo campo obrigatório. |
| sugestão | `src/core/decisao.ts:6` | `pergunta` aceita vazio e `contexto` não; a diferença não é proposital. | Alinhar em ciclo próprio. |

Verificado: a alteração dos exemplos antigos está justificada no 023-teste, `npm test` (24) e `npm run typecheck` passam.

**Casos de borda sem teste:** `pergunta` vazia.
