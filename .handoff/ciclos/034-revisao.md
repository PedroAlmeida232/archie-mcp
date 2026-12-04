# Ciclo 034: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/web.ts` | Escapar resolve o caso, mas uma segunda camada barata é o cabeçalho `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'` ao servir a página. | No T09, quando o `web.ts` passar a servir a `paginaDecisao`. |
| sugestão | `src/pages.ts` | Toda interpolação nova precisa lembrar do `e()`. | Manter a regra e checar nas revisões. |

Verificado: conferi uma a uma as interpolações de `pages.ts`; todas as que levam texto do agente passam pelo `e()`. As restantes juntam HTML já montado (`${opcoes}` e os `.map(...).join("")`). `npm test` (35) e `npm run typecheck` passam. O bloqueio da revisão 032 está resolvido.

**Casos de borda sem teste:** caracteres fora do ASCII (o `charset=utf-8` cobre).
