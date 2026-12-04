import { describe, it, expect } from "vitest";
import { DecisaoSchema } from "../../src/core/decisao.js";

describe("Decisao", () => {
  it("rejeita uma decisão com menos de duas opções", () => {
    const resultado = DecisaoSchema.safeParse({
      pergunta: "Onde guardar as decisões?",
      contexto: "O servidor precisa guardar as decisões tomadas em cada projeto.",
      recomendacao: "a",
      perguntaReflexao: "O que acontece se o volume de decisões crescer 10x?",
      opcoes: [{ id: "a", titulo: "Arquivo JSON" }],
      tradeoffs: [
        {
          opcaoId: "a",
          vantagens: ["Fácil de ler e versionar"],
          desvantagens: ["Consultas com filtro são manuais"],
        },
      ],
    });

    expect(resultado.success).toBe(false);
  });

  it("aceita uma decisão válida e mantém pergunta, opções e trade-offs", () => {
    const decisao = {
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

    const resultado = DecisaoSchema.safeParse(decisao);

    expect(resultado.success).toBe(true);
    expect(resultado.data).toEqual(decisao);
  });

  it("rejeita uma decisão em que alguma opção não tem nenhuma desvantagem", () => {
    const resultado = DecisaoSchema.safeParse({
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
        { opcaoId: "b", vantagens: ["Consultas com SQL"] },
      ],
    });

    expect(resultado.success).toBe(false);
  });

  it("rejeita uma decisão com ids de opção repetidos", () => {
    const resultado = DecisaoSchema.safeParse({
      pergunta: "Onde guardar as decisões?",
      contexto: "O servidor precisa guardar as decisões tomadas em cada projeto.",
      recomendacao: "a",
      perguntaReflexao: "O que acontece se o volume de decisões crescer 10x?",
      opcoes: [
        { id: "a", titulo: "Arquivo JSON" },
        { id: "a", titulo: "SQLite" },
      ],
      tradeoffs: [
        {
          opcaoId: "a",
          vantagens: ["Fácil de ler e versionar"],
          desvantagens: ["Consultas com filtro são manuais"],
        },
      ],
    });

    expect(resultado.success).toBe(false);
  });

  it("reconhece o trade-off cujo opcaoId tem espaços nas pontas", () => {
    const resultado = DecisaoSchema.safeParse({
      pergunta: "Onde guardar as decisões?",
      contexto: "O servidor precisa guardar as decisões tomadas em cada projeto.",
      recomendacao: "a",
      perguntaReflexao: "O que acontece se o volume de decisões crescer 10x?",
      opcoes: [
        { id: "a", titulo: "Arquivo JSON" },
        { id: "b", titulo: "SQLite" },
      ],
      tradeoffs: [
        { opcaoId: " a ", desvantagens: ["Consultas com filtro são manuais"] },
        { opcaoId: "b", desvantagens: ["Arquivo binário, ruim de revisar no git"] },
      ],
    });

    expect(resultado.success).toBe(true);
    expect(resultado.data?.tradeoffs[0]?.opcaoId).toBe("a");
  });

  it("rejeita uma decisão sem contexto, com contexto vazio ou só com espaços", () => {
    const base = {
      pergunta: "Onde guardar as decisões?",
      recomendacao: "a",
      perguntaReflexao: "O que acontece se o volume de decisões crescer 10x?",
      opcoes: [
        { id: "a", titulo: "Arquivo JSON" },
        { id: "b", titulo: "SQLite" },
      ],
      tradeoffs: [
        { opcaoId: "a", desvantagens: ["Consultas com filtro são manuais"] },
        { opcaoId: "b", desvantagens: ["Arquivo binário, ruim de revisar no git"] },
      ],
    };

    expect(DecisaoSchema.safeParse(base).success).toBe(false);
    expect(DecisaoSchema.safeParse({ ...base, contexto: "" }).success).toBe(false);
    expect(DecisaoSchema.safeParse({ ...base, contexto: "  " }).success).toBe(false);
  });

  it("rejeita uma decisão sem recomendação ou que recomenda uma opção inexistente", () => {
    const base = {
      pergunta: "Onde guardar as decisões?",
      contexto: "O servidor precisa guardar as decisões tomadas em cada projeto.",
      perguntaReflexao: "O que acontece se o volume de decisões crescer 10x?",
      opcoes: [
        { id: "a", titulo: "Arquivo JSON" },
        { id: "b", titulo: "SQLite" },
      ],
      tradeoffs: [
        { opcaoId: "a", desvantagens: ["Consultas com filtro são manuais"] },
        { opcaoId: "b", desvantagens: ["Arquivo binário, ruim de revisar no git"] },
      ],
    };

    expect(DecisaoSchema.safeParse(base).success).toBe(false);
    expect(DecisaoSchema.safeParse({ ...base, recomendacao: "c" }).success).toBe(false);
  });

  it("rejeita uma decisão sem pergunta de reflexão ou com ela vazia", () => {
    const base = {
      pergunta: "Onde guardar as decisões?",
      contexto: "O servidor precisa guardar as decisões tomadas em cada projeto.",
      recomendacao: "a",
      opcoes: [
        { id: "a", titulo: "Arquivo JSON" },
        { id: "b", titulo: "SQLite" },
      ],
      tradeoffs: [
        { opcaoId: "a", desvantagens: ["Consultas com filtro são manuais"] },
        { opcaoId: "b", desvantagens: ["Arquivo binário, ruim de revisar no git"] },
      ],
    };

    expect(DecisaoSchema.safeParse(base).success).toBe(false);
    expect(DecisaoSchema.safeParse({ ...base, perguntaReflexao: " " }).success).toBe(false);
  });
});
