// Decisão de exemplo, válida, compartilhada pelos testes.
// Cada teste parte dela e muda só o que quer verificar.
export function decisaoValida() {
  return {
    pergunta: "Onde guardar as decisões?",
    contexto: "O servidor precisa guardar as decisões tomadas em cada projeto.",
    recomendacao: "a",
    perguntaReflexao: "O que acontece se o volume de decisões crescer 10x?",
    opcoes: [
      { id: "a", titulo: "Arquivo JSON" },
      { id: "b", titulo: "SQLite" },
    ],
    tradeoffs: [
      {
        opcaoId: "a",
        vantagens: ["Fácil de ler e versionar"],
        desvantagens: ["Consultas com filtro são manuais"],
      },
      {
        opcaoId: "b",
        vantagens: ["Consultas com SQL"],
        desvantagens: ["Arquivo binário, ruim de revisar no git"],
      },
    ],
  };
}

// Explicação de exemplo, válida, no modelo de estrutura fixa do show_explanation.
export function explicacaoValida() {
  return {
    conceitos: [
      {
        termo: "Banco embutido",
        definicao: "Banco que roda dentro do processo da aplicação, sem servidor separado.",
      },
    ],
    diferencas:
      "O JSON é texto e aparece bem no git; o SQLite responde consultas com filtro sem código extra.",
    relacaoComProjeto:
      "O archie-mcp grava poucas decisões por projeto e quer que elas sejam revisadas no git.",
    diagrama: "flowchart LR\n  A[Agente] --> B[(Arquivo JSON)]\n  A --> C[(SQLite)]",
  };
}
