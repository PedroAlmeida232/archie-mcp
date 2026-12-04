import { describe, it, expect } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { criarServidor } from "../src/server.js";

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
});
