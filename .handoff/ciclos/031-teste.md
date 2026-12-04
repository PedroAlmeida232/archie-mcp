# Ciclo 031: teste

**Comportamento (backlog T38):** cada servidor gera o próprio token, com pelo menos 32 caracteres, e o token de um não abre o outro. Fixa o que o ciclo 029 implementou antes da hora.
**Arquivo do teste:** `test/web.test.ts`
**Nome do teste:** `Servidor HTTP local > cada servidor tem um token próprio, longo e que não serve no outro`
**Por que falha hoje:** **não falha.** O token já é `randomBytes(32)` desde o ciclo 029 (justificado no 029-codigo). O teste entra como proteção, como nos ciclos 008 e 015. Para conferir que ele pega a regressão, troquei o token por um valor fixo à mão: o teste ficou vermelho (`expected '...' not to be '...'`), e depois voltei o código.
**Fora do escopo deste ciclo:** expiração do token.
**Dúvidas para a pessoa:** nenhuma.
