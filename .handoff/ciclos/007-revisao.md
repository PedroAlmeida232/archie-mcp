# Ciclo 007: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/decisao.ts:5` | Falta o teste de decisão válida; um schema que rejeita tudo passaria. | Próximo ciclo: "aceita decisão com duas opções e trade-offs". |
| deveria corrigir | `src/core/decisao.ts:8` | O README exige ao menos um contra real por opção; hoje uma decisão sem nenhuma desvantagem passa. | Ciclo próprio depois da resposta da pessoa (ver dúvida do 007-teste). |
| sugestão | `src/core/decisao.ts:6` | `pergunta` vazia ou só com espaços é aceita. | Mesmo tratamento do título da `Opcao` (`trim().min(1)`). |
| sugestão | `src/core/decisao.ts:8` | Trade-off com `opcaoId` que não existe em `opcoes` é aceito. | Cobrir junto com T04 ou T05. |

Verificado: código mínimo, sem `refine` sobre o objeto (atende ao aviso da revisão 005), teste inalterado, `npm test` (8) e `npm run typecheck` passam.

**Casos de borda sem teste:** decisão válida, pergunta vazia, lista de opções vazia, ids repetidos, trade-off órfão, opção sem desvantagem.
