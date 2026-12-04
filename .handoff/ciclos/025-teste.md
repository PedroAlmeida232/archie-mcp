# Ciclo 025: teste

**Comportamento (backlog T36, README "uma pergunta simples sobre o seu raciocínio"):** toda decisão traz a pergunta de reflexão que a página vai mostrar, como "o que acontece se o volume de dados crescer 10x?". Sem ela, ou com ela vazia, a decisão é rejeitada.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > rejeita uma decisão sem pergunta de reflexão ou com ela vazia`
**Por que falha hoje:** `AssertionError: expected true to be false`. O schema não conhece `perguntaReflexao`. Os testes 008 e 018 também ficam vermelhos, como nos ciclos 023 e 024.
**Testes antigos alterados:** os exemplos de decisão ganharam `perguntaReflexao`.
**Fora do escopo deste ciclo:** guardar a resposta da pessoa à pergunta de reflexão (vai junto da justificativa no T09).
**Dúvidas para a pessoa:** o nome `perguntaReflexao` está ok? Usei para não confundir com `pergunta`, que é a decisão em si ("Onde guardar as decisões?").
