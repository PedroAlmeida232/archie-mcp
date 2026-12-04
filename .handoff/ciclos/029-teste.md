# Ciclo 029: teste

**Comportamento (backlog T38, README "Onde fica tudo"):** o servidor HTTP local sobe em `127.0.0.1`, numa porta escolhida pelo sistema, e devolve uma URL com token que responde 200.
**Arquivo do teste:** `test/web.test.ts`
**Nome do teste:** `Servidor HTTP local > sobe em 127.0.0.1 numa porta escolhida pelo sistema e responde na URL com token`
**Por que falha hoje:** `Cannot find module '../src/web.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo).
**Contrato que o teste fixa:** `src/web.ts` exporta `iniciarWeb()`, que devolve `{ url, fechar() }`. O token vai na query string (`?token=`). O `afterEach` fecha o servidor para não deixar porta aberta entre testes.
**Fora do escopo deste ciclo:** recusar sem token (030), conteúdo das páginas (T39), rotas de resposta (T09).
**Dúvidas para a pessoa:** nenhuma.
