# Ciclo 040: código

**Arquivos alterados:** `src/tools/ask-decision.ts`, `src/server.ts`, `src/store.ts`, `src/web.ts`, `src/navegador.ts` (novo)
**O que foi implementado:**
- `ask_decision` cria a pendente no store e sobe um servidor local só para essa decisão. Escreve a URL no stderr, abre o navegador e espera a resposta. Depois fecha o servidor, grava o ADR e devolve o JSON.
- O tratador da página responde ao GET com a `paginaDecisao`. No POST, lê o formulário e valida com `criarRespostaSchema`. Se válido, responde 200 e só resolve a pendente depois que a resposta foi enviada (`res.end(..., callback)`). Se inválido, responde 400.
- `criarServidor` aceita `abrirNavegador`, `pastaDecisoes` (padrão `docs/decisions` na pasta atual) e `hoje` (data local, não UTC, como pediu a revisão 036).
- `store.ts` ficou genérico (`criarStore<R>()`, padrão `Resposta`), para guardar o resultado da página. Os testes do T37 não mudaram.
- `web.ts`: `fechar()` também encerra conexões keep-alive (senão o `close` espera o navegador), e um erro no `tratar` vira 500 (pendência da revisão 039).
- `navegador.ts` abre a URL com `open`, `xdg-open` ou `rundll32` via `spawn`, sem shell.
**Resultado:** `npm test` passou (41 testes, rodado 3 vezes seguidas sem falha) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** "não sei", resposta HTML ao envio, CSP, tempo limite.
**Dúvidas para a pessoa:** nenhuma.
