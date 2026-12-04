# Ciclo 019: código

**Arquivos alterados:** `src/server.ts` (novo), `src/index.ts`
**O que foi implementado:** `criarServidor()` cria um `McpServer` com nome `archie-mcp` e a capacidade `tools` declarada. Sem declarar `tools`, o SDK não responde `tools/list` enquanto nenhuma ferramenta for registrada. A constante `NAME` foi para `server.ts` e o `index.ts` a reexporta, para que o `index.ts` possa importar o servidor no ciclo 020 sem import circular. O teste de fumaça continua igual e verde.
**Resultado:** `npm test` passou (20 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** stdio, versão lida do `package.json`.
**Dúvidas para a pessoa:** nenhuma.
