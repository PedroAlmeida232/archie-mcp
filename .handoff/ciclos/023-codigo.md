# Ciclo 023: código

**Arquivos alterados:** `src/core/decisao.ts`
**O que foi implementado:** campo `contexto: z.string().trim().min(1)` no `DecisaoSchema`. Como a ferramenta `ask_decision` usa esse schema, o campo passa a ser exigido também na entrada da ferramenta.
**Resultado:** `npm test` passou (24 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** mensagem própria para contexto ausente.
**Dúvidas para a pessoa:** nenhuma.
