# Ciclo 026: teste

**Comportamento (backlog T37, README `store.ts` "decisões pendentes em memória"):** ao criar uma decisão pendente, quem chamou recebe um id e uma promessa; quando a decisão é resolvida com uma resposta, a promessa entrega essa resposta. É o mecanismo que vai fazer o `ask_decision` esperar a pessoa.
**Arquivo do teste:** `test/store.test.ts`
**Nome do teste:** `Decisões pendentes > quem espera a decisão recebe a resposta quando ela é resolvida`
**Por que falha hoje:** `Cannot find module '../src/store.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo).
**Contrato que o teste fixa:** `src/store.ts` exporta `criarStore()`, com `criar(decisao)` devolvendo `{ id, resposta }` (promessa) e `resolver(id, resposta)`.
**Preparação (commit anterior, só testes):** a decisão de exemplo foi extraída para `test/fixtures.ts` (`decisaoValida()`), como pediram as revisões 023 e 025. Os testes antigos passaram a usá-la, sem mudar o que cada um verifica; os 26 seguiram verdes.
**Fora do escopo deste ciclo:** id inexistente ou já resolvido (027), buscar a decisão pelo id (028), "não sei" (T09).
**Dúvidas para a pessoa:** nenhuma.
