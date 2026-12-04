import { describe, it, expect } from "vitest";
import { TradeOffSchema } from "../../src/core/tradeoff.js";

describe("TradeOff", () => {
  it("rejeita um trade-off sem nenhuma vantagem nem desvantagem", () => {
    const resultado = TradeOffSchema.safeParse({
      opcaoId: "a",
      vantagens: [],
      desvantagens: [],
    });

    expect(resultado.success).toBe(false);
  });

  it("aceita um trade-off só com vantagens e assume desvantagens vazias", () => {
    const resultado = TradeOffSchema.safeParse({
      opcaoId: "a",
      vantagens: ["Simples de implementar"],
    });

    expect(resultado.success).toBe(true);
    expect(resultado.data).toEqual({
      opcaoId: "a",
      vantagens: ["Simples de implementar"],
      desvantagens: [],
    });
  });

  it("rejeita itens vazios ou só com espaços nas vantagens e desvantagens", () => {
    const vantagemVazia = TradeOffSchema.safeParse({
      opcaoId: "a",
      vantagens: [""],
    });
    const desvantagemEmBranco = TradeOffSchema.safeParse({
      opcaoId: "a",
      vantagens: ["Simples"],
      desvantagens: ["   "],
    });

    expect(vantagemVazia.success).toBe(false);
    expect(desvantagemEmBranco.success).toBe(false);
  });
});
