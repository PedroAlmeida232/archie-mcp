# Ciclo 048: teste

**Comportamento (T11):** `npm run build` gera `dist/index.js` começando com `#!/usr/bin/env node`, para o arquivo rodar como binário (`bin` do `package.json`) e não como script de shell.
**Arquivo do teste:** `test/stdio.test.ts`
**Nome do teste:** `Servidor MCP via stdio > o build gera dist/index.js com shebang do node, para rodar como binário`
**Por que falha hoje:** a primeira linha do arquivo compilado é o comentário `// Ponto de entrada do servidor MCP...`. Hoje `npx archie-mcp` dentro do repositório tenta rodar o arquivo com `sh` e quebra (`//: Permission denied`, `export: {: bad variable name`).
**Mudança no setup:** o `beforeAll` passa a rodar `npm run build` em vez de `npx tsc`, porque o T11 fala do build do projeto. Hoje os dois fazem a mesma coisa.
**Fora do escopo deste ciclo:** subir o servidor com `npx archie-mcp` (ciclo 049).
**Dúvidas para a pessoa:** nenhuma.
