# Ciclo 019: teste

**Comportamento (backlog T07):** um cliente MCP de teste conecta ao servidor do archie-mcp, reconhece o nome `archie-mcp` e consegue listar as ferramentas (ainda nenhuma).
**Arquivo do teste:** `test/server.test.ts`
**Nome do teste:** `Servidor MCP > um cliente de teste conecta e lista as ferramentas`
**Por que falha hoje:** `Cannot find module '../src/server.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo).
**Contrato que o teste fixa:** `src/server.ts` exporta `criarServidor()`, que devolve um servidor MCP do SDK oficial pronto para `connect(transporte)`. O teste usa o `InMemoryTransport` do SDK: verifica o protocolo sem abrir processo. O stdio de verdade fica no ciclo 020.
**Fora do escopo deste ciclo:** transporte stdio, ferramentas (T08 em diante).
**Dúvidas para a pessoa:** nenhuma.
