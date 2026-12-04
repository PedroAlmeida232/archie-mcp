# Ciclo 020: revisão

**Veredito:** aprovado com ajustes

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| deveria corrigir | `test/stdio.test.ts:11` | O teste escreve em `dist/` da pasta do projeto. Rodar a suíte enquanto alguém usa o binário local troca os arquivos por baixo dele. | Aceitável agora (`dist/` é artefato de build); rever quando o T11 definir o fluxo de build. |
| sugestão | `src/index.ts:9-13` | O `realpathSync` lança se `argv[1]` não existir em disco (ex.: execução via `node -e`). | Envolver em `try` se aparecer um caso real. |
| sugestão | `src/index.ts:15` | Erros no `connect` derrubam o processo sem mensagem própria. | Tratar quando houver logs (T31). |

Verificado: o T07 está coberto em memória (ciclo 019) e por stdio real (este ciclo), o teste de fumaça continua importando o módulo sem abrir stdio, `npm test` (21) e `npm run typecheck` passam. Com isso o **T07 está concluído**.

**Casos de borda sem teste:** execução via link simbólico do `npm` (coberto pelo código, testado no T11), encerramento do processo.
