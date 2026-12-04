# Ciclo 049: teste

**Comportamento (T11):** dentro do projeto, depois do build, `npx archie-mcp` sobe o servidor por stdio e lista as duas ferramentas (`ask_decision` e `show_explanation`).
**Arquivo do teste:** `test/stdio.test.ts`
**Nome do teste:** `Servidor MCP via stdio > npx archie-mcp, dentro do projeto, sobe o servidor por stdio`
**Por que falha hoje:** **não falha.** O shebang do ciclo 048 já resolve, e o `npm` liga o `bin` do `package.json` e marca o arquivo como executável. O teste entra como proteção, como nos ciclos 008, 015, 031 e 047. Para conferir que ele pega a regressão, tirei o shebang do `src/index.ts` à mão: o teste ficou vermelho (`MCP error -32000: Connection closed`, porque o `sh` tenta rodar o JavaScript). Depois voltei o código. O teste do ciclo 048 só olha o texto; este prova que o binário roda de verdade.
**Fora do escopo deste ciclo:** publicar no npm e instruções de instalação no README.
**Dúvidas para a pessoa:** nenhuma.
