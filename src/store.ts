import { randomUUID } from "node:crypto";
import type { Decisao } from "./core/decisao.js";
import type { Resposta } from "./core/resposta.js";

type Pendente<R> = {
  decisao: Decisao;
  responder: (resposta: R) => void;
};

export function criarStore<R = Resposta>() {
  const pendentes = new Map<string, Pendente<R>>();

  return {
    criar(decisao: Decisao): { id: string; resposta: Promise<R> } {
      const id = randomUUID();
      const resposta = new Promise<R>((responder) => {
        pendentes.set(id, { decisao, responder });
      });
      return { id, resposta };
    },

    buscar(id: string): Decisao | undefined {
      return pendentes.get(id)?.decisao;
    },

    resolver(id: string, resposta: R): void {
      const pendente = pendentes.get(id);
      if (!pendente) {
        throw new Error(`decisão pendente não encontrada: ${id}`);
      }
      pendentes.delete(id);
      pendente.responder(resposta);
    },
  };
}
