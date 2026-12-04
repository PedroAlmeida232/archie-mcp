# Ciclo 040: teste

**Comportamento (backlog T09, README "Como funciona"):** quando o agente chama `ask_decision`, o servidor abre a página no navegador e espera. A pessoa vê a decisão, escolhe uma opção e escreve o porquê. O servidor grava o ADR e só então devolve a decisão ao agente: `{ status: "decided", opcaoId, motivo, adr }`.
**Arquivo do teste:** `test/ask-decision.test.ts`
**Nome do teste:** `ask_decision de ponta a ponta > abre a página, recebe a escolha e o porquê, grava o ADR e devolve a decisão`
**Por que falha hoje:** `TypeError: Cannot destructure property 'pagina' of '(intermediate value)' as it is undefined.` A ferramenta responde "ainda não está implementada" sem abrir o navegador, então a "pessoa" simulada nunca age.
**Como o teste simula a pessoa:** o `criarServidor` recebe `abrirNavegador`. No teste, essa função faz o que a pessoa faria: um GET na URL (a página) e um POST do formulário na mesma URL. A URL já leva o token, e o formulário tem `action=""`. A pasta dos ADRs é temporária e a data é fixa (`hoje`).
**Contrato que o teste fixa:** `criarServidor({ abrirNavegador, pastaDecisoes, hoje })`, com os três opcionais; o formato da resposta da ferramenta.
**Fora do escopo deste ciclo:** "não sei" (041), envio inválido (042), CSP (043), tempo limite.
**Dúvidas para a pessoa:** nenhuma.
