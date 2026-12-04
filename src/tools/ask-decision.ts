import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { DecisaoSchema } from "../core/decisao.js";
import type { criarFluxoDeDecisao } from "./fluxo.js";

export function registrarAskDecision(
  servidor: McpServer,
  decidir: ReturnType<typeof criarFluxoDeDecisao>,
): void {
  servidor.registerTool(
    "ask_decision",
    {
      description:
        "Para o agente em uma decisão importante: mostra as opções com prós e contras, pergunta o porquê e devolve a escolha da pessoa.",
      inputSchema: DecisaoSchema,
    },
    (decisao) => decidir(decisao),
  );
}
