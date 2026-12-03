# Ciclo 003: teste

**Comportamento (decisão da pessoa, T01):** a `descricao` da opção é opcional; uma opção só com `id` e `titulo` é válida.
**Arquivo do teste:** `test/core/opcao.test.ts`
**Nome do teste:** `Opcao > aceita uma opção sem descrição`
**Por que falha hoje:** `AssertionError: expected false to be true`. O schema exige `descricao`.
**Fora do escopo deste ciclo:** título vazio ou em branco, `id` vazio, descrição vazia.
**Dúvidas para a pessoa:** nenhuma.
