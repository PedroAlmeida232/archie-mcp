# Ciclo 013: teste

**Comportamento (backlog T05):** uma resposta (opção escolhida + motivo) que aponta para uma opção que não existe na decisão é rejeitada.
**Arquivo do teste:** `test/core/resposta.test.ts`
**Nome do teste:** `Resposta > rejeita uma resposta que escolhe uma opção inexistente na decisão`
**Por que falha hoje:** `Cannot find module '../../src/core/resposta.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo).
**Contrato que o teste fixa:** `src/core/resposta.ts` exporta `criarRespostaSchema(decisao)`, que devolve um schema zod com `opcaoId` e `motivo`. A validação depende da decisão, por isso o schema é criado a partir dela e não é uma constante como os outros.
**Fora do escopo deste ciclo:** aceitar resposta válida, motivo obrigatório e não vazio (regra do README: "A justificativa é obrigatória"), tipo `Resposta` exportado.
**Dúvidas para a pessoa:** o nome `criarRespostaSchema` e o formato `{ opcaoId, motivo }` estão ok?
