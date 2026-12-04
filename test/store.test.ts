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
});
