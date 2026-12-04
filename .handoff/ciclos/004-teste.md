# Ciclo 004: teste

**Comportamento (revisão 001, T01):** o título da opção não pode ser vazio nem só espaços.
**Arquivo do teste:** `test/core/opcao.test.ts`
**Nome do teste:** `Opcao > rejeita uma opção com título vazio ou só com espaços`
**Por que falha hoje:** `AssertionError: expected true to be false`. O schema aceita `""` e `"   "`.
**Fora do escopo deste ciclo:** `id` vazio, descrição vazia, tipo `Opcao`.
**Dúvidas para a pessoa:** nenhuma.
