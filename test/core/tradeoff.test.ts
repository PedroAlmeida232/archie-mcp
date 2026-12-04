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
});
