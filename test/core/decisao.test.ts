import { describe, it, expect } from "vitest";
import { DecisaoSchema } from "../../src/core/decisao.js";
import { decisaoValida } from "../fixtures.js";

describe("Decisao", () => {
  it("rejeita uma decisão com menos de duas opções", () => {
    const decisao = decisaoValida();

    const resultado = DecisaoSchema.safeParse({
      ...decisao,
      opcoes: [decisao.opcoes[0]],
      tradeoffs: [decisao.tradeoffs[0]],
    });

    expect(resultado.success).toBe(false);
  });

  it("aceita uma decisão válida e mantém pergunta, opções e trade-offs", () => {
    const decisao = decisaoValida();

    const resultado = DecisaoSchema.safeParse(decisao);

    expect(resultado.success).toBe(true);
    expect(resultado.data).toEqual(decisao);
  });

  it("rejeita uma decisão em que alguma opção não tem nenhuma desvantagem", () => {
    const decisao = decisaoValida();

    const resultado = DecisaoSchema.safeParse({
      ...decisao,
      tradeoffs: [
        decisao.tradeoffs[0],
        { opcaoId: "b", vantagens: ["Consultas com SQL"] },
      ],
    });

    expect(resultado.success).toBe(false);
  });

  it("rejeita uma decisão com ids de opção repetidos", () => {
    const decisao = decisaoValida();

    const resultado = DecisaoSchema.safeParse({
      ...decisao,
      opcoes: [
        { id: "a", titulo: "Arquivo JSON" },
        { id: "a", titulo: "SQLite" },
      ],
      tradeoffs: [decisao.tradeoffs[0]],
    });

    expect(resultado.success).toBe(false);
  });

  it("reconhece o trade-off cujo opcaoId tem espaços nas pontas", () => {
    const decisao = decisaoValida();

    const resultado = DecisaoSchema.safeParse({
      ...decisao,
      tradeoffs: [{ ...decisao.tradeoffs[0], opcaoId: " a " }, decisao.tradeoffs[1]],
    });

    expect(resultado.success).toBe(true);
    expect(resultado.data?.tradeoffs[0]?.opcaoId).toBe("a");
  });

  it("rejeita uma decisão sem contexto, com contexto vazio ou só com espaços", () => {
    const { contexto: _, ...semContexto } = decisaoValida();

    expect(DecisaoSchema.safeParse(semContexto).success).toBe(false);
    expect(DecisaoSchema.safeParse({ ...semContexto, contexto: "" }).success).toBe(false);
    expect(DecisaoSchema.safeParse({ ...semContexto, contexto: "  " }).success).toBe(false);
  });

  it("rejeita uma decisão sem recomendação ou que recomenda uma opção inexistente", () => {
    const { recomendacao: _, ...semRecomendacao } = decisaoValida();

    expect(DecisaoSchema.safeParse(semRecomendacao).success).toBe(false);
    expect(
      DecisaoSchema.safeParse({ ...semRecomendacao, recomendacao: "c" }).success,
    ).toBe(false);
  });

  it("rejeita uma decisão sem pergunta de reflexão ou com ela vazia", () => {
    const { perguntaReflexao: _, ...semPergunta } = decisaoValida();

    expect(DecisaoSchema.safeParse(semPergunta).success).toBe(false);
    expect(
      DecisaoSchema.safeParse({ ...semPergunta, perguntaReflexao: " " }).success,
    ).toBe(false);
  });
});
