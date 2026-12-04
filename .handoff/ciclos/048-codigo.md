# Ciclo 048: código

**Arquivos alterados:** `src/index.ts`.
**O que foi implementado:** a primeira linha do `src/index.ts` agora é `#!/usr/bin/env node`. O `tsc` preserva o shebang no `dist/index.js`, então não precisei de passo extra no build.
**Resultado:** `npm test` passou (49 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** permissão de execução no `dist/index.js`. O `npm` já marca o arquivo do `bin` como executável quando instala ou roda via `npx`, então não mexi no script de build.
**Dúvidas para a pessoa:** nenhuma.
