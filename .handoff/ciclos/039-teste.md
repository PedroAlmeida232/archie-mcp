# Ciclo 039: teste

**Comportamento (backlog T09, preparação):** o servidor local continua barrando quem não tem token e repassa as requisições autorizadas para uma função que trata as rotas (`tratar`). É o ponto onde o `ask_decision` vai servir a página e receber o formulário.
**Arquivo do teste:** `test/web.test.ts`
**Nome do teste:** `Servidor HTTP local > repassa as requisições com token certo para quem trata as rotas`
**Por que falha hoje:** `AssertionError: expected 200 to be 201`. O `iniciarWeb` ignora o parâmetro e responde 200 a tudo.
**Contrato que o teste fixa:** `iniciarWeb({ tratar })`, com `tratar(req, res)` no estilo do `node:http`. Sem `tratar`, o comportamento antigo (200) continua, e os testes do T38 não mudam.
**Fora do escopo deste ciclo:** as rotas em si (040).
**Dúvidas para a pessoa:** nenhuma.
