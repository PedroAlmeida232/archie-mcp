import { describe, it, expect } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { criarServidor } from "../src/server.js";
import { decisaoValida } from "./fixtures.js";

async function conectar() {
  const [transporteCliente, transporteServidor] =
    InMemoryTransport.createLinkedPair();
  const cliente = new Client({ name: "cliente-de-teste", version: "0.0.0" });
  await criarServidor().connect(transporteServidor);
  await cliente.connect(transporteCliente);
  return cliente;
}

describe("Servidor MCP", () => {
  it("um cliente de teste conecta e lista as ferramentas", async () => {
    const [transporteCliente, transporteServidor] =
      InMemoryTransport.createLinkedPair();
    const servidor = criarServidor();
    const cliente = new Client({ name: "cliente-de-teste", version: "0.0.0" });

    await servidor.connect(transporteServidor);
    await cliente.connect(transporteCliente);
    const { tools } = await cliente.listTools();

    expect(cliente.getServerVersion()?.name).toBe("archie-mcp");
    expect(Array.isArray(tools)).toBe(true);

    await cliente.close();
  });

  it("lista a ferramenta ask_decision", async () => {
    const cliente = await conectar();

    const { tools } = await cliente.listTools();

    expect(tools.map((t) => t.name)).toContain("ask_decision");

    await cliente.close();
  });

  it("ask_decision recusa decisão inválida com um erro claro", async () => {
    const cliente = await conectar();

    const decisao = decisaoValida();

    const umaOpcao = await cliente.callTool({
      name: "ask_decision",
      arguments: {
        ...decisao,
        opcoes: [decisao.opcoes[0]],
        tradeoffs: [decisao.tradeoffs[0]],
      },
    });
    const semContra = await cliente.callTool({
      name: "ask_decision",
      arguments: {
        ...decisao,
        tradeoffs: [
          decisao.tradeoffs[0],
          { opcaoId: "b", vantagens: ["Consultas com SQL"] },
        ],
      },
    });

    expect(umaOpcao.isError).toBe(true);
    expect(JSON.stringify(umaOpcao.content)).toContain("pelo menos duas opções");
    expect(semContra.isError).toBe(true);
    expect(JSON.stringify(semContra.content)).toContain(
      'a opção \\"b\\" precisa de ao menos uma desvantagem',
    );

    await cliente.close();
  });
});
