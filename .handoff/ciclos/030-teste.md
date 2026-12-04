# Ciclo 030: teste

**Comportamento (backlog T38, README "com token na URL"):** uma requisição sem token, ou com token errado, recebe 403. Atende ao "deveria corrigir" da revisão 029.
**Arquivo do teste:** `test/web.test.ts`
**Nome do teste:** `Servidor HTTP local > sem token ou com token errado devolve 403`
**Por que falha hoje:** `AssertionError: expected 200 to be 403`. O servidor responde 200 a tudo.
**Fora do escopo deste ciclo:** token em cabeçalho ou cookie, outras rotas.
**Dúvidas para a pessoa:** nenhuma.
