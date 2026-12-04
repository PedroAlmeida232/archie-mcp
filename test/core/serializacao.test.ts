import { describe, it, expect } from "vitest";
import { lerDecisao, salvarDecisao } from "../../src/core/serializacao.js";
import { decisaoValida } from "../fixtures.js";

describe("Serialização da decisão", () => {
  it("uma decisão salva em JSON e lida de volta é igual à original", () => {
    const decisao = decisaoValida();
    decisao.opcoes[0] = { ...decisao.opcoes[0]!, descricao: "Um arquivo por projeto" };

    const json = salvarDecisao(decisao);

    expect(typeof json).toBe("string");
    expect(lerDecisao(json)).toEqual(decisao);
  });
});
