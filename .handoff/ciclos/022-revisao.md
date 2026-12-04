# Ciclo 022: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `test/server.test.ts` | O teste compara o `JSON.stringify` do conteúdo, o que exige escapar aspas (`\"b\"`). | Extrair o texto do primeiro item quando houver mais testes da ferramenta. |
| sugestão | `src/tools/ask-decision.ts` | O texto do erro mistura inglês do SDK ("Input validation error ... at opcoes") e português do schema. Para o agente basta. | Nada agora. |

Verificado: as duas regras do README ("pelo menos duas opções" e "um contra real") chegam ao agente como erro, `npm test` (23) e `npm run typecheck` passam. Com isso o **T08 está concluído**.

**Casos de borda sem teste:** ids repetidos e motivo pela ferramenta (já cobertos no núcleo).
