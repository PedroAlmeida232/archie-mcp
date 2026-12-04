import type { IncomingMessage } from "node:http";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { DecisaoSchema, type Decisao } from "../core/decisao.js";
import { criarRespostaSchema, type Resposta } from "../core/resposta.js";
import { gravarAdr } from "../adr.js";
import { paginaDecisao } from "../pages.js";
import { criarStore } from "../store.js";
import { iniciarWeb, type Tratador } from "../web.js";

type Dependencias = {
  abrirNavegador: (url: string) => void;
  pastaDecisoes: string;
  hoje: () => string;
};

const CABECALHOS_PAGINA = {
  "content-type": "text/html; charset=utf-8",
  "content-security-policy":
    "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'",
};

type Resultado = { tipo: "decidida"; resposta: Resposta } | { tipo: "nao_sei" };

export function registrarAskDecision(
  servidor: McpServer,
  { abrirNavegador, pastaDecisoes, hoje }: Dependencias,
): void {
  const store = criarStore<Resultado>();

  servidor.registerTool(
    "ask_decision",
    {
      description:
        "Para o agente em uma decisão importante: mostra as opções com prós e contras, pergunta o porquê e devolve a escolha da pessoa.",
      inputSchema: DecisaoSchema,
    },
    async (decisao) => {
      const { id, resposta } = store.criar(decisao);
      const web = await iniciarWeb({
        tratar: tratarPagina(decisao, (r) => store.resolver(id, r)),
      });
      process.stderr.write(`archie-mcp: decisão aguardando em ${web.url}\n`);
      abrirNavegador(web.url);

      const resultado = await resposta;
      await web.fechar();

      if (resultado.tipo === "nao_sei") {
        return {
          content: [
            { type: "text", text: JSON.stringify({ status: "needs_explanation" }) },
          ],
        };
      }

      const adr = await gravarAdr(pastaDecisoes, {
        data: hoje(),
        decisao,
        resposta: resultado.resposta,
      });
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ status: "decided", ...resultado.resposta, adr }),
          },
        ],
      };
    },
  );
}

function tratarPagina(decisao: Decisao, resolver: (r: Resultado) => void): Tratador {
  const RespostaSchema = criarRespostaSchema(decisao);

  return async (req, res) => {
    if (req.method !== "POST") {
      res.writeHead(200, CABECALHOS_PAGINA);
      res.end(paginaDecisao(decisao));
      return;
    }

    const campos = new URLSearchParams(await lerCorpo(req));
    if (campos.get("acao") === "nao_sei") {
      res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
      res.end("O agente vai preparar uma explicação. Pode fechar esta página.", () =>
        resolver({ tipo: "nao_sei" }),
      );
      return;
    }

    const valida = RespostaSchema.safeParse({
      opcaoId: campos.get("opcaoId"),
      motivo: campos.get("motivo"),
    });
    if (!valida.success) {
      res.writeHead(400, CABECALHOS_PAGINA);
      res.end(paginaDecisao(decisao, { erro: "Escolha uma opção e escreva o porquê." }));
      return;
    }

    res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
    res.end("Decisão registrada. Pode fechar esta página.", () =>
      resolver({ tipo: "decidida", resposta: valida.data }),
    );
  };
}

async function lerCorpo(req: IncomingMessage): Promise<string> {
  const partes: Buffer[] = [];
  for await (const parte of req) partes.push(parte as Buffer);
  return Buffer.concat(partes).toString("utf8");
}
