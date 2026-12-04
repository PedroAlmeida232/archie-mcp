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
});
