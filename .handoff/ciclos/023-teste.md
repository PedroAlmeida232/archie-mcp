# Ciclo 023: teste

**Comportamento (backlog T36, README "o contexto da decisão"):** uma decisão precisa de contexto; sem contexto, com contexto vazio ou só com espaços, é rejeitada.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > rejeita uma decisão sem contexto, com contexto vazio ou só com espaços`
**Por que falha hoje:** `AssertionError: expected true to be false`. O `DecisaoSchema` não conhece `contexto`. Os testes de decisão válida (008) e de serialização (018) também ficam vermelhos: o zod descarta o campo desconhecido e o `toEqual` acusa a diferença.
**Testes antigos alterados:** todos os exemplos de decisão em `decisao.test.ts`, `serializacao.test.ts` e `server.test.ts` ganharam `contexto`, para que cada teste de rejeição continue falhando só pelo motivo que ele descreve.
**Fora do escopo deste ciclo:** recomendação (024), pergunta de reflexão (025).
**Dúvidas para a pessoa:** nenhuma.
