# Ciclo 022: teste

**Comportamento (backlog T08 e regras do README):** `ask_decision` recusa uma decisão com menos de duas opções ou com uma opção sem nenhum contra, e devolve ao agente um erro que diz o que está errado.
**Arquivo do teste:** `test/server.test.ts`
**Nome do teste:** `Servidor MCP > ask_decision recusa decisão inválida com um erro claro`
**Por que falha hoje:** `AssertionError: expected '[{"type":"text","text":"ask_decision …' to contain 'pelo menos duas opções'`. A ferramenta não tem esquema de entrada e devolve sempre "ainda não está implementada".
**Contrato que o teste fixa:** por enquanto a entrada da ferramenta é o próprio `Decisao` do M1 (`pergunta`, `opcoes`, `tradeoffs`). A entrada completa do README (contexto, recomendação, pergunta de reflexão) é o T36.
**Fora do escopo deste ciclo:** resposta para entrada válida, página, ADR.
**Dúvidas para a pessoa:** nenhuma.
