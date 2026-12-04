# Ciclo 046: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/tools/fluxo.ts` | A resposta `needs_explanation` ainda não diz ao agente para chamar `show_explanation` (revisão 041). Agora que a ferramenta existe, vale incluir. | Ciclo próprio: `{ status: "needs_explanation", proximoPasso: "..." }`. |
| sugestão | `src/adr.ts` | O ADR não registra que a pessoa pediu explicação antes de decidir. É um dado útil para quem está aprendendo. | Linha "Decidida depois de explicação" no ADR, num ciclo próprio. |

Verificado: a extração não mudou o comportamento do `ask_decision` (os 4 testes de ponta a ponta continuaram verdes), `npm test` (47) e `npm run typecheck` passam.

**Casos de borda sem teste:** "Não sei" de novo depois da explicação (devolve `needs_explanation` outra vez, pelo mesmo fluxo).
