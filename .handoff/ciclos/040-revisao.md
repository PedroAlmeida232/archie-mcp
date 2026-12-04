# Ciclo 040: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/tools/ask-decision.ts` | O POST com `acao=nao_sei` hoje cai na validação e recebe 400; o README pede `needs_explanation`. | Ciclo 041. |
| deveria corrigir | `src/tools/ask-decision.ts` | O 400 de envio inválido não tem teste, e a resposta é texto puro: a pessoa perde a página. | Ciclo 042: responder com a página de novo. |
| deveria corrigir | `src/tools/ask-decision.ts` | Falta o cabeçalho CSP (revisão 034). | Ciclo 043. |
| sugestão | `src/tools/ask-decision.ts` | Sem tempo limite, o agente espera para sempre se a pessoa fechar a aba. | Definir com a pessoa: o README diz que esperar é o padrão. |
| sugestão | `src/navegador.ts` | Não tem teste (abre um processo real). O `spawn` sem shell evita injeção pela URL. | Aceitar; a URL também vai para o stderr como plano B. |
| sugestão | `src/server.ts` | `pastaDecisoes` usa `process.cwd()`, que é a pasta onde o cliente MCP subiu o servidor (em geral, a raiz do projeto). | Documentar no README de uso (T11). |

Verificado: o ADR só é gravado depois da resposta válida, o servidor local é fechado antes de devolver ao agente, o token continua obrigatório em todas as requisições, `npm test` (41) e `npm run typecheck` passam.

**Casos de borda sem teste:** duas decisões ao mesmo tempo, aba fechada, navegador ausente.
