# Ciclo 044: teste

**Comportamento (backlog T10, escolha do Pedro: "estrutura fixa"):** a explicação que o agente prepara para o `show_explanation` precisa ter as quatro seções: conceitos (pelo menos um, cada um com termo e definição), diferenças entre as opções, relação com o projeto e um diagrama Mermaid. Faltando qualquer uma, ou vazia, é rejeitada.
**Arquivo do teste:** `test/core/explicacao.test.ts` (e `explicacaoValida()` em `test/fixtures.ts`)
**Nome do teste:** `Explicação > exige conceitos, diferenças, relação com o projeto e diagrama`
**Por que falha hoje:** `Cannot find module '../../src/core/explicacao.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo).
**Contrato que o teste fixa:** `src/core/explicacao.ts` exporta `ExplicacaoSchema` com `conceitos: { termo, definicao }[]`, `diferencas`, `relacaoComProjeto` e `diagrama` (código Mermaid).
**Fora do escopo deste ciclo:** validar a sintaxe do Mermaid, mostrar na página (045).
**Dúvidas para a pessoa:** nenhuma.
