# Ciclo 043: código

**Arquivos alterados:** `src/tools/ask-decision.ts`
**O que foi implementado:** constante `CABECALHOS_PAGINA` com `content-type` e `content-security-policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'`, usada no GET e no 400. O `style-src 'unsafe-inline'` deixa espaço para um CSS embutido no futuro, e o `frame-ancestors 'none'` impede embutir a página em outro site.
**Resultado:** `npm test` passou (44 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** `Referrer-Policy` (a página não tem links externos).
**Dúvidas para a pessoa:** nenhuma.
