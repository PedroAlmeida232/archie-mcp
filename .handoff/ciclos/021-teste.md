# Ciclo 021: teste

**Comportamento (backlog T08, M2 reescrito):** o servidor expõe a ferramenta `ask_decision` na listagem, em memória e pelo processo stdio.
**Arquivos do teste:** `test/server.test.ts` (teste novo) e `test/stdio.test.ts` (expectativa atualizada)
**Nome do teste:** `Servidor MCP > lista a ferramenta ask_decision`
**Por que falha hoje:** `AssertionError: expected [] to include 'ask_decision'`, nos dois arquivos.
**Testes antigos alterados:** os dois testes do T07 esperavam lista vazia (`toEqual([])`), o que deixa de ser verdade agora. O teste em memória passou a checar só que a lista existe; o de stdio passou a checar que `ask_decision` aparece, para provar que o processo real expõe a ferramenta. Foi criado o helper `conectar()` para os próximos testes.
**Fora do escopo deste ciclo:** esquema de entrada, validação, comportamento da ferramenta.
**Dúvidas para a pessoa:** nenhuma.
