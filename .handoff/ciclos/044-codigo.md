# Ciclo 044: código

**Arquivos alterados:** `src/core/explicacao.ts` (novo)
**O que foi implementado:** `ExplicacaoSchema` em zod. Todos os textos são `trim().min(1)`, e `conceitos` exige pelo menos um item, com mensagem em português. Também exporta o tipo `Explicacao`.
**Resultado:** `npm test` passou (45 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** validação do Mermaid.
**Dúvidas para a pessoa:** nenhuma.
