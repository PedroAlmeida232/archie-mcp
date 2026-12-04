# Ciclo 007: teste

**Comportamento (revisão 006, T02):** itens vazios ou só com espaços nas listas de vantagens e desvantagens são rejeitados (senão `[""]` burla a regra de ao menos um item).
**Arquivo do teste:** `test/core/tradeoff.test.ts`
**Nome do teste:** `TradeOff > rejeita itens vazios ou só com espaços nas vantagens e desvantagens`
**Por que falhava:** `AssertionError: expected true to be false`. O schema aceitava `""` e `"   "`.
**Fora do escopo deste ciclo:** `opcaoId` vazio, tipo `TradeOff`.
**Dúvidas para a pessoa:** nenhuma.
