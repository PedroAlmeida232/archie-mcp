# Ciclo 034: código

**Arquivos alterados:** `src/pages.ts`
**O que foi implementado:** função `e()` que troca `& < > " '` pelas entidades HTML, aplicada a cada valor vindo da decisão: pergunta (no `<title>` e no `<h1>`), contexto, recomendação, títulos, descrições, prós, contras e pergunta de reflexão. O `&` é trocado primeiro, para não escapar duas vezes.
**Resultado:** `npm test` passou (35 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** CSP.
**Dúvidas para a pessoa:** nenhuma.
