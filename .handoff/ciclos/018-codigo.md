# Ciclo 018: código

**Arquivos alterados:** `src/core/serializacao.ts` (novo), `src/core/decisao.ts` (exporta o tipo `Decisao`)
**O que foi implementado:** `salvarDecisao` usa `JSON.stringify` com indentação de 2 espaços (legível no git). `lerDecisao` faz `JSON.parse` e passa o resultado pelo `DecisaoSchema`, o que dá o tipo `Decisao` sem `as` e garante que nada inválido entra pela leitura.
**Resultado:** `npm test` passou (19 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** mensagem de erro própria para JSON inválido, versão do formato.
**Dúvidas para a pessoa:** nenhuma.
