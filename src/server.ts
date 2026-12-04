import { join } from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { abrirNoNavegador } from "./navegador.js";
import { registrarAskDecision } from "./tools/ask-decision.js";
import { criarFluxoDeDecisao } from "./tools/fluxo.js";
import { registrarShowExplanation } from "./tools/show-explanation.js";

export const NAME = "archie-mcp";

export type OpcoesServidor = {
  abrirNavegador?: (url: string) => void;
  pastaDecisoes?: string;
  hoje?: () => string;
};

export function criarServidor({
  abrirNavegador = abrirNoNavegador,
  pastaDecisoes = join(process.cwd(), "docs", "decisions"),
  hoje = dataLocal,
}: OpcoesServidor = {}): McpServer {
  const servidor = new McpServer(
    { name: NAME, version: "0.0.1" },
    { capabilities: { tools: {} } },
  );
  const decidir = criarFluxoDeDecisao({ abrirNavegador, pastaDecisoes, hoje });
  registrarAskDecision(servidor, decidir);
  registrarShowExplanation(servidor, decidir);
  return servidor;
}

function dataLocal(): string {
  const agora = new Date();
  const doisDigitos = (n: number) => String(n).padStart(2, "0");
  return `${agora.getFullYear()}-${doisDigitos(agora.getMonth() + 1)}-${doisDigitos(agora.getDate())}`;
}
