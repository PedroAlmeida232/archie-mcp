# Ciclo 045: código

**Arquivos alterados:** `src/pages.ts`
**O que foi implementado:** `paginaDecisao` aceita `explicacao`. A função `secaoExplicacao` monta os conceitos numa lista de definições (`<dl>`), as diferenças e a relação com o projeto em parágrafos, e o diagrama num `<pre class="mermaid">`, tudo passando pelo `e()`. A seção entra logo depois do contexto, antes da recomendação e das opções.
**Resultado:** `npm test` passou (46 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** desenhar o Mermaid.
**Dúvidas para a pessoa:** nenhuma.
