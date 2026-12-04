#!/usr/bin/env node
// Ponto de entrada do servidor MCP. Quando executado, conversa com o agente por stdio.
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { criarServidor } from "./server.js";

export { NAME } from "./server.js";

function executadoDiretamente(): boolean {
  const script = process.argv[1];
  if (!script) return false;
  return realpathSync(script) === realpathSync(fileURLToPath(import.meta.url));
}

if (executadoDiretamente()) {
  await criarServidor().connect(new StdioServerTransport());
}
