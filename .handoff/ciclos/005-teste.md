# Ciclo 005: teste

**Comportamento (backlog T02):** um trade-off precisa ter ao menos uma vantagem ou uma desvantagem.
**Arquivo do teste:** `test/core/tradeoff.test.ts`
**Nome do teste:** `TradeOff > rejeita um trade-off sem nenhuma vantagem nem desvantagem`
**Por que falha hoje:** `Cannot find module '../../src/core/tradeoff.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo).
**Contrato que o teste fixa:** `src/core/tradeoff.ts` exporta `TradeOffSchema` com os campos `opcaoId`, `vantagens` (lista) e `desvantagens` (lista).
**Fora do escopo deste ciclo:** aceitar trade-off válido, itens vazios nas listas, ligação do `opcaoId` com uma `Opcao` existente (T05).
**Dúvidas para a pessoa:** os nomes `opcaoId`, `vantagens` e `desvantagens` estão ok? As listas podem ficar ausentes (só uma delas informada)?
