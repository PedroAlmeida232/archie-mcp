# Ciclo 018: teste

**Comportamento (backlog T06):** uma decisão salva em JSON e lida de volta é igual à original.
**Arquivo do teste:** `test/core/serializacao.test.ts`
**Nome do teste:** `Serialização da decisão > uma decisão salva em JSON e lida de volta é igual à original`
**Por que falha hoje:** `Cannot find module '../../src/core/serializacao.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo).
**Contrato que o teste fixa:** `src/core/serializacao.ts` exporta `salvarDecisao(decisao)`, que devolve uma string, e `lerDecisao(json)`, que devolve a decisão. A decisão do teste inclui `descricao` opcional em uma opção e não em outra, para cobrir campo ausente na ida e na volta.
**Fora do escopo deste ciclo:** JSON inválido ou decisão inválida na leitura (erro claro), gravação em arquivo (T13).
**Dúvidas para a pessoa:** nenhuma.
