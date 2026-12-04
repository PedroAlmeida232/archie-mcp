# Ciclo 010: teste

**Comportamento (backlog T04):** os ids das opções são únicos dentro da decisão; ids repetidos são rejeitados.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > rejeita uma decisão com ids de opção repetidos`
**Por que falha hoje:** `AssertionError: expected true to be false`. Com os dois ids `"a"`, o único trade-off cobre as duas opções na regra do contra (ciclo 009), e nada mais olha os ids. O caso foi montado assim para que a rejeição venha só da repetição.
**Fora do escopo deste ciclo:** `id` vazio, ids que diferem só em maiúsculas ou espaços, trade-off órfão.
**Dúvidas para a pessoa:** nenhuma.
