# Ciclo 046: teste

**Comportamento (README, tabela das ferramentas):** `show_explanation` recebe a decisão e a explicação preparada pelo agente, mostra a explicação junto das opções e espera a decisão. Depois funciona como o `ask_decision`: grava o ADR e devolve `decided`.
**Arquivo do teste:** `test/show-explanation.test.ts`
**Nome do teste:** `show_explanation de ponta a ponta > mostra a explicação junto das opções, espera a decisão e grava o ADR`
**Por que falha hoje:** `AssertionError: the given combination of arguments (undefined and string) is invalid`. A ferramenta não existe, então a chamada volta com erro e a "pessoa" nunca recebe a página.
**Preparação (commit anterior, só testes):** os ajudantes de ponta a ponta (`conectar`, `pastaTemporaria`, `enviar`, `textoDe`) saíram de `test/ask-decision.test.ts` para `test/mcp.ts`. Os testes do `ask_decision` não mudaram e seguiram verdes.
**Contrato que o teste fixa:** entrada `{ decisao, explicacao }`, saída igual à do `ask_decision`.
**Fora do escopo deste ciclo:** explicação inválida (047).
**Dúvidas para a pessoa:** nenhuma.
