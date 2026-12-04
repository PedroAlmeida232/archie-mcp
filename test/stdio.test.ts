import { describe, it, expect, beforeAll } from "vitest";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const raiz = fileURLToPath(new URL("..", import.meta.url));

describe("Servidor MCP via stdio", () => {
  beforeAll(() => {
    execFileSync("npm", ["run", "build"], { cwd: raiz, stdio: "inherit" });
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

  it("o build gera dist/index.js com shebang do node, para rodar como binário", () => {
    const primeiraLinha = readFileSync(`${raiz}/dist/index.js`, "utf8").split("\n")[0];
    expect(primeiraLinha).toBe("#!/usr/bin/env node");
  });

  it("npx archie-mcp, dentro do projeto, sobe o servidor por stdio", async () => {
    const transporte = new StdioClientTransport({
      command: "npx",
      args: ["--yes", "archie-mcp"],
      cwd: raiz,
    });
    const cliente = new Client({ name: "cliente-de-teste", version: "0.0.0" });

    await cliente.connect(transporte);
    const { tools } = await cliente.listTools();

    expect(cliente.getServerVersion()?.name).toBe("archie-mcp");
    expect(tools.map((t) => t.name)).toEqual(expect.arrayContaining(["ask_decision", "show_explanation"]));

    await cliente.close();
  }, 30_000);
});
