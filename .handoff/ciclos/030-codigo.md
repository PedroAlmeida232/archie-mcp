# Ciclo 030: código

**Arquivos alterados:** `src/web.ts`
**O que foi implementado:** o handler lê `token` da query e compara com o esperado usando `timingSafeEqual` (comparação em tempo constante, depois de conferir o tamanho). Sem token ou com token diferente, responde 403.
**Resultado:** `npm test` passou (31 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** corpo da resposta 403, log de tentativas.
**Dúvidas para a pessoa:** nenhuma.
