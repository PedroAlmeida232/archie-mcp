# Ciclo 017: teste

**Comportamento:** o `opcaoId` da resposta também ignora espaços nas pontas; `" b "` escolhe a opção `"b"` e é devolvido como `"b"`. Fecha a pendência das revisões 012 e 015.
**Arquivo do teste:** `test/core/resposta.test.ts`
**Nome do teste:** `Resposta > reconhece a opção escolhida mesmo com espaços nas pontas do opcaoId`
**Por que falha hoje:** `AssertionError: expected false to be true`. O `opcaoId` é comparado sem `trim()` e `" b "` não está na lista de ids.
**Fora do escopo deste ciclo:** decisão passada sem validar (ids com espaços na própria decisão).
**Dúvidas para a pessoa:** nenhuma.
