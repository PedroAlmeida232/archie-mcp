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

  it("ask_decision recusa decisão inválida com um erro claro", async () => {
    const cliente = await conectar();

    const umaOpcao = await cliente.callTool({
      name: "ask_decision",
      arguments: {
        pergunta: "Onde guardar as decisões?",
        contexto: "O servidor precisa guardar as decisões tomadas em cada projeto.",
        recomendacao: "a",
        perguntaReflexao: "O que acontece se o volume de decisões crescer 10x?",
        opcoes: [{ id: "a", titulo: "Arquivo JSON" }],
        tradeoffs: [{ opcaoId: "a", desvantagens: ["Consultas manuais"] }],
      },
    });
    const semContra = await cliente.callTool({
      name: "ask_decision",
      arguments: {
        pergunta: "Onde guardar as decisões?",
        contexto: "O servidor precisa guardar as decisões tomadas em cada projeto.",
        recomendacao: "a",
        perguntaReflexao: "O que acontece se o volume de decisões crescer 10x?",
        opcoes: [
          { id: "a", titulo: "Arquivo JSON" },
          { id: "b", titulo: "SQLite" },
        ],
        tradeoffs: [
          { opcaoId: "a", desvantagens: ["Consultas manuais"] },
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
