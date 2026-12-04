# Ciclo 009: teste

**Comportamento (README, "Regras que a ferramenta impõe"):** cada opção precisa de pelo menos um contra real; uma decisão em que alguma opção não tem nenhuma desvantagem é rejeitada. Atende ao segundo "deveria corrigir" da revisão 007.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > rejeita uma decisão em que alguma opção não tem nenhuma desvantagem`
**Por que falha hoje:** `AssertionError: expected true to be false`. O `DecisaoSchema` não olha as desvantagens de cada opção.
**Decisão tomada sem resposta da pessoa:** a pergunta do ciclo 007 ficou sem resposta. Segui o README, que é a fonte da verdade e diz "A ferramenta recusa opções vendidas só pelo lado bom". A regra fica na `Decisao` (que conhece todas as opções) e não no `TradeOff`, que continua aceitando só vantagens (ciclo 006).
**Fora do escopo deste ciclo:** julgar se o contra é "real" (texto vazio ou genérico), mensagem de erro específica, trade-off órfão.
**Dúvidas para a pessoa:** se preferir que o `TradeOff` em si exija desvantagem, é só dizer.
