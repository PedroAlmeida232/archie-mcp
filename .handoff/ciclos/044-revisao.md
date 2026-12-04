# Ciclo 044: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/core/explicacao.ts` | Só o `conceitos` vazio tem mensagem em português; os outros campos saem com o texto padrão do zod. | Mensagens próprias se o agente tiver dificuldade em corrigir a entrada. |
| sugestão | `src/core/explicacao.ts` | `diferencas` é um texto único; uma tabela opção × critério poderia ser mais didática. | Rever depois de usar algumas vezes. |

Verificado: o teste cobre a falta de cada seção e o diagrama em branco, `npm test` (45) e `npm run typecheck` passam.

**Casos de borda sem teste:** conceito sem definição (coberto pelo mesmo `texto`).
