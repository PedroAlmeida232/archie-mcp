# Ciclo 033: teste

**Comportamento (backlog T39, README "a recomendação do agente, que você pode contrariar"):** a página diz qual opção o agente recomenda, pelo título da opção.
**Arquivo do teste:** `test/pages.test.ts`
**Nome do teste:** `Página da decisão > destaca a opção recomendada pelo agente`
**Por que falha hoje:** `AssertionError: expected '<!DOCTYPE html>…' to contain 'Recomendação do agente: SQLite'`. A página ainda não mostra a recomendação.
**Contrato que o teste fixa:** o texto "Recomendação do agente: <título>". O teste usa a opção `b` para não passar por acaso com a primeira opção.
**Fora do escopo deste ciclo:** pré-selecionar a recomendada no formulário (de propósito não: a pessoa deve escolher ativamente).
**Dúvidas para a pessoa:** nenhuma.
