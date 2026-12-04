# Ciclo 042: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/pages.ts` | Ao voltar com erro, a pessoa perde o texto que já tinha escrito (por exemplo, se esqueceu de marcar a opção). | Repreencher `opcaoId` e `motivo` num ciclo próprio. |

Verificado: o erro passa pelo `e()`, a pendente só é resolvida com envio válido, `npm test` (43) e `npm run typecheck` passam.

**Casos de borda sem teste:** opção inexistente enviada à mão (cai no mesmo 400 pelo `criarRespostaSchema`).
