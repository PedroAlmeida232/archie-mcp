import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registrarAskDecision } from "./tools/ask-decision.js";

export const NAME = "archie-mcp";

export function criarServidor(): McpServer {
  const servidor = new McpServer(
    { name: NAME, version: "0.0.1" },
    { capabilities: { tools: {} } },
  );
  registrarAskDecision(servidor);
  return servidor;
}
