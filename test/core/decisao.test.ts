import { describe, it, expect } from "vitest";
import { DecisaoSchema } from "../../src/core/decisao.js";

describe("Decisao", () => {
  it("rejeita uma decisão com menos de duas opções", () => {
    const resultado = DecisaoSchema.safeParse({
      pergunta: "Onde guardar as decisões?",
      opcoes: [{ id: "a", titulo: "Arquivo JSON" }],
    });

    expect(resultado.success).toBe(false);
  });

  it("aceita uma decisão válida e mantém opções e trade-offs", () => {
    const decisao = {
      pergunta: "Onde guardar as decisões?",
      opcoes: [
        { id: "a", titulo: "Arquivo JSON" },
        { id: "b", titulo: "SQLite", descricao: "Banco embutido" },
      ],
      tradeoffs: [
        {
          opcaoId: "a",
          vantagens: ["Simples de implementar"],
          desvantagens: ["Sem consultas"],
        },
      ],
    };

    const resultado = DecisaoSchema.safeParse(decisao);

    expect(resultado.success).toBe(true);
    expect(resultado.data).toEqual(decisao);
  });

  it("aceita uma decisão sem trade-offs e assume lista vazia", () => {
    const resultado = DecisaoSchema.safeParse({
      pergunta: "Onde guardar as decisões?",
      opcoes: [
        { id: "a", titulo: "Arquivo JSON" },
        { id: "b", titulo: "SQLite" },
      ],
    });

    expect(resultado.success).toBe(true);
    expect(resultado.data?.tradeoffs).toEqual([]);
  });

  it("rejeita uma decisão com pergunta vazia ou só com espaços", () => {
    const opcoes = [
      { id: "a", titulo: "Arquivo JSON" },
      { id: "b", titulo: "SQLite" },
    ];

    const vazia = DecisaoSchema.safeParse({ pergunta: "", opcoes });
    const emBranco = DecisaoSchema.safeParse({ pergunta: "   ", opcoes });

    expect(vazia.success).toBe(false);
    expect(emBranco.success).toBe(false);
  });

  it("rejeita uma decisão com ids de opção repetidos", () => {
    const resultado = DecisaoSchema.safeParse({
      pergunta: "Onde guardar as decisões?",
      opcoes: [
        { id: "a", titulo: "Arquivo JSON" },
        { id: "a", titulo: "SQLite" },
      ],
    });

    expect(resultado.success).toBe(false);
  });
});
