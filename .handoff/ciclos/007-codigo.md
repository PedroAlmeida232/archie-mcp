# Ciclo 007: código

**Arquivos alterados:** `src/core/tradeoff.ts`
**O que foi implementado:** os itens das listas usam `z.string().trim().min(1)`. Itens vazios e em branco são rejeitados, e a regra de ao menos um item no total passa a valer de verdade.
**Resultado:** `npm test` passou (8 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** `opcaoId` vazio, tipo `TradeOff`.
**Dúvidas para a pessoa:** nenhuma.
