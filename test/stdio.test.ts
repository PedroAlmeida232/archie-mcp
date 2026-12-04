import { describe, it, expect, beforeAll } from "vitest";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const raiz = fileURLToPath(new URL("..", import.meta.url));

describe("Servidor MCP via stdio", () => {
  beforeAll(() => {
    execFileSync("npx", ["tsc"], { cwd: raiz, stdio: "inherit" });
  }, 60_000);

  it("o processo compilado sobe por stdio e responde à listagem de ferramentas", async () => {
    const transporte = new StdioClientTransport({
      command: process.execPath,
      args: ["dist/index.js"],
      cwd: raiz,
    });
    const cliente = new Client({ name: "cliente-de-teste", version: "0.0.0" });

    await cliente.connect(transporte);
    const { tools } = await cliente.listTools();

    expect(cliente.getServerVersion()?.name).toBe("archie-mcp");
    expect(tools.map((t) => t.name)).toContain("ask_decision");

    await cliente.close();
  }, 15_000);
});
