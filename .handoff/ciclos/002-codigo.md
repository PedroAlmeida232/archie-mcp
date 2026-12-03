# Ciclo 002: código

**Arquivos alterados:** `src/core/opcao.ts`
**O que foi implementado:** `OpcaoSchema` passou a ter `id`, `titulo` e `descricao` (todos string), então uma opção válida mantém os três campos.
**Resultado:** `npm test` passou (3 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** `descricao` opcional (nenhum teste pede; hoje ela é obrigatória), título vazio ou em branco, tipo `Opcao`.
**Dúvidas para a pessoa:** confirmar `descricao` opcional. Se sim, o próximo ciclo é um teste "aceita opção sem descrição".
