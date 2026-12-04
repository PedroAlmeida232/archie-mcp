import type { IncomingMessage } from "node:http";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import type { Decisao } from "../core/decisao.js";
import type { Explicacao } from "../core/explicacao.js";
import { criarRespostaSchema, type Resposta } from "../core/resposta.js";
import { gravarAdr } from "../adr.js";
import { paginaDecisao } from "../pages.js";
import { criarStore } from "../store.js";
import { iniciarWeb, type Tratador } from "../web.js";

const CABECALHOS_PAGINA = {
  "content-type": "text/html; charset=utf-8",
  "content-security-policy":
    "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'",
};

type Resultado = { tipo: "decidida"; resposta: Resposta } | { tipo: "nao_sei" };

export type Dependencias = {
  abrirNavegador: (url: string) => void;
  pastaDecisoes: string;
  hoje: () => string;
};

// Mostra a página da decisão (com ou sem explicação), espera a pessoa e devolve o
// resultado para o agente. Usado por ask_decision e show_explanation.
export function criarFluxoDeDecisao({ abrirNavegador, pastaDecisoes, hoje }: Dependencias) {
  const store = criarStore<Resultado>();

  return async (decisao: Decisao, explicacao?: Explicacao): Promise<CallToolResult> => {
    const { id, resposta } = store.criar(decisao);
    const web = await iniciarWeb({
      tratar: tratarPagina(decisao, explicacao, (r) => store.resolver(id, r)),
    });
    process.stderr.write(`archie-mcp: decisão aguardando em ${web.url}\n`);
    abrirNavegador(web.url);

    const resultado = await resposta;
    await web.fechar();

    if (resultado.tipo === "nao_sei") {
      return {
        content: [{ type: "text", text: JSON.stringify({ status: "needs_explanation" }) }],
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
  };
}

function tratarPagina(
  decisao: Decisao,
  explicacao: Explicacao | undefined,
  resolver: (r: Resultado) => void,
): Tratador {
  const RespostaSchema = criarRespostaSchema(decisao);

  return async (req, res) => {
    if (req.method !== "POST") {
      res.writeHead(200, CABECALHOS_PAGINA);
      res.end(paginaDecisao(decisao, { explicacao }));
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
      res.end(
        paginaDecisao(decisao, {
          explicacao,
          erro: "Escolha uma opção e escreva o porquê.",
        }),
      );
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
