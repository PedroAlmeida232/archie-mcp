# Ciclo 013: código

**Arquivos alterados:** `src/core/resposta.ts` (novo)
**O que foi implementado:** `criarRespostaSchema(decisao)` monta um `z.object` com `opcaoId` (validado contra os ids das opções da decisão) e `motivo` (string). O parâmetro pede só `{ opcoes: { id }[] }`, o suficiente para o teste.
**Resultado:** `npm test` passou (14 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** motivo vazio, teste de resposta válida, tipo `Resposta`.
**Dúvidas para a pessoa:** nenhuma além da do 013-teste.
