# Ciclo 024: código

**Arquivos alterados:** `src/core/decisao.ts`
**O que foi implementado:** campo `recomendacao: z.string().trim().min(1)` e, no `superRefine`, um erro "a recomendação \"c\" não é uma das opções" quando o id não está entre as opções.
**Resultado:** `npm test` passou (25 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** justificativa da recomendação.
**Dúvidas para a pessoa:** a mesma do 024-teste.
