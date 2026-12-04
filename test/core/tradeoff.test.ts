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

  it("aceita um trade-off com só um dos lados e preenche o outro com lista vazia", () => {
    const soVantagens = TradeOffSchema.safeParse({
      opcaoId: "a",
      vantagens: ["Fácil de ler e versionar"],
    });
    const soDesvantagens = TradeOffSchema.safeParse({
      opcaoId: "b",
      desvantagens: ["Exige gerenciar migrações"],
    });

    expect(soVantagens.success).toBe(true);
    expect(soVantagens.data).toEqual({
      opcaoId: "a",
      vantagens: ["Fácil de ler e versionar"],
      desvantagens: [],
    });
    expect(soDesvantagens.success).toBe(true);
    expect(soDesvantagens.data).toEqual({
      opcaoId: "b",
      vantagens: [],
      desvantagens: ["Exige gerenciar migrações"],
    });
  });

  it("rejeita vantagem ou desvantagem vazia ou só com espaços", () => {
    const contraVazio = TradeOffSchema.safeParse({
      opcaoId: "a",
      vantagens: ["Fácil de ler e versionar"],
      desvantagens: [""],
    });
    const vantagemEmBranco = TradeOffSchema.safeParse({
      opcaoId: "a",
      vantagens: ["   "],
      desvantagens: ["Consultas com filtro são manuais"],
    });

    expect(contraVazio.success).toBe(false);
    expect(vantagemEmBranco.success).toBe(false);
  });
});
