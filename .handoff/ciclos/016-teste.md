# Ciclo 016: teste

**Comportamento:** o `opcaoId` de um trade-off recebe o mesmo tratamento do `id` da opção; `" a "` casa com a opção `"a"` e é devolvido como `"a"`. Pendência das revisões 012 e 015.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > reconhece o trade-off cujo opcaoId tem espaços nas pontas`
**Por que falha hoje:** `AssertionError: expected false to be true`. O `opcaoId` não passa por `trim()`, então a opção `"a"` fica sem contra e a regra do ciclo 009 rejeita a decisão.
**Fora do escopo deste ciclo:** `opcaoId` da `Resposta` (ciclo 017), trade-off órfão.
**Dúvidas para a pessoa:** nenhuma.
