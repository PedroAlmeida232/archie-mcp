# Ciclo 035: teste

**Comportamento (backlog T39, README "Você escolhe uma opção e escreve o porquê" e "clica em não sei"):** a página tem um formulário que envia (POST) a opção escolhida e a justificativa, ambas obrigatórias, e um botão "Não sei" que envia sem exigir justificativa. Nenhuma opção vem marcada: nem a recomendada.
**Arquivo do teste:** `test/pages.test.ts`
**Nome do teste:** `Página da decisão > tem um formulário com a escolha, a justificativa obrigatória e o botão não sei`
**Por que falha hoje:** `AssertionError: expected '<!DOCTYPE html>…' to contain '<form method="post" action="/responde…'`.
**Contrato que o teste fixa:** `paginaDecisao(decisao, { acao })`. O `acao` é a URL do envio (o T09 vai montá-la com o id e o token) e entra escapada no atributo. Os campos são `opcaoId` (radio), `motivo` (textarea) e `acao` (`decidir` ou `nao_sei`). O "Não sei" usa `formnovalidate`, para o navegador não exigir os campos obrigatórios.
**Fora do escopo deste ciclo:** tratar o POST no servidor (T09), estilo.
**Dúvidas para a pessoa:** nenhuma.
