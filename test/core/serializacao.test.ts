import { describe, it, expect } from "vitest";
import { lerDecisao, salvarDecisao } from "../../src/core/serializacao.js";

describe("Serialização da decisão", () => {
  it("uma decisão salva em JSON e lida de volta é igual à original", () => {
    const decisao = {
      pergunta: "Onde guardar as decisões?",
      contexto: "O servidor precisa guardar as decisões tomadas em cada projeto.",
      recomendacao: "a",
      perguntaReflexao: "O que acontece se o volume de decisões crescer 10x?",
      opcoes: [
        { id: "a", titulo: "Arquivo JSON", descricao: "Um arquivo por projeto" },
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

    const json = salvarDecisao(decisao);

    expect(typeof json).toBe("string");
    expect(lerDecisao(json)).toEqual(decisao);
  });
});
