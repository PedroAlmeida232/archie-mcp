# Ciclo 041: teste

**Comportamento (README, tabela das ferramentas):** se a pessoa clica em "Não sei", o `ask_decision` devolve `{ status: "needs_explanation" }` e não grava ADR. O agente então prepara a explicação (`show_explanation`, T10).
**Arquivo do teste:** `test/ask-decision.test.ts`
**Nome do teste:** `ask_decision de ponta a ponta > não sei devolve needs_explanation e não grava ADR`
**Por que falha hoje:** `TestTimeoutError: Test timed out in 5000ms` (rodando só este arquivo com `--testTimeout 5000`). O envio com `acao=nao_sei` cai na validação e recebe 400, e a ferramenta fica esperando para sempre.
**Fora do escopo deste ciclo:** o que a página mostra depois do "não sei"; a explicação (T10).
**Dúvidas para a pessoa:** nenhuma.
