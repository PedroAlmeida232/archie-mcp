# Ciclo 039: código

**Arquivos alterados:** `src/web.ts`
**O que foi implementado:** `iniciarWeb` aceita `{ tratar }`; depois da checagem do token, chama `tratar(req, res)`. O padrão é responder 200, como antes. Exporta o tipo `Tratador`.
**Resultado:** `npm test` passou (40 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** tratamento de erro do `tratar`.
**Dúvidas para a pessoa:** nenhuma.
