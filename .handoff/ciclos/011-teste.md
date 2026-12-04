# Ciclo 011: teste

**Comportamento (revisão 010, T03):** a pergunta da decisão não pode ser vazia nem só espaços.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > rejeita uma decisão com pergunta vazia ou só com espaços`
**Por que falhava:** `AssertionError: expected true to be false`. O schema aceitava `""` e `"   "`.
**Fora do escopo deste ciclo:** ids únicos (ciclo 012), `opcaoId` inexistente.
**Dúvidas para a pessoa:** nenhuma.
