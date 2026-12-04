# Ciclo 036: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/adr.ts:24` | A `descricao` da opção não entra no ADR. | Incluir se a pessoa sentir falta ao ler os ADRs. |
| sugestão | `src/adr.ts:12` | O `?? id` cobre uma opção inexistente que o schema já barra; é só defesa. | Aceitar. |
| sugestão | `src/adr.ts` | A data é recebida pronta, o que mantém a função pura e testável. Quem chamar (T09) precisa passar a data local, não UTC. | Lembrar no T09. |

Verificado: o formato bate com o exemplo do README, com as escolhas registradas no 036-teste, `npm test` (37) e `npm run typecheck` passam.

**Casos de borda sem teste:** opção sem prós, número acima de 9999.
