# Ciclo 041: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/tools/ask-decision.ts` | A resposta `needs_explanation` não diz ao agente o que fazer em seguida. | Incluir uma instrução curta ("prepare uma explicação e chame show_explanation") quando o T10 existir. |

Verificado: "Não sei" não exige campos nem grava ADR, o servidor local fecha do mesmo jeito, `npm test` (42) e `npm run typecheck` passam.

**Casos de borda sem teste:** "não sei" com opção e motivo preenchidos (o motivo é ignorado).
