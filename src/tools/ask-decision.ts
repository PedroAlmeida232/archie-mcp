import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { DecisaoSchema } from "../core/decisao.js";

export function registrarAskDecision(servidor: McpServer): void {
  servidor.registerTool(
    "ask_decision",
    {
      description:
        "Para o agente em uma decisão importante: mostra as opções com prós e contras, pergunta o porquê e devolve a escolha da pessoa.",
      inputSchema: DecisaoSchema,
    },
    async () => ({
      isError: true,
      content: [{ type: "text", text: "ask_decision ainda não está implementada." }],
    }),
  );
}
