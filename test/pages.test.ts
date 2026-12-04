import { describe, it, expect } from "vitest";
import { paginaDecisao } from "../src/pages.js";
import { decisaoValida } from "./fixtures.js";

describe("Página da decisão", () => {
  it("mostra a pergunta, o contexto, as opções com prós e contras e a pergunta de reflexão", () => {
    const decisao = decisaoValida();

    const html = paginaDecisao(decisao);

    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain(decisao.pergunta);
    expect(html).toContain(decisao.contexto);
    expect(html).toContain(decisao.perguntaReflexao);
    for (const opcao of decisao.opcoes) {
      expect(html).toContain(opcao.titulo);
    }
    for (const tradeoff of decisao.tradeoffs) {
      for (const texto of [...tradeoff.vantagens, ...tradeoff.desvantagens]) {
        expect(html).toContain(texto);
      }
    }
  });
});
