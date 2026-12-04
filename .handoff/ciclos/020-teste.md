# Ciclo 020: teste

**Comportamento (backlog T07):** o servidor compilado sobe como processo e conversa por stdio: um cliente MCP real (`StdioClientTransport`) conecta e lista as ferramentas.
**Arquivo do teste:** `test/stdio.test.ts`
**Nome do teste:** `Servidor MCP via stdio > o processo compilado sobe por stdio e responde à listagem de ferramentas`
**Por que falha hoje:** `McpError: MCP error -32000: Connection closed`. O `dist/index.js` só exporta `NAME` e termina, então o cliente perde a conexão.
**Como o teste roda:** o `beforeAll` compila com `npx tsc` para `dist/` (já no `.gitignore`) e o teste executa `node dist/index.js`. Isso testa o artefato que o agente vai rodar, sem depender de `tsx`. Custa cerca de 2 a 3 segundos por execução da suíte.
**Fora do escopo deste ciclo:** shebang e campo `bin` funcionando via `npx archie-mcp` (T11).
**Dúvidas para a pessoa:** o custo de compilar dentro do teste está ok? A alternativa é rodar o build no CI antes do `npm test`.
