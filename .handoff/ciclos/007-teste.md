# Ciclo 007: teste

**Comportamento (backlog T03):** uma decisão precisa de pelo menos duas opções (regra do README: "Pelo menos duas opções por decisão").
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > rejeita uma decisão com menos de duas opções`
**Por que falha hoje:** `Cannot find module '../../src/core/decisao.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo, como no ciclo 005).
**Contrato que o teste fixa:** `src/core/decisao.ts` exporta `DecisaoSchema` com os campos `pergunta`, `opcoes` (lista de `Opcao`) e `tradeoffs` (lista de `TradeOff`). O caso de teste é válido em tudo, menos na quantidade de opções, para que a rejeição venha só dessa regra.
**Fora do escopo deste ciclo:** aceitar decisão válida, ids repetidos (T04), trade-off apontando para opção inexistente, regra do README de "ao menos um contra real por opção".
**Dúvidas para a pessoa:** o README pede pelo menos um **contra** por opção, mas o T02 aceita trade-off só com vantagens. Essa regra deve entrar no `DecisaoSchema` (cada opção com ao menos uma desvantagem) em um ciclo próprio?
