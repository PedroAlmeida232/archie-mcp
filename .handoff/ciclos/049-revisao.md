# Ciclo 049: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `README.md` | O README ainda não diz como ligar o archie-mcp num agente (`npx archie-mcp` na configuração do MCP). | Tarefa própria quando o pacote for publicado. |
| sugestão | `package.json` | Sem campo `files`, um `npm publish` levaria `src`, `test` e `.handoff` junto. | Adicionar `"files": ["dist"]` na tarefa de publicação. |

Verificado: a prova de regressão está registrada no 049-teste, `npm test` (50) e `npm run typecheck` passam. Com os ciclos 048 e 049, o **T11 está concluído**, e com ele todas as tarefas do M2.
