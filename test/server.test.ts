import { describe, it, expect } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { criarServidor } from "../src/server.js";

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
    expect(tools).toEqual([]);

    await cliente.close();
  });
});
