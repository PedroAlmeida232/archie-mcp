# Ciclo 011: teste

**Comportamento (README, "contra real"):** vantagens e desvantagens vazias ou só com espaços são rejeitadas. Atende ao "deveria corrigir" da revisão 009: hoje `desvantagens: [""]` satisfaz a regra do contra por opção.
**Arquivo do teste:** `test/core/tradeoff.test.ts`
**Nome do teste:** `TradeOff > rejeita vantagem ou desvantagem vazia ou só com espaços`
**Por que falha hoje:** `AssertionError: expected true to be false`. Os itens das listas são `z.string()` sem restrição.
**Fora do escopo deste ciclo:** contra "genérico" (texto existente mas sem conteúdo útil); isso não cabe em validação de schema.
**Dúvidas para a pessoa:** nenhuma.
