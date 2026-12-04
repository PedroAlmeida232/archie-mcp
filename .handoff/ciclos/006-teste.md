# Ciclo 006: teste

**Comportamento (revisão 005, T02):** um trade-off só com vantagens é válido, e as desvantagens ausentes viram lista vazia.
**Arquivo do teste:** `test/core/tradeoff.test.ts`
**Nome do teste:** `TradeOff > aceita um trade-off só com vantagens e assume desvantagens vazias`
**Por que falhava:** `AssertionError: expected false to be true`. As duas listas eram obrigatórias.
**Fora do escopo deste ciclo:** itens vazios nas listas, `opcaoId` vazio, tipo `TradeOff`.
**Dúvidas para a pessoa:** nenhuma.
