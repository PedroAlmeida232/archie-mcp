# Ciclo 010: código

**Arquivos alterados:** `src/core/decisao.ts`
**O que foi implementado:** no mesmo `superRefine`, compara o total de ids com o total de ids distintos (`Set`) e registra um erro em `opcoes` quando há repetição.
**Resultado:** `npm test` passou (11 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** dizer qual id repetiu, `id` vazio, normalização de ids.
**Dúvidas para a pessoa:** nenhuma.
