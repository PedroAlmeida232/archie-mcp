# Ciclo 022: código

**Arquivos alterados:** `src/tools/ask-decision.ts`, `src/core/decisao.ts`
**O que foi implementado:** `ask_decision` passa a ter `inputSchema: DecisaoSchema`. O próprio SDK valida a entrada e devolve `isError` com as mensagens do zod. O `.min(2)` das opções ganhou mensagem em português ("a decisão precisa de pelo menos duas opções"); a mensagem do contra já existia (ciclo 009).
**Resultado:** `npm test` passou (23 testes) e `npm run typecheck` passou. O teste não foi alterado. Conferido à parte que o `inputSchema` publicado na listagem traz `minItems: 2` e os campos obrigatórios. Exemplo de erro devolvido: `Input validation error: Invalid arguments for tool ask_decision: a decisão precisa de pelo menos duas opções at opcoes`.
**O que ficou de fora de propósito:** resposta para entrada válida (continua "ainda não está implementada").
**Dúvidas para a pessoa:** nenhuma.
