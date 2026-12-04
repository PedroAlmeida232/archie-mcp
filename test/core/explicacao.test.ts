import { describe, it, expect } from "vitest";
import { ExplicacaoSchema } from "../../src/core/explicacao.js";
import { explicacaoValida } from "../fixtures.js";

describe("Explicação", () => {
  it("exige conceitos, diferenças, relação com o projeto e diagrama", () => {
    const explicacao = explicacaoValida();
    const sem = (campo: keyof typeof explicacao) => {
      const copia: Record<string, unknown> = { ...explicacao };
      delete copia[campo];
      return copia;
    };

    expect(ExplicacaoSchema.safeParse(explicacao).success).toBe(true);
    expect(ExplicacaoSchema.safeParse(sem("conceitos")).success).toBe(false);
    expect(ExplicacaoSchema.safeParse({ ...explicacao, conceitos: [] }).success).toBe(false);
    expect(ExplicacaoSchema.safeParse(sem("diferencas")).success).toBe(false);
    expect(ExplicacaoSchema.safeParse(sem("relacaoComProjeto")).success).toBe(false);
    expect(ExplicacaoSchema.safeParse({ ...explicacao, diagrama: " " }).success).toBe(false);
  });
});
