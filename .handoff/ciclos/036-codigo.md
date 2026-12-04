# Ciclo 036: código

**Arquivos alterados:** `src/adr.ts` (novo)
**O que foi implementado:** `gerarAdr` monta o markdown com template string. Cada opção vira uma linha "- Título: prós e contras separados por `;`." Os contras da opção escolhida viram a lista de consequências. O número é completado com zeros até 4 dígitos.
**Resultado:** `npm test` passou (37 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** escapar markdown no texto (o ADR é lido como texto, sem risco de execução), descrição da opção.
**Dúvidas para a pessoa:** nenhuma além da do 036-teste.
