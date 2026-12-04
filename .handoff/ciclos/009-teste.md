# Ciclo 009: teste

**Comportamento (revisão 008, T03):** uma decisão válida é aceita e mantém opções (com `descricao` opcional) e trade-offs.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > aceita uma decisão válida e mantém opções e trade-offs`
**Por que falhava:** `AssertionError: expected { …(2) } to deeply equal { …(3) }`. Os `tradeoffs` eram descartados.
**Fora do escopo deste ciclo:** decisão sem trade-offs, pergunta vazia, ids únicos (T04), `opcaoId` inexistente.
**Dúvidas para a pessoa:** nenhuma.
