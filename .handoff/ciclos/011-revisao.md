# Ciclo 011: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `opcao.ts:5`, `tradeoff.ts:3`, `decisao.ts:6` | `z.string().trim().min(1)` repetido em 3 arquivos. | Refatoração (sem mudar comportamento) extraindo `TextoNaoVazio` em `src/core/texto.ts`, com os testes atuais como rede de segurança. |
| sugestão | `src/core/decisao.ts` | Falta o tipo `Decisao`. | Exportar quando o store (M3) precisar. |

Verificado: teste inalterado, `npm test` (12) e `npm run typecheck` passam. A pergunta aceita é normalizada (`" x "` vira `"x"`).
