# Ciclo 009: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/tradeoff.ts:6-7` | Um contra `""` satisfaz a regra do "contra real". | Ciclo próprio: itens das listas com `trim().min(1)` (já sugerido na revisão 006). |
| sugestão | `src/core/decisao.ts:11` | A mensagem de erro nomeia a opção, mas nenhum teste a fixa. | Fixar quando a ferramenta MCP devolver erros ao agente (T08). |
| sugestão | `src/core/decisao.ts:13` | A busca é O(opções × trade-offs); irrelevante para decisões com poucas opções. | Nada a fazer agora. |

Verificado: a regra fica no objeto `Decisao` e não impede o `TradeOff` de aceitar só vantagens (ciclo 006 continua verde); `npm test` (10) e `npm run typecheck` passam. O `superRefine` impede `.extend()` no `DecisaoSchema` (mesmo aviso da revisão 005); quem precisar estender deve partir de um objeto base.

**Casos de borda sem teste:** contra vazio, opção sem nenhum trade-off (coberto pelo código, sem teste próprio), trade-off órfão.
