# Ciclo 002: teste

**Comportamento (backlog T01, segunda metade):** uma opção válida é aceita e mantém `id`, `titulo` e `descricao`.
**Arquivo do teste:** `test/core/opcao.test.ts`
**Nome do teste:** `Opcao > aceita uma opção válida e mantém id, título e descrição`
**Por que falha hoje:** `AssertionError: expected { titulo: 'Arquivo JSON' } to deeply equal { id: 'a', ... }`. O schema aceita a entrada, mas descarta `id` e `descricao` (achado da revisão 001).
**Fora do escopo deste ciclo:** título vazio ou em branco, `id` e `descricao` ausentes, tipo `Opcao`.
**Dúvidas para a pessoa:** `descricao` fica opcional? Este teste a envia, então não decide isso. Sugestão: opcional, com teste próprio no ciclo seguinte.
