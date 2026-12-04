# Ciclo 004: código

**Arquivos alterados:** `src/core/opcao.ts`
**O que foi implementado:** `titulo` agora é `z.string().trim().min(1)`: vazio e só espaços são rejeitados.
**Resultado:** `npm test` passou (5 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** `id` vazio, descrição vazia, tipo `Opcao`.
**Observação:** o `trim()` também remove espaços das pontas do título aceito (`" x "` vira `"x"`). Nenhum teste cobre isso ainda.
**Dúvidas para a pessoa:** nenhuma.
