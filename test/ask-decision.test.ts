import { describe, it, expect } from "vitest";
import { mkdtemp, readFile, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { criarServidor, type OpcoesServidor } from "../src/server.js";
import { decisaoValida } from "./fixtures.js";

async function conectar(opcoes: OpcoesServidor) {
  const [transporteCliente, transporteServidor] =
    InMemoryTransport.createLinkedPair();
  const cliente = new Client({ name: "cliente-de-teste", version: "0.0.0" });
  await criarServidor(opcoes).connect(transporteServidor);
  await cliente.connect(transporteCliente);
  return cliente;
}

async function pastaTemporaria() {
  return join(await mkdtemp(join(tmpdir(), "archie-ask-")), "docs", "decisions");
}

function enviar(url: string, campos: Record<string, string>) {
  return fetch(url, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(campos),
  });
}

function textoDe(resultado: Awaited<ReturnType<Client["callTool"]>>) {
  const [primeiro] = resultado.content as { type: string; text: string }[];
  return primeiro?.text ?? "";
}

describe("ask_decision de ponta a ponta", () => {
  it("abre a página, recebe a escolha e o porquê, grava o ADR e devolve a decisão", async () => {
    const pasta = await pastaTemporaria();
    let pessoa: Promise<{ pagina: string; status: number }> | undefined;
    const cliente = await conectar({
      pastaDecisoes: pasta,
      hoje: () => "2026-12-04",
      abrirNavegador: (url) => {
        pessoa = (async () => {
          const pagina = await (await fetch(url)).text();
          const envio = await enviar(url, {
            opcaoId: "b",
            motivo: "Vou precisar filtrar por data.",
            acao: "decidir",
          });
          return { pagina, status: envio.status };
        })();
      },
    });

    const resultado = await cliente.callTool({
      name: "ask_decision",
      arguments: decisaoValida(),
    });
    const { pagina, status } = await pessoa!;
    const adr = join(pasta, "0001-onde-guardar-as-decisoes.md");

    expect(pagina).toContain("Onde guardar as decisões?");
    expect(status).toBe(200);
    expect(resultado.isError).toBeFalsy();
    expect(JSON.parse(textoDe(resultado))).toEqual({
      status: "decided",
      opcaoId: "b",
      motivo: "Vou precisar filtrar por data.",
      adr,
    });
    expect(await readFile(adr, "utf8")).toContain("Vou precisar filtrar por data.");

    await cliente.close();
  });

  it("não sei devolve needs_explanation e não grava ADR", async () => {
    const pasta = await pastaTemporaria();
    let pessoa: Promise<number> | undefined;
    const cliente = await conectar({
      pastaDecisoes: pasta,
      hoje: () => "2026-12-04",
      abrirNavegador: (url) => {
        pessoa = enviar(url, { acao: "nao_sei" }).then((r) => r.status);
      },
    });

    const resultado = await cliente.callTool({
      name: "ask_decision",
      arguments: decisaoValida(),
    });

    expect(await pessoa).toBe(200);
    expect(resultado.isError).toBeFalsy();
    expect(JSON.parse(textoDe(resultado))).toEqual({ status: "needs_explanation" });
    await expect(readdir(pasta)).rejects.toThrow();

    await cliente.close();
  });

  it("decidir sem justificativa é recusado, mostra a página de novo e a decisão continua esperando", async () => {
    const pasta = await pastaTemporaria();
    let pessoa: Promise<{ status: number; pagina: string }> | undefined;
    const cliente = await conectar({
      pastaDecisoes: pasta,
      hoje: () => "2026-12-04",
      abrirNavegador: (url) => {
        pessoa = (async () => {
          const recusado = await enviar(url, { opcaoId: "a", motivo: "  ", acao: "decidir" });
          const pagina = await recusado.text();
          await enviar(url, { opcaoId: "a", motivo: "Quero revisar no git.", acao: "decidir" });
          return { status: recusado.status, pagina };
        })();
      },
    });

    const resultado = await cliente.callTool({
      name: "ask_decision",
      arguments: decisaoValida(),
    });
    const { status, pagina } = await pessoa!;

    expect(status).toBe(400);
    expect(pagina).toContain("Escolha uma opção e escreva o porquê.");
    expect(pagina).toContain("Onde guardar as decisões?");
    expect(JSON.parse(textoDe(resultado))).toMatchObject({
      status: "decided",
      opcaoId: "a",
      motivo: "Quero revisar no git.",
    });

    await cliente.close();
  });

  it("serve a página com uma política que bloqueia scripts", async () => {
    let pessoa: Promise<string | null> | undefined;
    const cliente = await conectar({
      pastaDecisoes: await pastaTemporaria(),
      hoje: () => "2026-12-04",
      abrirNavegador: (url) => {
        pessoa = (async () => {
          const pagina = await fetch(url);
          await enviar(url, { acao: "nao_sei" });
          return pagina.headers.get("content-security-policy");
        })();
      },
    });

    await cliente.callTool({ name: "ask_decision", arguments: decisaoValida() });
    const politica = await pessoa!;

    expect(politica).toContain("default-src 'none'");
    expect(politica).toContain("form-action 'self'");
    expect(politica).not.toContain("script-src");

    await cliente.close();
  });
});
