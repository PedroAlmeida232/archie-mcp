# Ciclo 014: teste

**Comportamento (README, "A justificativa é obrigatória"):** uma resposta sem motivo, com motivo vazio ou só com espaços é rejeitada. Atende ao primeiro "deveria corrigir" da revisão 013.
**Arquivo do teste:** `test/core/resposta.test.ts`
**Nome do teste:** `Resposta > rejeita uma resposta sem motivo, com motivo vazio ou só com espaços`
**Por que falha hoje:** `AssertionError: expected true to be false`. O motivo ausente já falha, mas `""` e `"   "` passam porque o campo é `z.string()` sem restrição.
**Fora do escopo deste ciclo:** tamanho mínimo do motivo ou checagem de qualidade (ex.: "porque sim"); isso é assunto da página de decisão, não do schema.
**Dúvidas para a pessoa:** nenhuma.
