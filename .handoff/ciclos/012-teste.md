# Ciclo 012: teste

**Comportamento (backlog T04):** os ids das opções de uma decisão precisam ser únicos.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > rejeita uma decisão com ids de opção repetidos`
**Por que falhava:** `AssertionError: expected true to be false`. Dois `id: "a"` eram aceitos.
**Fora do escopo deste ciclo:** `opcaoId` de trade-off inexistente, `id` vazio isolado.
**Dúvidas para a pessoa:** nenhuma.
