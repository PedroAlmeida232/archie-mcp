# Ciclo 012: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/core/opcao.ts:4` | Com `trim()`, o id `" a "` vira `"a"`, mas o `opcaoId` do `TradeOff` não passa por `trim()`. Um trade-off com `" a "` não casaria com a opção `"a"`. | Aplicar o mesmo `trim().min(1)` ao `opcaoId` quando houver ciclo sobre trade-off órfão. |

Verificado: código mínimo, teste inalterado, demais testes de `Opcao` e `Decisao` verdes, `npm test` (13) e `npm run typecheck` passam.

**Casos de borda sem teste:** `opcaoId` vazio ou com espaços, trade-off órfão.
