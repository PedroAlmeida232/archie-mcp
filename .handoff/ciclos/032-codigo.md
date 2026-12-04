# Ciclo 032: código

**Arquivos alterados:** `src/pages.ts` (novo)
**O que foi implementado:** `paginaDecisao` monta o HTML com template strings: título, contexto, uma `<section>` por opção com listas de prós e contras (juntando os trade-offs daquela opção), e a pergunta de reflexão em destaque. Sem framework e sem CSS, como pede o README.
**Resultado:** `npm test` passou (33 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** escape de HTML (o texto vai cru; ciclo 034), recomendação, formulário.
**Dúvidas para a pessoa:** nenhuma.
