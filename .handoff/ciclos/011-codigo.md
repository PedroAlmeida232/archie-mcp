# Ciclo 011: código

**Arquivos alterados:** `src/core/tradeoff.ts`
**O que foi implementado:** os itens de `vantagens` e `desvantagens` passam a ser `z.string().trim().min(1)`, o mesmo tratamento do título da `Opcao`.
**Resultado:** `npm test` passou (12 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** `opcaoId` vazio (ciclo 012 trata o `id` da opção).
**Dúvidas para a pessoa:** nenhuma.
