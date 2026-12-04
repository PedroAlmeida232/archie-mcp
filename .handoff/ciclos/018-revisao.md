# Ciclo 018: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `src/core/serializacao.ts:8` | JSON malformado ou decisão inválida lança `SyntaxError` ou `ZodError` crus. Isso funciona, mas nenhum teste fixa o comportamento, e o T14 vai depender dele ("arquivo corrompido gera erro claro"). | Ciclo próprio quando o store em arquivo (T13/T14) chegar. |
| sugestão | `src/core/serializacao.ts:8` | Validar na leitura vai um pouco além do teste, mas é o caminho mais simples para tipar o retorno sem `as`. | Aceitar. |
| sugestão | `src/core/serializacao.ts:4` | Não há campo de versão no JSON; mudar o formato depois exige migração às cegas. | Avaliar no T13. |

Verificado: teste inalterado, `npm test` (19) e `npm run typecheck` passam. Com isso o T06 está concluído e o **M1 (núcleo de decisões) está completo**.

**Casos de borda sem teste:** JSON malformado, decisão inválida no JSON.
