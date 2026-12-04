# Ciclo 037: código

**Arquivos alterados:** `src/adr.ts`
**O que foi implementado:** `nomeDoArquivo(numero, titulo)` usa `normalize("NFD")` e remove as marcas de acento, passa para minúsculas, troca cada sequência fora de `[a-z0-9]` por `-` e tira os hífens das pontas.
**Resultado:** `npm test` passou (38 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** título vazio, limite de tamanho.
**Dúvidas para a pessoa:** nenhuma.
