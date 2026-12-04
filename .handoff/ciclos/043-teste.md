# Ciclo 043: teste

**Comportamento (revisão 034, segunda camada de proteção):** a página da decisão é servida com `Content-Security-Policy` que não permite nenhum script (`default-src 'none'`, sem `script-src`) e só deixa o formulário enviar para a própria origem (`form-action 'self'`). Mesmo que algo escape do `e()`, o navegador não executa script na página que tem o token.
**Arquivo do teste:** `test/ask-decision.test.ts`
**Nome do teste:** `ask_decision de ponta a ponta > serve a página com uma política que bloqueia scripts`
**Por que falha hoje:** `AssertionError: the given combination of arguments (null and string) is invalid`. A resposta não tem o cabeçalho (`null`).
**Fora do escopo deste ciclo:** outros cabeçalhos de segurança.
**Dúvidas para a pessoa:** nenhuma.
