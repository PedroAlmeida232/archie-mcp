# Ciclo 026: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/store.ts:23` | `resolver` com id inexistente não faz nada em silêncio, e a pendente nunca sai do `Map` (resolver duas vezes também passa em silêncio). | Ciclo 027. |
| sugestão | `src/store.ts:21` | A decisão é guardada, mas nada a lê ainda. | Ciclo 028 (a página vai precisar). |
| sugestão | `src/store.ts:16` | Uma promessa que nunca é resolvida segura o agente para sempre. | Tempo limite ou cancelamento quando o T09 ligar tudo. |

Verificado: o refatoramento dos testes não mudou o que eles verificam (26 verdes antes do ciclo), teste novo inalterado, `npm test` (27) e `npm run typecheck` passam.

**Casos de borda sem teste:** id inexistente, resolver duas vezes, duas decisões pendentes ao mesmo tempo.
