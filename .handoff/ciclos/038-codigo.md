# Ciclo 038: código

**Arquivos alterados:** `src/adr.ts`
**O que foi implementado:** `gravarAdr(pasta, { data, decisao, resposta })` faz `mkdir -p`, lê os nomes da pasta e pega o maior número com o padrão `^\d{4}-.*\.md$`. Depois grava `gerarAdr` com o próximo número, usando `flag: "wx"`, que falha em vez de sobrescrever se o arquivo já existir.
**Resultado:** `npm test` passou (39 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** nova tentativa com o número seguinte se o `wx` falhar.
**Dúvidas para a pessoa:** nenhuma.
