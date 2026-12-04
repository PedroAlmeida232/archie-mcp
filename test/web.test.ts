import { describe, it, expect, afterEach } from "vitest";
import { iniciarWeb, type Web } from "../src/web.js";

let web: Web | undefined;

afterEach(async () => {
  await web?.fechar();
  web = undefined;
});

describe("Servidor HTTP local", () => {
  it("sobe em 127.0.0.1 numa porta escolhida pelo sistema e responde na URL com token", async () => {
    web = await iniciarWeb();
    const url = new URL(web.url);

    const resposta = await fetch(web.url);

    expect(url.hostname).toBe("127.0.0.1");
    expect(Number(url.port)).toBeGreaterThan(0);
    expect(url.searchParams.get("token")).toBeTruthy();
    expect(resposta.status).toBe(200);
  });

  it("sem token ou com token errado devolve 403", async () => {
    web = await iniciarWeb();
    const semToken = new URL(web.url);
    semToken.search = "";
    const tokenErrado = new URL(web.url);
    tokenErrado.searchParams.set("token", "errado");

    expect((await fetch(semToken)).status).toBe(403);
    expect((await fetch(tokenErrado)).status).toBe(403);
  });
});
