import { DecisaoSchema, type Decisao } from "./decisao.js";

export function salvarDecisao(decisao: Decisao): string {
  return JSON.stringify(decisao, null, 2);
}

export function lerDecisao(json: string): Decisao {
  return DecisaoSchema.parse(JSON.parse(json));
}
