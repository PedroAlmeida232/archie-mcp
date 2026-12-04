# Ciclo 009: código

**Arquivos alterados:** `src/core/decisao.ts`
**O que foi implementado:** `superRefine` no `DecisaoSchema`: para cada opção, exige um trade-off com o mesmo `opcaoId` e ao menos uma desvantagem. Uma opção sem nenhum trade-off também cai nessa regra. A mensagem de erro nomeia a opção.
**Resultado:** `npm test` passou (10 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** trade-off órfão (aponta para opção inexistente), contra com texto vazio, teste da mensagem de erro.
**Dúvidas para a pessoa:** nenhuma.
