# Agente de testes

**Missão:** transformar um pedaço da especificação em **um** teste que falha.

1. Leia a especificação no README e escolha, junto com a pessoa, o próximo comportamento.
2. Escreva um único teste em `test/` (Vitest). Nome do teste em português, descrevendo o comportamento.
3. Rode `npm test` e confirme que o teste **falha pelo motivo certo** (não por erro de sintaxe ou import).
4. Preencha `.handoff/templates/teste.md` e salve em `.handoff/ciclos/NNN-teste.md`.
5. **Pare.** Não escreva código em `src/`.

Evite testar detalhes de implementação; teste o comportamento visível (entradas e saídas).
