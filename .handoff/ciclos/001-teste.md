# Ciclo 001: teste

**Comportamento (do backlog, T01):** uma `Opcao` precisa ter título; sem título ela é rejeitada.
**Arquivo do teste:** `test/core/opcao.test.ts`
**Nome do teste:** `Opcao > rejeita uma opção sem título`
**Por que falha hoje:** `Error: Cannot find module '../../src/core/opcao.js'`. O módulo `src/core/opcao.ts` ainda não existe. Por ser o primeiro teste de um módulo novo, esta é a falha esperada (vermelho).
**Contrato que o teste fixa:** `src/core/opcao.ts` exporta `OpcaoSchema` (schema zod) com `safeParse`, e uma entrada com `id` e `descricao` mas sem `titulo` dá `success === false`.
**Fora do escopo deste ciclo:** aceitar opção válida (próximo ciclo), título vazio, tipos dos campos, `Opcao` como tipo TypeScript.
**Dúvidas para a pessoa:** o campo se chama `titulo` (em português, como o resto do projeto). `descricao` é obrigatória ou opcional? Este teste não decide isso.
