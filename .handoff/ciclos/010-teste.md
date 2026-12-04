# Ciclo 010: teste

**Comportamento (revisão 009, T03):** uma decisão sem `tradeoffs` é válida e assume lista vazia.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > aceita uma decisão sem trade-offs e assume lista vazia`
**Por que falhava:** `AssertionError: expected false to be true`. `tradeoffs` era obrigatório.
**Fora do escopo deste ciclo:** pergunta vazia, `opcaoId` inexistente, ids únicos.
**Dúvidas para a pessoa:** nenhuma.
