import { describe, it, expect } from "vitest";
import { AskDecisionInput } from "../src/schema.js";

const opcao = (nome: string) => ({
  name: nome,
  pros: ["um ponto bom"],
  cons: ["um ponto ruim"],
});

describe("AskDecisionInput", () => {
  it("recusa uma decisão com menos de duas opções", () => {
    const resultado = AskDecisionInput.safeParse({
      title: "Qual banco de dados usar?",
      context: "Guardar o histórico de chat por usuário.",
      options: [opcao("PostgreSQL")],
    });

    expect(resultado.success).toBe(false);
  });
});
