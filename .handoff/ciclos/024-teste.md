# Ciclo 024: teste

**Comportamento (backlog T36, README "a recomendação do agente, que você pode contrariar"):** toda decisão traz a recomendação do agente, que precisa ser o id de uma das opções.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > rejeita uma decisão sem recomendação ou que recomenda uma opção inexistente`
**Por que falha hoje:** `AssertionError: expected true to be false`. O schema não conhece `recomendacao`. Os testes 008 e 018 também ficam vermelhos pelo mesmo motivo do ciclo 023.
**Testes antigos alterados:** os exemplos de decisão ganharam `recomendacao: "a"`.
**Fora do escopo deste ciclo:** justificativa da recomendação, mostrar a recomendação na página (T39).
**Dúvidas para a pessoa:** a recomendação deve ser obrigatória? Segui o README, que a lista como parte fixa da página.
