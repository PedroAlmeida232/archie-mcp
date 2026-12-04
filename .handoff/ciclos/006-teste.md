# Ciclo 006: teste

**Comportamento (backlog T02):** um trade-off pode trazer só vantagens ou só desvantagens; o lado ausente vira lista vazia. Fecha os dois "deveria corrigir" da revisão 005 (falta de teste de trade-off válido e listas obrigatórias).
**Arquivo do teste:** `test/core/tradeoff.test.ts`
**Nome do teste:** `TradeOff > aceita um trade-off com só um dos lados e preenche o outro com lista vazia`
**Por que falha hoje:** `AssertionError: expected false to be true`. As duas listas são obrigatórias, então omitir uma faz o `safeParse` falhar.
**Contrato que o teste fixa:** `vantagens` e `desvantagens` podem ser omitidas e, quando omitidas, o valor devolvido traz `[]`. A regra do ciclo 005 continua: as duas vazias são rejeitadas.
**Fora do escopo deste ciclo:** itens vazios (`""`) nas listas, `opcaoId` vazio, ligação do `opcaoId` com uma `Opcao` existente.
**Dúvidas para a pessoa:** nenhuma; segue a resposta sugerida na revisão 005 (padrão `[]`).
