import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export const NAME = "archie-mcp";

export function criarServidor(): McpServer {
  return new McpServer(
    { name: NAME, version: "0.0.1" },
    { capabilities: { tools: {} } },
  );
}
