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
