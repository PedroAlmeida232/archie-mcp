import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { DecisaoSchema } from "../core/decisao.js";
import { ExplicacaoSchema } from "../core/explicacao.js";
import type { criarFluxoDeDecisao } from "./fluxo.js";

export function registrarShowExplanation(
  servidor: McpServer,
  decidir: ReturnType<typeof criarFluxoDeDecisao>,
): void {
  servidor.registerTool(
    "show_explanation",
    {
      description:
        "Use depois que ask_decision devolver needs_explanation: mostra a explicação (conceitos, diferenças, relação com o projeto e diagrama Mermaid) junto das opções e espera a decisão da pessoa.",
      inputSchema: z.object({ decisao: DecisaoSchema, explicacao: ExplicacaoSchema }),
    },
    ({ decisao, explicacao }) => decidir(decisao, explicacao),
  );
}
