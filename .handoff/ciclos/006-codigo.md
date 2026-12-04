# Ciclo 006: código

**Arquivos alterados:** `src/core/tradeoff.ts`
**O que foi implementado:** `vantagens` e `desvantagens` ganharam `.default([])`. O `refine` roda depois dos padrões, então um trade-off sem nenhuma das listas continua rejeitado.
**Resultado:** `npm test` passou (7 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** itens vazios nas listas, `opcaoId` vazio, tipo `TradeOff` exportado.
**Dúvidas para a pessoa:** nenhuma.
