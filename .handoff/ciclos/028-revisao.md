# Ciclo 028: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/store.ts` | O tipo do store é inferido do objeto devolvido; quem for recebê-lo como parâmetro (web, ferramenta) vai precisar de um nome. | Exportar `type Store = ReturnType<typeof criarStore>` quando o T38 ou o T09 precisar. |
| sugestão | `src/store.ts` | Ainda falta um tempo limite para pendentes esquecidas (apontado na revisão 026). | Decidir junto com o T09. |

Verificado: o teste cobre também duas pendentes simultâneas (caso de borda das revisões 026 e 027), `npm test` (29) e `npm run typecheck` passam. Com isso o **T37 está concluído**.

**Casos de borda sem teste:** tempo limite.
