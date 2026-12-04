# Ciclo 046: código

**Arquivos alterados:** `src/tools/fluxo.ts` (era `ask-decision.ts`), `src/tools/ask-decision.ts`, `src/tools/show-explanation.ts` (novo), `src/server.ts`
**O que foi implementado:** o fluxo de abrir a página, esperar, gravar o ADR e devolver saiu da ferramenta e virou `criarFluxoDeDecisao(dependencias)`, em `fluxo.ts`, que aceita uma explicação opcional e a repassa para a `paginaDecisao`. O `ask_decision` chama o fluxo só com a decisão. O novo `show_explanation` tem entrada `{ decisao: DecisaoSchema, explicacao: ExplicacaoSchema }` e chama o fluxo com as duas. O `criarServidor` cria um fluxo só e o entrega às duas ferramentas, que assim compartilham o mesmo store de pendentes.
**Resultado:** `npm test` passou (47 testes) e `npm run typecheck` passou. O teste não foi alterado. Os testes do `ask_decision` passaram sem mudança depois da extração.
**O que ficou de fora de propósito:** guardar a explicação no ADR.
**Dúvidas para a pessoa:** nenhuma.
