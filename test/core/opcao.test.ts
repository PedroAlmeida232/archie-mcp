import { describe, it, expect } from "vitest";
import { OpcaoSchema } from "../../src/core/opcao.js";

describe("Opcao", () => {
  it("rejeita uma opção sem título", () => {
    const resultado = OpcaoSchema.safeParse({
      id: "a",
      descricao: "Guardar as decisões em um arquivo JSON",
    });

    expect(resultado.success).toBe(false);
  });

  it("aceita uma opção válida e mantém id, título e descrição", () => {
    const opcao = {
      id: "a",
      titulo: "Arquivo JSON",
      descricao: "Guardar as decisões em um arquivo JSON",
    };

    const resultado = OpcaoSchema.safeParse(opcao);

    expect(resultado.success).toBe(true);
    expect(resultado.data).toEqual(opcao);
  });

  it("aceita uma opção sem descrição", () => {
    const opcao = { id: "b", titulo: "SQLite" };

    const resultado = OpcaoSchema.safeParse(opcao);

    expect(resultado.success).toBe(true);
    expect(resultado.data).toEqual(opcao);
  });
});
