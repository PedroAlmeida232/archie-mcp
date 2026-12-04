import { randomUUID } from "node:crypto";
import type { Decisao } from "./core/decisao.js";
import type { Resposta } from "./core/resposta.js";

type Pendente = {
  decisao: Decisao;
  responder: (resposta: Resposta) => void;
};

export function criarStore() {
  const pendentes = new Map<string, Pendente>();

  return {
    criar(decisao: Decisao): { id: string; resposta: Promise<Resposta> } {
      const id = randomUUID();
      const resposta = new Promise<Resposta>((responder) => {
        pendentes.set(id, { decisao, responder });
      });
      return { id, resposta };
    },

    buscar(id: string): Decisao | undefined {
      return pendentes.get(id)?.decisao;
    },

    resolver(id: string, resposta: Resposta): void {
      const pendente = pendentes.get(id);
      if (!pendente) {
        throw new Error(`decisão pendente não encontrada: ${id}`);
      }
      pendentes.delete(id);
      pendente.responder(resposta);
    },
  };
}
