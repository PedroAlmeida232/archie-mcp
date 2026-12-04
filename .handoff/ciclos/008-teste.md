# Ciclo 008: teste

**Comportamento (backlog T03):** uma decisão precisa de duas ou mais opções.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > rejeita uma decisão com menos de duas opções`
**Por que falhava:** `Cannot find module '../../src/core/decisao.js'` (vermelho esperado para módulo novo).
**Contrato que o teste fixa:** `src/core/decisao.ts` exporta `DecisaoSchema` com `pergunta` e `opcoes`.
**Fora do escopo deste ciclo:** aceitar decisão válida, `tradeoffs`, pergunta vazia, ids únicos (T04).
**Dúvidas para a pessoa:** nenhuma.
