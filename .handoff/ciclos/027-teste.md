# Ciclo 027: teste

**Comportamento (backlog T37):** resolver uma decisão que não existe, ou que já foi resolvida, dá erro "decisão pendente não encontrada". Atende ao "deveria corrigir" da revisão 026.
**Arquivo do teste:** `test/store.test.ts`
**Nome do teste:** `Decisões pendentes > resolver uma decisão inexistente ou já resolvida dá erro`
**Por que falha hoje:** `AssertionError: expected [Function] to throw an error`. O `resolver` ignora ids desconhecidos em silêncio.
**Fora do escopo deste ciclo:** buscar a decisão (028), tempo limite.
**Dúvidas para a pessoa:** nenhuma.
