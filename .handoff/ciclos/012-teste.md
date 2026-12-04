# Ciclo 012: teste

**Comportamento (backlog T01/T04):** o `id` de uma opção não pode ser vazio nem só espaços. Apontado nas revisões 004 e 010: com ids vazios, uma única opção com `""` passa pela regra de ids únicos.
**Arquivo do teste:** `test/core/opcao.test.ts`
**Nome do teste:** `Opcao > rejeita uma opção com id vazio ou só com espaços`
**Por que falha hoje:** `AssertionError: expected true to be false`. O `id` é `z.string()` sem restrição.
**Fora do escopo deste ciclo:** `opcaoId` vazio no `TradeOff` (um trade-off com `opcaoId` vazio não cobre nenhuma opção válida, então a regra do contra já o deixa sem efeito).
**Dúvidas para a pessoa:** nenhuma.
