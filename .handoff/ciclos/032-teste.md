# Ciclo 032: teste

**Comportamento (backlog T39, README "A ideia"):** a página da decisão mostra a pergunta, o contexto, cada opção com seus prós e contras, e a pergunta de reflexão.
**Arquivo do teste:** `test/pages.test.ts`
**Nome do teste:** `Página da decisão > mostra a pergunta, o contexto, as opções com prós e contras e a pergunta de reflexão`
**Por que falha hoje:** `Cannot find module '../src/pages.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo).
**Contrato que o teste fixa:** `src/pages.ts` exporta `paginaDecisao(decisao)`, que devolve um documento HTML completo (string). O teste checa o texto, não a marcação, para não prender o layout.
**Fora do escopo deste ciclo:** recomendação (033), escape de HTML (034), formulário (035), visual.
**Dúvidas para a pessoa:** nenhuma.
