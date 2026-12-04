# Ciclo 020: código

**Arquivos alterados:** `src/index.ts`
**O que foi implementado:** quando o arquivo é executado diretamente, conecta o `criarServidor()` a um `StdioServerTransport`. A checagem compara o caminho real de `process.argv[1]` com o do próprio módulo (com `realpathSync`, para funcionar também pelo link simbólico que o `npm` cria em `bin`). Importar o módulo (como faz o teste de fumaça) não abre o stdio.
**Resultado:** `npm test` passou (21 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** shebang (T11), tratamento de sinal para encerrar limpo.
**Dúvidas para a pessoa:** nenhuma além da do 020-teste.
