# Ciclo 009: código

**Arquivos alterados:** `src/core/decisao.ts`
**O que foi implementado:** `tradeoffs: z.array(TradeOffSchema)` no `DecisaoSchema`.
**Resultado:** `npm test` passou (10 testes) e `npm run typecheck` passou. O teste não foi alterado.
**Efeito colateral:** `tradeoffs` ficou obrigatório, então o teste do ciclo 008 (sem `tradeoffs`) passou a rejeitar pelo motivo errado.
**O que ficou de fora de propósito:** `tradeoffs` opcional (ciclo 010), pergunta vazia, ids únicos.
**Dúvidas para a pessoa:** nenhuma.
