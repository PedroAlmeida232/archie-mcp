# Ciclo 019: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/server.ts:7` | A versão `"0.0.1"` está duplicada com o `package.json` e vai divergir no primeiro release. | Ler do `package.json` quando houver release (T11). |
| sugestão | `src/index.ts` | Mover `NAME` é uma mudança fora do teste, mas pequena e justificada no 019-codigo. | Aceitar. |

Verificado: o teste fecha o cliente no fim (sem processo pendurado), teste de fumaça inalterado e verde, `npm test` (20) e `npm run typecheck` passam.

**Casos de borda sem teste:** conexão por stdio (ciclo 020).
