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

  it("cada servidor tem um token próprio, longo e que não serve no outro", async () => {
    web = await iniciarWeb();
    const outro = await iniciarWeb();
    try {
      const token = new URL(web.url).searchParams.get("token") ?? "";
      const tokenOutro = new URL(outro.url).searchParams.get("token") ?? "";
      const cruzado = new URL(outro.url);
      cruzado.searchParams.set("token", token);

      expect(token.length).toBeGreaterThanOrEqual(32);
      expect(token).not.toBe(tokenOutro);
      expect((await fetch(cruzado)).status).toBe(403);
    } finally {
      await outro.fechar();
    }
  });

  it("repassa as requisições com token certo para quem trata as rotas", async () => {
    const recebidas: string[] = [];
    web = await iniciarWeb({
      tratar: (req, res) => {
        recebidas.push(`${req.method} ${new URL(req.url ?? "/", "http://x").pathname}`);
        res.writeHead(201).end("tratado");
      },
    });
    const semToken = new URL(web.url);
    semToken.search = "";

    const resposta = await fetch(web.url, { method: "POST", body: "a=1" });
    await fetch(semToken);

    expect(resposta.status).toBe(201);
    expect(await resposta.text()).toBe("tratado");
    expect(recebidas).toEqual(["POST /"]);
  });
});
