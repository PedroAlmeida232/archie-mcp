# Ciclo 038: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/adr.ts` | Duas decisões gravadas ao mesmo tempo podem pegar o mesmo número. O `wx` impede a perda de dados (a segunda falha), mas a decisão não é gravada. | Tentar de novo com o número seguinte, se o T09 permitir decisões em paralelo. |
| sugestão | `src/adr.ts` | `Math.max(0, ...numeros)` com milhares de arquivos ainda é ok; não há limite prático aqui. | Nada a fazer. |

Verificado: nunca sobrescreve ADR existente (`wx`), não toca no repositório durante o teste, `npm test` (39) e `npm run typecheck` passam. Com isso o **T40 está concluído**.

**Casos de borda sem teste:** gravação concorrente, pasta sem permissão de escrita.
