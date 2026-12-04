import { describe, it, expect } from "vitest";
import { criarStore } from "../src/store.js";
import { decisaoValida } from "./fixtures.js";

describe("Decisões pendentes", () => {
  it("quem espera a decisão recebe a resposta quando ela é resolvida", async () => {
    const store = criarStore();

    const { id, resposta } = store.criar(decisaoValida());
    store.resolver(id, { opcaoId: "a", motivo: "Quero revisar no git" });

    await expect(resposta).resolves.toEqual({
      opcaoId: "a",
      motivo: "Quero revisar no git",
    });
  });

  it("resolver uma decisão inexistente ou já resolvida dá erro", () => {
    const store = criarStore();
    const { id } = store.criar(decisaoValida());
    const resposta = { opcaoId: "a", motivo: "Quero revisar no git" };

    expect(() => store.resolver("nao-existe", resposta)).toThrow(
      "decisão pendente não encontrada",
    );
    store.resolver(id, resposta);
    expect(() => store.resolver(id, resposta)).toThrow(
      "decisão pendente não encontrada",
    );
  });
});
