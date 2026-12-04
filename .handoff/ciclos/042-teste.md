# Ciclo 042: teste

**Comportamento (README "A justificativa é obrigatória"):** um envio "Decidir" sem justificativa (ou só com espaços) é recusado com 400. A resposta é a própria página de novo, com o aviso "Escolha uma opção e escreva o porquê.", e a decisão continua esperando: o envio correto seguinte é aceito normalmente. Atende à revisão 040.
**Arquivo do teste:** `test/ask-decision.test.ts`
**Nome do teste:** `ask_decision de ponta a ponta > decidir sem justificativa é recusado, mostra a página de novo e a decisão continua esperando`
**Por que falha hoje:** `AssertionError: expected 'Escolha uma opção e escreva o porquê.' to contain 'Onde guardar as decisões?'`. O 400 já existe (ciclo 040), mas a resposta é só o texto do aviso e a pessoa perde a página.
**Fora do escopo deste ciclo:** manter o que a pessoa já tinha escrito ao mostrar a página de novo.
**Dúvidas para a pessoa:** nenhuma.
